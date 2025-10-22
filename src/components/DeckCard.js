import React from 'react';
import { Star } from 'lucide-react';

const DeckCard = ({ name, rank, winRate, games }) => {
  const getRarityClass = (rank) => {
    if (rank <= 3) return 'card-rarity-legendary';
    if (rank <= 6) return 'card-rarity-epic';
    if (rank <= 8) return 'card-rarity-rare';
    return 'card-rarity-common';
  };

  return (
    <div className={`deck-card bg-hs-darker rounded p-2 cursor-pointer ${getRarityClass(rank)}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2">
            <span className="text-white font-medium text-xs bg-gray-700 px-1 rounded">
              {rank}
            </span>
            <span className="text-white text-xs truncate">{name}</span>
          </div>
          
          <div className="flex items-center justify-between mt-1">
            <div className="flex items-center space-x-1">
              <Star className="w-3 h-3 text-yellow-400 fill-current" />
              <span className="text-xs text-gray-300">{winRate}</span>
            </div>
            <span className="text-xs text-gray-400">{games}</span>
          </div>
        </div>
        
        <div className="ml-2 w-8 h-6 bg-gray-600 rounded flex-shrink-0">
          {/* Card image placeholder */}
        </div>
      </div>
    </div>
  );
};

export default DeckCard;