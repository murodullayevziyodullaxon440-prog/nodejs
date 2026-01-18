const fs = require("fs/promises");
const readline = require("readline");

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.question("Bugungi yozuvni kiriting: ", async (text) => {
  const date = new Date().toLocaleDateString();
  await fs.appendFile("diary.txt", `${date} - ${text}\n`);
  console.log("Yozuv saqlandi");
  rl.close();
});
