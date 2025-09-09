# MetaMeal - AI-Powered Nutrition Platform

A comprehensive MERN stack nutrition application that combines AI-powered meal planning with traditional Indian culinary wisdom.

## Development Setup

### Prerequisites

- Node.js (v16+)
- Python (3.8+)
- MongoDB Atlas account

### Quick Start

```bash
# Clone and setup
git clone <repository-url>
cd MetaMeal

# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install

# Install Python ML service dependencies
pip install -r requirements.txt
pip install -r requirements-dev.txt  # for development tools
```

### Development Commands

#### Frontend (React)

```bash
cd client

# Development server
npm start

# Code quality
npm run lint          # Check for linting errors
npm run lint:fix      # Auto-fix linting issues
npm run format        # Format code with Prettier
npm run format:check  # Check formatting

# Build
npm run build
npm test
```

#### Backend (Node.js)

```bash
cd server

# Development server
npm run dev

# Code quality
npm run lint          # Check for linting errors
npm run lint:fix      # Auto-fix linting issues
npm run format        # Format code with Prettier
npm run format:check  # Check formatting

# Production
npm start
```

#### Python ML Service

```bash
cd server

# Code quality
black .               # Format Python code
isort .               # Sort imports
flake8 .              # Lint Python code
mypy ml_service.py    # Type checking

# Run ML service
python ml_service.py
```

#### Project-wide Commands

```bash
# From project root - format all files
npx prettier --write .

# Run all linters
cd client && npm run lint
cd ../server && npm run lint && flake8 .
```

### Code Quality Standards

This project uses:

- **ESLint** for JavaScript/React linting
- **Prettier** for code formatting
- **Black + isort** for Python formatting
- **Flake8 + MyPy** for Python linting and type checking

### Git Workflow

```bash
# Create feature branches
git checkout -b cleanup/feature-name

# Before committing, run quality checks
npm run lint:fix && npm run format   # in client/
npm run lint:fix && npm run format   # in server/
black . && isort . && flake8 .       # for Python files

# Commit with clear messages
git commit -m "cleanup: description of changes"
```

### Architecture

- **Frontend**: React 18 + Styled Components + React Router
- **Backend**: Express.js + MongoDB + JWT Auth
- **ML Service**: Python Flask + scikit-learn + pandas
- **Database**: MongoDB Atlas

For detailed architecture and API documentation, see [PROJECT_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md).
