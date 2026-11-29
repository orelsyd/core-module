const path = require("node:path");

function parseNE(fp) {
  const pp = path.parse(fp);
  return { Name: pp.name, Ext: pp.ext };
}

console.log(parseNE("/home/app/main.js"));
