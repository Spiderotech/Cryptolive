import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Coinhistorytable = ({ coin }) => {
    const [selectedInterval, setSelectedInterval] = useState('1');
    const [cryptoData, setCryptoData] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(5);

    const id = coin?.id;

    const handleIntervalChange = (interval) => {
        setSelectedInterval(interval);
        setCurrentPage(1); // Reset to the first page when interval changes
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(`https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=${selectedInterval}`);
                setCryptoData(response.data);
            } catch (error) {
                console.error('Error fetching crypto data:', error);
            }
        };

        if (id) {
            fetchData();
        }
    }, [id, selectedInterval]);

    const formatDate = (timestamp) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(timestamp).toLocaleDateString("en-US", options);
    };
    

    // Pagination logic
    const lastItemIndex = currentPage * itemsPerPage;
    const firstItemIndex = lastItemIndex - itemsPerPage;
    const currentItems = cryptoData.prices?.slice(firstItemIndex, lastItemIndex);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const pageNumbers = [];
    for (let i = 1; i <= Math.ceil((cryptoData.prices?.length || 0) / itemsPerPage); i++) {
        pageNumbers.push(i);
    }
    const renderPageNumbers = () => {
        let pagesToShow = 3; 
        let startPage = Math.max(currentPage - pagesToShow, 1);
        let endPage = Math.min(currentPage + pagesToShow, pageNumbers.length);

        const paginationArray = [];

        if (startPage > 1) {
            paginationArray.push(1);
            if (startPage > 2) {
                paginationArray.push('...');
            }
        }

        for (let i = startPage; i <= endPage; i++) {
            paginationArray.push(i);
        }

        if (endPage < pageNumbers.length) {
            if (endPage < pageNumbers.length - 1) {
                paginationArray.push('...');
            }
            paginationArray.push(pageNumbers.length);
        }

        return (
            <div className="flex justify-center mt-4">
                {paginationArray.map(number => (
                    typeof number === 'number' ? (
                        <button key={number} onClick={() => paginate(number)} className={`mx-1 px-3 py-1 rounded-md ${currentPage === number ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>
                            {number}
                        </button>
                    ) : (
                        <span key={number} className="mx-1 px-3 py-1 text-gray-500">{number}</span>
                    )
                ))}
            </div>
        );
    };

    return (
        <>
            <div className="w-full sm:px-6">
                <div className="px-4 md:px-10 py-4 md:py-7  shadow-xl bg-white/10   backdrop-blur-lg  border border-white/20 rounded-tl-lg rounded-tr-lg">
                    <div className="sm:flex items-center justify-between">
                        <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold leading-normal text-white">{coin?.name} Price History</p>
                        <div className="w-96 h-10 p-1 bg-slate-200 flex flex-row items-center justify-around rounded-md">
                            <button className={`flex items-center justify-center rounded-md px-8 py-1 focus:outline-none ${selectedInterval === '1' ? 'bg-gray-300' : ''}`} onClick={() => handleIntervalChange('1')} title="1 Day">1D</button>
                            <button className={`flex items-center justify-center px-8 py-1 rounded-md focus:outline-none ${selectedInterval === '7' ? 'bg-gray-300' : ''}`} onClick={() => handleIntervalChange('7')} title="7 Days">7D</button>
                            <button className={`flex items-center justify-center px-8 py-1 rounded-md focus:outline-none ${selectedInterval === '30' ? 'bg-gray-300' : ''}`} onClick={() => handleIntervalChange('30')} title="30 Days">1M</button>
                            <button className={`flex items-center justify-center px-8 py-1 rounded-md focus:outline-none ${selectedInterval === '365' ? 'bg-gray-300' : ''}`} onClick={() => handleIntervalChange('365')} title="365 Days">1Y</button>
                        </div>
                    </div>
                </div>
                <div className="  px-4 md:px-10 pt-4 md:pt-7 pb-5 overflow-y-auto shadow-xl bg-white/10   backdrop-blur-lg border border-white/20">
                    <table className="w-full whitespace-nowrap">
                        <thead>
                            <tr className="h-16 w-full text-sm leading-none text-white">
                                <th className="font-normal text-left pl-4">Date</th>
                                <th className="font-normal text-left pl-12">Price</th>
                                <th className="font-normal text-left pl-12">Volume</th>
                                <th className="font-normal text-left pl-20">Market Cap</th>
                            </tr>
                        </thead>
                        <tbody className="w-full ">
                            {currentItems && currentItems.map((item, index) => (
                                <tr key={index} className="h-20 text-sm leading-none text-white     hover:bg-gray-100 hover:text-black border-b-1 border-t border-gray-100 ">
                                    <td className="pl-5">{formatDate(item[0])}</td>
                                    <td className="pl-10">${item[1].toFixed(2)}</td>
                                    <td className="pl-10">{cryptoData.total_volumes[firstItemIndex + index][1].toFixed(2)}</td>
                                    <td className="pl-20">{cryptoData.market_caps[firstItemIndex + index][1].toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {renderPageNumbers()}
                </div>
            </div>
        </>
    );
}

export default Coinhistorytable;
