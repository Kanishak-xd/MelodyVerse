import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Header } from '@/components/header-with-search';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Homepage from './pages/Homepage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Settings from './pages/Settings';

function AppContent() {
  const { theme } = useTheme();

  // Apply theme to body element for CSS selectors
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="flex flex-col min-h-screen" data-theme={theme}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="grow">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/settings" element={<Settings />} />

          {/* Protected routes example */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <div className="min-h-screen flex items-center justify-center">
                  <h1 className="text-3xl font-bold">Profile Page (Protected)</h1>
                </div>
              </ProtectedRoute>
            }
          />

          {/* Placeholder routes */}
          <Route path="/discover" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-3xl font-bold">Discover Page</h1></div>} />
          <Route path="/playlists" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-3xl font-bold">Playlists Page</h1></div>} />
          <Route path="/artists" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-3xl font-bold">Artists Page</h1></div>} />
          <Route path="/community" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-3xl font-bold">Community Page</h1></div>} />
          <Route path="/about" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-3xl font-bold">About Page</h1></div>} />
          <Route path="/careers" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-3xl font-bold">Careers Page</h1></div>} />
          <Route path="/privacy" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-3xl font-bold">Privacy Policy</h1></div>} />
          <Route path="/terms" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-3xl font-bold">Terms of Service</h1></div>} />

          {/* 404 */}
          <Route path="*" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-3xl font-bold">404 - Page Not Found</h1></div>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
