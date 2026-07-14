const mongoose = require('mongoose');
const dns = require("dns")
dns.setServers(["8.8.8.8","8.8.4.4"])

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb+srv://jagadeeshkantamani_db_user:1819398695@cluster0.db2anwo.mongodb.net/StudentDB?appName=Cluster0'); 
    console.log('MongoDB Connected to studentDB');
  } catch (err) {
    console.error("MongoDB Error: ", err);
    process.exit(1);
  }
}

module.exports = connectDB;
