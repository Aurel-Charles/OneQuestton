import { apiFetch } from "./api";

export async function getCurrentQuestion() {
    const {question} = await apiFetch("/question")
    return question
}

export async function pressButton() {
    await apiFetch("/press")
}