// App interface to other libraries
//-----------------------------------------------------------------
import b64 from 'base-64'
import utf8 from 'utf8'
import { encrypt, decrypt } from './cryptoService.js'
//-----------------------------------------------------------------
export function b64Encrypt(plainText) {
  return b64.encode(utf8.encode(plainText));
}
//-----------------------------------------------------------------
export function b64Decrypt(cypherText) {
  return b64.decode(utf8.encode(cypherText));
}
//-----------------------------------------------------------------
export function decodeToken(token) {
  let tParts = token.split('.');
  return b64Decrypt(tParts[1]);
}
//-----------------------------------------------------------------
export function cloneDeep(value) {
  return JSON.parse(JSON.stringify(value));
}
//-----------------------------------------------------------------
export async function urlObjectEncryptAsync(plainText) {
  return await encrypt(plainText);
}
//-----------------------------------------------------------------
export async function urlObjectDecryptAsync(cipherText) {
  return await decrypt(cipherText);
}
//-----------------------------------------------------------------
export function stripObject(obj, props) {
  for(const prop of props) {
    delete obj[prop]
  }
  return obj;
}
//-----------------------------------------------------------------
export function getTimeStamp(date) {
  date = (date !== undefined && date !== null) ? new Date(date) : new Date();
  return date.toISOString().slice(0, 19).replace('T', ' ')
}
//-----------------------------------------------------------------
export function getExpirationMinutes(mins) {
  let now = new Date();  
  let expirationDate = new Date(now.setMinutes(now.getMinutes() + mins));
  return getTimeStamp(expirationDate);
}
//-----------------------------------------------------------------
export function getTimeframeMiliseconds(timeframe) {
  let pts = _splitNumberAndUnit(timeframe);
  switch(pts[1]) {
    case "m": return pts[0] * 60 * 1000;
    case "h": return pts[0] * 60 * 60 * 1000;
    case "d": return pts[0] * 24 * 60 * 60 * 1000;
    case "w": return pts[0] * 7 * 24 * 60 * 60 * 1000;
    default: return -1;
  }
}
//-----------------------------------------------------------------
function _splitNumberAndUnit(str) {
  if (typeof str !== 'string') return null;
  const match = str.match(/^([0-9]+)([a-zA-Z]+)$/);
  if (!match) return null;
  const [, num, unit] = match;
  return [parseInt(num, 10), unit.toLowerCase()];
}