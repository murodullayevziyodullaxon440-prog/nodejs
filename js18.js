const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Fayl nomini kiriting: ", (fileName) => {
  fs.stat(fileName, (err, stats) => {
    if (err) {
      console.log("❌ Fayl topilmadi yoki xatolik yuz berdi");
    } else {
      console.log(" Fayl mavjud");
      console.log(" Hajmi:", stats.size, "bayt");
      console.log(" Yaratilgan sana:", stats.birthtime);
    }
    rl.close();
  });
});

