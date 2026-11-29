const fs = require("node:fs");
const path = require("node:path");

function readCont(fp) {
  const src = path.resolve(fp);
  const data = fs.readFileSync(src, { encoding: "utf-8", flag: "r" });
  console.log(data);
}

readCont("./notes.txt");
