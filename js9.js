const os = require("os");

const nets = os.networkInterfaces();

for (let name in nets) {
  for (let net of nets[name]) {
    if (net.family === "IPv4" && !net.internal) {
      console.log(`${name}: ${net.address}`);
    }
  }
}
