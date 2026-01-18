const fs = require("fs");

if (!fs.existsSync("config.json")) {
  fs.writeFileSync(
    "config.json",
    JSON.stringify({ port: 3000, debug: true }, null, 2)
  );
  console.log("config.json yaratildi");
}
