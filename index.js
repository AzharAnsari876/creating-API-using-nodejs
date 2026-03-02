const http = require("http");
let users = [
  { id: 1, name: "John Cena", company: "WWE" },
  { id: 2, name: "Undertaker", company: "Smackdown" },
  { id: 3, name: "Triple H", company: "RAW" },
];

const server = http.createServer((req, res) => {
  const sendJSON = (data, status = 200) => {
    res.writeHead(status, {
      "Content-type": "application/json",
    });
    res.end(JSON.stringify(data));
  };
  if (req.url === "/api/users" && req.method === "GET") {
    sendJSON(users);
  } else if (req.url === "/api/user" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        const newUser = { id: users.length + 1, ...JSON.parse(body) };
        users.push(newUser);
        sendJSON(newUser, 201);
      } catch {
        send.JSON({ error: "Invalid JSON" }, 400);
      }
    });
  } else {
    sendJSON({ error: "Not found" }, 404);
  }
});
server.listen(3000);
