import pkg from "pg";
const {Pool} = pkg;


const pool = new Pool({
  user:'postgres',
  host:"localhost",
  database:'chatappdb',
  password:'postgres',
  port:5432,
})

console.log(pool)

export default pool
