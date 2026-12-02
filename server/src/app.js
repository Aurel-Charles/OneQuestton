import "dotenv/config";
import express from 'express'
import cors from "cors";
import { pressRouter } from "./routes/pressRouter.js";
import { questionRouter } from "./routes/questionRouter.js";
import { eventsRouter } from "./routes/eventsRouter.js";
import path from "path"
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const app = express()


// CORS seulement en dev (page Vite sur :5173, API sur :3000).
// En production, Express sert la page lui-même : même origine, pas besoin de CORS.
if (process.env.CORS_ORIGINS) {
    app.use(cors({ origin: process.env.CORS_ORIGINS.split(',') }))
}
app.use(express.json())

// Routes


app.get('/health', (req,res)=> {
    res.json({App: process.env.APP_NAME, message : process.env.APP_MESSAGE})
})

app.use('/press', pressRouter)
app.use('/question', questionRouter)
app.use('/events', eventsRouter)

app.use(express.static(path.join(__dirname, '../../client/dist')));

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
  });

app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
    if (status >= 500) console.error(err);
    const message = status === 500 ? "Internal server error" : err.message;
    res.status(status).json({ error: message });
  });
