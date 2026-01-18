const os = require("os");

const models = os.cpus().map(cpu => cpu.model);

console.log(models);
