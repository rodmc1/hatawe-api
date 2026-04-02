import express from 'express';
import userRoutes from './routes/userRoutes.js';
import playerRoutes from './routes/playerRoutes.js';

const app = express();

app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/players', playerRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to the Hatawe API');
});

export default app;
