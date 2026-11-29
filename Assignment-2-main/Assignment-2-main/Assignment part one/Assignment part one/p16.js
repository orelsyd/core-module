const fs = require("node:fs");

function chkEx(tp) {
  return fs.existsSync(tp);
}

console.log(chkEx("./notes.txt"));
