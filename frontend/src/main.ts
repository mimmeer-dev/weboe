import './style.css'
import "@xterm/xterm/css/xterm.css"
import { Terminal } from 'xterm'

let terminalElement = document.getElementById('terminal');

if (!terminalElement) {
  terminalElement = document.createElement("div");
  console.error("TERMINAL ELEMENT NOT FOUND")
}

var term = new Terminal();
term.open(terminalElement);
term.write('Hello from \x1B[1;3;31mxterm.js\x1B[0m $ ')