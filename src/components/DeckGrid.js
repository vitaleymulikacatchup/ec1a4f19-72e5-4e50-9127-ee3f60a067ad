import React from 'react';
import DeckColumn from './DeckColumn';

const DeckGrid = () => {
  const deckColumns = [
    {
      title: 'Murloc Priest',
      color: 'bg-gray-600',
      decks: [
        { name: 'Elemental Murloc', rank: 1, winRate: '64.2%', games: '2.1k' },
        { name: 'Cariel Paladin', rank: 2, winRate: '62.8%', games: '1.8k' },
        { name: 'Elemental Mage', rank: 3, winRate: '61.5%', games: '3.2k' },
        { name: 'Pirate Warrior', rank: 4, winRate: '60.9%', games: '4.1k' },
        { name: 'Elemental Shaman', rank: 5, winRate: '59.7%', games: '2.8k' },
        { name: 'Questline Priest', rank: 6, winRate: '58.4%', games: '1.5k' },
        { name: 'Deathrattle DH', rank: 7, winRate: '57.9%', games: '2.3k' },
        { name: 'Shadow Priest', rank: 8, winRate: '56.8%', games: '3.7k' },
        { name: 'Elemental Shaman', rank: 9, winRate: '55.2%', games: '1.9k' },
        { name: 'Cariel Paladin', rank: 10, winRate: '54.7%', games: '2.6k' }
      ]
    },
    {
      title: 'Elemental Shaman',
      color: 'bg-hs-blue',
      decks: [
        { name: 'Elemental Shaman', rank: 1, winRate: '65.1%', games: '3.4k' },
        { name: 'Pirate Warrior', rank: 2, winRate: '63.7%', games: '2.9k' },
        { name: 'Deathrattle DH', rank: 3, winRate: '62.3%', games: '1.7k' },
        { name: 'Pirate Rogue', rank: 4, winRate: '61.8%', games: '4.2k' },
        { name: 'Pirate Warrior', rank: 5, winRate: '60.4%', games: '3.1k' },
        { name: 'Fel DH', rank: 6, winRate: '59.9%', games: '2.5k' },
        { name: 'Elemental Shaman', rank: 7, winRate: '58.6%', games: '1.8k' },
        { name: 'Deathrattle DH', rank: 8, winRate: '57.2%', games: '3.6k' },
        { name: 'Elemental Mage', rank: 9, winRate: '56.8%', games: '2.2k' },
        { name: 'Pirate Warrior', rank: 10, winRate: '55.3%', games: '4.8k' }
      ]
    },
    {
      title: 'Elemental Mage',
      color: 'bg-hs-cyan',
      decks: [
        { name: 'Elemental Mage', rank: 1, winRate: '66.8%', games: '2.7k' },
        { name: 'Pirate Rogue', rank: 2, winRate: '64.2%', games: '3.5k' },
        { name: 'Stellar Balance', rank: 3, winRate: '62.9%', games: '1.9k' },
        { name: 'Pirate Warrior', rank: 4, winRate: '61.7%', games: '4.3k' },
        { name: 'Murloc Shaman', rank: 5, winRate: '60.5%', games: '2.1k' },
        { name: 'Mech Paladin', rank: 6, winRate: '59.8%', games: '3.8k' },
        { name: 'Elemental Shaman', rank: 7, winRate: '58.4%', games: '2.6k' },
        { name: 'Carving Carnage', rank: 8, winRate: '57.1%', games: '1.4k' },
        { name: 'Pirate Warrior', rank: 9, winRate: '56.7%', games: '5.2k' },
        { name: 'Elemental Mage', rank: 10, winRate: '55.9%', games: '3.1k' }
      ]
    },
    {
      title: 'Across the Timelines',
      color: 'bg-hs-orange',
      decks: [
        { name: 'Community Events', rank: 1, winRate: '67.3%', games: '1.8k' },
        { name: 'Patch Notes', rank: 2, winRate: '65.9%', games: '2.4k' },
        { name: 'Patch Notes', rank: 3, winRate: '64.1%', games: '3.7k' },
        { name: 'Warcraft Heroes Pair and Future Metas in Across the Timelines Hearthstone Expansion', rank: 4, winRate: '62.8%', games: '1.6k' },
        { name: 'Patch Notes', rank: 5, winRate: '61.4%', games: '2.9k' }
      ]
    },
    {
      title: 'Paladin (2)',
      color: 'bg-hs-green',
      decks: [
        { name: 'Pirate', rank: 1, winRate: '68.2%', games: '4.1k' },
        { name: 'Elemental Shaman', rank: 2, winRate: '66.7%', games: '2.8k' },
        { name: 'Elemental', rank: 3, winRate: '65.3%', games: '3.5k' },
        { name: 'Deathrattle', rank: 4, winRate: '63.9%', games: '1.9k' },
        { name: 'Elemental Shaman', rank: 5, winRate: '62.5%', games: '2.7k' },
        { name: 'Pirate Warrior', rank: 6, winRate: '61.1%', games: '4.6k' },
        { name: 'Elemental Shaman', rank: 7, winRate: '59.8%', games: '3.2k' },
        { name: 'Elemental Mage', rank: 8, winRate: '58.4%', games: '2.1k' },
        { name: 'Pirate Warrior', rank: 9, winRate: '57.2%', games: '5.8k' },
        { name: 'Elemental Shaman', rank: 10, winRate: '56.7%', games: '2.4k' }
      ]
    },
    {
      title: 'Elemental Mage',
      color: 'bg-hs-cyan',
      decks: [
        { name: 'Elemental', rank: 1, winRate: '69.1%', games: '3.3k' },
        { name: 'Pirate', rank: 2, winRate: '67.8%', games: '4.7k' },
        { name: 'Elemental', rank: 3, winRate: '66.4%', games: '2.6k' },
        { name: 'Elemental Shaman', rank: 4, winRate: '65.2%', games: '1.8k' },
        { name: 'Elemental', rank: 5, winRate: '63.9%', games: '3.9k' },
        { name: 'Elemental Shaman', rank: 6, winRate: '62.7%', games: '2.3k' },
        { name: 'Elemental', rank: 7, winRate: '61.5%', games: '4.1k' },
        { name: 'Elemental Shaman', rank: 8, winRate: '60.3%', games: '2.9k' },
        { name: 'Elemental', rank: 9, winRate: '59.1%', games: '3.7k' },
        { name: 'Elemental Shaman', rank: 10, winRate: '57.8%', games: '2.2k' }
      ]
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {deckColumns.map((column, index) => (
        <DeckColumn key={index} {...column} />
      ))}
    </div>
  );
};

export default DeckGrid;