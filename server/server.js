

// Import json-server
const jsonServer = require('json-server');

// Create server instance
const server = jsonServer.create();

// Set default middlewares 
const middleware = jsonServer.defaults();

// Import db.json file
const router = jsonServer.router('server/db.json');

// Define port to run server
const PORT = process.env.PORT || 3001;

// Use middleware
server.use(middleware);

// Use router
server.use(router);

// Start server
server.listen(PORT, () => {
  console.log(` JSON Server started at http://localhost:${PORT}`);
});
