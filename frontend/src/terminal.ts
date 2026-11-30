import { Terminal } from 'xterm'

let terminalElement = document.getElementById('terminal');

if (!terminalElement) {
  terminalElement = document.createElement("div");
  console.error("TERMINAL ELEMENT NOT FOUND")
}

var term = new Terminal();
term.open(terminalElement);

let connection: WebSocket = new WebSocket("ws://localhost:4300")

connection.addEventListener("open", () => {
    term.write("Connected to backend.\r\n")
    let data = {
        "type": "open",
        "sessionType": "fresh"
    }
    connection.send(JSON.stringify(data))
})

connection.addEventListener("message", (e) => {
    let data = JSON.parse(e.data)
    if (data.type == "act") {
        if (data.subtype == "open") {
            console.log(`Session ID: ${data.sessionID}\r\n`)
        }
    } else if (data.type == "stdout") {
        term.write(data.content)
    }
})