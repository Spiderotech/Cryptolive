import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Exchangedetailcard from '../components/Exchangedetailcard'
import Coinlisttable from '../components/Coinlisttable'
import axios from "../Utils/axios"
import { motion } from 'framer-motion'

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
const Exchangedetailpage = () => {

  const [cryptoData, setCryptoData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('/getallcoins');
        console.log(response,"ooo");
        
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
    {/* Stars Background */}
    <div className="absolute top-0 left-0 w-full h-full">
        {Array.from({ length: 100 }).map((_, index) => (
            <motion.div
                key={index}
                className="absolute rounded-full bg-white"
                variants={starVariants}
                animate="animate"
                style={{
                    top: `${Math.random() * 100}%`, // Random vertical position
                    left: `${Math.random() * 100}%`, // Random horizontal position
                    width: `${Math.random() * 3 + 1}px`, // Random star size between 1px and 4px
                    height: `${Math.random() * 3 + 1}px`, // Random star size between 1px and 4px
                    opacity: Math.random() * 0.5 + 0.2, // Random opacity between 0.2 and 0.7
                    animationDuration: `${Math.random() * 5 + 5}s`, // Random duration for each star
                    boxShadow: `0 0 ${Math.random() * 5 + 5}px rgba(255, 255, 255, 0.8)` // Glow effect
                }}
            />
        ))}
    </div>
   <Header/>
   <Exchangedetailcard/>
   <Coinlisttable coins={cryptoData}/>

   
   </div>
  )
}

export default Exchangedetailpage
