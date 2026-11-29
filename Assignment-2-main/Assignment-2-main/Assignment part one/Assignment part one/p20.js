const fs = require("node:fs");
const zlib = require("node:zlib");

function compress(src, dest) {
  const rs = fs.createReadStream(src);
  const ws = fs.createWriteStream(dest);

rs.pipe(zlib.createGzip()).pipe(ws);

  ws.on("finish", () => {
    console.log("File compressed");
  });

  rs.on("error", (e) => {
 console.log("Error:", e.message);
  });
}

compress("./data.txt", "./data.txt.gz");