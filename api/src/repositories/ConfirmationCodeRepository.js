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
  let insertResult = await db.query(insertSql, req);
  let confirmationCodeId = insertResult.insertId || (Array.isArray(insertResult) && insertResult[0] && insertResult[0].insertId);
  if (!confirmationCodeId) return insertResult;
  let selectSql = `SELECT * FROM confirmationcodes WHERE confirmationCodeId=?`;
  let [createdConfirmationCode] = await db.query(selectSql, confirmationCodeId);
  return createdConfirmationCode;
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