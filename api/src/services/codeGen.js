//------------------------------------------------------------------
// Generate Random Codes
//------------------------------------------------------------------
const a = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";
const anArray = a.split('');
//-----------------------------------
const b = "0123456789";
const nArray = b.split('');
//------------------------------------------------------------------
export function getKeyCode(num) {
  let code = "";
  for (let i = 0; i < num; i++) {
    code += anArray[getRandomInclusive(0, anArray.length - 1)];
  }
  return code;
}
//------------------------------------------------------------------
export function getNumericCode(num) {
  let code = "";
  for (let i = 0; i < num; i++) {
    code += nArray[getRandomInclusive(0, nArray.length - 1)];
  }
  return code;
}
//------------------------------------------------------------------
export function getRandomInclusive(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1) + min);
}
//------------------------------------------------------------------
export async function getRandomInclusiveAsync(min, max) {
  let value = getRandomInclusive(min, max);
  await sleep(2)
  return value;
}
//------------------------------------------------------------------
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}