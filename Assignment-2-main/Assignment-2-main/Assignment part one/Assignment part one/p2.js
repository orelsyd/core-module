const path = require("node:path");

function getFName(fp) {
  return path.basename(fp);
}

console.log(getFName("/user/files/report.pdf"));
