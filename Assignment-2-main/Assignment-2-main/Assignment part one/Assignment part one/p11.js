const fs = require("node:fs");

function mkFolder(fPath) {
  fs.mkdirSync(fPath, { recursive: true });
  console.log("Success");
}

mkFolder("./myFolder");
