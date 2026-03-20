// Handles:

// Add task

// Get tasks

// Delete task

import { Request, Response } from "express";
import {
  getAllTasks,
  createTaskDB,
  deleteTaskDB,
} from "../models/taskModel";
import { getIO } from "../config/socket";



// GET
export const getTasks = async (req: Request, res: Response) => {
  const userId = (req as any).user.userId;

  const tasks = await getAllTasks(userId);

  
  res.json(tasks);
};

// POST
export const createTask = async (req: Request, res: Response) => {
  const { title } = req.body;
  const userId = (req as any).user.userId;
  

  if (!title) {
    return res.status(400).json({ message: "Title required" });
  }

  try {
    const task = await createTaskDB(title,userId);
    getIO().emit("taskCreated", task);
    res.status(201).json(task);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating task" });
  }
  
};

// DELETE
export const deleteTask = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const userId = (req as any).user.userId;

  await deleteTaskDB(id,userId);

  getIO().emit("taskDeleted", id);

  res.json({ message: "Deleted successfully" });
};

// USING ARRAY METHOD
// let tasks: any[] = [];
// let idCounter = 1;

// // GET /tasks
// export const getTasks = (req: Request, res: Response) => {
//   res.json(tasks);
// };

// // POST /tasks
// export const createTask = (req: Request, res: Response) => {
//   const { title } = req.body;
//   console.log(title);

//   if (!title){
//     return res.status(400).json({message: "Title is required"});
//   }

//   const newTask = {
//     id: idCounter++,
//     title,
//     completed: false,
//   };

//   tasks.push(newTask);

//   res.status(201).json(newTask);
// };

// // DELETE /tasks/:id
// export const deleteTask = (req: Request, res: Response) => {
//   const id = Number(req.params.id);

//   const initialLength = tasks.length;
// //   return the elements of the array except the matching one
//   tasks = tasks.filter(task => task.id !== id);

//   if(tasks.length === initialLength){
//     return res.status(404).json({message : "Task not found"});
//   }

//   res.json({ message: "Task deleted" });
// };