import React from 'react';
import { ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-hs-dark border-t border-gray-700 py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6">
          {/* Donate Button */}
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-1 rounded font-semibold text-sm transition-colors">
            Donate
          </button>
          
          {/* Discord */}
          <a href="#" className="flex items-center space-x-1 text-indigo-400 hover:text-indigo-300 text-sm transition-colors">
            <span>Discord</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          
          {/* Twitch */}
          <a href="#" className="flex items-center space-x-1 text-purple-400 hover:text-purple-300 text-sm transition-colors">
            <span>twitch</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          
          {/* Patreon */}
          <a href="#" className="flex items-center space-x-1 text-red-400 hover:text-red-300 text-sm font-bold transition-colors">
            <span>PATREON</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          
          {/* Follow */}
          <button className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm transition-colors">
            ✕ Follow
          </button>
        </div>
        
        {/* Privacy Policy */}
        <div className="text-center mt-4">
          <a href="#" className="text-hs-cyan hover:text-cyan-300 text-xs transition-colors">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;