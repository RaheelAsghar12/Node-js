const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello Raheel! Your Node.js server is running successfully ");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});

const server2 = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello Raheel! Your Node.js server is running successfully and  ");
});

server2.listen(4000, () => {
  console.log("Server running at http://localhost:4000/");
});
