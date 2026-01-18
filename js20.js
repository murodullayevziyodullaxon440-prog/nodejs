const fs = require("fs");
const path = require("path");

const backupDir = path.join(__dirname, "backup");
if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir);

fs.readdirSync(__dirname)
  .filter(file => file.endsWith(".json"))
  .forEach(file => {
    fs.copyFileSync(
      path.join(__dirname, file),
      path.join(backupDir, file)
    );
  });

console.log("Barcha .json fayllar backup qilindi");
