const fs = require("node:fs");
const path = require("node:path");

function delFile(fp) {
  fs.unlink(fp, (e) => {
    e
      ? console.log("Error from file", e.message)
      : console.log(`The ${path.basename(fp)} is deleted.`);
  });
}

delFile("/path/to/file.txt");
