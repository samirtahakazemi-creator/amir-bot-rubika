
const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (req.url === "/") {
    res.end(JSON.stringify({
      name: "AMIR BOT",
      status: "Server is running"
    }));
    return;
  }

  if (req.url === "/health") {
    res.end(JSON.stringify({
      status: "ok"
    }));
    return;
  }

  res.statusCode = 404;
  res.end(JSON.stringify({
    error: "Not found"
  }));
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("AMIR BOT server started on port " + PORT);
});
