import React from 'react';
import { useNavigate } from 'react-router-dom';
import Coincard from './Coincard';
import { motion } from 'framer-motion';

const Coincardviewcoin = ({ coin }) => {
  const navigate = useNavigate();

  const handleLoadMore = () => {
    navigate('/cryptocurrencies');
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-5 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
      <h2 className="text-3xl text-center font-semibold text-white mb-4">
        Popular Cryptocurrencies
      </h2>
      <div className="mt-20 w-full grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {coin?.slice(0, 8).map((coinItem, index) => {
          const floatDistance = 5 + (index % 3) * 2;
          const duration = 2 + (index % 4) * 0.5;
          const delay = (index % 5) * 0.2;

          return (
            <motion.div
              key={index}
              animate={{ y: [0, -floatDistance, 0] }}
              transition={{
                duration: duration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: delay,
              }}
            >
              <Coincard coin={coinItem} />
            </motion.div>
          );
        })}
      </div>
      <div className="mt-10 flex justify-center">
        <button
          onClick={handleLoadMore}
          className=" btn-primary px-6 py-3 text-white border-2 border-red-50 hover:bg-blue-700 rounded-lg"
        >
          Load More
        </button>
      </div>
    </div>
  );
};

export default Coincardviewcoin;
