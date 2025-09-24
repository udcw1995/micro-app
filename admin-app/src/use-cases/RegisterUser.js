const bcrypt = require('bcryptjs');
const User = require('../entities/User');

class RegisterUser {
  constructor(userRepository, messagingService) {
    this.userRepository = userRepository;
    this.messagingService = messagingService;
  }

  async execute(userData) {
    const user = new User(null, userData.email, userData.password, userData.role);
    
    // Validate user data
    const validation = user.validateForRegistration();
    if (!validation.isValid) {
      throw new Error(`Validation failed: ${validation.errors.join(', ')}`);
    }

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(user.email);
    if (existingUser) {
      throw new Error('User already exists with this email');
    }

    // Hash password
    const saltRounds = 12;
    user.password = await bcrypt.hash(user.password, saltRounds);

    // Create user
    const createdUser = await this.userRepository.create(user);

    // Publish user creation event
    await this.messagingService.publishUserCreated({
      userId: createdUser.id,
      email: createdUser.email,
      role: createdUser.role
    });

    // Return user without password
    return {
      id: createdUser.id,
      email: createdUser.email,
      role: createdUser.role,
      createdAt: createdUser.createdAt
    };
  }
}

module.exports = RegisterUser;