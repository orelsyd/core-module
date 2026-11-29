const os = require("node:os");

function sysInfo() {
  return { Platform: os.platform(), Arch: os.arch() };
}

console.log(sysInfo());