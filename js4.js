const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("O'chiriladigan fayl nomini kiriting: ", (fileName) => {
  fs.unlink(fileName, (err) => {
    if (err) {
      console.log("Xatolik: fayl topilmadi");
    } else {
      console.log("Fayl muvaffaqiyatli o'chirildi");
    }
    rl.close();
  });
});
