const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware pour parser le JSON envoyé par le client
app.use(express.json());

// Servir les fichiers statiques (HTML, CSS, JS)
app.use(express.static("public"));

// Fonction utilitaire pour lire un JSON
function readJSON(fileName) {
  const filePath = path.join(__dirname, "data", fileName);
  const data = fs.readFileSync(filePath, "utf8");
  return JSON.parse(data);
}

// Fonction utilitaire pour écrire un JSON
function writeJSON(fileName, data) {
  const filePath = path.join(__dirname, "data", fileName);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
}

// --- ROUTES API ---

// Lire les données
app.get("/api/coc", (req, res) => {
  res.json(readJSON("coc.json"));
});

app.get("/api/animeRanking", (req, res) => {
  res.json(readJSON("animeRanking.json"));
});

app.get("/api/animeWatchlist", (req, res) => {
  res.json(readJSON("animeWatchlist.json"));
});

// Ajouter un nouvel élément
app.post("/api/coc", (req, res) => {
  const newAccount = req.body;
  let data = readJSON("coc.json");

  // Vérifier que pseudoAccount est unique
  if (data.some(acc => acc.pseudoAccount === newAccount.pseudoAccount)) {
    return res.status(400).json({ message: "❌ Ce pseudo existe déjà" });
  }

  // Vérifier que toutes les clés principales sont présentes ET non vides
  const requiredFields = [
    "pseudoAccount",
    "hdvMax",
    "actualHdv",
    "mdoMax",
    "actualMdo",
    "email",
    "maxedHdv",
    "maxedMdo"
  ];

  for (const field of requiredFields) {
    if (!(field in newAccount)) {
      return res.status(400).json({ message: `❌ Champ manquant : ${field}` });
    }
    if (newAccount[field] === null || newAccount[field] === undefined || newAccount[field] === "") {
      return res.status(400).json({ message: `❌ Champ '${field}' ne peut pas être vide` });
    }
  }

  // Ajouter au tableau
  data.push(newAccount);

  // Sauvegarder
  writeJSON("coc.json", data);

  res.status(201).json({ message: "✅ Compte ajouté avec succès", data: newAccount });
});

// Modifier un élément par pseudo
app.put("/api/coc/:pseudo", (req, res) => {
  const pseudo = req.params.pseudo;
  const newData = req.body;
  let data = readJSON("coc.json");

  const index = data.findIndex(acc => acc.pseudoAccount === pseudo);
  if (index === -1) {
    return res.status(404).json({ message: "Pseudo introuvable" });
  }

  // Vérification : seulement une clé doit être envoyée
  const keys = Object.keys(newData);
  if (keys.length !== 1) {
    return res.status(400).json({ message: "❌ Une seule colonne peut être modifiée à la fois" });
  }

  const field = keys[0];
  const value = newData[field];

  // Vérifier que la colonne existe bien dans l’objet
  if (!(field in data[index])) {
    return res.status(400).json({ message: `❌ Colonne '${field}' inexistante` });
  }

  // Cas particulier : modification du pseudoAccount → vérifier unicité
  if (field === "pseudoAccount") {
    if (data.some(acc => acc.pseudoAccount === value)) {
      return res.status(400).json({ message: `❌ Le pseudo '${value}' existe déjà` });
    }
  }

  // Modification
  data[index][field] = value;
  writeJSON("coc.json", data);

  res.json({ message: `✅ ${field} modifié pour ${pseudo}`, data: data[index] });
});

// Supprimer un élément par pseudo
app.delete("/api/coc/:pseudo", (req, res) => {
  const pseudo = req.params.pseudo;
  let data = readJSON("coc.json");

  const index = data.findIndex(acc => acc.pseudoAccount === pseudo);
  if (index === -1) {
    return res.status(404).json({ message: "Pseudo introuvable" });
  }

  data.splice(index, 1);
  writeJSON("coc.json", data);

  res.json({ message: `✅ Compte ${pseudo} supprimé`, data });
});

// --- ROUTES HTML ---
app.get("/coc", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "coc.html"));
});

app.get("/animeRanking", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "animeRanking.html"));
});

app.get("/animeWatchlist", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "animeWatchlist.html"));
});

// --- LANCEMENT SERVEUR ---
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});
