// backend/utils/excelParser.js
const XLSX = require('xlsx');

function parseExcel(filePath) {
  return new Promise((resolve, reject) => {
    try {
      const workbook = XLSX.readFile(filePath);
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(sheet);
      resolve(json);
    } catch (error) {
      reject(error);
    }
  });
}

module.exports = { parseExcel };
