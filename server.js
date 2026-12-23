import express from 'express'

const app = express()

const PORT = 3000

// First Route
app.get('/', (req, res) => {
  res.send('Task Management API is running!')
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
