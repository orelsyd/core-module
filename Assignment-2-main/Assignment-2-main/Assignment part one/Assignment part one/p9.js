const path = require("node:path");

function join2(p1, p2) {
  return path.join(p1, p2);
}

console.log(join2("/folder1", "folder2/file.txt"));
