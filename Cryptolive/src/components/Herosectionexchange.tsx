import React from 'react';
import { motion } from 'framer-motion';
import { FaEthereum, FaBitcoin, FaRegCompass } from 'react-icons/fa';
import { SiSolidity } from 'react-icons/si';
import ethereumIcon from '../assets/BADGE 1.png';
import bitcoinIcon from '../assets/BTC 3.png';
import compassIcon from '../assets/USDT 1.png';
import solidityIcon from '../assets/XRP 1.png';
import polygonIcon from '../assets/AVAX 1.png';
import chainlinkIcon from '../assets/usd 1.png';
import avalancheIcon from '../assets/Polygon 1.png';

const floatingVariants = {
    animate: {
        y: [0, -10, 0],
        transition: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
        }
    }
};

const starVariants = {
    animate: {
        x: ["-100%", "100%"], // Star moves across the screen
        y: ["-100%", "100%"], // Star moves vertically
        opacity: [0, 1, 0], // Fade effect
        transition: {
            duration: 5,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 3
        }
    }
};

const Herosectionexchange = () => {
    return (
        <div className="relative w-full h-screen overflow-hidden flex items-center justify-center">
            {/* Background Stars */}
            <div className="absolute top-0 left-0 w-full h-full">
                {Array.from({ length: 100 }).map((_, index) => (
                    <motion.div
                    key={index}
                    className="absolute rounded-full bg-white"
                    variants={starVariants}
                    animate="animate"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        width: `${Math.random() * 3 + 1}px`, // Random star size between 1px and 4px
                        height: `${Math.random() * 3 + 1}px`, // Random star size between 1px and 4px
                        opacity: Math.random() * 0.5 + 0.2, // Random opacity between 0.2 and 0.7
                        animationDuration: `${Math.random() * 5 + 5}s`,
                        boxShadow: `0 0 ${Math.random() * 5 + 5}px rgba(255, 255, 255, 0.8)` // Glow effect
                    }}
                />
                ))}
            </div>

            {/* Central Glow & Matrix */}
            <div className="relative z-10 flex items-center justify-center">
                {/* Glowing Background Circle */}
                <div className="absolute w-[600px] h-[600px] sm:w-[750px] sm:h-[750px]    rounded-full opacity-20  blur-[100px]"></div>

                {/* Alphabet Matrix Masked */}
                <div
                    className="w-[600px] h-[600px] sm:w-[750px] sm:h-[750px] text-[10px] sm:text-sm font-mono text-white/10 text-center leading-relaxed tracking-widest whitespace-pre-wrap blur-[0.5px] pointer-events-none"
                    style={{
                        WebkitMaskImage: 'radial-gradient(circle at center, white 50%, transparent 80%)',
                        maskImage: 'radial-gradient(circle at center, white 50%, transparent 80%)',
                    }}
                >
                    {Array(200).fill('A B C D E F G H I J K L M N O P Q R S T U V W X Y Z ').join('')}
                </div>
            </div>

            {/* Rotating Icons */}
            <motion.div
                className="absolute w-[700px] h-[700px] sm:w-[850px] sm:h-[850px] rounded-full flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
            >
                {/* Ethereum - Top Center */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2">
                    <img src={ethereumIcon} alt="Ethereum" className="w-16 sm:w-20" />
                </div>

                {/* Bitcoin - Top Right */}
                <div className="absolute top-[15%] right-[10%]">
                    <img src={bitcoinIcon} alt="Bitcoin" className="w-16 sm:w-20" />
                </div>

                {/* Compass - Center Right */}
                <div className="absolute top-1/2 right-0 transform -translate-y-1/2">
                    <img src={compassIcon} alt="Compass" className="w-16 sm:w-20" />
                </div>

                {/* Solidity - Bottom Right */}
                <div className="absolute bottom-[10%] right-[15%]">
                    <img src={solidityIcon} alt="Solidity" className="w-16 sm:w-20" />
                </div>

                {/* Polygon - Bottom Center */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
                    <img src={polygonIcon} alt="Polygon" className="w-16 sm:w-20" />
                </div>

                {/* Chainlink - Bottom Left */}
                <div className="absolute bottom-[15%] left-[10%]">
                    <img src={chainlinkIcon} alt="Chainlink" className="w-16 sm:w-20" />
                </div>

                {/* Avalanche - Center Left */}
                <div className="absolute top-1/2 left-0 transform -translate-y-1/2">
                    <img src={avalancheIcon} alt="Avalanche" className="w-16 sm:w-20" />
                </div>
            </motion.div>

            {/* Hero Content */}
            <div className="absolute z-20 text-center px-4">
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
            </div>
        </div>
    );
};

export default Herosectionexchange;
