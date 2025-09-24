const UserModel = require('../infrastructure/database/models/UserModel');
const User = require('../entities/User');

class UserRepository {
  async create(user) {
    try {
      const userModel = await UserModel.create({
        email: user.email,
        password: user.password,
        role: user.role
      });
      
      return new User(
        userModel.id,
        userModel.email,
        userModel.password,
        userModel.role,
        userModel.createdAt,
        userModel.updatedAt
      );
    } catch (error) {
      throw new Error(`Failed to create user: ${error.message}`);
    }
  }

  async findByEmail(email) {
    try {
      const userModel = await UserModel.findOne({ where: { email } });
      
      if (!userModel) {
        return null;
      }
      
      return new User(
        userModel.id,
        userModel.email,
        userModel.password,
        userModel.role,
        userModel.createdAt,
        userModel.updatedAt
      );
    } catch (error) {
      throw new Error(`Failed to find user: ${error.message}`);
    }
  }

  async findById(id) {
    try {
      const userModel = await UserModel.findByPk(id);
      
      if (!userModel) {
        return null;
      }
      
      return new User(
        userModel.id,
        userModel.email,
        userModel.password,
        userModel.role,
        userModel.createdAt,
        userModel.updatedAt
      );
    } catch (error) {
      throw new Error(`Failed to find user: ${error.message}`);
    }
  }
}

module.exports = UserRepository;