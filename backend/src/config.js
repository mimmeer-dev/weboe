import * as path from "node:path"
import * as file from "node:fs"
import * as os from "node:os"
import * as yaml from "yaml"

// Setup Configuration
export const devConfig = true
let cfgDir = path.join(os.homedir(), ".weboe/");
if (devConfig) {
    cfgDir = path.resolve(import.meta.dirname, "../../");
}
export const configDirectory = cfgDir
export const configFile = path.join(configDirectory, "config.yml")
const serverDirectory = path.resolve(import.meta.dirname+"../../")

// Create directory
if (!file.existsSync(configDirectory)) {
    file.mkdirSync(configDirectory)
}
// Create file
if (!file.existsSync(configFile)) {
    console.log(`Creating default configuration file at: ${configDirectory}`)
    file.copyFileSync(path.join(serverDirectory, "/assets/defaultConfig.yml"), configFile)
}

console.log(`Using config: ${configFile}`)

const config = file.readFileSync(configFile, 'utf8')
export const decodedConfig = yaml.parse(config)

if (decodedConfig.password == "password123") {
    console.warn("WARN: The password is currently the default password. Please change this IMMEDIATELY.")
    console.log("See README.md on how.")
}

export function getServicePort(service) {

}