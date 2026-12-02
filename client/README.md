# Client — One Button One Question

Page React (Vite + Tailwind CSS 4) qui affiche la question en cours comme un ticket qui sort d'une imprimante, et se met à jour instantanément à chaque appui.

## Lancer

```bash
npm install
npm run dev      # http://localhost:5173 (le serveur doit tourner sur :3000)
npm run build    # génère dist/, servi ensuite par Express
npm run lint
```

## Variables d'environnement

| Fichier | Utilisé par | `VITE_API_URL` |
|---|---|---|
| `.env` | `npm run dev` | `http://localhost:3000` |
| `.env.production` | `npm run build` | **vide** : la page appelle `/question` et `/events` sur sa propre adresse |

`VITE_APP_TITLE` : le titre affiché en haut du ticket.

Les variables `VITE_*` finissent dans le code envoyé au navigateur : n'y mets jamais de secret.

## Structure

```
src/
├── api/
│   ├── api.js                  apiFetch : fetch générique (URL de base, erreurs, JSON)
│   └── questionApi.js          getCurrentQuestion() → le texte de la question
├── hooks/
│   └── useCurrentQuestion.js   EventSource sur /events + récupération à la (re)connexion
├── components/
│   └── QuestionTicket.jsx      le ticket (affichage seul, reçoit la question en prop)
├── App.jsx                     assemble : fente d'imprimante + ticket
└── index.css                   Tailwind, thème (police ticket, animation), bord déchiré
```

Rôle de chaque couche : `api/` parle au serveur, `hooks/` gère l'état et le temps, `components/` affiche, `App.jsx` branche le tout.

## Le hook `useCurrentQuestion`

- `onopen` : à la connexion (et après chaque reconnexion), récupère la question en cours via `/question`.
- `onmessage` : met à jour la question à chaque message SSE.
- `onerror` : affiche « Offline » ; `EventSource` se reconnecte tout seul quand le serveur revient.

## Le style

- `font-ticket` et `animate-print` sont définis dans le `@theme` de `index.css`.
- `ticket-torn` est une utilitaire maison (`@utility`) qui découpe le bas du ticket en dents de scie.
- Dans `App.jsx`, `key={question}` recrée le ticket à chaque nouvelle question, ce qui relance l'animation.
