const fs = require("node:fs");
const path = require("node:path");

function writeAsync(fp, cont) {
  const dest = path.resolve(fp);
  fs.writeFile(dest, cont, { flag: "a" }, (e) => {
    e ? console.log(e) : console.log("done");
  });
}

writeAsync("./async.txt", "Async save");
