// Handles SQL queries for tasks

// Create task

// Get tasks

// Delete task

import { pool } from "../config/db";

// Get all tasks
export const getAllTasks = async (userId: number) => {
  const result = await pool.query(
    "SELECT * FROM tasks WHERE user_id = $1",
    [userId]
  );
  console.log(`get tasks: ${result.rows}`);
  return result.rows;
};

// Create task
export const createTaskDB = async (title: string, userId: number) => {
  const result = await pool.query(
    "INSERT INTO tasks (title, user_id) VALUES ($1, $2) RETURNING *",
    [title, userId]
  );
  console.log(`post tasks: ${result.rows}`);
  return result.rows[0];
};

// Delete task
export const deleteTaskDB = async (id: number, userId: number) => {
  await pool.query(
    "DELETE FROM tasks WHERE id = $1 AND user_id = $2",
    [id, userId]
  );
};