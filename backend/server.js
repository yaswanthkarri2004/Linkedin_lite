import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import postRoutes from './routes/post.js';

dotenv.config();

const app = express();
app.use(express.json());
// ✅ FIX: allow requests from Vite dev server (frontend)
app.use(
  cors({
    origin: 'http://localhost:5173', // your frontend URL
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  })
);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

app.get('/',(req,res)=>{
  res.send('API is running...');
})

const PORT = process.env.PORT || 5000;
console.log(`http://localhost:${PORT}`);
app.listen(PORT,"0.0.0.0",() => console.log(`Server started on port ${PORT}`));
