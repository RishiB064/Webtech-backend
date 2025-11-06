import express from 'express';
// We no longer import 'cors'
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js'; 

dotenv.config();
const app = express();
const PORT = 5000;


app.use((req, res, next) => {
  
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
  
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  

  next(); 
});
// --- END OF MIDDLEWARE ---

app.use(express.json()); 

// --- ROUTES ---
app.use('/api/auth', authRoutes); 

app.get('/', (req, res) => {
  res.send('Hello from the backend server! 👋');
});

// --- CONNECT & START ---
const mongoUri = process.env.MONGO_URI;
mongoose.connect(mongoUri)
  .then(() => {
    console.log('✅ Successfully connected to MongoDB!');
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Error connecting to MongoDB:", err);
  });