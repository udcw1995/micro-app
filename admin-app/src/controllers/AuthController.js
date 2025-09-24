class AuthController {
  constructor(registerUser, authenticateUser, validateToken) {
    this.registerUser = registerUser;
    this.authenticateUser = authenticateUser;
    this.validateToken = validateToken;
  }

  async register(req, res) {
    try {
      const { email, password, role } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Email and password are required'
        });
      }

      const user = await this.registerUser.execute({ email, password, role });
      
      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: user
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Email and password are required'
        });
      }

      const result = await this.authenticateUser.execute(email, password);
      
      res.json({
        success: true,
        message: 'Authentication successful',
        data: result
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error.message
      });
    }
  }

  async validateToken(req, res) {
    try {
      const token = req.headers.authorization?.replace('Bearer ', '');
      
      if (!token) {
        return res.status(401).json({
          success: false,
          message: 'No token provided'
        });
      }

      const userData = await this.validateToken.execute(token);
      
      res.json({
        success: true,
        message: 'Token is valid',
        data: userData
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = AuthController;