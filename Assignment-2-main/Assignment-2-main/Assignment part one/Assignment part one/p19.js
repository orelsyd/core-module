const fs = require("node:fs");

function copyStr(src, dest) {
  const rs = fs.createReadStream(src);
  const ws = fs.createWriteStream(dest);

  rs.pipe(ws);

  ws.on("finish", () => {
    console.log("File copied using streams");
  });

  rs.on("error", (e) => {
    console.log("Error:", e.message);
  });
}

copyStr("./source.txt", "./dest.txt");
