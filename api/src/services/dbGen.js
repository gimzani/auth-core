//---------------------------------------------------
import mysql from 'mysql2/promise';
import fs from 'fs/promises'
import path from 'path'
import AppResult from '@models/models/AppResult'
import { getPasswordHash } from './cryptoService.js'
import { getKeyCode } from './codeGen.js'
//---------------------------------------------------
export const GenConfig = { 
  applicationName: null,
  schemaName: null, 
  firstName: null, 
  lastName: null, 
  emailAddress: null, 
  password: null,
  setupPassword: null
};
//---------------------------------------------------
export default async function dbGen(genConfig) {
  let result = new AppResult();
  if(validateConfig(genConfig)) {
    const {createDbSql, initDbSql} = await prepareSqlStatement(genConfig);
    await runSql(createDbSql, 'sys');    
    await runSql(initDbSql, process.env.DB_DATABASE); 
    result.setSuccess('Database generated successfully.')
  } else {
    result.setFailure('Database setup config is not valid.')
  }
  return result;

}
//---------------------------------------------------
async function runSql(sql, db) {
  const connection = await mysql.createConnection({
    multipleStatements: true,
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: db,
  });
  await connection.query(sql);
  connection.end();
}
//---------------------------------------------------
async function prepareSqlStatement(genConfig) {
  
  let adminCode = getKeyCode(6);
  let ePassword = await getPasswordHash(genConfig.password);
  
  let createDbSql = await fs.readFile(path.join(process.cwd(), '_data', 'DB_Export.sql'), 'utf-8');
  createDbSql = createDbSql.replaceAll('authcore', genConfig.schemaName);

  let initDbSql = await fs.readFile(path.join(process.cwd(), '_data', 'DB_INIT.sql'), 'utf-8');
  initDbSql = initDbSql.replaceAll('authcore', genConfig.schemaName)
                  .replaceAll('APPLICATIONNAME', genConfig.applicationName)
                  .replaceAll('FIRSTNAME', genConfig.firstName)
                  .replaceAll('LASTNAME', genConfig.lastName)
                  .replaceAll('ADMINCODE', adminCode)
                  .replaceAll('EMAILADDRESS', genConfig.emailAddress)
                  .replaceAll('PASSWORD', ePassword)

  return {createDbSql, initDbSql};
}
//---------------------------------------------------
function validateConfig(genConfig) {
  return (
    genConfig.applicationName &&
    genConfig.schemaName &&
    genConfig.firstName &&
    genConfig.lastName &&
    genConfig.emailAddress &&
    genConfig.password &&
    genConfig.setupPassword === process.env.SETUP_PASSWORD
  )
}