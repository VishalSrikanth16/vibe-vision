import React from 'react';
import { FaPlay, FaMusic } from 'react-icons/fa';

const SongList = ({ mood, songs, onSelectSong, onRescan }) => {
  if (!songs || songs.length === 0) return <div className="text-center mt-10">Loading tunes...</div>;

  return (
    <div className="w-full max-w-4xl flex flex-col items-center animate-fade-in px-4">
      <div className="text-center mb-8">
        <h2 className="text-xl text-gray-400">Vibe Detected</h2>
        <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 uppercase">{mood}</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {songs.map((song) => (
          <div key={song._id} onClick={() => onSelectSong(song)} className="bg-gray-800 hover:bg-gray-700 cursor-pointer rounded-xl p-4 transition transform hover:-translate-y-2 border border-gray-700 hover:border-purple-500 shadow-xl group">
            <div className="relative aspect-square rounded-lg overflow-hidden mb-3 bg-black">
              <img src={song.cover} alt={song.title} className="object-cover w-full h-full group-hover:scale-110 transition duration-500" onError={(e) => e.target.src='https://via.placeholder.com/300?text=Music'} />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition"><FaPlay className="text-white text-3xl" /></div>
            </div>
            <h3 className="font-bold text-white truncate">{song.title}</h3>
            <p className="text-sm text-gray-400 truncate">{song.artist}</p>
          </div>
        ))}
      </div>
      <button onClick={onRescan} className="mt-12 text-gray-500 hover:text-white underline">Wrong vibe? Scan again</button>
    </div>
  );
};
export default SongList;