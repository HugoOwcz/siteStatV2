# Aller dans le dossier du projet
Set-Location "C:\Users\Utilisateur\Desktop\siteStatV2"

# Ouvrir la page d'accueil dans le navigateur par défaut
Start-Process "http://localhost:3000/"

# Démarrer le serveur Node.js en arrière-plan
nodemon server.js
