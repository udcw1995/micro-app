const axios = require('axios');

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization;
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No authorization token provided'
      });
    }

    // Validate token with admin-app
    const adminAppUrl = process.env.ADMIN_APP_URL || 'http://localhost:3001';
    const response = await axios.post(`${adminAppUrl}/api/auth/validate`, {}, {
      headers: {
        'Authorization': token
      }
    });

    if (response.data.success) {
      req.user = response.data.data;
      next();
    } else {
      return res.status(401).json({
        success: false,
        message: 'Invalid token'
      });
    }
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Token validation failed'
    });
  }
};

module.exports = authMiddleware;