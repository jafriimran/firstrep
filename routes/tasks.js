// routes/tasks.js
const express = require('express');
const router = express.Router();
const tasksController = require('../controllers/tasksController');
 
// Define routes for tasks
router.post('/', tasksController.createTask);
router.get('/', tasksController.getAllTasks);
router.get('/:taskId', tasksController.getTaskById);
router.put('/:taskId', tasksController.updateTask);
router.delete('/:taskId', tasksController.deleteTask);
 
module.exports = router;
