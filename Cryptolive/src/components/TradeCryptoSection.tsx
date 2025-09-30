import React from "react";
import polygonIcon from '../assets/AVAX 1.png';
import { motion } from "framer-motion";

const TradeCryptoSection = () => {
    return (
        <section className="w-full min-h-screen flex items-center justify-center bg-transparent">
            <div className="max-w-7xl w-full px-6 py-16 flex flex-col md:flex-row items-center gap-10">

                {/* Left Text Content */}
                <div className="flex-1 text-white">
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                        Trade Over 2,000 <br /> Cryptocurrencies
                    </h1>
                    <p className="text-gray-400 text-lg mb-8 max-w-lg">
                        With DexBoss, you can trade over 2000 cryptocurrencies, including
                        the most popular and trending coins. From viral meme coins to
                        exclusive tokens only found on decentralized exchanges, DexBoss
                        keeps you ahead of the
                    </p>

                    {/* Features */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-start gap-3">
                            <span className="text-purple-400 text-2xl">*</span>
                            <p className="text-gray-300">
                                <span className="font-semibold">Top Coins :</span> Bitcoin, Ethereum, and more.
                            </p>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-purple-400 text-2xl">*</span>
                            <p className="text-gray-300">
                                <span className="font-semibold">Trending Meme Coins:</span> Be part of the buzz.
                            </p>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-purple-400 text-2xl">*</span>
                            <p className="text-gray-300">
                                <span className="font-semibold">Exclusive DEX Listings:</span> Trade coins before they hit mainstream.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Image/Graphics */}
                <div className="flex-1 flex justify-center relative">

                    <motion.img
                        src={polygonIcon}
                        alt="Floating"
                        className="object-cover" // You can adjust width/height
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
            </div>
        </section>
    );
};

export default TradeCryptoSection;
