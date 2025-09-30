import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

import ethereumIcon from '../assets/BADGE 1.png';
import bitcoinIcon from '../assets/BTC 3.png';
import compassIcon from '../assets/USDT 1.png';
import solidityIcon from '../assets/XRP 1.png';
import polygonIcon from '../assets/AVAX 1.png';
import chainlinkIcon from '../assets/usd 1.png';
import avalancheIcon from '../assets/Polygon 1.png';

const getRandomFloatMovement = () => ({
  x: [0, Math.random() * window.innerWidth - window.innerWidth / 2], // Allow movement across full screen width
  y: [0, Math.random() * window.innerHeight - window.innerHeight / 2], // Allow movement across full screen height
  opacity: [0.1, 1, 0.1], // Fade effect for opacity
  rotate: [0, 360], // Random rotation effect
  transition: {
    repeat: Infinity,
    duration: Math.random() * 8 + 4,
    ease: "easeInOut",
    repeatType: "reverse"
  }
});


const cryptoIcons = [
  ethereumIcon,
  bitcoinIcon,
  compassIcon,
  solidityIcon,
  polygonIcon,
  chainlinkIcon,
  avalancheIcon,
  ethereumIcon,
  bitcoinIcon,
  compassIcon,
  solidityIcon,
  polygonIcon,
  chainlinkIcon,
  avalancheIcon,
  ethereumIcon,
  bitcoinIcon,
  compassIcon,
  solidityIcon,
  polygonIcon,
  chainlinkIcon,
  avalancheIcon,
  ethereumIcon,
  bitcoinIcon,
  compassIcon,
  solidityIcon,
  polygonIcon,
  chainlinkIcon,
  avalancheIcon,


];

const Herosection = ({ coin }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showCoins, setShowCoins] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchQuery.length > 0) {
      setShowCoins(true);
    } else {
      setShowCoins(false);
    }
  }, [searchQuery]);

  const handleChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleToggleCoins = () => {
    setShowCoins(prev => !prev);
  };

  const filteredCoins = coin.filter((coin) =>
    coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleNavigate = (coinId) => {
    navigate(`/cryptocurrencies/${coinId}`);
  };

  return (
    <div className="relative isolate mt-10 mx-auto max-w-3xl py-32 sm:py-48 lg:py-32">
      {/* Floating Crypto Icons Styled Like Stars */}
      {cryptoIcons.map((icon, index) => {
        const size = Math.random() * 16 + 32;
        return (
          <motion.div
            key={index}
            className="absolute"
            style={{
              top: `${Math.random() * 80 + 10}%`,
              left: `${Math.random() * 80 + 10}%`,
              width: `${size}px`,
              zIndex: -1,  // Ensure this is behind content
              pointerEvents: 'none'  // Ensure these icons are not interactable
            }}
            animate={getRandomFloatMovement()}
          >
            <img src={icon} alt="crypto-icon" className="w-full h-auto" />
          </motion.div>
        );
      })}

      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
          A trusted and secure cryptocurrency exchange.
        </h1>
        <p className="mt-6 text-lg leading-8 text-white">
          Your guide to the world of an open financial system. Get started with the easiest and most secure platform to buy and trade cryptocurrency.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          {/* Optional Content */}
        </div>
      </div>

      <div className="relative px-6 lg:px-8 mt-10">
        <div className="flex space-x-2 py-2 w-auto bg-white/10   backdrop-blur-lg border border-white/20 rounded-2xl shadow-md px-4">
          <input
            type="text"
            value={searchQuery}
            onChange={handleChange}
            placeholder="Search coins"
            className="bg-transparent text-white placeholder-white focus:outline-none focus:ring-0 border-none w-full h-16  text-lg"
          />
          <button onClick={handleToggleCoins} className="text-white">
            {showCoins ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 18.75 7.5-7.5 7.5 7.5" />
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 7.5-7.5 7.5 7.5" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 5.25 7.5 7.5 7.5-7.5m-15 6 7.5 7.5 7.5-7.5" />
              </svg>
            )}
          </button>
        </div>

        {showCoins && (
          <div className="overflow-auto h-48 bg-white shadow-md rounded-lg p-4">
            {filteredCoins.length > 0 ? (
              filteredCoins.map((coin) => (
                <div key={coin.id} onClick={() => handleNavigate(coin.id)} className="p-2 hover:bg-gray-100 flex flex-row items-center justify-between">
                  <div className='flex flex-row'>
                    <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full overflow-hidden">
                      <img src={coin.image} alt="Coin Icon" className="h-8 w-8" />
                    </div>
                    <div className='ml-5'>
                      {coin.name} ({coin.symbol})
                    </div>
                  </div>
                  <div className='flex flex-row gap-5'>
                    <h1 className="font-semibold text-md text-gray-700">$ {coin.current_price}</h1>
                    <span className="font-bold text-green-500">{coin.price_change_percentage_24}%</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500">No coins found.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Herosection;
