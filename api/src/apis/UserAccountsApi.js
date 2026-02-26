//----------------------------------------------------------------------
import userAccounts from '../repositories/UserAccountRepository.js'
import AppResult from '@models/models/AppResult'
//----------------------------------------------------------------------
import { getNumericCode } from '../services/codeGen.js'
import { getTimeStamp } from "../services/appUtils.js";
//----------------------------------------------------------------------
export default {
  init(router) {    
    //------------------------------------------------------------------  list
    router.get('/user-accounts', async (req, res) => {
      let result = new AppResult();
      try {
        let list = await userAccounts.listUserAccounts(); 
        result.setSuccess("User Accounts listed successfully", list);
        res.json(result);
      } catch(error) {
        result.setFailure(error.message);
        res.status(500).json(result);
      }
    });
    //------------------------------------------------------------------  get
    router.get('/user-account/:userAccountId', async (req, res) => {
      let result = new AppResult();
      try {
        let [userAccount] = await userAccounts.readUserAccount(req.params.userAccountId);
        if(userAccount) {
          result.setSuccess("User Account retrieved successfully", userAccount);
        } else {
          result.setFailure("User Account not found.");
        }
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