const mongoose = require('mongoose');
 
const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  // Add more fields as needed
});
 
module.exports = mongoose.model('Task', taskSchema);