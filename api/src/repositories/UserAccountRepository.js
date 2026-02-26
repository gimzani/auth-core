//----------------------------------------------------------------------
import db from '../services/dbConnectionPool.js'
import { getTimeStamp } from '../services/appUtils.js'
import { getPasswordHash } from '../services/cryptoService.js'
//----------------------------------------------------------------------
import { userInfoSelect, userInfoPlanSelect } from '../repositories/queries/UserAccountQueries.js'
//----------------------------------------------------------------------
//---------------------------------------------------
export async function listUserAccounts() {
  //let sql = `call swiftfollowup.useraccounts_list()`;   // STORED PROCEDURE EXAMPLE
  const [rows] = await db.query(userInfoSelect);
  return rows;  
}
//---------------------------------------------------
export async function listClientUserAccounts(organizationId) {
    let sql = `${userInfoSelect} 
    WHERE organizationId=?
    ORDER BY up.nameLast DESC  
  `;  // todo: this requires a more complex organization_useraccount table join...  
  const [rows] = await db.query(sql, organizationId);
  return rows;  
}
//---------------------------------------------------
export async function createUserAccount(req) {
  let insertSql = `INSERT INTO useraccounts SET ?`;
  let insertResult = await db.query(insertSql, req);
  // Assuming insertResult.insertId contains the new UserAccountId
  let userId = insertResult.insertId || (Array.isArray(insertResult) && insertResult[0] && insertResult[0].insertId);
  if (!userId) return insertResult;
  let [createdUser] = await readUserAccount(userId);
  return createdUser;
}
//---------------------------------------------------
export async function readUserAccount(id) {
  let sql = `${userInfoPlanSelect} 
    WHERE ua.userAccountId=?
  `;
  const [rows] = await db.query(sql, id);
  return rows;
}
//---------------------------------------------------
export async function readUserByCode(userAccountCode) {
  let sql = `${userInfoPlanSelect} 
    WHERE ua.userAccountCode=?
  `;   
  const [rows] = await db.query(sql, userAccountCode);
  return rows;
}
//---------------------------------------------------
export async function readUserByEmailAddress(emailAddress) {
  let sql = `${userInfoPlanSelect} 
    WHERE ua.emailAddress=?
  `;   
  const [rows] = await db.query(sql, emailAddress);
  return rows;
}
//---------------------------------------------------
export async function updateUserAccount(req) {
  let sql = `UPDATE useraccounts SET ? WHERE UserAccountId=?`;
  const [rows] = await db.query(sql, [req, req.userAccountId]);
  return rows;  
}
//---------------------------------------------------
export async function deleteUserAccount(id) {
  let sql = `DELETE useraccounts WHERE UserAccountId=?`;
  const [rows] = await db.query(sql, id);
  return rows;
}
//---------------------------------------------------
export async function countUserAccounts(req) {
  let sql = `SELECT COUNT(*) as totalRecords FROM useraccounts`;
  const [rows] = await db.query(sql, req);
  return rows;  
}
//---------------------------------------------------
export async function incrementLogin(userAccountId) {
  let [user] = await readUserAccount(userAccountId);
  if(user) {
    let fields = {
      loginCount:  parseInt(user.loginCount) +1,
      lastLogin: getTimeStamp()
    };
    let sql = `UPDATE useraccounts SET loginCount = ?, lastLogin = ? WHERE UserAccountId=?`;
    const [rows] = await db.query(sql, [fields.loginCount, fields.lastLogin, userAccountId]);
    return rows;  
  }  
}
//---------------------------------------------------
export async function setUserAccountPassword(userAccountId, password) {
  let ePassword = await getPasswordHash(password);
  let sql = `UPDATE useraccounts SET password = ? WHERE userAccountId=?`;
  const [rows] = await db.query(sql, [ePassword, userAccountId]);
  return rows;  
}
//---------------------------------------------------
export async function activateUserAccount(userAccountId) {  
  let sql = `UPDATE useraccounts SET isActive = 1 WHERE userAccountId=?`;
  const [rows] = await db.query(sql, userAccountId);
  return rows;
}
//---------------------------------------------------
export async function userAuthentication({emailAddress, password}) {
  let sql = `${userInfoPlanSelect} 
            WHERE emailAddress=? AND password=? and isActive=1`;

  const hashedPwd = await getPasswordHash(password);
  const [rows] = await db.query(sql, [emailAddress, hashedPwd]); 
  return rows[0];
}

//---------------------------------------------------
export default {
  listUserAccounts,
  listClientUserAccounts,
  createUserAccount,
  readUserAccount,
  readUserByCode,
  readUserByEmailAddress,
  updateUserAccount,
  deleteUserAccount,
  countUserAccounts,
  incrementLogin,
  setUserAccountPassword,
  activateUserAccount,
  userAuthentication
}