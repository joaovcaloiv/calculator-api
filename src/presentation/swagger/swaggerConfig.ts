import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Calculator API",
      version: "1.0.0",
      description:
        "A Calculator API built with DDD + Clean Architecture + Hexagonal Architecture",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Development server",
      },
    ],
    components: {
      schemas: {
        OperationRequest: {
          type: "object",
          required: ["a", "b"],
          properties: {
            a: {
              type: "number",
              description: "First operand",
              example: 10,
            },
            b: {
              type: "number",
              description: "Second operand",
              example: 5,
            },
          },
        },
        OperationResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "success",
            },
            data: {
              type: "object",
              properties: {
                operation: {
                  type: "string",
                  example: "sum",
                },
                a: {
                  type: "number",
                  example: 10,
                },
                b: {
                  type: "number",
                  example: 5,
                },
                result: {
                  type: "number",
                  example: 15,
                },
              },
            },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "error",
            },
            code: {
              type: "string",
              example: "VALIDATION_ERROR",
            },
            message: {
              type: "string",
              example: "Invalid request body",
            },
          },
        },
      },
    },
  },
  apis: ["./src/presentation/routes/*.ts"],
};

export const swaggerSpec = swaggerJsdoc(options);
