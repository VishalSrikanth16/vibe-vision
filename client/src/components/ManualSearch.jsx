import React, { useState } from 'react';
import axios from 'axios';
import { Search, Loader } from 'lucide-react';

const ManualSearch = ({ onSongSelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    setResults([]);

    try {
      console.log(`Frontend searching for: ${query}`);
      const res = await axios.get(`http://localhost:5000/api/songs/search?q=${encodeURIComponent(query)}`);
      console.log(`Search results:`, res.data);
      setResults(res.data);
    } catch (error) {
      console.error("Search failed:", error);
      setError('Search failed. Please try again.');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl animate-fade-in px-4">
      <form onSubmit={handleSearch} className="relative mb-8">
        <input
          type="text"
          placeholder="Search for songs, artists, or vibes..."
          className="w-full bg-gray-800 border border-gray-700 text-white rounded-full py-4 px-6 pl-14 focus:outline-none focus:border-purple-500 transition shadow-lg"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Search className="absolute left-5 top-4 text-gray-400" size={24} />
        <button 
          type="submit" 
          disabled={loading}
          className="absolute right-2 top-2 bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-full font-bold transition disabled:opacity-50"
        >
          {loading ? <Loader className="animate-spin" size={20} /> : "Go"}
        </button>
      </form>

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl mb-4 text-center">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-96 overflow-y-auto custom-scrollbar">
        {results.map((song) => (
          <div 
            key={song._id}
            onClick={() => onSongSelect(song)}
            className="flex items-center gap-4 bg-gray-800/50 p-3 rounded-xl hover:bg-gray-700 cursor-pointer transition border border-gray-700/50 hover:border-purple-500"
          >
            <img 
              src={song.cover} 
              alt="album art" 
              className="w-16 h-16 rounded-lg object-cover" 
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300?text=No+Image';
              }}
            />
            <div className="overflow-hidden">
              <h4 className="font-bold truncate text-white">{song.title}</h4>
              <p className="text-sm text-gray-400 truncate">{song.artist}</p>
            </div>
          </div>
        ))}
        
        {results.length === 0 && !loading && query && !error && (
          <p className="text-center text-gray-500 w-full col-span-2 py-8">
            No results found for "{query}"
          </p>
        )}
      </div>
    </div>
  );
};

export default ManualSearch;