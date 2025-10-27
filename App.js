import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import UserDashboard from './pages/UserDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import Appointments from './pages/Appointments';
import About from './pages/About';
import Contact from './pages/Contact';
import Chat from './pages/Chat';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRole }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && user?.role !== allowedRole) {
    return <Navigate to={user?.role === 'doctor' ? '/doctor/dashboard' : '/user/dashboard'} replace />;
  }

  return children;
};

// Public Route Component (redirect if already logged in)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, user } = useAuth();

  if (isAuthenticated) {
    return <Navigate to={user?.role === 'doctor' ? '/doctor/dashboard' : '/user/dashboard'} replace />;
  }

  return children;
};

// Layout Component
const Layout = ({ children, showFooter = true }) => {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      {showFooter && <Footer />}
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={
              <Layout>
                <Home />
              </Layout>
            }
          />
          <Route
            path="/about"
            element={
              <Layout>
                <About />
              </Layout>
            }
          />
          <Route
            path="/contact"
            element={
              <Layout>
                <Contact />
              </Layout>
            }
          />
          <Route
            path="/appointments"
            element={
              <Layout>
                <Appointments />
              </Layout>
            }
          />

          {/* Auth Routes */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <Signup />
              </PublicRoute>
            }
          />

          {/* Protected User Routes */}
          <Route
            path="/user/dashboard"
            element={
              <ProtectedRoute allowedRole="user">
                <Layout showFooter={false}>
                  <UserDashboard />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Protected Doctor Routes */}
          <Route
            path="/doctor/dashboard"
            element={
              <ProtectedRoute allowedRole="doctor">
                <Layout showFooter={false}>
                  <DoctorDashboard />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Chat Route (Protected) */}
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <Layout showFooter={false}>
                  <Chat />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Catch all - 404 */}
          <Route
            path="*"
            element={
              <Layout>
                <div className="min-h-screen bg-primary-bg flex items-center justify-center px-4 pt-20">
                  <div className="text-center">
                    <h1 className="text-6xl font-heading font-bold text-text-primary mb-4">404</h1>
                    <p className="text-2xl text-text-secondary mb-8">Page Not Found</p>
                    <a
                      href="/"
                      className="inline-block px-8 py-3 gradient-bg text-white rounded-full font-semibold btn-glow"
                    >
                      Go Home
                    </a>
                  </div>
                </div>
              </Layout>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
