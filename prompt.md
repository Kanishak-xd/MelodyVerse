# MelodyVerse – Full Stack Authentication Assignment Prompt

## Project Goal

Build a full-stack Login and Signup application for a fictional music streaming service called **MelodyVerse** using **React.js**, **Node.js**, **MongoDB**, and **JWT authentication**.

The project must demonstrate secure authentication, clean architecture, professional project structure, responsive UI, accessibility best practices, and industry-standard coding practices.  
This project is intended for evaluation as a Full Stack Developer assignment and must be maintained in a GitHub repository with meaningful, incremental commits.

---

## Technology Stack

### Backend
- Node.js
- Express.js
- MongoDB with **Mongoose ODM**
- jsonwebtoken
- bcrypt
- dotenv

### Frontend
- React.js (JavaScript only, no TypeScript)
- React Router
- TailwindCSS v4.1
- shadcn/ui components (converted to JS)
- LocalStorage for JWT storage

---

## Backend Requirements

### API Endpoints

#### POST /signup
- Register a new user with:
  - email (required, unique)
  - password (required, hashed using bcrypt)
  - optional username
  - optional profile picture URL
- Validate input and sanitize data.
- Prevent NoSQL injection and XSS attacks.
- Store user in MongoDB.
- Generate and return a JWT token on success.
- Return clear and structured error messages on failure.

#### POST /login
- Authenticate user using email and password.
- Validate credentials against database.
- Generate and return JWT token on success.
- Return appropriate error messages for invalid credentials.

---

### JWT Authentication

- Use jsonwebtoken for token generation and verification.
- Include user ID and email in token payload.
- Set a reasonable expiration time.
- No refresh token mechanism required.
- Handle expired or invalid tokens gracefully.
- Protect private routes using authentication middleware.

---

### Environment Variables

Use environment variables for:
- MongoDB connection URI
- JWT secret
- Server port

Include a `.env.example` file.

---

## Frontend Requirements

### General
- Use React with JavaScript (.jsx only).
- Use TailwindCSS v4.1.
- Resolve any compatibility issues with shadcn/ui manually.
- Implement both **light mode and dark mode** styling.
- Use localStorage to store JWT token.
- Implement frontend route guards for protected routes.
- Do NOT use Redux.

---

### Navbar

- Install using: npx shadcn@latest add https://21st.dev/r/sshahaider/header-1
- Convert TypeScript to JavaScript.
- Make Navbar a universal component.
- Edit buttons to match music app context.
- Replace "Get Started" with "Log In".
- Keep "Sign Up" button.
- Add theme toggle button.
- Conditionally render:
- Login / Signup when unauthenticated
- Logout / Profile when authenticated

---

### Homepage

- Keep homepage component empty.
- Do not implement homepage UI.

---

### Login Screen

- Install using: npx shadcn@latest add https://21st.dev/r/easemize/sign-in
- Convert TypeScript to JavaScript.
- Edit UI according to MelodyVerse branding.
- Remove testimonials.
- Keep image section.
- Fields:
- Email
- Password
- Implement:
- Client-side validation
- Password visibility toggle
- Remember Me (localStorage-based)
- Mocked "Forgot Password" flow (UI only)
- Redirect to homepage after successful login.

---

### Signup Screen

- Reuse Login screen layout.
- Modify left-side fields:
- Email
- Password
- Confirm Password
- Optional Username
- Optional Profile Picture
- Terms & Conditions checkbox
- Implement validation with clear error messages.
- Simulate welcome email notification (no real email).
- Redirect to Login screen after successful signup.

---

### Footer

- Install using: npx shadcn@latest add https://21st.dev/r/shadcnblockscom/footer-7
- Convert TypeScript to JavaScript.
- Edit content according to MelodyVerse theme.
- Make Footer a universal component.

---

## Accessibility Requirements

Implement basic accessibility best practices:
- Keyboard navigation
- Visible focus states
- aria-labels for inputs and buttons
- Accessible error and success messages

---

## Styling & Fonts

Use the following fonts:

```css
body {
font-family: 'Source Sans Pro', sans-serif;
}

h1, h2, h3, h4, h5, h6 {
font-family: 'Roboto', sans-serif;
}

Ensure responsive design for desktop, tablet, and mobile.

---

## Project Structure

Use a professional folder structure such as:

- root/
    - frontend/
        - components/
        - pages/
        - routes/
        - utils/
- backend/
    - routes/
    - controllers/
    - models/
    - middleware/
    - config/
- .env.example
- README.md

---

## Git Commit Strategy

Use multiple small, meaningful commits. Follow this order:
Initialize repository and directory structure
Setup backend server and environment configuration
Connect MongoDB and define User model
Implement signup API
Implement login API
Add JWT authentication middleware
Setup React app with TailwindCSS and routing
Add Navbar and Footer components
Implement Login UI
Implement Signup UI
Integrate signup API with frontend
Integrate login API and JWT persistence
Add protected routes and logout
Improve accessibility and keyboard navigation
Final UI polish and dark/light theme fixes
Refactor and clean up code
Add complete README documentation

---

## Evaluation Criteria

The project will be evaluated based on:
Authentication correctness and security
Code quality and structure
Adherence to best practices
UI/UX quality and responsiveness
Accessibility implementation
Commit history clarity and professionalism