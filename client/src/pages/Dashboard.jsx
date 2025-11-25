import React, { useState } from 'react';
import axios from 'axios';
import { LogOut, LayoutGrid, Search as SearchIcon, Camera, Sparkles } from 'lucide-react';
import CameraComponent from '../components/Camera';
import SongList from '../components/Songlist';
import Player from '../components/Player';
import ManualSearch from '../components/ManualSearch';

const Dashboard = ({ user, onLogout }) => {
  const [view, setView] = useState('SCAN'); 
  const [appState, setAppState] = useState('IDLE'); 
  const [data, setData] = useState({ mood: null, songs: [], currentSong: null, isPlaying: false });
  const handleEmotion = async (emotion) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/songs/recommend/${emotion}`);
      setData(prev => ({ ...prev, mood: emotion, songs: res.data }));
      setAppState('SELECTION');
    } catch (e) { console.error(e); }
  };
  const playSong = (song) => {
    setData(prev => ({ ...prev, currentSong: song, isPlaying: true }));
    setAppState('PLAYING');
  };

  const reset = () => {
    setAppState('IDLE');
    setData(prev => ({ ...prev, mood: null, songs: [], currentSong: null, isPlaying: false }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 text-white overflow-hidden relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      <header className="relative z-50 w-full bg-gray-800/30 backdrop-blur-xl border-b border-gray-700 p-4 sticky top-0 flex justify-between items-center">
        <button 
          onClick={reset}
          className="flex items-center gap-2 group"
        >
          <Camera className="text-purple-400 group-hover:scale-110 transition-transform" size={28} />
          <h1 className="text-xl md:text-2xl font-black tracking-tighter">
            VIBE<span className="text-purple-400">VISION</span>
          </h1>
        </button>
        <div className="flex gap-2 bg-gray-900/50 backdrop-blur-sm p-1 rounded-full border border-gray-700">
          <button 
            onClick={() => {setView('SCAN'); reset();}} 
            className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all duration-300 ${
              view === 'SCAN' 
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg' 
                : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
            }`}
          >
            <LayoutGrid size={18} /> 
            <span className="hidden sm:inline">AI Scan</span>
          </button>

          <button 
            onClick={() => {setView('SEARCH'); reset();}} 
            className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all duration-300 ${
              view === 'SEARCH' 
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg' 
                : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
            }`}
          >
            <SearchIcon size={18} /> 
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-300 hidden md:inline bg-gray-800/50 px-3 py-1 rounded-full backdrop-blur-sm">
            {user?.email}
          </span>
          <button 
            onClick={onLogout} 
            className="bg-red-500/10 hover:bg-red-600/20 border border-red-500/30 text-red-400 hover:text-white px-3 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 backdrop-blur-sm hover:scale-105"
          >
            <LogOut size={18} /> 
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>
      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center mt-8 px-4 pb-20 mx-auto">
        {appState === 'IDLE' && (
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-purple-600/20 border border-purple-500/30 px-4 py-2 rounded-full mb-4">
              <Sparkles size={16} className="text-purple-400" />
              <span className="text-sm font-semibold text-purple-300">Welcome, {user?.email?.split('@')[0]}!</span>
            </div>
          </div>
        )}
        {view === 'SEARCH' && appState === 'IDLE' && (
          <div className="w-full flex flex-col items-center">
            <h2 className="text-3xl font-black mb-2 text-center">Search iTunes Library</h2>
            <p className="text-gray-400 mb-8 text-center">Find your favorite songs manually</p>
            <ManualSearch onSongSelect={playSong} />
          </div>
        )}
        {view === 'SCAN' && appState === 'IDLE' && (
          <div className="flex flex-col items-center animate-fade-in w-full">
            <div className="bg-gray-800/30 backdrop-blur-xl border border-gray-700 rounded-3xl p-8 w-full max-w-2xl">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-black mb-2">AI Mood Scanner</h2>
                <p className="text-gray-400">Let the camera detect your emotion and find matching music</p>
              </div>
              
              <CameraComponent onEmotionDetected={handleEmotion} />
              
              <div className="mt-6 bg-gray-700/30 backdrop-blur-sm px-6 py-4 rounded-2xl border border-gray-600 text-center">
                <p className="text-gray-300 text-sm font-medium">Hold your expression steady for 2 seconds to get accurate results</p>
              </div>
            </div>
          </div>
        )}
        {(appState === 'SELECTION' || (view === 'SEARCH' && appState === 'PLAYING')) && (
          <div className={`w-full ${appState === 'PLAYING' ? 'hidden' : 'block'}`}>
            <SongList mood={data.mood || 'Search Results'} songs={data.songs} onSelectSong={playSong} onRescan={reset} />
          </div>
        )}
        {appState === 'PLAYING' && (
          <div className="flex flex-col items-center gap-6 animate-fade-in w-full max-w-2xl">
            <div className="bg-gray-800/30 backdrop-blur-xl border border-gray-700 rounded-3xl p-8 w-full">
              <Player song={data.currentSong} isPlaying={data.isPlaying} onPlayPause={() => setData(d => ({...d, isPlaying: !d.isPlaying}))} onNext={reset} />
            </div>
            
            <button 
              onClick={() => setAppState(view === 'SCAN' ? 'SELECTION' : 'IDLE')} 
              className="text-gray-400 hover:text-white text-sm underline decoration-purple-500 underline-offset-4 transition-colors"
            >
              ← Back to {view === 'SCAN' ? 'Song List' : 'Search'}
            </button>
          </div>
        )}
      </div>
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;