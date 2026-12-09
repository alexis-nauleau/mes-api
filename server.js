const express = require("express");

// Outil intégré à Node pour lancer une commande du système
const { exec } = require("child_process");

const app = express();
const PORT = 3000;
const URL = `http://localhost:${PORT}`;

app.get("/", (req, res) => {
  res.send("Bonjour, mon API fonctionne !");
});

app.listen(PORT, () => {
  console.log("Serveur lancé sur " + URL);

  const commande =
    process.platform === "win32"  ? `start "" "${URL}"` :  // Windows
    process.platform === "darwin" ? `open "${URL}"` :      // Mac
                                    `xdg-open "${URL}"`;   // Linux

  exec(commande);
});