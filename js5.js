const fs = require("fs");

fs.rename("draft.txt", "final.txt", e =>
  console.log(e ? "Xatolik yuz berdi" : "Fayl nomi o'zgartirildi")
);
