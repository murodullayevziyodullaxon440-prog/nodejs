const path = require("path");

function fileInfo(filePath) {
  return {
    fileName: path.basename(filePath),
    name: path.parse(filePath).name,
    ext: path.extname(filePath),
    dir: path.dirname(filePath)
  };
}
console.log(fileInfo("C:/projects/app/index.js"));
