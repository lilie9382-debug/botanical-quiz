import React, { useState } from 'react';
import { Plant } from '../types';

interface QuizCardProps {
  plant: Plant;
}

const QuizCard: React.FC<QuizCardProps> = ({ plant }) => {
  const [imageError, setImageError] = useState(false);
  const [loading, setLoading] = useState(true);

  // Reset state when plant changes
  React.useEffect(() => {
    setImageError(false);
    setLoading(true);
  }, [plant.id]);

  // Construct image path. Assuming images are in 'images/' folder named '1.jpg', '2.jpg', etc.
  const imagePath = `images/${plant.id}.jpg`;

  return (
    <div className="relative w-full aspect-square md:aspect-[4/3] bg-stone-200 rounded-2xl overflow-hidden shadow-inner border border-stone-300 group">
      {loading && !imageError && (
        <div className="absolute inset-0 flex items-center justify-center text-stone-400 bg-stone-100 animate-pulse">
          <span className="text-sm font-medium">Loading Image...</span>
        </div>
      )}
      
      {!imageError ? (
        <img
          src={imagePath}
          alt="Mystery Plant"
          className={`w-full h-full object-cover transition-all duration-700 ease-in-out ${
            loading ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          } group-hover:scale-105`}
          onLoad={() => setLoading(false)}
          onError={() => {
            setLoading(false);
            setImageError(true);
          }}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-stone-100 text-stone-500 p-6 text-center">
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mb-2 text-stone-300">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
          </svg>
          <p className="font-medium">Image not found</p>
          <p className="text-xs mt-1 text-stone-400">Please ensure <code>{imagePath}</code> exists.</p>
        </div>
      )}
      
      <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-mono">
        #{plant.id}
      </div>
    </div>
  );
};

export default QuizCard;