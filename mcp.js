const express = require('express');
const app = express();
const port = 3001;

app.use(express.json());

app.get('/weather', (req, res) => {
  const { city } = req.query;
  res.json({ city, temperature: '23°C', status: 'sunny' });
});

app.get('/openapi.yaml', (req, res) => {
  res.sendFile(__dirname + '/openapi.yaml');
});

app.listen(port, () => {
  console.log(`MCP Server listening at http://152.67.218.185:${port}`);
});
