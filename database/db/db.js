const mongoose = require('mongoose');

async function dbConnect() {
  await     mongoose.connect('mongodb://localhost:27017/backend');
  console.log("Connect to Database successfully");
}

module.exports = dbConnect;