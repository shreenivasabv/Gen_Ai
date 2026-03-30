const pdfParseLib = require("pdf-parse");
const fs = require("fs");

// handle both export styles
const pdfParse = pdfParseLib.default || pdfParseLib;

async function extractText(filePath) {

  const dataBuffer = fs.readFileSync(filePath);

  const data = await pdfParse(dataBuffer);

  return data.text;
}

module.exports = { extractText };