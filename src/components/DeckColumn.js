import React from 'react';
import DeckCard from './DeckCard';

const DeckColumn = ({ title, color, decks }) => {
  return (
    <div className="bg-hs-dark rounded-lg overflow-hidden">
      {/* Column Header */}
      <div className={`${color} px-3 py-2 text-white font-semibold text-sm`}>
        {title}
      </div>
      
      {/* Deck List */}
      <div className="p-2 space-y-1">
        {decks.map((deck, index) => (
          <DeckCard key={index} {...deck} />
        ))}
      </div>
      
      {/* Footer */}
      <div className="px-3 py-2 bg-hs-darker border-t border-gray-700">
        <div className="text-xs text-gray-400 text-center">
          Powered by: Hearthstone
        </div>
        <div className="text-xs text-hs-green text-center mt-1">
          First Streamed: Hearthstone
        </div>
        <div className="text-xs text-hs-green text-center">
          4 streamers ↑
        </div>
      </div>
    </div>
  );
};

export default DeckColumn;