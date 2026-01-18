const os = require("os");

const total = os.totalmem();
const free = os.freemem();

const usedPercent = ((total - free) / total * 100).toFixed(2);

console.log(`RAM bandligi: ${usedPercent}%`);
