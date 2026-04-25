import express from 'express'
import userRoutes from './routes/user.routes.js'
import errorMiddleWare from './middleware/error.middleware.js'

const PORT = 3000
const app = express()

app.use(express.json())

app.get('/', (req, res) => {
    res.status(200).send((`Welcome to the REST API! The current directory is: ${import.meta.dirname}`))
})

app.use('/users', userRoutes)
app.use(errorMiddleWare)


app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`)
})