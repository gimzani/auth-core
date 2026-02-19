//----------------------------------------------------------------------
import mysql2 from 'mysql2'
import AppResult from '@models/models/AppResult'
import dbGen from '../services/dbGen.js';
//----------------------------------------------------------------------
const DB_DATABASE = process.env.DB_DATABASE;
//----------------------------------------------------------------------
export default {
  init(router) {
    //------------------------------------------------------------------
    router.get('/database/connect', async (req, res) => {
      let result = new AppResult();
      const connection = mysql2.createConnection({
        host     : process.env.DB_HOST,
        port     : process.env.DB_PORT,
        user     : process.env.DB_USER,
        password : process.env.DB_PASSWORD,
        database : process.env.DB_DATABASE
      });
      try {                
        connection.connect((err) => {
          if (err) {
            if (err.code === 'ER_BAD_DB_ERROR') {
              result.setFailure(`Database ${process.env.DB_DATABASE}, does not exist.`);
            } else {
              result.setFailure('Connection error:', err);
            }            
          } else {
            result.setSuccess('Connected successfully.');
          }
          res.status(200).json(result);
        });
      } catch(error) {
        result.setFailure(error.message);
        res.status(500).json(result);
      } 
    });
    //------------------------------------------------------------------
    router.post('/database/setup', async (req, res) => {
      let result = new AppResult();
      try {
        result = await dbGen(req.body);        
        res.status(200).json(result);        
      } catch(error) {
        result.setFailure(error.message);
        res.status(500).json(result);
      }  
    });
    //------------------------------------------------------------------
    return router;
    //------------------------------------------------------------------  localhost:3131/api/setup-db
  }
}