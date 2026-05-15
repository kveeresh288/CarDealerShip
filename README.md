# CarDealership Platform

A full-stack car dealership management platform with buyer and dealer dashboards, real-time chat, payment integration, and review system.

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Payment**: Razorpay
- **Real-time**: Socket.io
- **File Storage**: ImageKit (optional), Local storage fallback

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS, Material-UI
- **HTTP Client**: Axios
- **Form Validation**: Formik + Yup
- **Payment**: Stripe, Razorpay
- **Real-time**: Socket.io-client

## Prerequisites

Before running this project, ensure you have:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/)

## Project Structure

```
CarDealership/
├── backend/              # Express.js API server
│   ├── Config/          # Database configuration
│   ├── Controller/      # Route controllers
│   ├── Middleware/      # Express middleware
│   ├── Models/          # MongoDB schemas
│   ├── Routes/          # API routes
│   ├── Utils/           # Utility functions
│   ├── uploads/         # Uploaded files storage
│   ├── app.js           # Express app setup
│   ├── package.json
│   └── .env.example     # Environment variables template
│
└── frontend/            # React + Vite app
    ├── public/          # Static assets
    ├── src/
    │   ├── components/  # Reusable components
    │   ├── pages/       # Page components
    │   ├── store/       # Redux store
    │   ├── utils/       # Utility functions
    │   ├── config/      # Configuration files
    │   └── App.jsx
    ├── package.json
    └── .env.example     # Environment variables template
```

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd CarDealership
```

### 2. Setup Backend

#### Step 1: Navigate to backend
```bash
cd backend
```

#### Step 2: Install dependencies
```bash
npm install
```

#### Step 3: Configure environment variables
```bash
cp .env.example .env
```

Edit `backend/.env` and configure:
```env
# Server
PORT=5002
BASE_URL=http://localhost:5002

# Database
MONGO_URI=mongodb://127.0.0.1:27017/cars

# JWT Secrets (use strong random strings in production)
JWT_SECRET=your_jwt_secret_key_here
ACCESS_TOKEN_SECRET=your_access_token_secret_here
REFRESH_TOKEN_SECRET=your_refresh_token_secret_here
USER_TYPE_TOKEN_SECRET=your_user_type_secret_here

# Payment - Razorpay
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret

# Image Storage (optional - uses local storage if empty)
IMAGEKIT_PUBLIC_KEY=
IMAGEKIT_PRIVATE_KEY=
IMAGEKIT_URL_ENDPOINT=
```

#### Step 4: Start MongoDB
```bash
# If using macOS with Homebrew
brew services start mongodb-community

# Or run MongoDB manually
mongod
```

#### Step 5: Start backend server
```bash
npm run dev
```

Backend will run on `http://localhost:5002`

### 3. Setup Frontend

#### Step 1: Navigate to frontend (in a new terminal)
```bash
cd frontend
```

#### Step 2: Install dependencies
```bash
npm install
```

#### Step 3: Configure environment variables
```bash
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:5002
VITE_RAZORPAY_KEY=your_razorpay_key_id
```

#### Step 4: Start frontend development server
```bash
npm run dev
```

Frontend will run on `http://localhost:5174`

## Running the Project

### Quick Start (from project root)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend (new terminal):**
```bash
cd frontend
npm run dev
```

Then open your browser and navigate to `http://localhost:5174`

### Available Scripts

#### Backend
```bash
npm run dev     # Start with nodemon (auto-reload)
npm start       # Start production server
npm test        # Run tests
```

#### Frontend
```bash
npm run dev     # Start development server
npm run build   # Build for production
npm run preview # Preview production build
npm run lint    # Run ESLint
```

## Environment Variables

### Backend (.env)
```
PORT                    - Server port (default: 5002)
MONGO_URI              - MongoDB connection string
JWT_SECRET             - Secret for JWT tokens
ACCESS_TOKEN_SECRET    - Secret for access tokens
REFRESH_TOKEN_SECRET   - Secret for refresh tokens
USER_TYPE_TOKEN_SECRET - Secret for user type tokens
RAZORPAY_KEY_ID        - Razorpay API key
RAZORPAY_KEY_SECRET    - Razorpay API secret
IMAGEKIT_*             - ImageKit configuration (optional)
```

### Frontend (.env)
```
VITE_API_URL      - Backend API URL (default: http://localhost:5002)
VITE_RAZORPAY_KEY - Razorpay public key
```

## Features

- **Authentication**: Secure JWT-based authentication for buyers and dealers
- **Car Listings**: Browse and manage car inventory
- **Real-time Chat**: Live messaging between buyers and dealers
- **Bargaining System**: Make and accept offers on cars
- **Payment Integration**: Razorpay and Stripe for transactions
- **Review System**: Rate and review cars and dealers
- **MFA (Multi-Factor Authentication)**: Additional security with OTP verification
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## API Endpoints

### Authentication
- `POST /buyer/sign-up` - Register buyer
- `POST /buyer/sign-in` - Login buyer
- `POST /dealer/sign-up` - Register dealer
- `POST /dealer/sign-in` - Login dealer

### Cars
- `GET /car/get` - Get all cars (paginated)
- `GET /car/:id` - Get car details
- `POST /car/add` - Add new car (dealer only)
- `PUT /car/:id` - Update car
- `DELETE /car/:id` - Delete car

### Deals & Bargains
- `GET /deal` - Get all deals
- `POST /bargain` - Create bargain offer
- `PUT /bargain/:id` - Update bargain status

### Chat
- Real-time messaging via Socket.io

See `backend/Routes/` for complete API documentation.

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5002
lsof -i :5002 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Kill process on port 5174
lsof -i :5174 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### MongoDB Connection Error
- Ensure MongoDB is running: `brew services start mongodb-community`
- Check connection string in `.env` matches your MongoDB setup

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Vite Build Issues
```bash
# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

## Development Guidelines

### Code Style
- Use ES6+ syntax
- Follow Express.js best practices
- React functional components with hooks
- Keep components small and reusable

### Commits
- Use descriptive commit messages
- Format: `type(scope): description`
- Examples: `feat(auth): add JWT token validation`, `fix(ui): button alignment`

## Security Notes

- Never commit `.env` files to version control
- Use strong, unique secrets for all token keys in production
- Enable HTTPS in production
- Implement rate limiting for API endpoints
- Validate all user inputs
- Keep dependencies updated

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature-name`
2. Make your changes and commit: `git commit -am 'feat: add new feature'`
3. Push to branch: `git push origin feature/your-feature-name`
4. Submit a pull request

## License

ISC

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Last Updated**: May 2026
