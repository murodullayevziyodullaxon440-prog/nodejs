const fs = require("fs");

fs.mkdirSync("projects/frontend", { recursive: true });
fs.mkdirSync("projects/backend", { recursive: true });
fs.mkdirSync("projects/database", { recursive: true });

console.log("Papkalar yaratildi");
