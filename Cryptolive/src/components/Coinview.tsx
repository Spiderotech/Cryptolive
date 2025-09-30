import React, { useEffect, useState } from 'react'
import Coincard from './Coincard'
import { motion } from 'framer-motion';


const Coinview = ({ coin }) => {

    console.log(coin);




    return (
        <div className="mx-auto max-w-2xl px-4 py-5 sm:px-6 sm:py-5 lg:max-w-7xl lg:px-8 ">
            <div className="mt-5 w-full grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {coin?.slice(0, 8).map((coinItem, index) => {
          // Introduce variations in animation parameters
          const floatDistance = 5 + (index % 3) * 2; // Vary between 5px, 7px, 9px
          const duration = 2 + (index % 4) * 0.5; // Vary between 2s, 2.5s, 3s, 3.5s
          const delay = (index % 5) * 0.2; // Vary between 0s to 0.8s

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
        </div>
    )
}

export default Coinview
