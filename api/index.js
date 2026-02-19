//---------------------------------------------------
import path from 'path'
import express from 'express';
import cors from 'cors';
import cookieParser from "cookie-parser"
//---------------------------------------------------
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN;
//---------------------------------------------------
import { initializeRoutes } from './src/router.js';
//---------------------------------------------------
const app = express();
const router = express.Router();
const PORT = process.env.PORT;
//---------------------------------------------------
app.use(cors({
  origin: CLIENT_ORIGIN,
  credentials: true  
}));
app.use(express.json());
app.use(cookieParser());
//---------------------------------------------------
//---------------------------------------------------
//---------------------------------------------------
app.use(express.static(path.join(process.cwd(), 'public')));
app.use('/user-data', express.static(path.join(process.cwd(), 'user-data')));
//---------------------------------------------------
//---------------------------------------------------
initializeRoutes(app, router);  
//---------------------------------------------------
app.get('/*splat', (req, res, next) => {
  if (req.path.startsWith('/user-data')) return next();   // <-- BYPASS APP
  res.set('Cache-Control', 'no-store');
  res.sendFile(path.join(process.cwd(), 'public/index.html'));
});
//--------------------------------------------------- 
app.listen(PORT,() => {
  console.log(`Running on PORT ${PORT}`);
}) 
//---------------------------------------------------