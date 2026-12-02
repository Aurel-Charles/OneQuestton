import { Router } from "express";
import { getCurrentQuestion } from "../controllers/questionController.js";


export const questionRouter = Router()

questionRouter.get("/", getCurrentQuestion)