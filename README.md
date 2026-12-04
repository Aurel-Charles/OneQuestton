# One Button One Question

Un bouton pour animer les soirées : on appuie, une question tombe au hasard et s'affiche à l'écran comme un ticket de caisse qui sort d'une imprimante. Prochaine étape : l'imprimer pour de vrai sur une imprimante thermique.

## Comment ça marche

```
Bouton ──▶ ESP32-C3 ──Wi-Fi──▶ GET /press ──▶ Serveur Express
                                                 │ tire une question au hasard
                                                 │ et la diffuse en temps réel (SSE)
                                                 ▼
                                Page React ◀── /events ──  "un ticket s'imprime"
```

1. **ESP32-C3 Super Mini (ESPHome)** : à l'appui sur le bouton, il appelle `GET /press` sur le serveur.
2. **Serveur (`server/`)** : Express tire une question dans `questions.json`, la garde comme question en cours et la pousse à toutes les pages ouvertes grâce aux Server-Sent Events.
3. **Client (`client/`)** : une page React qui écoute `/events` et affiche chaque nouvelle question avec une animation de ticket.

En production, c'est Express qui sert aussi la page React compilée : **un seul serveur, un seul port**.

## Structure

| Dossier | Contenu | Détails |
|---|---|---|
| `server/` | API Express 5 + SSE | [server/README.md](server/README.md) |
| `client/` | Page React + Vite + Tailwind CSS 4 | [client/README.md](client/README.md) |

Le firmware de l'ESP32 est géré dans ESPHome Device Builder (voir [ESP32](#esp32-esphome) plus bas).

## Démarrage rapide

### 1. Variables d'environnement

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Remplis les valeurs (voir les README de `server/` et `client/`).

### 2. Installation

```bash
cd server && npm install
cd ../client && npm install
```

### 3. Développement (deux terminaux)

```bash
cd server && npm run dev   # API sur http://localhost:3000
cd client && npm run dev   # page sur http://localhost:5173
```

Pour simuler un appui sans l'ESP32 : ouvre `http://localhost:3000/press` dans un onglet.

### 4. Production (un seul serveur)

```bash
cd client && npm run build   # génère client/dist/ (lit .env.production)
cd ../server && npm start    # sert l'API ET la page sur http://<ip>:3000
```

La page est alors accessible depuis n'importe quel appareil du réseau local : `http://<ip-du-serveur>:3000`.

## Docker

```bash
docker compose up -d --build   # construit l'image et lance le conteneur
docker compose logs -f         # suivre les logs
docker compose down            # arrêter
```

La page et l'API sont alors sur `http://<ip-de-la-machine>:3000`. Les questions (`server/src/data/questions.json`) sont montées en volume : modifie le fichier puis `docker compose restart`.

### Publier une release (image Docker Hub)

À chaque tag `v*`, GitHub Actions (`.github/workflows/dockerhub-publish.yml`) construit l'image pour `amd64` et `arm64` et la publie sur Docker Hub : `aurelfluffy/onequestton` (tags `latest`, `1.2.3`, `1.2`).

```bash
git tag v1.0.0
git push origin v1.0.0
```

Prérequis (une seule fois) : un secret `DOCKERHUB_TOKEN` dans le dépôt GitHub (Settings → Secrets and variables → Actions).

Sur le serveur, `docker-compose.prod.yml` suffit (pas besoin du code) :

```bash
docker compose -f docker-compose.prod.yml up -d                                              # premier lancement
docker compose -f docker-compose.prod.yml pull && docker compose -f docker-compose.prod.yml up -d   # mise à jour
```

## Routes du serveur

| Route | Appelée par | Rôle |
|---|---|---|
| `GET /press` | l'ESP32 | Tire une nouvelle question et la diffuse aux pages connectées |
| `GET /question` | la page, à l'ouverture | Renvoie la question en cours `{ question }` |
| `GET /events` | la page | Connexion SSE ouverte : reçoit chaque nouvelle question |
| `GET /health` | toi | Vérifie que le serveur tourne |
| `GET /` | le navigateur | La page React compilée (`client/dist/`) |

## ESP32 (ESPHome)

Firmware complet : [`esphome/onequestton.yaml`](esphome/onequestton.yaml) (les secrets restent dans le `secrets.yaml` d'ESPHome, voir [`esphome/secrets.example.yaml`](esphome/secrets.example.yaml)).

**Matériel**
- Carte : **ESP32-C3 Super Mini**
- Bouton : entre **GPIO4** et **GND** (pull-up interne, pas de résistance)
- Ruban **SK6812 RGBW**, 10 LED : `5V` → `5V`, `GND` → `G`, `DIN` → **GPIO3** (côté d'où partent les flèches)
- Évite les GPIO 2, 8, 9 (démarrage, LED, bouton BOOT) et 20, 21 (liaison série)

**Les LED**

| État | Animation |
|---|---|
| Attente (serveur OK) | arc-en-ciel qui respire |
| Appui | balayage bleu (1,2 s, « impression ») |
| Question reçue | flash vert, puis attente |
| Échec à l'appui | clignotement rouge, puis rouge fixe |
| Serveur arrêté | rouge fixe (vérifié toutes les 10 s via `/health`) |

**À adapter** : `server_url` en haut du YAML (IP:port de la machine qui fait tourner le serveur).

**Diagnostic** : si les logs ESPHome en USB (Web Serial) restent figés, utilise la page `http://onequestton.local` ou les logs « sans fil ». Ruban RGBW : si les couleurs se répètent en rouge / blanc / bleu, c'est que `is_rgbw: true` manque.

## Feuille de route

- [x] Bouton ESP32 → serveur
- [x] Affichage temps réel (SSE) façon ticket
- [x] Page servie par Express (un seul serveur)
- [x] Dockerfile + docker-compose
- [x] Publication de l'image sur Docker Hub à chaque release
- [ ] Déploiement sur Unraid (ou Raspberry Pi)
- [ ] Impression sur imprimante thermique réseau (ESC/POS, port 9100)
- [x] LED d'état (ruban RGBW)
- [ ] Catégories de questions (plusieurs boutons du clavier 4×4)
