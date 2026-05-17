const express = require('express');
const app = express();
app.use(express.json());

// BUG: CORS incompleto — não trata requisições preflight (OPTIONS)
// Requisições com Content-Type: application/json são "non-simple"
// e exigem preflight que retorne os headers corretos
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', 'https://app.example.com');
  next();
  // Falta: tratar OPTIONS, adicionar Allow-Methods e Allow-Headers
});

app.get('/api/data', (req, res) => {
  res.json({ items: [1, 2, 3] });
});

app.post('/api/data', (req, res) => {
  res.status(201).json({ created: true });
});

app.listen(3000);
