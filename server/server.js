const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const entryRoutes = require('./routes/entries');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  allowedHeaders: ['Content-Type', 'x-auth-token']
}));
app.use(express.json());

const { MongoMemoryServer } = require('mongodb-memory-server');

// Database Connection
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.log('⚠️  Local MongoDB not found, starting in-memory database...');
    try {
      const mongod = await MongoMemoryServer.create();
      const uri = mongod.getUri();
      console.log(`📝 Using In-Memory MongoDB at ${uri}`);
      await mongoose.connect(uri);
      console.log('✅ In-Memory MongoDB Connected');
    } catch (memErr) {
      console.error('❌ MongoDB Connection Error:', memErr);
      process.exit(1);
    }
  }
};

connectDB();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/entries', entryRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
