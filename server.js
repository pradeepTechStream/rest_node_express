// server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const bookRoutes = require('./routes/books');
const setupSwagger = require('./swagger'); // 👈 import swagger config


const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/books', bookRoutes);
setupSwagger(app);


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📘 Swagger docs at http://localhost:${PORT}/api-docs`);
});
