const express = require('express');
const router = express.Router();

const UserRepository = require('../repositories/UserRepository');
const RegisterUser = require('../use-cases/RegisterUser');
const AuthenticateUser = require('../use-cases/AuthenticateUser');
const ValidateToken = require('../use-cases/ValidateToken');
const AuthController = require('../controllers/AuthController');
const RabbitMQService = require('../infrastructure/messaging/RabbitMQService');

// Initialize dependencies
const userRepository = new UserRepository();
const messagingService = new RabbitMQService();
const registerUser = new RegisterUser(userRepository, messagingService);
const authenticateUser = new AuthenticateUser(userRepository);
const validateToken = new ValidateToken(userRepository);
const authController = new AuthController(registerUser, authenticateUser, validateToken);

// Routes
router.post('/register', (req, res) => authController.register(req, res));
router.post('/login', (req, res) => authController.login(req, res));
router.post('/validate', (req, res) => authController.validateToken(req, res));

module.exports = router;