const mongoose = require('mongoose');

/**
 * Connects to MongoDB (Atlas) using the MONGODB_URI environment variable.
 * Exits the process if the connection fails, so the server doesn't
 * start listening without a database.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      // Mongoose options can be added here if needed (e.g. serverSelectionTimeoutMS)
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
