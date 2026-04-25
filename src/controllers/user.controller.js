import userServices from '../services/user.service.js'

async function getAllUsers(req, res, next) {
    try {
        const users = await userServices.getAllUsers()
        res.status(200).json(users)
    } catch (error) {
        next(error)
    }
}

async function getUserById(req, res, next) {
    try {
        const user = await userServices.getUserById(parseInt(req.params.id))
        res.status(200).json(user)
    } catch (err) {
        next(err)
    }
}

async function createUser(req, res, next) {
    try {
        const newUser = await userServices.createUser(req.body)
        res.status(201).json(newUser)
    } catch (err) {
        next(err)
    }
}

async function updateUser(req, res, next) {
    try {
        const updatedUser = await userServices.updateUser(parseInt(req.params.id), req.body)
        res.status(200).json(updatedUser)
    } catch (err) {
        next(err)
    }
}

async function deleteUser(req, res, next) {
    try {
        const deleteUser = await userServices.deleteUser(parseInt(req.params.id))
        res.status(200).json(deleteUser)
    } catch (err) {
        next(err)
    }
}

export default { getAllUsers, getUserById, createUser, updateUser, deleteUser }