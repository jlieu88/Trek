import { Application } from "express";
import { Server } from "socket.io";
import http from "http";

export default function addSocketIo(origApp: Application) {
  const server = http.createServer(origApp);
  const io = new Server(server, {
    path: '/socket.io',
    cors: {
      origin: '*', // Adjust according to your needs
      methods: ["GET", "POST"]
    }
  });

  const tripCollabPath = '/tripItemCollaboration';

  let itemList = ['A', 'B', 'C', 'D', 'E'];

  io.of(tripCollabPath).on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    // Send the current item list to the client
    socket.emit('initialList', itemList);

    // Handle adding a new item
    socket.on('addItem', (item) => {
      itemList.push(item);
      io.of(tripCollabPath).emit('updateList', itemList); // Broadcast the updated list
    });


    socket.on('moveItem', ({ fromIndex, toIndex }) => {
      if (fromIndex >= 0 && toIndex >= 0 && fromIndex < itemList.length && toIndex < itemList.length) {
        const item = itemList.splice(fromIndex, 1)[0];
        itemList.splice(toIndex, 0, item);
        io.of(tripCollabPath).emit('updateList', itemList); // Broadcast the updated list
      }
    });

    // Handle custom events
    socket.on('customEvent', (data) => {
      console.log('Received data:', data);
    });

    // Notify clients about the connection
    socket.emit('connected', { message: 'Welcome to the custom WebSocket path!' });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });

  return server;
}
