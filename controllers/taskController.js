let tasks = []
let nextId = 1

export const createTask = (req, res) => {
  const task = {
    id: nextId++,
    title: req.body.title,
    completed: false
  }

  tasks.push(task)

  res.status(201).json(task)
}

export const getAllTasks = (req, res) => {
  res.json(tasks)
}

export const getSingleTask = (req, res) => {
  const task = tasks.find(task => task.id === Number(req.params.id))

  if (!task) {
    return res.status(404).json({ message: 'Task not found' })
  }

  res.json(task)
}

export const updateTask = (req, res) => {
  const task = tasks.find(task => task.id === Number(req.params.id))

  if (!task) {
    return res.status(404).json({ message: 'Task not found' })
  }

  task.title = req.body.title
  task.completed = req.body.completed

  res.json(task)
}

export const deleteTask = (req, res) => {
  const index = tasks.findIndex(task => task.id === Number(req.params.id))

  if (index === -1) {
    return res.status(404).json({ message: 'Task not found' })
  }

  tasks.splice(index, 1)

  res.status(204).send()
}
