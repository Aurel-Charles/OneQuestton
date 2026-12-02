const clients = new Set()

export function addClient(client){
    clients.add(client)
}

export function removeClient(client){
    clients.delete(client)
}

export function broadcast(message) {
    for (const client of clients) {
        client.write(`data: ${JSON.stringify(message)}\n\n`)
    }
}