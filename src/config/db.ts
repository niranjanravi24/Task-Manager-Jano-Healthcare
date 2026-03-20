// Purpose: Connect to PostgreSQL using pg
import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "taskManager",
  password: "Ricky@2004",
  port: 5432,
});
pool.connect()
  .then(() => console.log("DB connected"))
  .catch(err => console.error("DB connection error", err));