import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparklines, SparklinesLine } from 'react-sparklines';

const Coincard = ({ coin }) => {
  console.log(coin);
  
  const navigate = useNavigate();
  const handleClick = () => navigate(`/cryptocurrencies/${coin.id}`);

  // Random dummy graph (until real sparkline data)
  const randomSparkline = Array.from({ length: 20 }, () => Math.random() * 100);

  return (
    <div className="bg-white/10 backdrop-blur-lg border-white rounded-3xl border shadow-xl p-8 transition-transform hover:scale-105 cursor-pointer" onClick={handleClick}>
      <div className="flex justify-between items-center mb-4">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-lg  rounded-full overflow-hidden shadow-lg transform hover:rotate-3 transition-all duration-300">
          <img src={coin.image} alt="Coin Icon" className="h-10 w-10 object-contain drop-shadow-md" />
        </div>
        <div className="flex flex-col items-end">
          <span className={coin.price_change_percentage_24h >= 0 ? "font-bold text-green-500" : "font-bold text-red-500"}>
            {coin.price_change_percentage_24h > 0 ? `+${coin.price_change_percentage_24h}%` : `${coin.price_change_percentage_24h}%`}
          </span>
          <div className="w-24 h-14  flex justify-center  ">
            <Sparklines data={coin.sparkline_in_7d?.price || randomSparkline}>
              <SparklinesLine color={coin.price_change_percentage_24h >= 0 ? "limegreen" : "red"} style={{ fill: "none" }} />
            </Sparklines>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-sm text-white">{coin.symbol}</h3>
        <h1 className="font-semibold text-xl text-white">$ {coin.current_price}</h1>
      </div>
    </div>
  );
};

export default Coincard;
