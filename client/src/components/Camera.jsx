import React, { useRef, useEffect, useState } from 'react';
import * as faceapi from 'face-api.js';

const Camera = ({ onEmotionDetected }) => {
  const videoRef = useRef();
  const [status, setStatus] = useState("Initializing AI...");
  const [progress, setProgress] = useState(0);
  const currentEmotionRef = useRef(null);
  const holdStartTimeRef = useRef(0);
  const isFinalizedRef = useRef(false);

  useEffect(() => {
    const loadModels = async () => {
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri('/models'),
          faceapi.nets.faceExpressionNet.loadFromUri('/models')
        ]);
        startVideo();
      } catch (e) { 
        setStatus("Error: Check public/models folder"); 
      }
    };
    loadModels();
  }, []);

  const startVideo = () => {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => { 
        videoRef.current.srcObject = stream; 
        setStatus("Align Face"); 
      })
      .catch(() => setStatus("Camera Denied"));
  };

  const handleVideoPlay = () => {
    const interval = setInterval(async () => {
      if (!videoRef.current || videoRef.current.paused || videoRef.current.ended || isFinalizedRef.current) return;
      const detections = await faceapi.detectAllFaces(
        videoRef.current, 
        new faceapi.TinyFaceDetectorOptions()
      ).withFaceExpressions();

      if (detections.length > 0) {
        const expressions = detections[0].expressions;
        const highestEmotion = Object.keys(expressions).reduce((a, b) => 
          expressions[a] > expressions[b] ? a : b
        );
        if (highestEmotion === currentEmotionRef.current) {
          const duration = Date.now() - holdStartTimeRef.current;
          const percentage = Math.min((duration / 2000) * 100, 100); 
          
          setProgress(percentage);
          setStatus(`Holding ${highestEmotion.toUpperCase()}... ${(duration / 1000).toFixed(1)}s`);
          if (duration >= 2000) {
            isFinalizedRef.current = true; 
            setStatus(`Confirmed: ${highestEmotion.toUpperCase()}`);
            onEmotionDetected(highestEmotion); 
          }

        } else {
          currentEmotionRef.current = highestEmotion;
          holdStartTimeRef.current = Date.now();
          setProgress(0);
          setStatus(`Detecting ${highestEmotion.toUpperCase()}...`);
        }

      } else {
        currentEmotionRef.current = null;
        setProgress(0);
        setStatus("Align Face...");
      }
    }, 100); 
    return () => clearInterval(interval);
  };

  return (
    <div className="relative border-4 border-gray-700 rounded-2xl overflow-hidden w-80 h-64 bg-black shadow-2xl">
      <video 
        ref={videoRef} 
        autoPlay 
        muted 
        onPlay={handleVideoPlay} 
        className="object-cover w-full h-full transform scale-x-[-1]" 
      />
      <div className="absolute inset-x-0 bottom-0 h-3 bg-gray-800">
         <div 
           className={`h-full transition-all duration-100 ease-linear ${
             progress === 100 ? 'bg-green-500' : 'bg-gradient-to-r from-purple-500 to-pink-500'
           }`} 
           style={{ width: `${progress}%` }} 
         />
      </div>
      <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-3 py-1 rounded-full border border-white/20 backdrop-blur-md">
        {status}
      </div>
    </div>
  );
};

export default Camera;