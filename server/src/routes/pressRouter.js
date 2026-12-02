import { Router } from "express";
import { drawQuestion } from "../controllers/pressController.js";

export const pressRouter = Router()

pressRouter.get('/', drawQuestion )