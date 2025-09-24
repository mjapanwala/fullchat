import pkg from "pg";
import dotenv from "dotenv"

dotenv.config()

const {Pool} = pkg;


const pool = new Pool({
  user:'postgres',
  host:"localhost",
  database:'chatappdb',
  password:process.env.PASSWORD,
  port:process.env.PORT,
})

console.log(pool)

export default pool
