class User {
  constructor(id, email, password, role = 'user', createdAt = new Date(), updatedAt = new Date()) {
    this.id = id;
    this.email = email;
    this.password = password;
    this.role = role;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  isValidEmail() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.email);
  }

  isValidPassword() {
    return this.password && this.password.length >= 6;
  }

  validateForRegistration() {
    const errors = [];
    
    if (!this.isValidEmail()) {
      errors.push('Invalid email format');
    }
    
    if (!this.isValidPassword()) {
      errors.push('Password must be at least 6 characters long');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

module.exports = User;