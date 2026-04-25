import usersRepo from '../repositories/user.repository.js'
import { validateCreateUser, validateUpdateUser } from '../validators/user.validator.js'

let id = 0

async function getAllUsers() {
    return await usersRepo.getAllUsers()
}

async function getUserById(id) {
    const user = await usersRepo.getUserById(id)

    if (!user) {
        const error = new Error('User not found!')
        error.statusCode = 404
        throw error
    }
    return user
}

async function createUser(userData) {
    validateCreateUser(userData)
    const existingUser = await usersRepo.getUserByEmail(userData.email)

    if (existingUser) {
        const error = new Error('Email already exists!')
        error.statusCode = 400
        throw error
    }
    const users = await getAllUsers()
    const newUser = { id: users.length++, ...userData }
    return await usersRepo.createUser(newUser)
}

async function updateUser(id, userData) {
    validateUpdateUser(userData)
    const existingUser = await usersRepo.getUserById(id)

    if (!existingUser) {
        const error = new Error('User not found!')
        error.statusCode = 404
        throw error
    }

    if(userData.email) {
        const userWithEmail = await usersRepo.getUserByEmail(userData.email)

        if(userWithEmail && userWithEmail.id !== id) {
            const error = new Error('Email already exists!')
            error.statusCode = 400
            throw error
        }
    }

    return await usersRepo.updateUser(id, userData)
}

async function deleteUser(id) {
    const existingUser = await usersRepo.getUserById(id)

    if(!existingUser) {
        const error = new Error('User not Found!')
        error.statusCode = 404
        throw error
    }
    
    return await usersRepo.deleteUser(id)
}

export default { getAllUsers, getUserById, createUser, updateUser, deleteUser }

