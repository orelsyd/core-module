const path = require("node:path");

function resolveAbs(rel) {
  return path.resolve(rel);
}

console.log(resolveAbs("./index.js"));
