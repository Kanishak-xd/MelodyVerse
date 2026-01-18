# MelodyVerse

A modern, full-stack music streaming authentication system built with React.js, Express.js, MongoDB, and Cloudinary integration.

---

## Features

### Authentication & Authorization
- **User Registration** with email, password, and optional username
- **User Login** with JWT token-based authentication
- **Auto-login** after successful signup
- **Persistent Sessions** using localStorage
- **Secure Password Hashing** with bcrypt
- **JWT Token Management** with 7-day expiration
- **Protected Routes** with authentication middleware

### User Profile Management
- **Profile Picture Upload** to Cloudinary
- **Image Cropping** with react-easy-crop
- **Avatar Display** in navigation bar
- **Username or Email Display** based on availability
- **Logout Functionality** with session cleanup

### Form Validation & UX
- **Real-time Password Strength Indicator**
- **Email Format Validation**
- **Password Confirmation** matching
- **Terms and Conditions Checkbox** (required)
- **Password Visibility Toggle**
- **Loading States** with spinner overlay
- **Success Notifications** with auto-dismiss
- **Error Messages** with ARIA live regions

### Accessibility (WCAG 2.1 AA Compliant)
- **Comprehensive ARIA Attributes** (15+ attributes)
- **Keyboard Navigation** (Tab, Enter, Escape)
- **Visible Focus Indicators** with purple outline
- **Screen Reader Support** with proper labels
- **Skip to Main Content** link

### UI/UX Design
- **Responsive Design** (Mobile, Tablet, Desktop)
- **Modern Glassmorphism** effects
- **Tailwind CSS v4.1** styling
- **shadcn/ui Components**
- **Smooth Animations** and transitions

### Security & Best Practices
- **Rate Limiting** to prevent brute force attacks
- **Input Sanitization** with express-validator
- **XSS Protection** with proper escaping
- **CORS Configuration** for API security
- **Environment Variables** for sensitive data
- **Password Strength Requirements** (min 6 characters)

---

## Tech Stack

### Frontend
- **React.js** (v19.2) - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS v4.1** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **shadcn/ui** - UI component library
- **react-easy-crop** - Image cropping
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Token-based authentication
- **bcrypt** - Password hashing
- **express-validator** - Input validation
- **express-rate-limit** - Rate limiting
- **Cloudinary** - Image storage CDN
- **Multer** - File upload handling

---

## Screenshots

### Home Page & Feature Tour
![Home, Search & Settings](./frontend/src/screenshots/home+search+settings+light.gif)

### Login Page
![Login Page](./frontend/src/screenshots/login.png)

### Signup Page
![Signup Page](./frontend/src/screenshots/signup.png)

### Settings - Dark Mode
![Settings Dark](./frontend/src/screenshots/settings-dark.png)

### Mobile Responsiveness & Dark Mode
![Mobile & Dark Mode](./frontend/src/screenshots/mobile-responsiveness+dark-mode.gif)

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm**
- **MongoDB** (Compass or Atlas)
- **Cloudinary Account** (for image uploads)

---

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Kanishak-xd/melodyverse.git
cd melodyverse
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

## Environment Variables

### Backend (.env)

Create a `.env` file in the `backend` directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/melodyverse
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/melodyverse

# JWT Secret (change this to a random string in production)
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:5173

# Cloudinary Configuration
# Get these from https://cloudinary.com/console
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key_here
CLOUDINARY_API_SECRET=your_api_secret_here
```

### Frontend

No environment variables needed for the frontend. API URL is configured in `src/utils/api.js`.

---

## Running the Application

### Development Mode

#### 1. Start MongoDB (if running locally)

```bash
mongod
```

#### 2. Start Backend Server

```bash
cd backend
npm run dev
```

Backend will run on `http://localhost:5000`

#### 3. Start Frontend Development Server

```bash
cd frontend
npm run dev
```

Frontend will run on `http://localhost:5173`

### Production Build

#### Build Frontend

```bash
cd frontend
npm run build
```

#### Start Backend in Production

```bash
cd backend
NODE_ENV=production node server.js
```

---

## API Endpoints

### Authentication

#### POST /api/auth/signup
Register a new user

#### POST /api/auth/login
Authenticate a user

### File Upload

#### POST /api/upload/profile-picture
Upload profile picture to Cloudinary

---

## Accessibility Features

MelodyVerse is built with accessibility as a priority, meeting **WCAG 2.1 AA** standards:

### ARIA Attributes
- `aria-label` on all form inputs and buttons
- `aria-required` on required fields
- `aria-invalid` for error states
- `aria-live` regions for dynamic content
- `aria-pressed` for toggle buttons
- `aria-expanded` for menu states
- `role` attributes (alert, status, navigation)

### Keyboard Navigation
- Full keyboard accessibility with Tab/Shift+Tab
- Enter/Space to activate buttons
- Escape to close modals
- Visible focus indicators (purple outline)
- Logical tab order

### Screen Reader Support
- Proper label associations
- Descriptive button text
- Error announcements
- Success message announcements
- Hidden decorative icons

### Visual Accessibility
- High contrast ratios
- Clear focus indicators
- Responsive text sizing
- Skip to main content link

---

## Security Features

### Password Security
- Bcrypt hashing with salt rounds
- Minimum 6 character requirement
- Password strength indicator
- Secure password storage

### Authentication
- JWT token-based auth
- 7-day token expiration
- Protected API routes

### Input Validation
- Email format validation
- Password strength validation
- Server-side validation with express-validator
- XSS protection

### Rate Limiting
- 100 requests per 15 minutes per IP
- Prevents brute force attacks
- Configurable limits

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Cloudinary](https://cloudinary.com/) for image hosting
- [MongoDB](https://www.mongodb.com/) for database
- [Express.js](https://expressjs.com/) for backend framework
- [21st.dev - Header Component](https://21st.dev/efferd/header-1/default) for navbar inspiration
- [21st.dev - Sign In Component](https://21st.dev/easemize/sign-in/default) for authentication form design
- [21st.dev - Footer Component](https://21st.dev/shadcnblockscom/footer-7/default) for footer layout

---

## Assignment Completion

This project was created as part of a full-stack authentication assignment with the following requirements:

### Completed Requirements

- [x] Node.js and Express.js setup
- [x] MongoDB database integration
- [x] JWT authentication
- [x] POST /signup endpoint with validation
- [x] POST /login endpoint
- [x] Password hashing with bcrypt
- [x] Input validation and sanitization
- [x] Rate limiting
- [x] Environment variables
- [x] Error handling
- [x] React.js with Vite
- [x] Tailwind CSS styling
- [x] Login screen with validation
- [x] Signup screen with validation
- [x] Password strength indicator
- [x] Password visibility toggle
- [x] Terms and conditions checkbox
- [x] Responsive design
- [x] Error and success messages
- [x] Profile picture upload
- [x] Auto-login after signup
- [x] Accessibility features (ARIA, keyboard navigation)
- [x] Profile picture upload to Cloudinary
- [x] Live password strength indicator
- [x] Animations and transitions
- [x] Skip to main content link
- [x] Success notification modal
- [x] Mobile-responsive design

---

Made with ❤️ by Kanishak
