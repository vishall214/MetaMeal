# MetaMeal - AI-Powered Nutrition Platform

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen.svg)](https://nodejs.org/)
[![Python Version](https://img.shields.io/badge/python-%3E%3D3.8-blue.svg)](https://www.python.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green.svg)](https://www.mongodb.com/cloud/atlas)

A comprehensive MERN stack nutrition platform that combines AI-powered meal planning with traditional Indian culinary wisdom. MetaMeal provides personalized nutrition recommendations, meal planning, and health analytics through an intelligent food recommendation system.

## ✨ Features

- 🤖 **AI-Powered Meal Planning**: Personalized recommendations based on health goals and dietary preferences
- 🍽️ **Traditional Indian Cuisine**: Extensive database of authentic Indian recipes and nutritional data
- 📊 **Health Analytics**: Comprehensive tracking of nutritional intake and health metrics
- 👥 **User Profiles**: Customizable profiles with health conditions, allergies, and dietary restrictions
- 🌍 **Interactive Food Map**: Visual representation of regional food preferences
- 📱 **Responsive Design**: Seamless experience across desktop and mobile devices

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/vishall214/MetaMeal.git
cd MetaMeal

# Follow the comprehensive setup guide
cat DEV-SETUP.md
```

**For detailed development setup, see [DEV-SETUP.md](DEV-SETUP.md)**

## 🏗️ Architecture

- **Frontend**: React 18 + Styled Components + React Router + TypeScript
- **Backend**: Express.js + MongoDB + JWT Authentication
- **ML Service**: Python Flask + scikit-learn + pandas
- **Database**: MongoDB Atlas with optimized queries
- **Deployment**: Vercel (Frontend) + Render (Backend)

## 📁 Project Structure

```
MetaMeal/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── contexts/      # React context providers
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API service functions
│   │   └── utils/         # Utility functions
│   ├── public/            # Static assets
│   └── build/             # Production build output
├── server/                # Express.js backend
│   ├── controllers/       # Request handlers
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API route definitions
│   ├── middlewares/      # Custom middleware
│   ├── services/         # Business logic
│   ├── config/           # Configuration files
│   └── __tests__/        # Test files
├── scripts/              # Utility scripts
├── DEV-SETUP.md         # Development setup guide
└── PROJECT_DOCUMENTATION.md  # Detailed documentation
```

## 🛠️ Development

### Local Development

```bash
# Start the development servers
cd server && npm run dev     # Backend on :10000
cd client && npm start       # Frontend on :3000
cd server && python ml_service.py  # ML service on :5000
```

### Testing

```bash
# Server tests
cd server && npm test

# Client tests
cd client && npm test

# Test coverage
npm run test:coverage
```

### Code Quality

```bash
# Linting and formatting
npm run lint:fix
npm run format

# Python formatting
black . && isort .
```

## 🔧 Configuration

## 🔧 Configuration

### Environment Variables

Create `.env` files for local development:

**Server (`server/.env`):**

```bash
NODE_ENV=development
PORT=10000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CORS_ORIGIN=http://localhost:3000
```

**Client (`client/.env`):**

```bash
REACT_APP_API_URL=http://localhost:10000
REACT_APP_ENVIRONMENT=development
```

> ⚠️ **Security Note**: Never commit real credentials. Use secure secrets in production.

## 🧪 Testing Strategy

- **Unit Tests**: Jest for both frontend and backend
- **Integration Tests**: API endpoint testing with supertest
- **Component Tests**: React Testing Library for UI components
- **End-to-End Tests**: Manual testing workflows documented

## 📚 Documentation

- **[DEV-SETUP.md](DEV-SETUP.md)** - Complete development setup guide
- **[PROJECT_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md)** - Detailed architecture and API docs
- **[DEPENDENCY_MIGRATION_PLAN.md](DEPENDENCY_MIGRATION_PLAN.md)** - Security and upgrade roadmap

## 🔒 Security

Recent security audit completed with the following measures:

- JWT-based authentication with secure token generation
- Input validation and sanitization
- MongoDB injection protection via Mongoose ORM
- Password hashing with bcryptjs
- CORS configuration for secure API access

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Follow our conventions**: See [DEV-SETUP.md](DEV-SETUP.md) for branch naming and commit guidelines
4. **Run tests**: Ensure all tests pass before submitting
5. **Submit a Pull Request**: With detailed description of changes

### Branch Naming Convention

```bash
cleanup/fix-security-vulnerabilities  # Code maintenance
feature/user-dashboard-analytics       # New features
bugfix/authentication-token-expiry     # Bug fixes
docs/update-setup-guide               # Documentation
```

## 📊 Performance

- **Optimized MongoDB queries** with proper indexing
- **React performance optimization** with useMemo and useCallback
- **Lazy loading** for improved initial page load
- **Code splitting** for reduced bundle sizes

## 🚀 Deployment

- **Frontend**: Deployed on Vercel with automatic builds
- **Backend**: Hosted on Render with MongoDB Atlas
- **CI/CD**: Automated testing and deployment workflows

## 🛣️ Roadmap

- [ ] Enhanced ML recommendation algorithms
- [ ] Mobile app development (React Native)
- [ ] Social features and meal sharing
- [ ] Integration with fitness trackers
- [ ] Multi-language support

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Indian nutrition data curated from traditional sources
- Open source community for amazing tools and libraries
- Contributors who helped improve code quality and security

---

**For detailed setup instructions, see [DEV-SETUP.md](DEV-SETUP.md)**
