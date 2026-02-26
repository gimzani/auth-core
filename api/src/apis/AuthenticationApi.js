//----------------------------------------------------------------------
import UserAccountRepository from '../repositories/UserAccountRepository.js'
import ConfirmationCodeRepository from '../repositories/ConfirmationCodeRepository.js'
import emailService from '../services/emailRelayService.js'
import AppResult from '@models/models/AppResult'
//----------------------------------------------------------------------
import { getNumericCode } from '../services/codeGen.js'
import { getExpirationMinutes, getTimeframeMiliseconds } from "../services/appUtils.js";
import { signAccessToken, signRefreshToken, verifyRefreshToken, cookieOptions, requireAuth_MW } from '../services/tokenService.js'
//----------------------------------------------------------------------
const ACCESS_TOKEN_EXPIRES = process.env.ACCESS_TOKEN_EXPIRES;
const REFRESH_TOKEN_EXPIRES = process.env.REFRESH_TOKEN_EXPIRES;
//----------------------------------------------------------------------
export default {
  init(router) {
    //------------------------------------------------------------------  auth
    router.post('/auth', async (req, res) => {      
      let result = new AppResult();
      try {
        let user = await UserAccountRepository.userAuthentication({
          emailAddress: req.body.emailAddress,
          password: req.body.password
        }); 
        if(user) {
          
          await UserAccountRepository.incrementLogin(user.userAccountId);

          const accessToken = signAccessToken({ userId: user.userAccountId });
          const refreshToken = signRefreshToken({ userId: user.userAccountId });

          result.setSuccess("Login successful.", user);
          res.cookie("access_token", accessToken, {
            ...cookieOptions,
            maxAge: getTimeframeMiliseconds(ACCESS_TOKEN_EXPIRES)
          })
          .cookie("refresh_token", refreshToken, {
            ...cookieOptions,
            maxAge: getTimeframeMiliseconds(REFRESH_TOKEN_EXPIRES)
          })
          .json(result);
        } else {
          result.setFailure('Could not find user with given credentials. Make sure you are registered and confirmed.');
          res.status(401).json(result);
        }
      } catch(error) {
        result.setFailure(error.message);
        res.status(500).json(result);
      }
    });
    //------------------------------------------------------------------  authenticated  TODO: ==> This needs to go in UserAccountApi, because it will eventually return user data.
    router.get("/authenticated", requireAuth_MW, async (req, res) => {
      let result = new AppResult();
      let [user] = await UserAccountRepository.readUserAccount(req.user.userId);

      if(user) {
        result.setSuccess("User is authenticated.", user);
      } else {
        result.setFailure('Could not find user.');
      }
      res.json(result);
    })
    //------------------------------------------------------------------  register
    router.post('/register', async (req, res) => {
      let result = new AppResult();
      try {
        // useraccount exists?
        let [userAccount] = await UserAccountRepository.readUserByEmailAddress(req.body.emailAddress);
        if(!userAccount) {
          // create userAccount
          userAccount = await UserAccountRepository.createUserAccount(req.body);
          if(usesrAccount) {
            // create confirmationCode
            let confirmationCode = await ConfirmationCodeRepository.createConfirmationCode({
              userAccountId: userAccount.userAccountId,
              code: getNumericCode(6),
              expires: getExpirationMinutes(parseInt(process.env.CONFIRMATION_EXPIRE_TIME))
            });            
            if(confirmationCode) {              
              // send email
              const sendResult = await emailService.sendAccountConfirmEmail(userAccount, confirmationCode);
              if(sendResult.success) {            
                result.setSuccess(sendResult.message);
              } else {
                result.setFailure(sendResult.message);
              }
            } else {
              result.setFailure(`Error creating confirmationCode. Request: ${req}`);
            }
          } else {
            result.setFailure(`Error creating userAccount. Request: ${req}`);
          }
          res.json(result);
        } else {
          result.setFailure(`This email address has already been registered.`);
          res.status(400).json(result);
        }
      } catch(error) {
        result.setFailure(error.message);
        res.status(500).json(result);
      }
    });
    //------------------------------------------------------------------  recovery
    router.post('/recovery', async (req, res) => {
      let result = new AppResult();
      try {
        // get user account
        let [userAccount] = await UserAccountRepository.readUserByEmailAddress(req.body.emailAddress);
        if(userAccount) {
          // create confirmationCode
          let confirmationCode = await ConfirmationCodeRepository.createConfirmationCode({
            userAccountId: userAccount.userAccountId,
            code: getNumericCode(6),
            expires: getExpirationMinutes(parseInt(process.env.RECOVERY_EXPIRE_TIME))
          });
          if(confirmationCode) {
            // send email
            const sendResult = await emailService.sendForgotPasswordEmail(userAccount, confirmationCode);
            if(sendResult.success) {            
              result.setSuccess(sendResult.message);
            } else {
              result.setFailure(sendResult.message);
            }
          } else {
            result.setFailure("Error creating recovery code");
          }
          res.json(result);
        } else {
          result.setFailure(`User not found for ${req.body.emailAddress}.`);
          res.status(400).json(result);
        }
      } catch(error) {
        result.setFailure(error.message);
        res.status(500).json(result);
      }
    });
    //------------------------------------------------------------------  oauth-google
    router.post('/oauth-google', async (req, res) => {
      let result = new AppResult();
      try {

        // todo: register new account from google oauth

        result.setSuccess('Google oAuth successful.');
        res.json(result);
      } catch(error) {
        result.setFailure(error.message);
        res.status(500).json(result);
      }
    });
    //------------------------------------------------------------------  activate account
    router.post('/activate-account', async (req, res) => {
      let userAccountId = parseInt(req.body.userAccountId);
      let result = new AppResult();
      try {
        let activationResult = await UserAccountRepository.activateUserAccount(userAccountId);
        if(activationResult.affectedRows===1) {
          let [userAccount] = await UserAccountRepository.readUserAccount(userAccountId);
          if(userAccount) {
            result.setSuccess('Activation successful.', userAccount);
          } else {
            result.setFailure('UserAccount not found');
          }
        } else {
          result.setFailure(`Activation failed for user account: ${userAccountId}`);
        }
        res.json(result);
      } catch(error) {
        result.setFailure(error.message);
        res.status(500).json(result);
      }
    });
    //------------------------------------------------------------------  set password
    router.post('/set-useraccount-password', async (req, res) => {
      let result = new AppResult();
      try {
        let userAccountId = parseInt(req.body.userAccountId);
        let changeResult = await UserAccountRepository.setUserAccountPassword(userAccountId, req.body.password);
        if(changeResult.affectedRows===1) {
          result.setSuccess('Password set successfully.');
        } else {
          result.setFailure('Unable to set password.');
        }
        res.json(result);
      } catch(error) {
        result.setFailure(error.message);
        res.status(500).json(result);
      }
    });
    //------------------------------------------------------------------  refresh
    router.get('/refresh', async (req, res) => {
      const token = req.cookies.refresh_token
      if (!token) return res.sendStatus(401)
      try {
        const payload = verifyRefreshToken(token)
        const newAccessToken = signAccessToken({ userId: payload.userId })
        res.cookie("access_token", newAccessToken, {
          ...cookieOptions,
          maxAge: getTimeframeMiliseconds(ACCESS_TOKEN_EXPIRES)
        })
        res.json({ ok: true })
      } catch {
        res.sendStatus(403)
      }
    });
    //------------------------------------------------------------------  logout
    router.get('/logout', async (req, res) => {
      res
      .clearCookie("access_token")
      .clearCookie("refresh_token")
      .json({ ok: true })
    });
    //------------------------------------------------------------------  ping
    router.get('/ping', async (req, res) => {
      let result = new AppResult();
      try {
        result.setSuccess("pong");
        res.json(result);
      } catch(error) {
        result.setFailure(error.message);
        res.status(500).json(result);
      }
    });
    //------------------------------------------------------------------
    return router;
    //------------------------------------------------------------------
  }
}