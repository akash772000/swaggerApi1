const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'My API',
    description: 'API Documentation'
  },
  host: 'localhost:3698', // ✅ your API port
  schemes: ['http'],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT"
      }
    }
  }
};

const outputFile = './swagger-output.json';
const routes = ['./app.js']; // main file

swaggerAutogen(outputFile, routes, doc);
