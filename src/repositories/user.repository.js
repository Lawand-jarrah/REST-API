import path from 'path'
import { readJSONFile, writeJSONFile } from '../utils/file.utils.js'

const USERS_FILE_PATH = path.join(import.meta.dirname, '../data/users.json')

async function getAllUsers() {
    return await readJSONFile(USERS_FILE_PATH)
}

async function getUserById(id) {
    const users = await getAllUsers()
    return users.find(user => user.id === id) || null
}

async function getUserByEmail(email) {
    const users = await getAllUsers()
    return users.find(user => user.email.toLowerCase() === email.toLowerCase()) || null
}

async function createUser(userData) {
    const users = await getAllUsers()
    users.push(userData)
    await writeJSONFile(USERS_FILE_PATH, users)
    return userData
}

async function updateUser(id, userData) {
    const users = await getAllUsers()
    const userIndex = users.findIndex(user => user.id === id)

    if (userIndex === -1) {
        return null
    }

    users[userIndex] = { ...users[userIndex], ...userData }
    await writeJSONFile(USERS_FILE_PATH, users)
    return users[userIndex]
}

async function deleteUser(id) {
    const users = await getAllUsers()
    const userIndex = users.findIndex(user => user.id === id)

    if(userIndex === -1) {
        return false
    }

    const deletedUser = users[userIndex]
    users.splice(userIndex, 1)
    await writeJSONFile(USERS_FILE_PATH, users)
    return deletedUser
}

export default { getAllUsers, getUserById, getUserByEmail, createUser, updateUser, deleteUser }