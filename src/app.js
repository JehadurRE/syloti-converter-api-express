// src/app.js

const express = require("express");
const cors = require("cors");
const convertRoutes = require("./routes/convert");
const { swaggerUi, swaggerDocument } = require("./swagger");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/convert", convertRoutes);
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Root endpoint
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Syloti Nagri Converter API" , author: "JehadurRE", version: "2.0.0" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API documentation available at http://localhost:${PORT}/api/docs`);
});

module.exports = app;