const { extractText } = require("../services/pdfService");

exports.summarizePDF = async (req, res) => {

  try {

    if (!req.file) {
      return res.status(400).json({
        error: "No file uploaded"
      });
    }

    //debugging log to check file path
    console.log(req.file);

    const text = await extractText(req.file.path);

    console.log("Extracted text length:", text.length);

    res.json({
      summary: text.substring(0, 500)
    });

  } catch (error) {

    console.error("PDF Processing Error:", error);

    res.status(500).json({
      error: "Error processing PDF"
    });

  }
};