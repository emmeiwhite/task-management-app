import { Router } from 'express'
import {
  createTask,
  deleteTask,
  getAllTasks,
  getSingleTask,
  updateTask
} from '../controllers/taskController.js'

const taskRoutes = Router()

// CREATE
taskRoutes.post('/', createTask)

// READ ALL
taskRoutes.get('/', getAllTasks)

// READ ONE
taskRoutes.get('/:id', getSingleTask)

// UPDATE
taskRoutes.put('/:id', updateTask)

// DELETE
taskRoutes.delete('/:id', deleteTask)

export default taskRoutes
