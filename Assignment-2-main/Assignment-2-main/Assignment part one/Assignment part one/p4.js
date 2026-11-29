const path = require("node:path");

function getEx(fp) {
  return path.extname(fp);
}

console.log(getEx("/docs/readme.md"));
