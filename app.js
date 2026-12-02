const express = require('express');
const app = express();
const mongoose = require('mongoose');
const port =  3000;
const db = require('./dbConfig'); // Adjust the path as needed
const taskRoutes = require('./routes/tasks');
 
//this is a change

// Middleware to parse JSON in the request body
app.use(express.json());
 
// Middleware to parse URL-encoded form data
app.use(express.urlencoded({ extended: true }));
 
app.use('/api/tasks', taskRoutes);
 
// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
 
