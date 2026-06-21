const mongoose = require('mongoose');

/**
 * Establishes the MongoDB connection with pooling tuned for concurrent traffic.
 * Indexes themselves are declared on the schemas (see models/) so they are
 * created automatically the first time the app connects.
 */
const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error('MONGO_URI is not defined in the environment');
  }

  mongoose.set('strictQuery', true);

  const conn = await mongoose.connect(uri, {
    maxPoolSize: 20,
    serverSelectionTimeoutMS: 8000,
  });

  console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);

  mongoose.connection.on('error', (err) => {
    console.error('MongoDB connection error:', err.message);
  });

  return conn;
};

module.exports = connectDB;
