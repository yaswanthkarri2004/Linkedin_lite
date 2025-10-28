const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/post');

const app = express();
app.use(express.json());
app.use(cors({origin:process.env.CLIENT_URL}));

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log('MongoDB connected'))
.catch(err=>console.error(err));

app.use('/api/auth',authRoutes);
app.use('/api/posts',postRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>console.log(`Server started on port ${PORT}`));