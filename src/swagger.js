// src/swagger.js

const swaggerUi = require("swagger-ui-express");
const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Syloti Nagri Converter API",
    version: "2.0.0",
    description: "API for converting text between Bangla, Syloti Nagri, and phonetic scripts",
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Local server",
    },
    {
      url: "http://nagri.jehadurre.icu",
      description: "Syloti Nagri Converter API",
    },
    {
      url: "https://syloti-converter-api-express.vercel.app",
      description: "Local server",
    }
  ],
  paths: {
    "/api/convert/bangla-to-syloti": {
      post: {
        summary: "Convert Bangla to Syloti Nagri",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  text: { type: "string", example: "আমি ভালো নেই" },
                },
                required: ["text"],
              },
            },
          },
        },
        responses: {
          200: {
            description: "Successful conversion",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    convertedText: { type: "string", example: "ꠀꠝꠤ ꠜꠣꠟꠧ ꠘꠦꠁ" },
                  },
                },
              },
            },
          },
          400: { description: "Invalid input" },
          500: { description: "Internal server error" },
        },
      },
    },
    "/api/convert/syloti-to-bangla": {
      post: {
        summary: "Convert Syloti Nagri to Bangla",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  text: { type: "string", example: "ꠀꠝꠤ ꠜꠣꠟꠧ ꠘꠦꠁ" },
                },
                required: ["text"],
              },
            },
          },
        },
        responses: {
          200: {
            description: "Successful conversion",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    convertedText: { type: "string", example: "আমি ভালো নেই" },
                  },
                },
              },
            },
          },
          400: { description: "Invalid input" },
          500: { description: "Internal server error" },
        },
      },
    },
    "/api/convert/phonetic-to-syloti": {
      post: {
        summary: "Convert Phonetic (Banglish) to Syloti Nagri",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  text: { type: "string", example: "ami valo nei" },
                },
                required: ["text"],
              },
            },
          },
        },
        responses: {
          200: {
            description: "Successful conversion",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    convertedText: { type: "string", example: "ꠀꠝꠤ ꠛꠣꠟꠧ ꠘꠦꠁ" },
                  },
                },
              },
            },
          },
          400: { description: "Invalid input" },
          500: { description: "Internal server error" },
        },
      },
    },
  },
};

module.exports = { swaggerUi, swaggerDocument };