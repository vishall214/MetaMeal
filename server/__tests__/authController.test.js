const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { register, login } = require('../controllers/authController');

// Mock dependencies
jest.mock('../models/User');
jest.mock('bcryptjs');

// Mock environment variables
process.env.JWT_SECRET = 'test-jwt-secret';

describe('Auth Controller', () => {
  let mockReq, mockRes;

  beforeEach(() => {
    mockReq = {
      body: {},
      user: null
    };
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis()
    };
    
    jest.clearAllMocks();
  });

  describe('JWT Token Generation', () => {
    test('should generate valid JWT token', () => {
      const userId = '507f1f77bcf86cd799439011';
      const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '30d' });
      
      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
      
      // Verify token can be decoded
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      expect(decoded.id).toBe(userId);
    });
  });

  describe('register', () => {
    const validUserData = {
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
      name: 'Test User'
    };

    test('should fail registration with missing fields', async () => {
      mockReq.body = { username: 'testuser' }; // Missing required fields

      await register(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        error: 'Please provide all required fields'
      });
    });

    test('should handle existing user check', async () => {
      const existingUser = {
        email: 'test@example.com',
        username: 'differentuser'
      };
      User.findOne.mockResolvedValue(existingUser);

      mockReq.body = validUserData;

      await register(mockReq, mockRes);

      expect(User.findOne).toHaveBeenCalledWith({
        $or: [
          { email: 'test@example.com' },
          { username: 'testuser' }
        ]
      });
      expect(mockRes.status).toHaveBeenCalledWith(400);
    });

    test('should handle database errors gracefully', async () => {
      User.findOne.mockRejectedValue(new Error('Database error'));

      mockReq.body = validUserData;

      await register(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(500);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        error: 'Registration failed. Please try again.'
      });
    });
  });

  describe('login', () => {
    test('should fail login with missing email or password', async () => {
      mockReq.body = { email: 'test@example.com' }; // Missing password

      await login(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        error: 'Please provide both email and password'
      });
    });

    test('should fail login with non-existent email', async () => {
      // Mock the chained select method
      User.findOne.mockReturnValue({
        select: jest.fn().mockResolvedValue(null)
      });
      
      mockReq.body = {
        email: 'nonexistent@example.com',
        password: 'password123'
      };

      await login(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(401);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        error: 'Invalid credentials'
      });
    });

    test('should check password when user exists', async () => {
      const mockUser = {
        _id: '507f1f77bcf86cd799439011',
        email: 'test@example.com',
        password: 'hashedpassword'
      };
      
      // Mock the chained select method
      User.findOne.mockReturnValue({
        select: jest.fn().mockResolvedValue(mockUser)
      });
      bcrypt.compare.mockResolvedValue(false); // Wrong password

      mockReq.body = {
        email: 'test@example.com',
        password: 'wrongpassword'
      };

      await login(mockReq, mockRes);

      expect(bcrypt.compare).toHaveBeenCalledWith('wrongpassword', 'hashedpassword');
      expect(mockRes.status).toHaveBeenCalledWith(401);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        error: 'Invalid credentials'
      });
    });
  });
});