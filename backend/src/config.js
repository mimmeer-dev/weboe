import * as path from "node:path"
import * as file from "node:fs"
import * as os from "node:os"
import * as yaml from "yaml"

// Setup Configuration
export const configDirectory = path.join(os.homedir(), ".weboe/")
export const configFile = path.join(configDirectory, "config.yml")

// Create directory
if (!file.existsSync(configDirectory)) {
    file.mkdirSync(configDirectory)
}
// Create file
if (!file.existsSync(configFile)) {
    console.log(`Creating default configuration file at: ${configDirectory}`)
    //file.copyFileSync()
}

console.log(`Using config: ${configFile}`)

export const decodedConfig = yaml.parse(configFile)

export function getServicePort(service) {

}