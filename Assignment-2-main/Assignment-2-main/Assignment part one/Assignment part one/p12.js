const EE = require("node:events");

const em = new EE();

em.on("start", () => {
  console.log("Welcome event triggered!");
});

em.emit("start");
