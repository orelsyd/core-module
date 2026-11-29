const path = require("node:path");

function isAbs(fp) {
  return path.isAbsolute(fp);
}

console.log(isAbs("/home/user/file.txt"));
