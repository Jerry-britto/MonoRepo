import express from 'express';

const app = express();
const port = 4000;

app.get('/', (_req, res) => {
  res.send('Welcome to the API!');
});

app.get('/chaicode', (req, res) => {
  res.json({ message: 'Hello from the API!' });
});

app.listen(port, () => {
  console.log(`API server is running at http://localhost:${port}`);
});