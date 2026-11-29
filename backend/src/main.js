import * as path from "node:path"
import * as Config from "./config.js"
// initialization
const serverDirectory = path.resolve(import.meta.dirname+"/..")

function init() { // We use a function to keep the variables scoped
    console.log(`Server project is at ${serverDirectory}`)
}

init()