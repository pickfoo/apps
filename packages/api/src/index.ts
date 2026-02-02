import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.routes';
import restaurantRoutes from './routes/restaurant.routes';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;
const mongodbUri = process.env.MONGODB_URI || 'mongodb://localhost:27001/pickfoo';

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/restaurants', restaurantRoutes);

app.get('/', (req, res) => {
  res.send('Pickfoo API is running');
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Database connection
mongoose.connect(mongodbUri)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });
