// // Checks JWT token

// // Verifies user is logged in

// // Protects routes

// import { Server } from "socket.io";

// let io: Server;

// export const setIO = (newIO: Server) => {
//   io = newIO;
// };

// export const getIO = () => {
//   if (!io) {
//     throw new Error("Socket not initialized");
//   }
//   return io;
// };