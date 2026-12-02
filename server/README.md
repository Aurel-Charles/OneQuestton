# Serveur — One Button One Question

API Express 5 qui tire les questions, les diffuse en temps réel (Server-Sent Events) et sert la page React compilée.

## Lancer

```bash
npm install
npm run dev     # développement, redémarre à chaque modification
npm start       # production
npm test        # Vitest + SuperTest
```

## Variables d'environnement (`.env`)

Copie `.env.example` en `.env` :

| Variable | Rôle |
|---|---|
| `APP_NAME` | Nom affiché dans les logs et sur `/health` |
| `APP_MESSAGE` | Message renvoyé par `/health` (utilisé par le test) |
| `CORS_ORIGINS` | Dev uniquement : origines autorisées, séparées par des virgules (`http://localhost:5173`). Absente = CORS désactivé (production) |
| `PORT` | Port d'écoute (3000 par défaut) |
| `DATABASE_URL` / `TEST_DATABASE_URL` | Hérités du template Prisma, non utilisés pour l'instant |

## Structure

```
src/
├── app.js                       crée l'app Express (routes, static, 404, erreurs)
├── server.js                    démarre l'écoute sur PORT
├── data/questions.json          la liste des questions (un tableau de chaînes)
├── services/sseService.js       carnet des pages connectées + broadcast()
├── routes/
│   ├── pressRouter.js           GET /press
│   ├── questionRouter.js        GET /question
│   └── eventsRouter.js          GET /events
└── controllers/
    ├── pressController.js       drawQuestion : tire, met à jour currentQuestion, broadcast
    ├── questionController.js    getCurrentQuestion : renvoie la question en cours
    └── eventsController.js      subscribeToEvents : ouvre la connexion SSE
```

Convention : **une route = un router = un contrôleur**. Les routers portent le nom de l'URL, les fonctions décrivent l'action (`draw`, `get`, `subscribe`).

## Ajouter des questions

Édite `src/data/questions.json` (un tableau JSON de chaînes), puis redémarre le serveur.

## Comment fonctionne le temps réel (SSE)

1. La page ouvre `GET /events` : le serveur envoie les en-têtes `text/event-stream`, **ne ferme pas** la réponse et range l'objet `res` dans `sseService`.
2. À chaque `GET /press`, `drawQuestion` appelle `broadcast({ question })`, qui écrit `data: {"question":"..."}\n\n` dans chaque `res` ouvert.
3. Quand la page se ferme, `req.on("close")` retire le client de la liste.

## Page React

En production, `app.js` sert `../../client/dist` avec `express.static`. Pense à lancer `npm run build` dans `client/` avant `npm start`.

## Plus tard : l'imprimante

Ajouter un `services/printerService.js` (par exemple avec `node-thermal-printer`, interface `tcp://<ip-imprimante>:9100`) et l'appeler dans `drawQuestion`, à côté de `broadcast`.
