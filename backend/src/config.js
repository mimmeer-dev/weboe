import * as path from "node:path"
import * as file from "node:fs"
import * as os from "node:os"

// Setup Configuration
export const configDirectory = path.join(os.homedir(), ".weboe/")

console.log(`Using config at: ${configDirectory}`)
if (!file.existsSync(configDirectory)) {
    file.mkdirSync(configDirectory)
}