// src/routes/convert.js

const express = require("express");
const { validateInput } = require("../middleware/validate");
const { banglaToSyloti, sylotiToBangla, phoneticToSyloti } = require("../converters/sylotiConverter");

const router = express.Router();

// Convert Bangla to Syloti Nagri
router.post("/bangla-to-syloti", validateInput, (req, res) => {
  try {
    const { text } = req.body;
    const convertedText = banglaToSyloti(text);
    res.json({ convertedText });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// Convert Syloti Nagri to Bangla
router.post("/syloti-to-bangla", validateInput, (req, res) => {
  try {
    const { text } = req.body;
    const convertedText = sylotiToBangla(text);
    res.json({ convertedText });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// Convert Phonetic (Banglish) to Syloti Nagri
router.post("/phonetic-to-syloti", validateInput, (req, res) => {
  try {
    const { text } = req.body;
    const convertedText = phoneticToSyloti(text);
    res.json({ convertedText });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
