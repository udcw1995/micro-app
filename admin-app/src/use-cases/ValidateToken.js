const jwt = require('jsonwebtoken');

class ValidateToken {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(token) {
    try {
      // Verify JWT token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
      
      // Check if user still exists
      const user = await this.userRepository.findById(decoded.userId);
      if (!user) {
        throw new Error('User not found');
      }

      return {
        userId: user.id,
        email: user.email,
        role: user.role
      };
    } catch (error) {
      throw new Error('Invalid token');
    }
  }
}

module.exports = ValidateToken;