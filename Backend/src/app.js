import 'dotenv/config'; // MUST BE FIRST LINE
import express from 'express';
import { createServer } from 'http';
import Boom from 'boom';
import cors from 'cors';
import connectDB from './clients/db.js';
import limiter from './rate-limiter.js';
import routes from './routes/index.js';
import initSocket from './chat.js';

const app = express();
const server = createServer(app);

connectDB();

// Update origin to handle both local and production if needed
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(limiter);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', routes);

initSocket(server);

app.use((req, res, next) => {
  return next(Boom.notFound('This route does not exist.'));
});

app.use((err, req, res, next) => {
  console.error(err);
  if (err?.output) {
    return res.status(err.output.statusCode || 500).json(err.output.payload);
  }
  return res.status(500).json({ message: 'Internal Server Error' });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`🚀 Server is up on port ${PORT}!`));