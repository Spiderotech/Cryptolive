import React from 'react';
import { FaChartLine, FaExchangeAlt, FaUserShield, FaRocket } from 'react-icons/fa';
import bitcoinIcon from '../assets/BTC 3.png';
import { motion } from 'framer-motion';

const features = [
    {
        title: 'Live Market Data',
        description: 'Stay updated with real-time cryptocurrency prices and market trends.',
        icon: <FaChartLine className="text-indigo-500 w-6 h-6" />,
    },
    {
        title: 'Comprehensive Exchange Info',
        description: 'Access detailed information about various cryptocurrency exchanges.',
        icon: <FaExchangeAlt className="text-indigo-500 w-6 h-6" />,
    },
    {
        title: 'Secure Platform',
        description: 'Experience top-notch security measures to protect your data and assets.',
        icon: <FaUserShield className="text-indigo-500 w-6 h-6" />,
    },
    {
        title: 'Fast & Reliable',
        description: 'Enjoy swift and dependable access to all crypto-related information.',
        icon: <FaRocket className="text-indigo-500 w-6 h-6" />,
    },
];

const WhyCryptoLive = () => {
    return (
        <section className="  px-6 sm:px-12 lg:px-24  max-w-7xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-white mb-4">Why CryptoLive</h2>
                <p className="text-lg text-gray-300">
                    CryptoLive offers a comprehensive platform to track cryptocurrencies and exchanges in real-time.
                </p>
            </div>
            <div className="flex flex-col lg:flex-row items-center gap-5 ">
                {/* Left Side Image */}
                <div className="w-full lg:w-1/2 ">

                    <motion.img
                        src={bitcoinIcon}
                        alt="Floating"
                        className=" object-cover" // You can adjust width/height
                        animate={{
                            y: [0, -20, 0], // Move up by 20px then back
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            repeatType: "loop",
                            ease: "easeInOut",
                        }}
                    />
                </div>
                {/* Right Side Features */}
                <div className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-8 m-10">
                    {features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-4">
                            <div>{feature.icon}</div>
                            <div>
                                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                                <p className="text-gray-300">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyCryptoLive;
