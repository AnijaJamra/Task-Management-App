const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
require('colors');

const connectDB = require('./config/dbConfig');
const Taskrouter = require('./routes/taskRoute');
const authRouter = require('./routes/authRoute');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect DB
connectDB();

// CORS 
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home route
app.get('/', (req, res) => {
    res.status(200).json({ msg: 'Welcome to Task Management App' });
});

// Routes
app.use('/api/auth', authRouter);
app.use('/api/tasks', Taskrouter);

// Server start
app.listen(PORT, () => {
    console.log(
        ' SERVER RUNNING ON PORT '.bgBlue +
        ` ${PORT} `.bgWhite.black
    );
});