// src/middleware/validate.js

const validateInput = (req, res, next) => {
  const { text } = req.body;
  if (!text || typeof text !== "string") {
    return res.status(400).json({
      error: "Invalid input: 'text' field is required and must be a string",
    });
  }
  next();
};

module.exports = { validateInput };