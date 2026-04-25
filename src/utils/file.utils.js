import path from 'path'
import fs from 'fs/promises'

async function doesFileExist(filePath, defaultValue = '[]') {
    try {
        await fs.access(filePath)
    } catch (err) {
        await fs.mkdir(path.dirname(filePath), { recursive: true })
        await fs.writeFile(filePath, defaultValue, 'utf-8')
    }
}

async function readJSONFile(filePath) {
    await doesFileExist(filePath)
    
    try {
        const fileContent = await fs.readFile(filePath, 'utf-8')

        if(!fileContent.trim()) {
            return []
        }

        return JSON.parse(fileContent)
    } catch (err) {
        const readError = new Error(`Error reading JSON from file: ${filePath}`)
        readError.statusCode = 500
        throw readError
    }

   
}

async function writeJSONFile(filePath, data) {
    await doesFileExist(filePath)

    try {
        await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8')
    } catch (err) {
        const writeError = new Error(`Error writing to file: ${filePath}`)
        writeError.statusCode = 500
        throw writeError
    }
}

export { readJSONFile, writeJSONFile }