//---------------------------------------------
import { ENCRYPTION } from '../enums.js'
//---------------------------------------------
const enc = new TextEncoder();
const dec = new TextDecoder();
//---------------------------------------------
//---------------------------------------------
export async function encrypt(plainText) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await getKey();
  const data = enc.encode(plainText);
  const encrypted = await crypto.subtle.encrypt({ name:"AES-GCM", iv }, key, data);
  return btoa(JSON.stringify({iv:Array.from(iv), ct:Array.from(new Uint8Array(encrypted))}));
}
//---------------------------------------------
export async function decrypt(cipherText) {
  const {iv, ct} = JSON.parse(atob(cipherText));
  const key = await getKey();
  const decrypted = await crypto.subtle.decrypt(
    { name:"AES-GCM", iv:new Uint8Array(iv) }, key, new Uint8Array(ct)
  );
  return dec.decode(decrypted);
}
//---------------------------------------------
async function getKey() {
  // derive a key directly from a password (simplified!)
  const baseKey = await crypto.subtle.importKey("raw", enc.encode(ENCRYPTION.PASSKEY), "PBKDF2", false, ["deriveKey"]);
  const salt = enc.encode(ENCRYPTION.SALT);
  return crypto.subtle.deriveKey(
    { 
      name: "PBKDF2", 
      salt, 
      iterations: 100000, 
      hash: "SHA-256"
    },
    baseKey, 
    { 
      name: "AES-GCM", 
      length: 256 
    }, 
    false, 
    ["encrypt","decrypt"]
  );
}
//---------------------------------------------
export async function getPasswordHash(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-512', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(byte => byte.toString(16).padStart(2, '0')).join('');
}
//---------------------------------------------