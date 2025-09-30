import React, { useEffect, useState } from 'react';
import Exchangecard from './Exchangecard';
import axios from "../Utils/axios"
import { motion } from 'framer-motion';

const Exchangecardview = () => {
    const [cryptoData, setCryptoData] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [cardsPerPage] = useState(20); // Change the number of cards per page if needed

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('/getallexchanges');
                setCryptoData(response.data);
            } catch (error) {
                console.error('Error fetching crypto data:', error);
            }
        };

        fetchData();
    }, []);

    console.log(cryptoData);
    

   
    const indexOfLastCard = currentPage * cardsPerPage;
    const indexOfFirstCard = indexOfLastCard - cardsPerPage;
    const currentCards = cryptoData.slice(indexOfFirstCard, indexOfLastCard);

  
    const paginate = pageNumber => setCurrentPage(pageNumber);

    return (
        <div className="mx-auto max-w-2xl px-4 py-5 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8 ">
            <h2 className="text-3xl text-center font-semibold text-white mb-4">Featured Exchanges</h2>
            <div className="mt-10 w-full grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {currentCards.map((card, index) => {
          // Introduce variations in animation parameters
          const floatDistance = 5 + (index % 3) * 2; // Vary between 5px, 7px, 9px
          const duration = 2 + (index % 4) * 0.5; // Vary between 2s, 2.5s, 3s, 3.5s
          const delay = (index % 5) * 0.2; // Vary between 0s to 0.8s

          return (
            <motion.div
              key={card.id}
              animate={{ y: [0, -floatDistance, 0] }}
              transition={{
                duration: duration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: delay,
              }}
            >
              <Exchangecard exchange={card} />
            </motion.div>
          );
        })}
            </div>
            <div>
                <div className="max-w-8xl mx-auto container py-10">
                    <ul className="flex justify-center items-center">
                        {[...Array(Math.ceil(cryptoData.length / cardsPerPage)).keys()].map(number => (
                            <li key={number}>
                                <span onClick={() => paginate(number + 1)} className={`flex text-indigo-700 hover:bg-indigo-600 hover:text-white text-base leading-tight font-bold cursor-pointer shadow transition duration-150 ease-in-out mx-2 sm:mx-4 rounded px-3 py-2 focus:outline-none ${currentPage === number + 1 ? 'bg-indigo-600 text-white' : ''}`}>
                                    {number + 1}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Exchangecardview;
