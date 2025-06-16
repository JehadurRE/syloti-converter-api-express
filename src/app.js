// src/app.js

const express = require("express");
const cors = require("cors");
const convertRoutes = require("./routes/convert");
const { swaggerUi, swaggerDocument } = require("./swagger");
const path = require("path");
const authMiddleware = require("./middleware/auth");
const adminRoutes = require("./routes/admin");


const app = express();

// Middleware
// Explicit CORS configuration
app.use(cors({
  origin: '*', // or replace '*' with your frontend URL in production
  exposedHeaders: ['x-ratelimit-remaining', 'x-ratelimit-limit', 'x-ratelimit-reset']
}));

app.use(express.json());



// // Serve Swagger UI static files
// app.use("/api/docs", swaggerUi.serve);
// app.use("/api/docs", express.static(path.join(__dirname, "../node_modules/swagger-ui-dist")));


// // Swagger UI route
// app.get("/api/docs", swaggerUi.setup(swaggerDocument));

// Serve Swagger UI static files
app.use("/api/docs/static", express.static(path.join(__dirname, "../node_modules/swagger-ui-dist")));


// Swagger UI route
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Protected Conversion Routes
app.use("/api/convert",authMiddleware, convertRoutes);

// Admin routes
app.use("/api/admin", adminRoutes);

// Root endpoint
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Syloti Nagri Converter API" , author: "JehadurRE", version: "2.0.0" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" , message: err.message , stack: err.stack,author: "JehadurRE", version: "2.0.0" });
});

const PORT = process.env.PORT || 3000;
console.log(`Server is starting on port ${PORT}...`);
// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API documentation available at http://localhost:${PORT}/api/docs`);
});

module.exports = app;



