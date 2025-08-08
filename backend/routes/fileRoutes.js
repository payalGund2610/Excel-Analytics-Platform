// backend/routes/fileRoutes.js
const express = require("express");
const multer = require("multer");
const xlsx = require("xlsx");
const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/upload", upload.single("excel"), (req, res) => {
  try {
    const workbook = xlsx.read(req.file.buffer, { type: "buffer" });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const jsonData = xlsx.utils.sheet_to_json(worksheet);

    res.json({ data: jsonData });
  } catch (err) {
    res.status(500).json({ error: "Error processing file" });
  }
});

module.exports = router;
