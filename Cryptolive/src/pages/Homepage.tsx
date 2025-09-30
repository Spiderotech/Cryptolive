import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Herosection from '../components/Herosection';
import Coincardviewcoin from '../components/Coincardviewcoin';
import axios from "../Utils/axios";
import { motion } from 'framer-motion';
import FAQSection from '../components/FAQSection';
import WhyCryptoLive from '../components/WhyCryptoLive';
import TradeCryptoSection from '../components/TradeCryptoSection';

const generateCometStyle = (isComet = false) => {
  const size = Math.random() * 3 + 1;
  const duration = isComet ? Math.random() * 3 + 3 : Math.random() * 5 + 5;

  return {
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    width: `${size}px`,
    height: `${size}px`,
    opacity: Math.random() * 0.5 + 0.2,
    animationDuration: `${duration}s`,
    boxShadow: `0 0 ${Math.random() * 5 + 5}px rgba(255, 255, 255, 0.8)`,
    filter: isComet ? 'blur(1px)' : 'none',
    background: isComet ? 'linear-gradient(to bottom right, white, transparent)' : 'white',
    borderRadius: '50%',
    zIndex: 0
  };
};

const starVariants = {
  animate: {
    x: ["-100%", "100%"], // Horizontal movement from one side to another
    y: ["-100%", "100%"], // Optional: Add vertical movement for more randomness
    opacity: [0, 1, 0], // Fade effect
    transition: {
      duration: 10, // Slow transition for more gradual movement
      repeat: Infinity,
      ease: "linear",
      delay: Math.random() * 3 // Random delay for each star
    }
  }
};

const cometVariants = {
  animate: {
    x: ["-50%", "150%"],
    y: ["-50%", "150%"],
    opacity: [0, 1, 0.5, 0],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut",
      delay: Math.random() * 2
    }
  }
};


const Homepage = () => {
  const [cryptoData, setCryptoData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('/getallcoins');
        setCryptoData(response.data);
      } catch (error) {
        console.error('Error fetching crypto data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div
      className="min-h-screen w-full overflow-hidden relative"
      style={{
        background: 'linear-gradient(to right, black 0%, #0c1533 25%, #1b3b8b 50%, #0c1533 75%, black 100%)'
      }}
    >
      {/* Stars and Comets Background */}
      <div className="absolute top-0 left-0 w-full h-full">
        {/* Stars */}
        {Array.from({ length: 100 }).map((_, index) => (
          <motion.div
            key={`star-${index}`}
            className="absolute rounded-full bg-white"
            variants={starVariants}
            animate="animate"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              opacity: Math.random() * 0.5 + 0.2,
              animationDuration: `${Math.random() * 5 + 5}s`,
              boxShadow: `0 0 ${Math.random() * 5 + 5}px rgba(255, 255, 255, 0.8)`
            }}
          />
        ))}

        {/* Comets */}
        {Array.from({ length: 10 }).map((_, index) => (
          <motion.div
            key={`comet-${index}`}
            className="absolute"
            variants={cometVariants}
            animate="animate"
            style={generateCometStyle()}
          />
        ))}
      </div>



      <Header />
      <Herosection coin={cryptoData} />
      <Coincardviewcoin coin={cryptoData} />
      <WhyCryptoLive/>
      <TradeCryptoSection/>
      <FAQSection/>
      <Footer />
    </div>
  );
};

export default Homepage;
