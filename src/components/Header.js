import React, { useState } from 'react';
import { Menu, X, ChevronDown, User } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navItems = [
    { name: 'Leaderboards', hasDropdown: true },
    { name: 'Decks', hasDropdown: true },
    { name: 'Meta', hasDropdown: true },
    { name: 'Matchups (WIP)', hasDropdown: false },
    { name: 'Streamer Decks', hasDropdown: false },
    { name: 'Esports', hasDropdown: false },
    { name: 'Utilities', hasDropdown: true },
    { name: 'Misc', hasDropdown: true }
  ];

  return (
    <header className="bg-hs-dark border-b border-gray-700">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-hs-blue rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">HS</span>
            </div>
            <span className="text-white font-semibold hidden sm:block">HSGuru</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navItems.map((item, index) => (
              <div key={index} className="relative">
                <button 
                  className="flex items-center space-x-1 text-gray-300 hover:text-white text-sm transition-colors"
                  onMouseEnter={() => item.hasDropdown && setActiveDropdown(index)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <span>{item.name}</span>
                  {item.hasDropdown && <ChevronDown className="w-3 h-3" />}
                </button>
              </div>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 text-sm text-gray-300">
              <span>No ads & more</span>
              <span className="text-red-500 font-bold">PATREON</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <User className="w-5 h-5 text-gray-400" />
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden text-gray-300 hover:text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-700">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item, index) => (
                <a key={index} href="#" className="text-gray-300 hover:text-white py-2 text-sm">
                  {item.name}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;