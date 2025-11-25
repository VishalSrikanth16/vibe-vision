import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Music, Sparkles, Smartphone, Users } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 text-white overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      <nav className="relative z-10 flex justify-between items-center p-6">
        <div className="flex items-center gap-2">
          <Camera className="text-purple-400" size={28} />
          <h1 className="text-2xl font-black tracking-tighter">
            VIBE<span className="text-purple-400">VISION</span>
          </h1>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => navigate('/login')}
            className="px-6 py-2 text-sm font-semibold text-white hover:text-purple-300 transition-colors"
          >
            Login
          </button>
          <button 
            onClick={() => navigate('/signup')}
            className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-full text-sm font-semibold transition-colors"
          >
            Get Started
          </button>
        </div>
      </nav>
      <div className="relative z-10 container mx-auto px-6 py-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 bg-purple-600/20 border border-purple-500/30 px-4 py-2 rounded-full mb-8">
          <Sparkles size={16} className="text-purple-400" />
          <span className="text-sm font-semibold text-purple-300">AI-Powered Music Discovery</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
          Your Emotions.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            Your Music.
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl leading-relaxed">
          Let AI scan your vibe and create the perfect playlist for your mood. 
          No words needed—just show your face and feel the music.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <button 
            onClick={() => navigate('/signup')}
            className="group relative bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            <span className="flex items-center gap-2">
              Start Scanning
              <Camera className="group-hover:scale-110 transition-transform" size={20} />
            </span>
          </button>
          
          <button 
            onClick={() => navigate('/login')}
            className="px-8 py-4 border-2 border-gray-600 hover:border-purple-500 rounded-xl font-bold text-lg transition-all duration-300 hover:bg-white/5"
          >
            Sign In
          </button>
        </div>
        <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 max-w-4xl w-full">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-purple-600/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Camera className="text-purple-400" size={24} />
              </div>
              <h3 className="font-bold mb-2">1. Scan Your Vibe</h3>
              <p className="text-gray-400 text-sm">Let our AI analyze your facial expression</p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-600/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Music className="text-blue-400" size={24} />
              </div>
              <h3 className="font-bold mb-2">2. Get Recommendations</h3>
              <p className="text-gray-400 text-sm">Receive personalized song suggestions</p>
            </div>
            
            <div className="text-center">
              <div className="bg-pink-600/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Smartphone className="text-pink-400" size={24} />
              </div>
              <h3 className="font-bold mb-2">3. Play & Enjoy</h3>
              <p className="text-gray-400 text-sm">Listen to your mood-matching playlist</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative z-10 bg-black/20 backdrop-blur-sm border-t border-gray-800 py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-black text-center mb-16">Why VibeVision?</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Camera className="text-purple-400" size={24} />,
                title: "AI Emotion Detection",
                description: "Advanced facial recognition to understand your current mood"
              },
              {
                icon: <Music className="text-blue-400" size={24} />,
                title: "Smart Playlists",
                description: "Curated music that matches your emotional state perfectly"
              },
              {
                icon: <Sparkles className="text-pink-400" size={24} />,
                title: "Instant Results",
                description: "Get song recommendations in seconds, not minutes"
              },
              {
                icon: <Users className="text-green-400" size={24} />,
                title: "Share the Vibe",
                description: "Create and share mood-based playlists with friends"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300">
                <div className="bg-gray-700/50 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="relative z-10 text-center py-16">
        <h2 className="text-3xl font-black mb-4">Ready to Feel the Vibe?</h2>
        <p className="text-gray-400 mb-8">Join thousands of users discovering music through emotions</p>
        <button 
          onClick={() => navigate('/signup')}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105"
        >
          Start Your Musical Journey
        </button>
      </div>
    </div>
  );
};

export default LandingPage;