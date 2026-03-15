// index.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send({
    message: 'Hello from the AWS CI/CD Pipeline!',
    version: '1.0.0',
    status: 'Success'
  });
});

// Health check endpoint for AWS ECS
app.get('/health', (req, res) => {
  res.status(200).send('Healthy');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});