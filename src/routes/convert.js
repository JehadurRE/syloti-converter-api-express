//src/routes/convert.js
const express = require("express");
const router = express.Router();
const { validateInput } = require("../middleware/validate");
const {
  banglaToSyloti,
  sylotiToBangla,
  phoneticToSyloti,
} = require("../converters/sylotiConverter");

// Route for converting Bangla to Syloti Nagri
router
  .route("/bangla-to-syloti")
  .post(validateInput, async (req, res) => {
    try {
      const { text } = req.body;
      const convertedText = banglaToSyloti(text);
      res.json({ convertedText });
    } catch (err) {
      res.status(500).json({ error: "Conversion failed" });
    }
  })
  .get(async (req, res) => {
    try {
      const { text } = req.query;
      if (!text) {
        return res.status(400).json({ error: "Text query parameter is required" });
      }
      if (text.length > 500) {
        return res.status(400).json({ error: "Text too long for GET request. Use POST instead." });
      }
      const convertedText = banglaToSyloti(text);
      res.json({ convertedText });
    } catch (err) {
      res.status(500).json({ error: "Conversion failed" });
    }
  });

// Route for converting Syloti Nagri to Bangla
router
  .route("/syloti-to-bangla")
  .post(validateInput, async (req, res) => {
    try {
      const { text } = req.body;
      const convertedText = sylotiToBangla(text);
      res.json({ convertedText });
    } catch (err) {
      res.status(500).json({ error: "Conversion failed" });
    }
  })
  .get(async (req, res) => {
    try {
      const { text } = req.query;
      if (!text) {
        return res.status(400).json({ error: "Text query parameter is required" });
      }
      if (text.length > 500) {
        return res.status(400).json({ error: "Text too long for GET request. Use POST instead." });
      }
      const convertedText = sylotiToBangla(text);
      res.json({ convertedText });
    } catch (err) {
      res.status(500).json({ error: "Conversion failed" });
    }
  });


// Route for converting phonetic text(Banglish) to Syloti Nagri
router
  .route("/phonetic-to-syloti")
  .post(validateInput, async (req, res) => {
    try {
      const { text } = req.body;
      const convertedText = phoneticToSyloti(text);
      res.json({ convertedText });
    } catch (err) {
      res.status(500).json({ error: "Conversion failed" });
    }
  })
  .get(async (req, res) => {
    try {
      const { text } = req.query;
      if (!text) {
        return res.status(400).json({ error: "Text query parameter is required" });
      }
      if (text.length > 500) {
        return res.status(400).json({ error: "Text too long for GET request. Use POST instead." });
      }
      const convertedText = phoneticToSyloti(text);
      res.json({ convertedText });
    } catch (err) {
      res.status(500).json({ error: "Conversion failed" });
    }
  });

module.exports = router;
