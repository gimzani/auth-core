//----------------------------------------------------------------------
import db from '../services/dbConnectionPool.js'
//----------------------------------------------------------------------
async function listConfirmationCodes(userAccountId) {
  let sql = `SELECT * FROM confirmationcodes WHERE userAccountId=?`;   
  const [rows] = await db.query(sql, userAccountId);
  return rows;  
}
//---------------------------------------------------
async function createConfirmationCode(req) {
  let insertSql = `INSERT INTO confirmationcodes SET ?`;
  await db.query(insertSql, req);
  let selectSql = `SELECT * FROM confirmationcodes WHERE code=?`;
  let [createdConfirmationCode] = await db.query(selectSql, [req.code]);
  return createdConfirmationCode[0];
}
//---------------------------------------------------
async function readConfirmationCode(code) {
  let sql = `SELECT * FROM confirmationcodes WHERE expires > NOW() AND code=?`;   
  const [rows] = await db.query(sql, code);
  return rows;  
}
//---------------------------------------------------
async function deleteExpired() {
  let sql = `DELETE confirmationcodes WHERE expires < NOW()`;
  const [rows] = await db.query(sql);
  return rows;
}
//---------------------------------------------------
export default {
  listConfirmationCodes,
  createConfirmationCode,
  readConfirmationCode,
  deleteExpired
}