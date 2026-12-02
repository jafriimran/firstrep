// controllers/tasksController.js
const Task = require('../models/taskModel');
const multer = require('multer');
 
// Set up Multer storage
const storage = multer.memoryStorage();
 
// Configure the Multer middleware
const upload = multer({ storage: storage });
 
// Create a new task
exports.createTask = async (req, res) => {
  // Use the 'upload' middleware to handle non-file fields in "form-data"
  upload.none()(req, res, async (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Failed to handle the form data' });
    }
 
    try {
      const { title, description } = req.body;
 
      // Create a new task with title and description
      const task = new Task({
        title,
        description,
      });
 
      await task.save();
      res.status(201).json(task);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Failed to create the task' });
    }
  });
};
 
// Retrieve all tasks
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to retrieve tasks' });
  }
};
 
/** Retrieve a Single Task */
exports.getTaskById = async (req, res) => {
  try {
    const taskId = req.params.taskId; // Get the task ID from the request parameters
    const task = await Task.findById(taskId); // Retrieve the task from the database by ID
 
    if (!task) {
      // If the task doesn't exist, return a 404 Not Found response
      return res.status(404).json({ message: 'Task not found' });
    }
 
    // If the task exists, return it as a JSON response
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to retrieve the task' });
  }
};
 
exports.updateTask = async (req, res) => {
  upload.none()(req, res, async (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Failed to handle the form data' });
    }
 
    try {
      const taskId = req.params.taskId; // Get the task ID from the request parameters
      const { title, description } = req.body; // Get updated task data from the request body
      const task = await Task.findById(taskId); // Retrieve the task from the database by ID
 
      if (!task) {
        // If the task doesn't exist, return a 404 Not Found response
        return res.status(404).json({ message: 'Task not found' });
      }
 
      // Update the task data
      task.title = title;
      task.description = description;
 
      await task.save(); // Save the updated task
 
      // Return the updated task as a JSON response
      res.json(task);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Failed to update the task' });
    }
  });
};
 
exports.deleteTask = async (req, res) => {
  try {
    const taskId = req.params.taskId;
    const result = await Task.deleteOne({ _id: taskId });
    console.log(result.deletedCount);
 
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }
 
    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete the task' });
  }
};
 
 