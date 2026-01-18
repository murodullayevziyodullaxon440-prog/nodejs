const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ismingizni kiriting: ", (name) => {
  rl.question("Yoshingizni kiriting: ", (age) => {
    fs.writeFileSync("user_info.txt", `Ism: ${name}\nYosh: ${age}`);
    console.log("Ma'lumot saqlandi");
    rl.close();
  });
});

