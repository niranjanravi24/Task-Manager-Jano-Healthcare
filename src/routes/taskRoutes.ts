// GET /tasks
// POST /tasks
// DELETE /tasks/:id
import express from "express";
import {getTasks,createTask,deleteTask} from "../controllers/taskController";
import { authenticate } from "../middleware/authMiddleware";


const router = express.Router();

// GET all tasks
// router.get("/", getTasks);
router.get("/", authenticate, getTasks);
// Create a new task
// router.post("/", createTask);
router.post("/", authenticate, createTask);

// Delete a task
// router.delete("/:id", deleteTask);
router.delete("/:id", authenticate, deleteTask);

export default router;