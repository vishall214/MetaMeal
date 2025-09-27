# MetaMeal Development Setup Guide

This guide provides comprehensive instructions for setting up and running the MetaMeal application locally.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Environment Setup](#environment-setup)
- [Local Development](#local-development)
- [Testing](#testing)
- [Code Quality](#code-quality)
- [Database Setup](#database-setup)
- [Deployment](#deployment)
- [Branch and Commit Conventions](#branch-and-commit-conventions)
- [Troubleshooting](#troubleshooting)

## Prerequisites

### System Requirements

- **Node.js**: v16.0.0 or higher
- **Python**: 3.8+ (for ML service)
- **MongoDB**: Atlas account or local MongoDB instance
- **Git**: Latest version

### Recommended Tools

- **VS Code** with extensions:
  - ESLint
  - Prettier
  - Python
  - Thunder Client (API testing)
- **Postman** or similar for API testing
- **MongoDB Compass** for database visualization

## Environment Setup

### 1. Clone Repository

```bash
git clone https://github.com/vishall214/MetaMeal.git
cd MetaMeal
```

### 2. Install Dependencies

#### Server Dependencies
```bash
cd server
npm install
```

#### Client Dependencies
```bash
cd ../client
npm install
```

#### Python ML Service Dependencies
```bash
cd ../server
pip install -r requirements.txt

# For development tools (optional)
pip install -r requirements-dev.txt
```

### 3. Environment Configuration

#### Server Environment Variables

Create `server/.env` (for local development):
```bash
# Server Configuration
NODE_ENV=development
PORT=10000

# Database - NEVER commit real credentials
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database

# JWT Configuration - Generate secure secret
JWT_SECRET=your_super_secure_jwt_secret_generated_with_openssl_rand_base64_64
JWT_EXPIRE=30d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

**🔒 Security Notes:**
- Never commit real credentials to version control
- Generate JWT secret with: `openssl rand -base64 64`
- Use different secrets for different environments

#### Client Environment Variables

Create `client/.env` (for local development):
```bash
# API Configuration
REACT_APP_API_URL=http://localhost:10000
REACT_APP_ENVIRONMENT=development
```

## Local Development

### Running the Application

#### Option 1: Full Stack Development

**Terminal 1 - Server:**
```bash
cd server
npm run dev
```

**Terminal 2 - Client:**
```bash
cd client
npm start
```

**Terminal 3 - Python ML Service (if needed):**
```bash
cd server
python ml_service.py
```

#### Option 2: Using Docker Compose (if available)

```bash
docker-compose up -dev
```

### Development URLs

- **Client**: http://localhost:3000
- **Server API**: http://localhost:10000
- **ML Service**: http://localhost:5000

### Hot Reloading

- **Client**: Automatic reload on file changes
- **Server**: Uses nodemon for automatic restart
- **Python**: Manual restart required

## Testing

### Server Tests

```bash
cd server

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage

# CI/CD test run
npm run test:ci
```

### Client Tests

```bash
cd client

# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Generate coverage report
npm test -- --coverage --watchAll=false
```

### Integration Testing

```bash
# Test API endpoints with real database
cd server
npm test -- --testPathPattern=integration

# Test full application flow
cd client
npm run test:e2e  # if available
```

## Code Quality

### Linting and Formatting

#### JavaScript/React (Client & Server)

```bash
# In client or server directory
npm run lint          # Check for linting errors
npm run lint:fix      # Auto-fix linting issues
npm run format        # Format code with Prettier
npm run format:check  # Check formatting without changes
```

#### Python (ML Service)

```bash
cd server

# Format Python code
black .
black --check .  # Check without changes

# Sort imports
isort .
isort --check-only .  # Check without changes

# Lint Python code
flake8 .

# Type checking (if configured)
mypy ml_service.py
```

#### Project-wide Formatting

```bash
# From project root
npx prettier --write "**/*.{js,jsx,ts,tsx,json,md}"
```

### Pre-commit Quality Checks

Before committing changes, run:

```bash
# Server quality checks
cd server
npm run lint:fix && npm run format && npm test

# Client quality checks
cd ../client
npm run lint:fix && npm run format && npm test

# Python quality checks (if modified)
cd ../server
black . && isort . && flake8 .
```

## Database Setup

### MongoDB Atlas Setup

1. Create MongoDB Atlas account
2. Create a new cluster
3. Set up database user with read/write permissions
4. Configure network access (allow your IP)
5. Get connection string and update `.env`

### Local MongoDB Setup (Alternative)

```bash
# Using MongoDB Community Server
brew install mongodb/brew/mongodb-community  # macOS
# or download from mongodb.com

# Start MongoDB
brew services start mongodb-community

# Update .env file
MONGODB_URI=mongodb://localhost:27017/metameal-dev
```

### Database Seeding

```bash
cd server
npm run seed  # if seed script exists
```

## Deployment

### Production Build

#### Client
```bash
cd client
npm run build
# Builds to client/build/ directory
```

#### Server
```bash
cd server
# Server runs directly with Node.js
npm start
```

### Environment-specific Configurations

- **Development**: `.env`
- **Production**: Environment variables set in deployment platform
- **Testing**: `.env.test` (if needed)

## Branch and Commit Conventions

### Branch Naming

Use descriptive branch names with prefixes:

```bash
# Cleanup and maintenance work
cleanup/fix-security-vulnerabilities
cleanup/add-input-validation  
cleanup/improve-error-handling
cleanup/update-dependencies

# Feature development  
feature/user-profile-management
feature/meal-recommendation-engine

# Bug fixes
bugfix/authentication-token-expiry
bugfix/meal-plan-generation

# Documentation
docs/update-api-documentation
docs/add-development-guide
```

### Commit Message Format

Follow conventional commits:

```bash
# Cleanup work (no behavior changes)
git commit -m "cleanup: remove hardcoded database credentials"
git commit -m "cleanup: add input validation middleware"
git commit -m "cleanup: improve error handling in auth controller"

# Documentation
git commit -m "docs: add comprehensive dev setup guide"
git commit -m "docs: update API documentation"

# Features (when approved)
git commit -m "feat: add meal preference filtering"
git commit -m "feat: implement user dashboard analytics"

# Bug fixes
git commit -m "fix: resolve JWT token expiry issue"
git commit -m "fix: correct meal plan generation logic"

# Tests
git commit -m "test: add comprehensive auth controller tests"
git commit -m "test: improve meal plan service coverage"
```

### Git Workflow

```bash
# 1. Create and switch to feature branch
git checkout -b cleanup/fix-security-issues

# 2. Make changes and test
npm test  # run tests
npm run lint:fix  # fix linting

# 3. Stage and commit changes
git add .
git commit -m "cleanup: remove hardcoded credentials and add validation"

# 4. Push branch
git push origin cleanup/fix-security-issues

# 5. Create pull request for review
```

## Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Kill process using port 10000 (server)
lsof -ti:10000 | xargs kill -9

# Kill process using port 3000 (client)  
lsof -ti:3000 | xargs kill -9
```

#### MongoDB Connection Issues
```bash
# Check MongoDB connection
mongosh "your-connection-string"

# Test connection from Node.js
node -e "
const mongoose = require('mongoose');
mongoose.connect('your-connection-string')
  .then(() => console.log('Connected!'))
  .catch(err => console.error('Error:', err));
"
```

#### Node/NPM Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Use specific Node version
nvm use 16  # if using nvm
```

#### Python Dependencies
```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate     # Windows

# Install dependencies
pip install -r requirements.txt
```

### Performance Profiling

#### Server Performance
```bash
cd server

# Profile with clinic.js (if installed)
clinic doctor -- node server.js

# Memory usage monitoring
node --inspect server.js
# Then open chrome://inspect in Chrome
```

#### Client Performance
```bash
cd client

# Build with profiling
npm run build -- --profile

# Analyze bundle size
npm install -g webpack-bundle-analyzer
npx webpack-bundle-analyzer build/static/js/*.js
```

### Debugging

#### Server Debugging
```bash
cd server

# Debug mode
node --inspect-brk server.js

# With nodemon
nodemon --inspect server.js
```

#### Client Debugging
- Use React Developer Tools browser extension
- Enable source maps in development build
- Use Chrome DevTools for performance analysis

## Additional Resources

- [Project Documentation](PROJECT_DOCUMENTATION.md)
- [Dependency Migration Plan](DEPENDENCY_MIGRATION_PLAN.md)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [React Documentation](https://react.dev/)
- [Express.js Documentation](https://expressjs.com/)

## Getting Help

1. Check this documentation first
2. Search existing issues in the repository
3. Run diagnostic commands from troubleshooting section
4. Create detailed issue report with:
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment details (OS, Node version, etc.)
   - Error logs and screenshots