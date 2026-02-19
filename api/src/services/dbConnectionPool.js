//---------------------------------------------------
import mysql from 'mysql2/promise';
//---------------------------------------------------
const pool = mysql.createPool({    
  connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT),
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
});
//---------------------------------------------------
async function query(sql, values=null) {
  const connection = await pool.getConnection();
  try { 
    return await connection.query(sql, values);
  } catch(err) {
    return err;
  } finally {
    connection.release();
  }
}
//---------------------------------------------------
export default {
  query
}
//-----------------------------------------------------