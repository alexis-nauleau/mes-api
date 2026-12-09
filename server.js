const express = require("express");

// Outil intégré à Node pour lancer une commande du système
const { exec } = require("child_process");

const app = express();
const PORT = 3000;
const URL = `http://localhost:${PORT}`;

const monuments = [
    { id: 1, nom: "Halles de Crémieu", siecle: 15 },
    { id: 2, nom: "Château delphinal", siecle: 12 },
    { id: 3, nom: "Porte de la Loi", siecle: 14 },
];

app.get("/", (req, res) => {
    res.send("Bonjour, mon API fonctionne !");
});

app.get("/monuments", (req, res) => {
    res.json(monuments);
});
// :id est une variable : /monuments/1, /monuments/2, /monuments/42...
app.get("/monuments/:id", (req, res) => {

    // On récupère la valeur tapée dans l'adresse.
    const id = Number(req.params.id);

    // On cherche le monument qui a cet id
    const monument = monuments.find(m => m.id === id);

    if (!monument) {
        return res.status(404).json({ erreur: "Monument introuvable" });
    }

    res.json(monument);
});

app.listen(PORT, () => {
    console.log("Serveur lancé sur " + URL);

    const commande =
        process.platform === "win32" ? `start "" "${URL}/monuments"` :  // Windows
            process.platform === "darwin" ? `open "${URL}/monuments"` :      // Mac
                `xdg-open "${URL}/monuments"`;   // Linux

    exec(commande);
});