// TERMINAL SERVER

import * as WebSocket from "ws"
import * as Config from "./config.js"
import * as uuid from "uuid"
import * as os from "node:os"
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

let platform: string = "unknown"
let baseplat: string = os.platform().toString();
let arch: string = os.arch().toString();
if (baseplat=="win32") {
  if (arch=="x64") {
    platform = "Windows x64"
  } else if (arch=="ia32") {
    platform = "Windows"
  } else if (arch=="arm") {
    platform = "Windows (RT?) ARM32"
  } else if (arch=="arm64") {
    platform = "Windows ARM64"
  }
} else if (baseplat=="darwin") {
  if (arch=="x64") {
    platform = "macOS Intel"
  } else if (arch=="ia32") {
    platform = "OSX Intel: 32-bit"
  } else if (arch=="ppc" || arch=="ppc64") {
    platform = "OSX PowerPC"
  } else if (arch=="arm64") {
    platform = "macOS Apple Silicon"
  }
} else if (baseplat=="linux") {
  platform = `Linux ${arch}`
}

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
        if (!decoded.session) {
          let hello = {
            "type": "stdout",
            "content": `Welcome to ${os.hostname} (platform: ${platform})\r\n`
          }
          ws.send(JSON.stringify(hello));
          console.log(`Session with ID ${sessionId} joined`)
        } else {
          console.log(`Session with ID ${sessionId} reconnected`)
        }
      }
    }
    catch (e) {
      console.log(e)
    }
  });
});