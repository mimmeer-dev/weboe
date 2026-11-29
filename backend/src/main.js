import * as path from "node:path"
import * as os from "node:os"
// initialization
const configDirectory = path.join(os.homedir(), ".weboe/")

function init() { // We use a function to keep the variables scoped
    console.log(`Using config at: ${configDirectory}`)
}

init()