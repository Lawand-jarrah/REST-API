function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
}

function validateCreateUser(userData) {
    const { name, email } = userData

    if (!name || typeof name !== 'string' || !name.trim()) {
        const error = new Error('Name is required!')
        error.statusCode = 400
        throw error
    }

    if (!email || typeof email !== 'string' || !email.trim()) {
        const error = new Error('Email is required!')
        error.statusCode = 400
        throw error
    }

    if (!isValidEmail(email)) {
        const error = new Error('Invalid email format!')
        error.statusCode = 400
        throw error
    }
}

function validateUpdateUser(userData) {
    const { name, email } = userData

    if (name !== undefined) {
        if (typeof name !== 'string' || !name.trim()) {
            const error = new Error('Name must be a non-empty string!')
            error.statusCode = 400
            throw error
        }
    }

    if (email !== undefined) {
        if (typeof email !== 'string' || !email.trim()) {
            const error = new Error('Email must be a non-empty string!')
            error.statusCode = 400
            throw error
        }

        if (!isValidEmail(email)) {
            const error = new Error('Invalid email format!')
            error.statusCode = 400
            throw error
        }
    }
}

export { validateCreateUser, validateUpdateUser }