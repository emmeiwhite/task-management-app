import 'dotenv/config'
import express from 'express'
import requestLogger from './middleware/requestLogger.js'
import taskRoutes from './routes/tasks.js'
import healthRoutes from './routes/health.js'
import errorHandler from './middleware/errorHandler.js'
import pool from './config/db.js'

const app = express()

// Configure EJS
app.set('view engine', 'ejs')
app.set('views', './views')

const PORT = 3000

app.use(express.json())
app.use(requestLogger)

// Routes
app.use('/health', healthRoutes)
app.use('/tasks', taskRoutes)

// First Route
app.get('/', (req, res) => {
  res.render('index')
})

// Error-handling middleware
app.use(errorHandler)

pool
  .query('SELECT NOW()')
  .then(result => console.log(result.rows))
  .catch(error => console.error(error.message))

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
