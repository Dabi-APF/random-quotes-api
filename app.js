const express = require("express");
const app = express();
const PORT = 4000;

app.use(express.json());

let quotes = [
  "Cree en ti mismo.",
  "Nunca te rindas.",
  "El esfuerzo de hoy es el éxito de mañana."
];

// Todas las frases
app.get("/random/quotes", (req, res) => res.json(quotes));

// Una aleatoria
app.get("/random/quotes/random", (req, res) => {
  const random = quotes[Math.floor(Math.random() * quotes.length)];
  res.json(random);
});

// Agregar nueva
app.post("/random/quotes", (req, res) => {
  const newQuote = req.body.quote;
  if (!newQuote) return res.status(400).send("Falta la frase");
  quotes.push(newQuote);
  res.json({ message: "Frase agregada", quotes });
});

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
