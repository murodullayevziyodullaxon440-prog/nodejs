const fs = require("fs");

fs.rmdir("temp", e =>
  console.log(e ? "Papka bo'sh emas yoki topilmadi" : "temp papkasi o'chirildi")
);
