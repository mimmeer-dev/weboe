import * as path from "node:path"
import * as file from "node:fs"
import * as os from "node:os"
import * as yaml from "yaml"

export let devConfig: boolean = false
for (const arg of process.argv) {
    if (arg=="--dev-config" || arg=="-d" || arg=="-dev") {
        devConfig = true
    }
}
// Setup Configuration
let cfgDir = path.join(os.homedir(), ".weboe/");
if (devConfig) {
    cfgDir = path.resolve(import.meta.dirname, "../../");
}
export const configDirectory: string = cfgDir
export const configFile: string = path.join(configDirectory, "config.yml")
const serverDirectory: string = path.resolve(import.meta.dirname+"../../")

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

const config: string = file.readFileSync(configFile, 'utf8')
export const decodedConfig: any = yaml.parse(config)

try {
    if (decodedConfig.password == "password123") {
        console.warn("WARN: The password is currently the default password. Please change this IMMEDIATELY.")
        console.log("See README.md on how.")
    }
} catch (e) {
    console.error(e)
}

export function getServicePort(service: string) {
    try {
        let port = decodedConfig[service].port
        return port
    } catch (e) {
        console.error(e)
        return -1
    }
}

export function getShell() {
    if (process.platform == "win32") {
        return process.env.ComSpec || 'cmd.exe';
    }
    return os.userInfo().shell || process.env.SHELL || '/bin/sh'
}