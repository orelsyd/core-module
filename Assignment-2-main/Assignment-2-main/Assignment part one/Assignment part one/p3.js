const path = require("node:path");

function build(obj) {
  return path.format(obj);
}

console.log(build({ dir: "/folder", name: "app", ext: ".js" }));
