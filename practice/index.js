const http = require("http");
const url = require("url");
const fs = require("fs");

const server = http.createServer((req, res) => {
  const path = req.url;

  if (path === "/" || path === "/home") {
    res.writeHead(200, { "Content-type": "text/html" });
    res.end("<h1>This is Home</h1>");
  } else if (path === "/name") {
    res.writeHead(200, { "Content-type": "text/html" });
    const intoPage = fs.readFileSync("./home.html", "utf-8");
    res.end(intoPage);
  } else if (path === "/overview") {
    res.writeHead(200, { "Content-type": "text/html" });
    res.end("<h1>This is Overview page</h1>");
  } else {
    res.writeHead(404, { "Content-type": "text/html" });
    res.end("<h1>404 Page Not Found</h1>");
  }
});

server.listen(8000, () => {
  console.log("server listening on port 8000");
});
