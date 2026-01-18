const path = require("path");

const dirtyPath = "users//jakhongir///desktop/project//index.js";

const cleanPath = path.normalize(dirtyPath);

console.log(cleanPath);
