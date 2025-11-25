const express = require('express');
const axios = require('axios');
const router = express.Router();

const moodMap = {
  happy: 'happy pop hits',
  sad: 'sad piano ballad',
  angry: 'heavy metal rock pop',
  neutral: 'lofi study beats',
  surprised: 'party anthem',
  fearful: 'dark cinematic suspense',
  disgusted: 'breakcore noise'
};
router.get('/search', async (req, res) => {
  const { q } = req.query;
  
  if (!q) {
    return res.status(400).json({ message: "Query parameter 'q' is required" });
  }

  console.log(`Manual Search: "${q}"`);

  try {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&entity=song&limit=12`;
    console.log(`Calling iTunes Search: ${url}`);
    
    const response = await axios.get(url);
    console.log(`iTunes search found: ${response.data.resultCount} results`);

    if (response.data.results && response.data.results.length > 0) {
      const songs = response.data.results.map(track => ({
        _id: String(track.trackId),
        title: track.trackName || 'Unknown Title',
        artist: track.artistName || 'Unknown Artist',
        cover: track.artworkUrl100?.replace('100x100bb', '300x300bb') || 'https://via.placeholder.com/300?text=No+Image',
        url: track.previewUrl || '#',
        emotion: 'Manual Search',
        source: 'iTunes'
      }));
      console.log(`Processed ${songs.length} songs for search`);
      res.json(songs);
    } else {
      console.log('No results found for search');
      res.json([]);
    }
  } catch (error) {
    console.error("Search Error:", error.message);
    res.status(500).json({ message: "Search failed: " + error.message });
  }
});

router.get('/recommend/:emotion', async (req, res) => {
  const { emotion } = req.params;
  const query = moodMap[emotion.toLowerCase()] || 'pop';
  let songs = [];

  console.log(`\n AI Request: ${emotion} -> ${query}`);

  try {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&entity=song&limit=15`;
    console.log(`Calling iTunes API: ${url}`);
    
    const response = await axios.get(url);
    console.log(`iTunes found: ${response.data.resultCount} results`);
    
    if (response.data.results && response.data.results.length > 0) {
      songs = response.data.results.map(track => ({
        _id: String(track.trackId),
        title: track.trackName || 'Unknown Title',
        artist: track.artistName || 'Unknown Artist',
        cover: track.artworkUrl100?.replace('100x100bb', '600x600bb') || 'https://via.placeholder.com/300?text=Music',
        url: track.previewUrl || '#',
        emotion: emotion,
        source: 'iTunes'
      }));
      console.log(`Processed ${songs.length} songs for ${emotion}`);
    }
  } catch (e) { 
    console.error("iTunes Failed:", e.message); 
  }
  if (songs.length === 0) {
    console.log("iTunes failed. Using Emergency Backup.");
    songs = getEmergencySongs(emotion);
  }

  const finalSongs = songs.sort(() => 0.5 - Math.random()).slice(0, 3);
  console.log(`Returning ${finalSongs.length} songs for ${emotion}`);
  res.json(finalSongs);
});

module.exports = router;