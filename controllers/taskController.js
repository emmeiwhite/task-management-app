import pool from '../config/db.js'

// 1. createTask
export const createTask = async (req, res, next) => {
  try {
    const { title } = req.body

    const result = await pool.query('INSERT INTO tasks (title) VALUES ($1) RETURNING *', [title])

    res.status(201).json(result.rows[0])
  } catch (error) {
    next(error)
  }
}

// 2. getAllTasks
export const getAllTasks = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM tasks ORDER BY id')

    res.json(result.rows)
  } catch (error) {
    next(error)
  }
}

export const getSingleTask = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [req.params.id])

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Task not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    next(error)
  }
}

export const updateTask = async (req, res, next) => {
  try {
    const { title, completed } = req.body

    const result = await pool.query(
      `UPDATE tasks
       SET title = $1, completed = $2
       WHERE id = $3
       RETURNING *`,
      [title, completed, req.params.id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Task not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    next(error)
  }
}

export const deleteTask = async (req, res, next) => {
  try {
    const result = await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING *', [req.params.id])

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Task not found' })
    }

    res.status(204).send()
  } catch (error) {
    next(error)
  }
}
