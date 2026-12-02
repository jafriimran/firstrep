// dbConfig.js
const mongoose = require('mongoose');
 
const mongoURI = 'mongodb://127.0.0.1:27017/express-api-db';
// if username and password exist then the mongoURI will like below
// const mongoURI = `mongodb://${dbUser}:${dbPassword}@${dbHost}:${dbPort}/${dbName}`;
 
mongoose.connect(mongoURI, {

});
 
const db = mongoose.connection;
 
db.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});
 
db.once('open', () => {
  console.log('Connected to MongoDB');
});
 
module.exports = db;
 
 