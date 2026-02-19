//----------------------------------------------------
import jwt from "jsonwebtoken"
import AppResult from '@models/models/AppResult'
//----------------------------------------------------
const ACCESS_TOKEN = process.env.ACCESS_TOKEN
const ACCESS_TOKEN_EXPIRES = process.env.ACCESS_TOKEN_EXPIRES
const REFRESH_TOKEN = process.env.REFRESH_TOKEN
const REFRESH_TOKEN_EXPIRES = process.env.REFRESH_TOKEN_EXPIRES
const SECURE_COOKIE = process.env.SECURE_COOKIE?.toLowerCase() === "true";
//----------------------------------------------------
export function signAccessToken(payload) {
  return jwt.sign(payload, ACCESS_TOKEN, { expiresIn: ACCESS_TOKEN_EXPIRES })
}

//----------------------------------------------------
export function signRefreshToken(payload) {
  return jwt.sign(payload, REFRESH_TOKEN, { expiresIn: REFRESH_TOKEN_EXPIRES })
}

//----------------------------------------------------
export function verifyAccessToken(token) {
  return jwt.verify(token, ACCESS_TOKEN)
}

//----------------------------------------------------
export function verifyRefreshToken(token) {
  return jwt.verify(token, REFRESH_TOKEN)
}

//----------------------------------------------------
export function requireAuth_MW(req, res, next) {
  let result = new AppResult();
  const token = req.cookies.access_token;
  if (!token) {
    result.setFailure('Unauthorized request.');
    return res.status(401).json(result);
  }
  try {
    req.user = jwt.verify(token, ACCESS_TOKEN);
    next();
  } catch {
    result.setFailure('Forbidden request.');
    return res.status(403).json(result);
  }
}

//----------------------------------------------------
export const cookieOptions = {
  httpOnly: true,
  secure: SECURE_COOKIE,
  sameSite: "lax",
  path: "/"
}