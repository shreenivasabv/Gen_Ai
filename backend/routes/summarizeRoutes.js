const express = require("express");
const multer = require("multer");
const { summarizePDF } = require("../controllers/summarizeController");

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post("/pdf", upload.single("file"), summarizePDF);

module.exports = router;