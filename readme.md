# mes-api

Projet d'apprentissage : créer ma propre API, étape par étape, avec Node.js et Express.

L'API expose une liste de monuments de Crémieu (données d'exemple) et permet de les lire, créer, modifier et supprimer (CRUD).

## Prérequis

- [Node.js](https://nodejs.org/) version 18 ou plus récente

## Installation

```bash
git clone https://github.com/alexis-nauleau/mes-api.git
cd mes-api
npm install
```

## Lancement

```bash
node --watch server.js
```

Le serveur démarre sur http://localhost:3000 et redémarre automatiquement à chaque modification du code.

| Adresse | Contenu |
|---|---|
| http://localhost:3000 | Page d'accueil |
| http://localhost:3000/api.html | Interface graphique de gestion des monuments |
| http://localhost:3000/monuments | Données brutes en JSON |

## Routes de l'API

| Verbe | Route | Action | Codes de réponse |
|---|---|---|---|
| `GET` | `/monuments` | Lister les monuments | 200 |
| `GET` | `/monuments?siecle=14` | Filtrer par siècle | 200 |
| `GET` | `/monuments/:id` | Lire un monument | 200, 404 |
| `POST` | `/monuments` | Créer un monument | 201, 400 |
| `PUT` | `/monuments/:id` | Modifier un monument | 200, 404 |
| `DELETE` | `/monuments/:id` | Supprimer un monument | 204, 404 |

### Format d'un monument

```json
{
  "id": 1,
  "nom": "Halles de Crémieu",
  "siecle": 15
}
```

### Exemples (console du navigateur, sur localhost:3000)

**Créer**
```js
fetch("/monuments", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ nom: "Couvent des Augustins", siecle: 14 })
}).then(r => r.json()).then(console.log);
```

**Modifier**
```js
fetch("/monuments/3", {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ siecle: 13 })
}).then(r => r.json()).then(console.log);
```

**Supprimer**
```js
fetch("/monuments/2", { method: "DELETE" }).then(r => console.log(r.status));
```

## Structure du projet

```
mes-api/
├── public/
│   └── api.html      # Client : interface graphique qui appelle l'API
├── server.js         # Serveur Express et routes de l'API
├── package.json
└── .gitignore
```

## Limites actuelles

- **Données en mémoire** : elles sont réinitialisées à chaque redémarrage du serveur.
- **Aucune protection** : n'importe qui peut créer, modifier ou supprimer des monuments.
- **Pas de CORS** : l'API ne peut être appelée que depuis sa propre adresse.
- **Données d'exemple** : les monuments et leurs siècles servent à l'exercice et ne sont pas vérifiés.

Ne pas mettre en ligne en l'état.

## Feuille de route

- [x] Serveur Express
- [x] Route JSON `GET /monuments`
- [x] Lecture d'un élément `GET /monuments/:id`
- [x] Filtre `?siecle=`
- [x] Création `POST`
- [x] Modification `PUT`
- [x] Suppression `DELETE`
- [x] Interface graphique du CRUD
- [ ] Protection par clé API
- [ ] CORS
- [ ] Sauvegarde des données dans un fichier
- [ ] Version GraphQL
- [ ] Version WebSocket (temps réel)
- [ ] Mise en ligne