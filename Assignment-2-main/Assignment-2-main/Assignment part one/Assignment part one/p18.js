const fs = require("node:fs");

function readChunks(fp) {
  const rs = fs.createReadStream(fp, {
    encoding: "utf8",
    highWaterMark: 1024,
  });

  rs.on("data", (ch) => {
    console.log("Received chunk:", ch);
  });

  rs.on("end", () => {
    console.log("Reading completed");
  });

  rs.on("error", (e) => {
    console.log("Reading failed:", e.message);
  });
}

readChunks("./big.txt");
