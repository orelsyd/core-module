const path = require("node:path");

function joinSeg(...segments) {
  return path.join(...segments);
}

console.log(joinSeg("src", "components", "App.js"));
