const http = require("http");

const server = http.createServer((req, res) => {
  console.log("Methode:", req.method);
  console.log("Path URL:", req.url);
  console.log("Headers:", req.headers);
  res.end("the server is running");
});
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`server is running on port http://localhost:${PORT}`);
});
