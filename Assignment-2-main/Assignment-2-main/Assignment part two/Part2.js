const fs = require("fs");
const http = require("http");
const path = require("path");

const f = path.join(__dirname, "users.json");

function write(d) {
  fs.writeFileSync(f, JSON.stringify(d), { encoding: "utf-8" });
}

function read() {
  return JSON.parse(fs.readFileSync(f, { encoding: "utf-8", flag: "r" }));
}

const server = http.createServer((req, res) => {
  const { method, url } = req;
const p = url.split("/");
 const id = p[2];

  res.setHeader("Content-Type", "application/json");

  if (p[1] != "user" || p.length > 3) {
   res.statusCode = 404;  
      return res.end(JSON.stringify({ message: "Route not found." }));
  }

  if (method === "GET" && id) {
  const d = read();
 for (let i = 0; i < d.length; i++) {
  if (d[i].id == id) return res.end(JSON.stringify(d[i]));
      }
     res.statusCode = 404;
      return res.end(JSON.stringify({ message: "User not found." }));
  }

  if (method === "DELETE" && id) {
    const d = read();
    const n = [];
  for (let i = 0; i < d.length; i++) {
      if (d[i].id != id) n[n.length] = d[i];
    }
    if (n.length == d.length) {
    res.statusCode = 404;
    return res.end(JSON.stringify({ message: "User ID not found." }));
    }
    write(n);
    return res.end(JSON.stringify({ message: "User deleted successfully." }));
  }

  if (method === "POST" && !id) {
    let b = "";
    req.on("data", (chunk) => {
      b += chunk;
    });
    req.on("end", () => {
      const x = JSON.parse(b);
      const d = read();
      for (let i = 0; i < d.length; i++) {
        if (d[i].email === x.email) {
      res.statusCode = 409;
      return res.end(JSON.stringify({ message: "Email already exists." }));
        }
      }
      let n = 1;
   if (d.length > 0) n = d[d.length - 1].id + 1;
  d[d.length] = { id: n, name: x.name, age: x.age, email: x.email };
  write(d);
  res.statusCode = 201;
      res.end(JSON.stringify({ message: "User added successfully." }));
    });
    return;
  }

  if (method === "GET" && !id) {
    return res.end(JSON.stringify(read()));
  }

  if (method === "PATCH" && id) {
    let b = "";
    req.on("data", (chunk) => {
      b += chunk;
    });
    req.on("end", () => {
      const x = JSON.parse(b);
      const d = read();
      for (let i = 0; i < d.length; i++) {
        if (d[i].id == id) {
         let field = "";
          if (x.name !== undefined) {
      d[i].name = x.name;
            field = "name";
          }
      if (x.age !== undefined) {
      d[i].age = x.age;
            field = "age";
          }
          if (x.email !== undefined) {
            d[i].email = x.email;
            field = "email";
          }
          write(d);
          return res.end(
            JSON.stringify({ message: `User ${field} updated successfully.` })
          );
        }
      }
      res.statusCode = 404;
      res.end(JSON.stringify({ message: "User ID not found." }));
    });
    return;
  }

  res.statusCode = 404;
  res.end(JSON.stringify({ message: "Route not found." }));
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});