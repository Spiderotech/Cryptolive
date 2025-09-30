import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import axios from 'axios';

const Exchangedetailcard = () => {

  const { id } = useParams();

  const [cryptoData, setCryptoData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`https://api.coingecko.com/api/v3/exchanges/${id}`);
        setCryptoData(response.data);
      } catch (error) {
        console.error('Error fetching crypto data:', error);
      }
    };

    fetchData();
  }, []);
  console.log(cryptoData);



  console.log(id);
  return (
    <div className="mx-auto max-w-3xl px-4 py-5 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8 mt-20  ">
      <div className='w-full h-auto bg-white/10   backdrop-blur-lg border border-white/20  shadow-md rounded-xl p-5'>
        <div className="flex items-center justify-between mt-5">
          <div className="flex items-center">
            <div className="w-20 h-20">
              <img className="w-full h-full" src={cryptoData?.image} alt="shib" />
            </div>
            <div className="pl-4">
              <p className="font-medium text-white">{cryptoData?.name}</p>
            </div>
          </div>
          <div className="pl-4">
            <p className="font-medium  text-white">Spot Trading Volume(24h)</p>
            <p className="text-2xl font-normal leading-none  text-white mt-3">${cryptoData?.trade_volume_24h_btc}</p>
          </div>
        </div>
        <div className="flex items-center ml-5 mt-5">
          <div className="flex flex-row gap-3">
            <p className="font-medium  text-white">{cryptoData?.country}</p>
            <p className="font-medium  text-white">{cryptoData?.year_established}</p>
          </div>

        </div>
        <div className="mt-5 ml-5">
          <a href={cryptoData?.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Visit Exchange</a>
        </div>

        <div className="flex items-center ml-5 mt-5">
          <div className="">
            <p className="font-medium text-xl  text-white">About</p>
            <p className="font-medium  text-white">{cryptoData?.description}</p>
          </div>

        </div>



      </div>

    </div>
  )
}

export default Exchangedetailcard
