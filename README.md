# VibeVision 🎵

<div align="center">

![VibeVision Banner](https://via.placeholder.com/1200x400/7C3AED/FFFFFF?text=VIBEVISION+-+AI+Music+Discovery)

**AI Powered Music Discovery Through Real-Time Emotion Detection**

[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-16+-339933?logo=node.js)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb)](https://mongodb.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css)](https://tailwindcss.com)

</div>

## 🚀 Features

### 🎭 AI Emotion Detection
- **Real-time facial expression analysis** using TensorFlow.js
- **7 emotion states**: Happy, Sad, Angry, Surprised, Fearful, Disgusted, Neutral
- **Camera integration** for instant mood detection
- **Accurate emotion classification** with pre-trained ML models

### 🎵 Smart Music Recommendations
- **Mood-based song suggestions** from iTunes API
- **3 personalized tracks** per emotion detection
- **30-second song previews** with high-quality audio
- **Album artwork** and artist information

### 🔍 Dual Search Modes
- **AI Scan Mode**: Automatic music discovery based on facial emotions
- **Manual Search**: Traditional search for specific songs and artists
- **iTunes integration** with millions of tracks

### 💫 Modern User Experience
- **Glass morphism UI design** with smooth animations
- **Responsive design** for all devices
- **Real-time music player** with playback controls
- **Secure user authentication** with JWT

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI framework with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **TensorFlow.js** - Client-side machine learning
- **React Router** - Navigation and routing
- **Axios** - HTTP client for API calls
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database for user data
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing security
- **CORS** - Cross-origin resource sharing

### APIs & Services
- **iTunes Search API** - Music catalog and metadata
- **Custom Emotion API** - Facial recognition processing
- **RESTful Architecture** - Clean API design

## 📦 Installation

### Prerequisites
- Node.js 16.0 or higher
- MongoDB Atlas account (or local MongoDB)
- Modern web browser with camera access
- Git

### 1. Clone the Repository
```git clone https://github.com/VishalSrikanth16/vibevision.git```
```cd vibevision```

# Navigate to server directory
```cd server```

# Install dependencies
```npm install```

# Create .env file with:
```echo "MONGODB_URI=your_mongodb_connection_string```
```JWT_SECRET=your_jwt_secret_key```
```PORT=5000``` 

# Start development server
``` npm run dev```
Server runs on http://localhost:5000

# Open new terminal, navigate to client directory
```cd client```

# Install dependencies
```npm install```

# Start development server
```npm start```
Client runs on http://localhost:3000

## Getting Started
1.Sign Up: Create a new account with email and password
2.Camera Access: Allow camera permissions for emotion detection
3.AI Scanning: Show your face to the camera for mood analysis
4.Music Discovery: Receive personalized song recommendations
5.Play & Enjoy: Click any song to play 30-second previews (Demo)

## Search Modes
1. 🤖 AI Scan: Perfect for discovering new music based on your current mood
2. 🔍 Manual Search: Find specific songs, artists, or albums
3. 💾 Save Favorites: Like songs to build your personal collection

## 📁 Project Structure
```
vibevision/
├── client/                 
│   ├── public/
│   │   ├── models/         
│   │   ├── index.html      
│   │   └── manifest.json   
│   ├── src/
│   │   ├── components/     
│   │   │   ├── Auth.jsx    
│   │   │   ├── Camera.jsx  
│   │   │   ├── LandingPage.jsx
│   │   │   ├── ManualSearch.jsx
│   │   │   ├── Player.jsx 
│   │   │   └── Songlist.jsx
│   │   ├── pages/          
│   │   │   └── Dashboard.jsx
│   │   ├── App.js          
│   │   └── index.js       
│   └── package.json
├── server/                 
│   ├── models/             
│   │   └── User.js         
│   ├── routes/            
│   │   ├── auth.js         
│   │   └── songs.js        
│   ├── index.js            
│   └── package.json
├── .gitignore
└── README.md
```

## 🎨 Emotion Mapping
### Emotion	Music Genre	Description
Happy	- Pop, Dance	Uplifting and energetic tracks
Sad	- Acoustic, Ballads	Emotional and reflective music
Angry	- Rock, Metal	Powerful and intense songs
Neutral	- Lo-fi, Chill	Relaxed and balanced music
Surprised	- Electronic, Party	Dynamic and unexpected tracks
Fearful	- Ambient, Cinematic	Atmospheric and tense music
Disgusted	- Alternative, Experimental	Edgy and unconventional sounds



# 🙏 Acknowledgments
TensorFlow.js team for amazing client-side ML capabilities
Apple iTunes API for comprehensive music data
React and Node.js communities for excellent documentation
Tailwind CSS for the incredible utility-first framework
All contributors and testers who helped improve VibeVision

# 📄 License
This project is licensed under the MIT License
  
