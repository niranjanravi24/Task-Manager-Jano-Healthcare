const { io } = require("socket.io-client");

const socket = io("http://localhost:3000");

socket.on("connect", () => {
  console.log("✅ Connected:", socket.id);
});

socket.on("taskCreated", (data) => {
  console.log("🔥 Task Created:", data);
});

socket.on("taskDeleted", (id) => {
  console.log("🔥 Task Deleted:", id);
});