import { addClient, removeClient } from "../services/sseService.js"

export function subscribeToEvents(req,res) {
    res.setHeader("Content-Type", "text/event-stream")
    res.setHeader("Cache-Control", "no-cache")
    res.setHeader("Connection", "keep-alive")

    res.flushHeaders()

    addClient(res)
    req.on("close", () => { removeClient(res) })
}