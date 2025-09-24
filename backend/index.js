// backend/index.js
import { Server } from "socket.io";
import http from "http";
import pool from "./database/db.js"

async function getAllMessages() {
  try {
    await pool.query('CREATE TABLE IF NOT EXISTS messages (sent_message TEXT, username TEXT)').command;
    const getAllMessages = (await pool.query('SELECT * FROM messages'))
    return getAllMessages

  } catch (error) {
    return error
  }
}

async function createMessage(text) {
  try {
    const data = await pool.query('INSERT INTO messages (sent_message, username) VALUES ($1, $2) RETURNING *', [text, 'moeyshishi'])
    return data
  } catch (error) {
    throw new Error('Unable to receive messages at this time')
  }
}

// create native HTTP server
const server = http.createServer();

// attach socket.io to the HTTP server
const io = new Server(server, {
  cors: {
    origin: "*", // allow frontend to connect (for dev)
    methods: ["GET", "POST"]
  }
});



io.on("connection", (socket) => {
  console.log("New client connected:", socket.id);
  console.log('fasd')
getAllMessages().then((resolve) => {
  const data = resolve.rows;
  const rowExists = data.length;
  if (rowExists > 0) {
    console.log(data)
    socket.emit('data', {doesDataExist: true, data})
  }
  if (rowExists === 0) {
    socket.emit('data', {doesDataExist: false})
  }
}).catch((reject) => console.log(reject, 'rejection'))

 socket.on("message", (data) => {
    console.log("Message received:", data);
    socket.emit("reply", `Server got your message: ${data}`);
  });



  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });

  socket.on("ChatMessage", ({value}) => {
    createMessage(value).then((resolve) => {
      socket.emit('updateMessage', resolve)
    })
})

  socket.emit('random',{food:'Pizza'},{randomInfo:123})

});



const PORT = 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
