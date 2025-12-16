const express = require('express');
const app = express();
const PORT = 3001;

// Middleware pour lire du JSON
app.use(express.json());

// Route de test
app.get('/', (req, res) => {
  res.send('Bienvenue sur le backend SonicFoot !');
});

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
