const express = require("express");
const app = express();

// Permet à Express de lire le JSON envoyé par le client
app.use(express.json());

// (public/api.html sera accessible à l'adresse /api.html)
app.use(express.static("public"));


const PORT = 3000;
const URL = `http://localhost:${PORT}`;

const monuments = [
    { id: 1, nom: "Halles de Crémieu", siecle: 15 },
    { id: 2, nom: "Château delphinal", siecle: 12 },
    { id: 3, nom: "Porte de la Loi", siecle: 14 },
];


let prochainId = 4;

//----------------GET--------------------
app.get("/", (req, res) => {
  res.send(`
    <h1>Bonjour, mon API fonctionne !</h1>
    <p><a href="/api.html">Gérer les monuments</a></p>
    <p><a href="/monuments">Voir le JSON brut</a></p>
  `);
});

app.get("/monuments", (req, res) => {

  // On part de la liste complète
  let resultat = monuments;

  // Si l'adresse contient ?siecle=..., on filtre
  if (req.query.siecle) {
    const siecle = Number(req.query.siecle);
    resultat = resultat.filter(m => m.siecle === siecle);
  }

  res.json(resultat);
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

//----------------POST--------------------
app.post("/monuments", (req, res) => {

  const { nom, siecle } = req.body;


  if (!nom) {
    return res.status(400).json({ erreur: "Le champ 'nom' est obligatoire" });
  }


  const nouveau = {
    id: prochainId,
    nom: nom,
    siecle: Number(siecle),
  };
  prochainId++;

  // On l'ajoute à la liste
  monuments.push(nouveau);

  // 201 = "créé", et on renvoie le monument avec son id
  res.status(201).json(nouveau);
});




//----------------PUT--------------------
app.put("/monuments/:id", (req, res) => {

  // 1. On cherche 
  const id = Number(req.params.id);
  const monument = monuments.find(m => m.id === id);

  if (!monument) {
    return res.status(404).json({ erreur: "Monument introuvable" });
  }

  // 2. On récupère 
  const { nom, siecle } = req.body;

  // 3. On ne modifie 
  if (nom !== undefined) monument.nom = nom;
  if (siecle !== undefined) monument.siecle = Number(siecle);

  // 4. On renvoie 
  res.json(monument);
});

//----------------DELETE--------------------
app.delete("/monuments/:id", (req, res) => {

  const id = Number(req.params.id);

  // findIndex renvoie la POSITION du monument 
  // ou -1 s'il n'est pas trouvé
  const position = monuments.findIndex(m => m.id === id);

  if (position === -1) {
    return res.status(404).json({ erreur: "Monument introuvable" });
  }
  // On retire 1 élément à cette position
  monuments.splice(position, 1);

  res.status(204).end();
});









app.listen(PORT, () => {
    console.log("Serveur lancé sur " + URL);


});