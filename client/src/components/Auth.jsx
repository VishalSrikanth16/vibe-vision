import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Chrome, Camera, Sparkles } from 'lucide-react';

const Auth = ({ onLoginSuccess }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isLoginPath = location.pathname === '/login';
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    
    const endpoint = isLoginPath ? '/api/auth/login' : '/api/auth/signup';
    
    try {
      const res = await axios.post(`http://localhost:5000${endpoint}`, { 
        email, 
        password 
      });
      
      if (isLoginPath) {
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        
        onLoginSuccess(res.data.user);
        navigate('/dashboard');
      } else {
        alert("Account Created Successfully! Please Login.");
        navigate('/login');
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleMock = () => {
    alert("In a production app, this would open the Google OAuth 2.0 window."); // WIP
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 text-white overflow-hidden relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      <nav className="relative z-10 flex justify-between items-center p-6">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 group"
        >
          <Camera className="text-purple-400 group-hover:scale-110 transition-transform" size={28} />
          <h1 className="text-2xl font-black tracking-tighter">
            VIBE<span className="text-purple-400">VISION</span>
          </h1>
        </button>
        <button 
          onClick={() => navigate('/')}
          className="px-6 py-2 text-sm font-semibold text-white hover:text-purple-300 transition-colors"
        >
          ← Back Home
        </button>
      </nav>

      <div className="relative z-10 flex items-center justify-center min-h-[80vh] px-6">
        <div className="bg-gray-800/30 backdrop-blur-xl border border-gray-700 rounded-3xl p-8 w-full max-w-md shadow-2xl hover:border-purple-500/50 transition-all duration-300">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-purple-600/20 border border-purple-500/30 px-4 py-2 rounded-full mb-4">
              <Sparkles size={16} className="text-purple-400" />
              <span className="text-sm font-semibold text-purple-300">
                {isLoginPath ? "Welcome Back" : "Join the Vibe"}
              </span>
            </div>
            
            <h2 className="text-3xl font-black mb-2">
              {isLoginPath ? "Sign In" : "Create Account"}
            </h2>
            <p className="text-gray-400">
              {isLoginPath 
                ? "Continue your musical journey" 
                : "Start discovering music through emotions"
              }
            </p>
          </div>
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl mb-6 text-center text-sm backdrop-blur-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 group-focus-within:text-purple-400 transition-colors" size={20} />
              <input 
                type="email" 
                placeholder="Email Address" 
                required 
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-900/50 backdrop-blur-sm border border-gray-600 focus:border-purple-500 focus:bg-gray-900/70 outline-none text-white transition-all duration-300 placeholder-gray-500"
                value={email} 
                onChange={e => setEmail(e.target.value)} 
              />
            </div>

            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 group-focus-within:text-purple-400 transition-colors" size={20} />
              <input 
                type="password" 
                placeholder="Password" 
                required 
                minLength="6"
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-900/50 backdrop-blur-sm border border-gray-600 focus:border-purple-500 focus:bg-gray-900/70 outline-none text-white transition-all duration-300 placeholder-gray-500"
                value={password} 
                onChange={e => setPassword(e.target.value)} 
              />
            </div>
            
            <button 
              type="submit" 
              disabled={loading}
              className="w-full group relative bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-2xl mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="flex items-center justify-center gap-2">
                {loading ? "Please wait..." : (isLoginPath ? "Sign In" : "Create Account")}
                {!loading && <Sparkles size={18} className="group-hover:scale-110 transition-transform" />}
              </span>
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-4 bg-gray-800/30 text-gray-500 text-sm backdrop-blur-sm">Or continue with</span>
            </div>
          </div>

          <button 
            onClick={handleGoogleMock} 
            className="w-full flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm border border-gray-600 text-white font-semibold py-4 rounded-xl hover:bg-white/15 hover:border-gray-500 transition-all duration-300 group"
          >
            <Chrome size={20} className="text-blue-400 group-hover:scale-110 transition-transform" />
            <span>Continue with Google</span>
          </button>

          <p className="text-center text-gray-400 text-sm mt-8">
            {isLoginPath ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => navigate(isLoginPath ? '/signup' : '/login')} 
              className="text-purple-400 hover:text-purple-300 font-semibold underline transition-colors"
            >
              {isLoginPath ? "Sign Up" : "Sign In"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;