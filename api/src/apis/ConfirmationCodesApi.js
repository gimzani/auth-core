//----------------------------------------------------------------------
import confirmationCodes from '../repositories/ConfirmationCodeRepository.js'
import AppResult from '@models/models/AppResult'
import { getNumericCode } from '../services/CodeGen.js'
import { getExpirationMinutes } from "../services/AppUtils.js";
//----------------------------------------------------------------------
export default {
  init(router) {    
    //------------------------------------------------------------------  list
    router.get('/confirmation-codes/:userAccountId', async (req, res) => {
      let result = new AppResult();
      try {
        let list = await confirmationCodes.listConfirmationCodes(req.params.userAccountId); 
        result.setSuccess("ConfirmationCodes listed successfully", list);
        res.json(result);
      } catch(error) {
        result.setFailure(error.message);
        res.status(500).json(result);
      }
    });
    //------------------------------------------------------------------  get
    router.get('/confirmation-code/:confirmationCode', async (req, res) => {  
      let result = new AppResult();    
      try {
        let [confirmationCode] = await confirmationCodes.readConfirmationCode(req.params.confirmationCode); 
        if(confirmationCode) {
          result.setSuccess("ConfirmationCode retrieved successfully", confirmationCode);
          res.json(result);
        } else {
          result.setFailure("Confirmation Code not found");
          res.status(400).json(result);   
        }
      } catch(error) {
        result.setFailure(error.message);
        res.status(500).json(result);
      }
    });

    //------------------------------------------------------------------  create
    router.post('/confirmation-codes', async (req, res) => {  
      let result = new AppResult();
      let minutes = req.body.minutes || 0;
      try {
        let confirmationCode = await confirmationCodes.createConfirmationCode({
          userAccountId: req.body.userAccountId,
          code: getNumericCode(6),
          expires: getExpirationMinutes(minutes)
        });
        if(confirmationCode) {
          result.setSuccess("ConfirmationCode created successfully", confirmationCode);
          res.json(result);
        } else {
          result.setFailure("Confirmation Code not created.");
          res.status(400).json(result);
        }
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