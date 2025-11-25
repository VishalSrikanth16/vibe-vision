import React, { useRef, useEffect } from 'react';
import { FaPlay, FaPause, FaForward, FaHeart, FaRegHeart, FaShare } from 'react-icons/fa';

const Player = ({ song, isPlaying, onPlayPause, onNext }) => {
  const audioRef = useRef(null);

  useEffect(() => {
    if (song && audioRef.current) {
      if (isPlaying) audioRef.current.play().catch(e => console.log("Play error", e));
      else audioRef.current.pause();
    }
  }, [isPlaying, song]);
  const getSongDescription = () => {
    if (!song) return '';
    
    const descriptions = {
      happy: `"${song.title}" by ${song.artist} is an uplifting track that perfectly captures the essence of joy and positivity. With its infectious melody and vibrant energy, this song is guaranteed to brighten your mood and get you moving. The cheerful instrumentation and upbeat rhythm make it a perfect choice for moments when you need a musical boost.`,
      sad: `"${song.title}" by ${song.artist} is a heartfelt ballad that beautifully expresses emotions of longing and reflection. The poignant lyrics and soulful delivery create an intimate listening experience that resonates with deep emotions and personal connections.`,
      angry: `"${song.title}" by ${song.artist} delivers raw energy and powerful emotions through intense instrumentation and passionate vocals. A cathartic experience that channels strong feelings into musical expression, perfect for moments when you need to release tension.`,
      neutral: `"${song.title}" by ${song.artist} offers a balanced and soothing musical journey. Perfect for moments of relaxation and contemplation with its smooth melodies and thoughtful composition that creates a peaceful atmosphere.`,
      surprised: `"${song.title}" by ${song.artist} brings unexpected twists and exciting musical elements that keep listeners engaged and delighted. A track full of pleasant surprises and dynamic changes that capture the essence of wonder and excitement.`,
      fearful: `"${song.title}" by ${song.artist} creates an atmospheric soundscape that evokes tension and mystery. The haunting melodies and dramatic arrangements build a captivating auditory experience that draws you into its emotional landscape.`,
      disgusted: `"${song.title}" by ${song.artist} explores edgy and unconventional musical territories with bold sounds and provocative themes that challenge traditional boundaries and push creative limits.`
    };

    return descriptions[song.emotion] || `"${song.title}" by ${song.artist} is a captivating track that resonates with your current mood. This personalized recommendation from VibeVision's AI music discovery system matches the emotional vibe detected through our advanced facial recognition technology. Enjoy this carefully selected piece that aligns perfectly with your current emotional state.`;
  };

  if (!song) return null;

  return (
    <div className="bg-gray-800/30 backdrop-blur-xl border border-gray-700 rounded-3xl p-8 shadow-2xl w-full max-w-4xl mt-6 mx-4">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <div className="flex flex-col items-center space-y-6 flex-shrink-0 w-full lg:w-auto">
          <img 
            src={song.cover} 
            alt="Album Art" 
            className={`w-56 h-56 rounded-full border-4 border-purple-500 object-cover shadow-2xl ${
              isPlaying ? 'animate-[spin_10s_linear_infinite]' : ''
            }`} 
          />
          
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white truncate max-w-xs">{song.title}</h2>
            <p className="text-lg text-purple-400 mt-1">{song.artist}</p>
            <p className="text-sm text-gray-400 mt-2 capitalize">{song.emotion} mood • {song.source}</p>
          </div>

          <audio ref={audioRef} src={song.url} onEnded={onNext} />
          
          <div className="flex gap-6 items-center">
            <button 
              onClick={onPlayPause} 
              className="w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full flex items-center justify-center hover:scale-105 transition transform shadow-lg"
            >
              {isPlaying ? <FaPause size={18} /> : <FaPlay size={18} className="ml-1" />}
            </button>
            <button 
              onClick={onNext} 
              className="text-gray-400 hover:text-white transition-colors"
              title="Next song"
            >
              <FaForward size={24}/>
            </button>
          </div>
          <div className="flex gap-4 mt-2">
            <button className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors">
              <FaRegHeart size={18} />
              <span className="text-sm">Like</span>
            </button>
            <button className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors">
              <FaShare size={16} />
              <span className="text-sm">Share</span>
            </button>
          </div>
        </div>
        <div className="flex-1 w-full">
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 h-full">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="w-2 h-6 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full"></span>
              About This Track
            </h3>
            <p className="text-gray-300 leading-relaxed text-base">
              {getSongDescription()}
            </p>
            <div className="mt-6 pt-4 border-t border-gray-600">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span className="capitalize">Detected mood:</span>
                <span className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm border border-purple-500/30">
                  {song.emotion}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Player;