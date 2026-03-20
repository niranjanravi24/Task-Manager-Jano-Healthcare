import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import http from "http";
import { Server } from "socket.io";
import { setIO } from "./config/socket"; // 👈 ADD THIS

const server = http.createServer(app);

const port = 3000;

// create socket server
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// store io globally
setIO(io); // 👈 IMPORTANT

// listen for connections
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
});

// ❗ use server.listen (NOT app.listen)
server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});