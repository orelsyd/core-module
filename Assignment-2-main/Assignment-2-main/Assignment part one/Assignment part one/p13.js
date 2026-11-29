const EE = require("node:events");

const em = new EE();

em.on("login", (user) => {
  console.log(`User logged in: ${user}`);
});

em.emit("login", "Ahmed");
