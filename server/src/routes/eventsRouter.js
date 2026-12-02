import { Router } from "express";
import { subscribeToEvents } from "../controllers/eventsController.js";

export const eventsRouter = Router()

eventsRouter.get('/', subscribeToEvents)