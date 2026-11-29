import * as path from "node:path"
import * as file from "node:fs"
import * as os from "node:os"
// initialization
const configDirectory = path.join(os.homedir(), ".weboe/")

function init() { // We use a function to keep the variables scoped
    console.log(`Using config at: ${configDirectory}`)
    if (!file.existsSync(configDirectory)) {
        file.mkdirSync(configDirectory)
    }
}

init()