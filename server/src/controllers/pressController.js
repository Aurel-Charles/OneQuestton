import data from '../data/questions.json' with { type: 'json' };
import { broadcast } from '../services/sseService.js';

export let currentQuestion = "Press the button!"

export function drawQuestion(req, res) {
    const randomNum = Math.floor(Math.random() * (data.length))
    const question = data[randomNum]
    currentQuestion = question

    broadcast({question : currentQuestion})
    res.json({question : currentQuestion})
}