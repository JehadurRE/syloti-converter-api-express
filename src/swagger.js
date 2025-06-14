// src/swagger.js

const swaggerUi = require("swagger-ui-express");

const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Syloti Nagri Converter API",
    version: "2.0.0",
    description: "API for converting text between Bangla, Syloti Nagri, and phonetic scripts.",
    contact: {
      name: "JehadurRE",
      url: "https://github.com/JehadurRE",
      email: "contact@jehadurre.icu",
    },
  },
  servers: [
    { url: "http://localhost:3000", description: "Local server" },
    { url: "http://nagri.jehadurre.icu", description: "Production Server" },
    { url: "https://syloti-converter-api-express.vercel.app", description: "Vercel Hosted API" },
    { url: "/api", description: "Relative API base" },
  ],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: "http",
        scheme: "bearer",
      },
    },
  },
  security: [{ BearerAuth: [] }],
  paths: {
    "/api/convert/bangla-to-syloti": {
      post: {
        summary: "Convert Bangla to Syloti Nagri",
        security: [{ BearerAuth: [] }],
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
            headers: {
              "X-RateLimit-Limit": { schema: { type: "integer" } },
              "X-RateLimit-Remaining": { schema: { type: "integer" } },
            },
          },
          400: { description: "Invalid input" },
          401: { description: "Unauthorized" },
          429: { description: "Rate limit exceeded" },
          500: { description: "Internal server error" },
        },
      },
      get: {
        summary: "Convert Bangla to Syloti Nagri (short text only)",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "text",
            in: "query",
            required: true,
            schema: { type: "string" },
            description: "Text to convert (max 500 characters)",
          },
        ],
        responses: {
          200: {
            description: "Successful conversion",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { convertedText: { type: "string" } },
                },
              },
            },
            headers: {
              "X-RateLimit-Limit": { schema: { type: "integer" } },
              "X-RateLimit-Remaining": { schema: { type: "integer" } },
            },
          },
          400: { description: "Invalid input" },
          401: { description: "Unauthorized" },
          429: { description: "Rate limit exceeded" },
          500: { description: "Server error" },
        },
      },
    },

    "/api/convert/syloti-to-bangla": {
      post: {
        summary: "Convert Syloti Nagri to Bangla",
        security: [{ BearerAuth: [] }],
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
            headers: {
              "X-RateLimit-Limit": { schema: { type: "integer" } },
              "X-RateLimit-Remaining": { schema: { type: "integer" } },
            },
          },
          400: { description: "Invalid input" },
          401: { description: "Unauthorized" },
          429: { description: "Rate limit exceeded" },
          500: { description: "Internal server error" },
        },
      },
      get: {
        summary: "Convert Syloti Nagri to Bangla (short text only)",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "text",
            in: "query",
            required: true,
            schema: { type: "string" },
            description: "Text to convert (max 500 characters)",
          },
        ],
        responses: {
          200: {
            description: "Successful conversion",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { convertedText: { type: "string" } },
                },
              },
            },
            headers: {
              "X-RateLimit-Limit": { schema: { type: "integer" } },
              "X-RateLimit-Remaining": { schema: { type: "integer" } },
            },
          },
          400: { description: "Invalid input" },
          401: { description: "Unauthorized" },
          429: { description: "Rate limit exceeded" },
          500: { description: "Server error" },
        },
      },
    },

    "/api/convert/phonetic-to-syloti": {
      post: {
        summary: "Convert Phonetic (Banglish) to Syloti Nagri",
        security: [{ BearerAuth: [] }],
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
            headers: {
              "X-RateLimit-Limit": { schema: { type: "integer" } },
              "X-RateLimit-Remaining": { schema: { type: "integer" } },
            },
          },
          400: { description: "Invalid input" },
          401: { description: "Unauthorized" },
          429: { description: "Rate limit exceeded" },
          500: { description: "Internal server error" },
        },
      },
      get: {
        summary: "Convert Phonetic to Syloti Nagri (short text only)",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "text",
            in: "query",
            required: true,
            schema: { type: "string" },
            description: "Text to convert (max 500 characters)",
          },
        ],
        responses: {
          200: {
            description: "Successful conversion",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { convertedText: { type: "string" } },
                },
              },
            },
            headers: {
              "X-RateLimit-Limit": { schema: { type: "integer" } },
              "X-RateLimit-Remaining": { schema: { type: "integer" } },
            },
          },
          400: { description: "Invalid input" },
          401: { description: "Unauthorized" },
          429: { description: "Rate limit exceeded" },
          500: { description: "Server error" },
        },
      },
    },


    "/admin/tokens": {
      post: {
        summary: "Create a new API token (Admin only)",
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  token: { type: "string", description: "The new token to create" },
                  is_demo: { type: "boolean", description: "Whether the token is for demo use" },
                  rate_limit: { type: "integer", description: "Rate limit for demo token (requests per hour)" },
                },
                required: ["token"],
              },
            },
          },
        },
        responses: {
          200: {
            description: "Token created successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string" },
                    token_id: { type: "string" },
                  },
                },
              },
            },
          },
          400: { description: "Invalid input" },
          401: { description: "Unauthorized" },
          403: { description: "Forbidden: Admin access required" },
          500: { description: "Server error" },
        },
      },
    }
  },
};

module.exports = { swaggerUi, swaggerDocument };
