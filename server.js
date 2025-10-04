const http = require("http");
const url = require("url");
const { handleRoute } = require("./routes");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  try {
    handleRoute(req, res);
  } catch (err) {
    console.error("Server error:", err);
    res.writeHead(500, {
      "Content-Type": "text/html; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    });
    res.end("<h1>500 Server Error</h1>");
  }
});

server.listen(PORT, () => {
  console.log(` Server is running on http://localhost:${PORT}`);
});
