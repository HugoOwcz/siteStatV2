# siteStatV2

Ce projet est un site web développé avec **Node.js**, **Express**.
Il permet de gérer plusieurs fonctionnalités, dont :  
- 📊 Gestion de comptes Clash of Clans  
- 🎥 Gestion d'une watchlist d'animes  
- ⭐ Classement des animes préférés  

---

## 📂 Structure du projet

- `server.js` : serveur Node.js avec API REST  
- `public/` : fichiers statiques (HTML, CSS, JS)  
- `data/` : dossier contenant les fichiers JSON servant de base de données locale  

---

## ⚙️ Installation

### 1. Cloner le dépôt
```powershell
git clone https://github.com/HugoOwcz/siteStatV2
cd <ton-repo>
```

### 2. Installer les dépendances
```powershell
npm install
```

### 3. Crée le dossier "data"
A la racine du dossier crée le dossier data qui contiendra les fichiers Json

Dans le dossier data tu auras besoin de crée des fichiers Json suivant pour correctement utiliser le site :
- coc.json
- animeRanking.json
- animeWatchlist.json

## 📜 Scripts PowerShell

### ⚠️ Important : personnalisation nécessaire

Avant d’utiliser start-server.ps1, il faut modifier la localisation du projet dans le script.
Ouvre le fichier et ajuste la ligne contenant Set-Location afin qu’elle pointe vers le répertoire où ton projet est installé. Exemple :

```powershell
Set-Location "C:\Users\...\siteStatV2"
```

met le chemin vers l'endroit ou tu as clone le répertoire

### 🖥️ Créer un raccourci sur le bureau

Pour lancer ton serveur encore plus facilement, tu peux créer un raccourci sur ton bureau :

Fais un clic droit sur le fichier start-server.ps1

Clique sur Envoyer vers > Bureau (créer un raccourci)

Un raccourci apparaîtra sur ton bureau.

👉 Tu peux aussi renommer le raccourci, par exemple en Lancer mon site.
👉 Ensuite, un double-clic sur ce raccourci lancera directement ton serveur.

Astuce : si Windows ouvre le script dans un éditeur au lieu de l’exécuter, modifie le raccourci :

Clic droit → Propriétés

Dans Cible, mets :

 ```powershell
 powershell.exe -ExecutionPolicy Bypass -File "C:\chemin\vers\ton\start-server.ps1"
```