// server.js
const jsonServer = require("json-server");
const cors = require("cors");

const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

server.use(cors());              // allow your Netlify site to call this API
server.use(jsonServer.bodyParser);
server.use(middlewares);

// Use the port Render gives you OR 3000 locally
const PORT = process.env.PORT || 3000;

server.use("/api", router);      // your routes = /api/items, /api/items/:id etc.

server.listen(PORT, () => {
  console.log(`JSON Server is running on port ${PORT}`);
});
