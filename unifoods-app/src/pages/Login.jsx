import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, Check, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const toggleAuthMode = () => setIsLogin(!isLogin);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Connect to Backend API Phase 2
    console.log("Submitting:", isLogin ? 'Login' : 'Register', formData);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 flex items-center justify-center overflow-hidden relative">
      
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand rounded-full blur-[120px] opacity-20 animate-blob"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-yellow rounded-full blur-[120px] opacity-20 animate-blob" style={{ animationDelay: '2s' }}></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-[1000px] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row relative z-10 border border-white/50"
      >
        {/* Visual / Promo Panel */}
        <div className="hidden md:flex w-5/12 bg-dark text-white p-12 flex-col justify-between relative overflow-hidden">
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand/30 blur-[60px] rounded-full"></div>
          <div className="relative z-10">
            <Link to="/" className="text-3xl font-extrabold tracking-tight text-white mb-12 block">
              UNI<span className="text-brand">FOODS</span>
            </Link>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={isLogin ? "login-text" : "register-text"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-4xl font-bold mb-4">
                  {isLogin ? "Welcome back!" : "Join the feast."}
                </h2>
                <p className="text-gray-400 text-lg">
                  {isLogin 
                    ? "Log in to view your personalized recommendations, track orders, and redeem loyalty points." 
                    : "Create an account to unlock AI-based food recommendations and earn points on every order."}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-brand/20 flex items-center justify-center">
                <Check className="w-4 h-4 text-brand" />
              </div>
              <span className="font-medium">Track your orders in real-time</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-accent-yellow/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-accent-yellow" />
              </div>
              <span className="font-medium">Unlock exclusive app discounts</span>
            </div>
          </div>
        </div>

        {/* Form Panel */}
        <div className="flex-1 p-8 md:p-14 lg:p-20 bg-white">
          <h3 className="text-3xl font-extrabold text-dark mb-2">
            {isLogin ? "Sign In" : "Create Account"}
          </h3>
          <p className="text-gray-500 mb-8">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button onClick={toggleAuthMode} className="text-brand font-bold hover:underline">
              {isLogin ? "Sign up here" : "Sign in instead"}
            </button>
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence>
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full py-3.5 pl-12 pr-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="email" 
                  placeholder="hello@example.com"
                  className="w-full py-3.5 pl-12 pr-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-bold text-gray-700">Password</label>
                {isLogin && <a href="#" className="text-sm font-bold text-brand hover:underline">Forgot?</a>}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full py-3.5 pl-12 pr-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                />
              </div>
            </div>

            <button type="submit" className="w-full py-4 mt-8 bg-brand text-white rounded-2xl font-bold text-lg hover:bg-brand-dark hover:shadow-[0_8px_30px_rgba(255,92,55,0.3)] transition-all flex justify-center items-center gap-2">
              {isLogin ? "Sign In" : "Register"} 
            </button>
            
            <div className="py-6 flex items-center text-gray-400 before:flex-1 before:border-t before:border-gray-200 before:mr-4 after:flex-1 after:border-t after:border-gray-200 after:ml-4">
              or continue with
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button type="button" className="py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors flex justify-center items-center font-bold text-dark gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                Google
              </button>
              <button type="button" className="py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors flex justify-center items-center font-bold text-dark gap-2">
                <svg className="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                Facebook
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;