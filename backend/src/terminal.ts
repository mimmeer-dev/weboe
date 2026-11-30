// TERMINAL SERVER

import * as WebSocket from "ws"
import * as Config from "./config.js"
import "node:process"

console.log("[WEBSHELL] Starting Terminal WebSocket Server...")

const port: number = Config.getServicePort("terminal")

if (port==-1) {
    console.log("Critical Failure; Terminal port missing from config.")
    process.exit(1)
}

let webSocketServer: WebSocket.WebSocketServer = new WebSocket.WebSocketServer({
    port: port
});
