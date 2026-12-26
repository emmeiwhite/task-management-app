import express from 'express'
import requestLogger from './middleware/requestLogger.js'
import taskRoutes from './routes/tasks.js'
import healthRoutes from './routes/health.js'

const app = express()

const PORT = 3000

app.use(express.json())
app.use(requestLogger)
app.use('/health', healthRoutes)
app.use('/tasks', taskRoutes)

// First Route
app.get('/', (req, res) => {
  res.send('Task Management API is running!')
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
