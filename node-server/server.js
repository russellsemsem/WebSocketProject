const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080 });

// Log that the server is running
console.log('WebSocket server is running on ws://localhost:8080');

// 2. Handle a new connection event
wss.on('connection', function connection(ws) {
  console.log('A new client connected!');

  // Log the current number of connected clients
  console.log(`Current clients connected: ${wss.clients.size}`);

  // 3. Handle incoming messages from the client
  ws.on('message', function incoming(message) {
    // Convert the received message (which is a Buffer) to a string
    const messageString = message.toString();
    console.log(`Received message: ${messageString}`);

    // 4. Broadcast the message to all clients
    // Use the wss.clients Set to iterate over all connected clients
    wss.clients.forEach(function each(client) {
      // Check if the client is still connected (OPEN readyState)
      // and is not the sender (optional, but good practice for chat)
      if (client.readyState === WebSocket.OPEN) {
        client.send(messageString);
      }
    });
  });

  // 5. Handle a client closing the connection
  ws.on('close', () => {
    console.log('A client disconnected.');
    console.log(`Current clients connected: ${wss.clients.size}`);
  });

  // Send a welcome message to the new client
  ws.send('Welcome to the chat server!');
});