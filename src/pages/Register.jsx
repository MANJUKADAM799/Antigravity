import React, { useState } from 'react';
import { Utensils, Mail, Lock, User, Briefcase, AlertCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'Customer' // Default role
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form Validation Logic
  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear field-specific error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Simulate API call and registration delay
      setTimeout(() => {
        setIsSubmitting(false);
        
        // Log the user in via context automatically upon registration
        login({ 
          email: formData.email, 
          name: formData.fullName, 
          role: formData.role 
        });

        // Route them to their respective dashboard
        if (formData.role === 'Customer') {
          navigate('/customer-dashboard');
        } else {
          navigate('/restaurant-dashboard');
        }
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 relative overflow-hidden font-sans text-gray-900">
      {/* Background Decorations (Matching Landing Page) */}
      <div className="absolute top-0 right-0 -z-10 translate-x-1/3 -translate-y-1/4 opacity-40">
        <div className="w-[500px] h-[500px] bg-gradient-to-br from-blue-400 to-gray-400 rounded-full blur-3xl mix-blend-multiply filter"></div>
      </div>
      <div className="absolute bottom-0 left-0 -z-10 -translate-x-1/3 translate-y-1/4 opacity-40">
        <div className="w-[400px] h-[400px] bg-gradient-to-tr from-gray-300 to-blue-200 rounded-full blur-3xl mix-blend-multiply filter"></div>
      </div>

      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl p-8 sm:p-10 border border-gray-100 z-10 animate-fade-in-up">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-gradient-to-br from-blue-600 to-gray-900 p-3 rounded-2xl shadow-lg shadow-blue-600/30 mb-4 cursor-pointer hover:scale-105 transition-transform" onClick={() => window.location.href='/'}>
            <Utensils className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">Create Account</h2>
          <p className="text-gray-500 mt-2 font-medium">Join CraveBite and satisfy your cravings</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Full Name</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors">
                <User className={`h-5 w-5 ${errors.fullName ? 'text-red-400' : 'text-gray-400 group-focus-within:text-blue-600'}`} />
              </div>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className={`w-full pl-11 pr-4 py-3.5 bg-gray-50 border ${errors.fullName ? 'border-red-300 focus:ring-red-500 bg-red-50' : 'border-gray-200 focus:border-blue-600 focus:ring-blue-600'} rounded-2xl text-gray-900 placeholder-gray-400 font-medium transition-all focus:outline-none focus:ring-2`}
                placeholder="John Doe"
              />
            </div>
            {errors.fullName && (
              <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1 font-bold ml-1 animate-fade-in-up" style={{ animationDuration: '0.2s' }}>
                <AlertCircle className="w-4 h-4" /> {errors.fullName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Email Address</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors">
                <Mail className={`h-5 w-5 ${errors.email ? 'text-red-400' : 'text-gray-400 group-focus-within:text-blue-600'}`} />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full pl-11 pr-4 py-3.5 bg-gray-50 border ${errors.email ? 'border-red-300 focus:ring-red-500 bg-red-50' : 'border-gray-200 focus:border-blue-600 focus:ring-blue-600'} rounded-2xl text-gray-900 placeholder-gray-400 font-medium transition-all focus:outline-none focus:ring-2`}
                placeholder="you@example.com"
              />
            </div>
            {errors.email && (
              <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1 font-bold ml-1 animate-fade-in-up" style={{ animationDuration: '0.2s' }}>
                <AlertCircle className="w-4 h-4" /> {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Password</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors">
                <Lock className={`h-5 w-5 ${errors.password ? 'text-red-400' : 'text-gray-400 group-focus-within:text-blue-600'}`} />
              </div>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full pl-11 pr-4 py-3.5 bg-gray-50 border ${errors.password ? 'border-red-300 focus:ring-red-500 bg-red-50' : 'border-gray-200 focus:border-blue-600 focus:ring-blue-600'} rounded-2xl text-gray-900 placeholder-gray-400 font-medium transition-all focus:outline-none focus:ring-2`}
                placeholder="••••••••"
              />
            </div>
            {errors.password && (
              <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1 font-bold ml-1 animate-fade-in-up" style={{ animationDuration: '0.2s' }}>
                <AlertCircle className="w-4 h-4" /> {errors.password}
              </p>
            )}
          </div>

          {/* Role Selection */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">I am a...</label>
            <div className="grid grid-cols-2 gap-3">
              <div 
                onClick={() => handleChange({ target: { name: 'role', value: 'Customer' } })}
                className={`cursor-pointer flex items-center justify-center gap-2 py-3.5 border-2 rounded-2xl font-bold transition-all ${formData.role === 'Customer' ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm' : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200 hover:bg-gray-50'}`}
              >
                <User className="w-5 h-5" />
                Customer
              </div>
              <div 
                onClick={() => handleChange({ target: { name: 'role', value: 'Restaurant' } })}
                className={`cursor-pointer flex items-center justify-center gap-2 py-3.5 border-2 rounded-2xl font-bold transition-all ${formData.role === 'Restaurant' ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm' : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200 hover:bg-gray-50'}`}
              >
                <Briefcase className="w-5 h-5" />
                Restaurant
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-8 py-4 px-6 bg-gradient-to-r from-blue-600 to-gray-900 hover:from-blue-700 hover:to-black text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-600/30 hover:shadow-2xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-3">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating account...
              </span>
            ) : (
              <>
                Create Account <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-gray-100 pt-6">
          <p className="text-gray-500 font-medium">
            Already have an account?{' '}
            <a href="/login" className="text-blue-600 hover:text-blue-700 font-bold hover:underline transition-colors ml-1">
              Log in
            </a>
          </p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default Register;
