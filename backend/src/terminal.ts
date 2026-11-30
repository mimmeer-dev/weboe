// TERMINAL SERVER

import * as WebSocket from "ws"
import * as Config from "./config.js"
import * as uuid from "uuid"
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

let allSessions = {}

console.log(`[WEBSHELL] Shell for all connections: "${Config.getShell()}"`)

webSocketServer.on('connection', function connection(ws) {
  let sessionId: string = ""
  ws.on('error', console.error);

  ws.on('message', function message(data) {
    try {
      let decoded = JSON.parse(data.toString("utf8"))
      if (decoded.type == "open") {
        if (sessionId=="") {
          sessionId = uuid.v4()
          let act = {
            "type": "act",
            "subtype": "open",
            "sessionID": sessionId
          }
          this.send(JSON.stringify(act))
        }
        console.log(`Session with ID ${sessionId} joined`)
      }
    }
    catch (e) {
      console.log(e)
    }
  });

  ws.send('');
});