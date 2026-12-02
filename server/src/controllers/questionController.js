import { currentQuestion } from "./pressController.js";



export function getCurrentQuestion(req, res) {
    res.json({question : currentQuestion})
}