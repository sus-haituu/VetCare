import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'user'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    // Simulate login (in production, this would call an API)
    const userData = {
      id: Date.now(),
      email: formData.email,
      role: formData.role,
      name: formData.email.split('@')[0],
      token: 'mock-jwt-token-' + Date.now()
    };

    login(userData);

    // Redirect based on role
    if (formData.role === 'doctor') {
      navigate('/doctor/dashboard');
    } else {
      navigate('/user/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-primary-bg flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-4">
            <div className="w-12 h-12 bg-gradient-bg rounded-lg flex items-center justify-center">
              <span className="text-3xl">🐾</span>
            </div>
            <span className="text-3xl font-heading font-bold gradient-text">VetCare</span>
          </Link>
          <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">Welcome Back</h1>
          <p className="text-text-secondary">Sign in to access your account</p>
        </div>

        {/* Login Card */}
        <div className="bg-primary-secondary rounded-2xl shadow-glow-lg p-8 border border-gray-800">
          {error && (
            <div className="mb-6 p-4 bg-error/10 border border-error/30 rounded-lg text-error text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selector */}
            <div>
              <label className="block text-text-primary font-medium mb-3">I am a</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'user' })}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    formData.role === 'user'
                      ? 'border-primary-accent bg-primary-accent/10 text-primary-accent'
                      : 'border-gray-700 bg-primary-bg text-text-secondary hover:border-gray-600'
                  }`}
                >
                  <div className="text-3xl mb-2">🐕</div>
                  <div className="font-semibold">Pet Owner</div>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'doctor' })}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    formData.role === 'doctor'
                      ? 'border-doctor bg-doctor/10 text-doctor'
                      : 'border-gray-700 bg-primary-bg text-text-secondary hover:border-gray-600'
                  }`}
                >
                  <div className="text-3xl mb-2">👨‍⚕️</div>
                  <div className="font-semibold">Veterinarian</div>
                </button>
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-text-primary font-medium mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="w-full pl-12 pr-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary placeholder-text-secondary focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/20 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-text-primary font-medium mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary placeholder-text-secondary focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-text-secondary hover:text-primary-accent transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-gray-700 bg-primary-bg text-primary-accent focus:ring-primary-accent focus:ring-offset-0"
                />
                <span className="text-text-secondary">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-primary-accent hover:text-primary-accentLight transition-colors">
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 gradient-bg text-white rounded-xl font-semibold text-lg btn-glow flex items-center justify-center space-x-2 hover:opacity-90 transition-opacity"
            >
              <LogIn size={20} />
              <span>Sign In</span>
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-primary-secondary text-text-secondary">Or continue with</span>
            </div>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-4">
            <button className="py-3 px-4 bg-primary-bg border border-gray-700 rounded-xl text-text-secondary hover:border-primary-accent hover:text-primary-accent transition-all flex items-center justify-center space-x-2">
              <i className="fab fa-google"></i>
              <span>Google</span>
            </button>
            <button className="py-3 px-4 bg-primary-bg border border-gray-700 rounded-xl text-text-secondary hover:border-primary-accent hover:text-primary-accent transition-all flex items-center justify-center space-x-2">
              <i className="fab fa-facebook-f"></i>
              <span>Facebook</span>
            </button>
          </div>
        </div>

        {/* Sign Up Link */}
        <p className="text-center text-text-secondary mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="text-primary-accent hover:text-primary-accentLight font-semibold transition-colors">
            Sign up now
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
