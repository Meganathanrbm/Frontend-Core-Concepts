const express = require("express");
const { createServer } = require("node:http");
const { Server } = require("socket.io");
const { join } = require('node:path');

const app = express();
const server = createServer(app);
const io = new Server(server);

app.get("/", (req, res) => {
  res.sendFile(join(__dirname + "/index.html"));
});

io.on("connection", (socket) => {
  console.log("Connection Established");
  socket.on("message", (message) => {
    console.log("message received - ", message);
    io.emit("message", message);
  });
  socket.on("disconnect", () => {
    console.log("User disconnected!");
  });
});

const port = 3000;
server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
