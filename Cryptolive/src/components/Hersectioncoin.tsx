import React from 'react'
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

const Hersectioncoin = () => {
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
            <div className="mx-auto max-w-3xl py-32 sm:py-48 lg:py-32">

                <div className="text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
                        A trusted and secure cryptocurrency exchange.
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-white">
                        Your guide to the world of an open financial system. Get started with the easiest and most secure platform to buy and trade cryptocurrency.
                    </p>
                </div>
            </div>

        </div>
    )
}

export default Hersectioncoin
