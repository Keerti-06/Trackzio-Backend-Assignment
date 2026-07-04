require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const { errorResponse } = require('./utils/apiResponse');
const userRoutes = require('./routes/userRoutes');
const cartRoutes = require('./routes/cartRoutes');
const checkoutRoutes = require('./routes/checkoutRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/users', userRoutes);
app.use('/cart', cartRoutes);
app.use('/checkout', checkoutRoutes);

app.use((req, res) => errorResponse(res, 404, 'Route not found'));
app.use(errorHandler);

const startServer = async () => {
  await connectDB();

  const server = require('http').createServer(app);

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(
        `Error: Port ${PORT} is already in use. Stop the existing server process and restart.`
      );
    } else {
      console.error(`Server failed to start: ${error.message}`);
    }
    process.exit(1);
  });

  server.on('listening', () => {
    console.log(`Server running on port ${PORT} (PID: ${process.pid})`);
  });

  server.listen(PORT);

  const shutdown = (signal) => {
    console.log(`\n${signal} received. Shutting down...`);
    server.close(() => process.exit(0));
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
};

startServer();
