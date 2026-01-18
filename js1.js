const fs = require("fs");

const students = `z
zi
ziy
ziyo
ziyod`;

fs.writeFileSync("students.txt", students);

const clear = fs.readFileSync("students.txt", "utf8");
console.log(clear);
