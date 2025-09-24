const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const sequelize = require('./infrastructure/database/connection');
const RabbitMQService = require('./infrastructure/messaging/RabbitMQService');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'admin-app' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// Initialize database and messaging
async function startServer() {
  try {
    // Sync database
    await sequelize.sync({ force: false });
    console.log('Database synced');

    // Connect to RabbitMQ
    const messagingService = new RabbitMQService();
    await messagingService.connect();

    // Start server
    app.listen(PORT, () => {
      console.log(`Admin app listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();