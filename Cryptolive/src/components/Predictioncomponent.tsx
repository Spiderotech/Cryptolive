import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import axios from "../Utils/axios"
import DatePicker from 'react-tailwindcss-datepicker';
import Coinhistorytable from './Coinhistorytable';
import { useNavigate } from 'react-router-dom';
import Datepicker from 'flowbite-datepicker/Datepicker';

interface Coin {
    id: string;
    name: string;
    symbol: string;
    image: string;
    current_price: number;
    price_change_percentage_24h: number;
    market_cap: number;
    total_volume: number;
    low_24h: number;
    high_24h: number;
}





const Predictioncomponent: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [showCoins, setShowCoins] = useState<boolean>(false);
    const [cryptoData, setCryptoData] = useState<Coin[]>([]);
    const [buyDate, setBuyDate] = useState<string>(new Date().toISOString().split('T')[0]);
    const [sellDate, setSellDate] = useState<any>(null);
    const [amount, setAmount] = useState<string>('1');
    const [selectedCoin, setSelectedCoin] = useState<Coin | null>(null);
    const [series, setSeries] = useState<any[]>([]);
    const [calculatedData, setCalculatedData] = useState<any | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');


    const handleValueChange = (newValue: any) => {  //handle date from form
        console.log("newValue:", newValue);
        setSellDate(newValue);
    }


    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/exchanges');
    };



    useEffect(() => {
        if (searchQuery.length > 0) {
            setShowCoins(true);
        } else {
            setShowCoins(false);
        }
    }, [searchQuery]);

    // function for calclation of price ....
    const handleCalculate = () => {
        if (!sellDate) {
            setError('Please select a sell date.');
            return;
        }
        console.log(series);
        setError('');
        setLoading(true);

        setTimeout(() => {

            const sellDateYear = new Date(sellDate.startDate).getFullYear();



            const dataPointsOfYear = series[0].data.filter((dataPoint: { x: string | number | Date; }) => {
                const dataPointYear = new Date(dataPoint.x).getFullYear();
                return dataPointYear === sellDateYear;
            });

            if (dataPointsOfYear.length === 0) {
                setLoading(false);
                setError(`No data available for the sell year ${sellDateYear}.`);
                return;
            }

            // Get the closest data point to the sell date
            let closestDataPoint = dataPointsOfYear[0];
            let minDifference = Math.abs(new Date(closestDataPoint.x).getTime() - new Date(sellDate).getTime());

            for (let i = 1; i < dataPointsOfYear.length; i++) {
                const difference = Math.abs(new Date(dataPointsOfYear[i].x).getTime() - new Date(sellDate).getTime());
                if (difference < minDifference) {
                    closestDataPoint = dataPointsOfYear[i];
                    minDifference = difference;
                }
            }

            const numberOfCoins = parseFloat(amount) / selectedCoin.current_price;

            // Calculate the estimated price based on the number of coins and the price per coin

            const totalPrice = closestDataPoint.y * numberOfCoins;
            const calculatedData = {
                amount: parseFloat(amount),
                numberOfCoins,
                estimatedPrice: totalPrice,
            };

            setCalculatedData(calculatedData);

            console.log('Amount to Spend:', parseFloat(amount));
            console.log('Number of Coins:', numberOfCoins);
            console.log('estimate', closestDataPoint.y);

            console.log('Estimated Price:', totalPrice);


            setLoading(false);
        }, 800);

        // Get the sell date year

    };




    // api call for get all coin from api....

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('/getallcoins');
                setCryptoData(response.data);
                const defaultCoin = response.data.find((coin: { symbol: string; }) => coin.symbol === 'btc');
                setSelectedCoin(defaultCoin);
            } catch (error) {
                console.error('Error fetching crypto data:', error);
            }
        };
        fetchData();
    }, []);

    const handleChange = (event: { target: { value: React.SetStateAction<string>; }; }) => {
        setSearchQuery(event.target.value);
    };

    const handleToggleCoins = () => {
        setShowCoins(prev => !prev);
    };

    const filteredCoins = cryptoData.filter((coin) =>
        coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    );

    console.log(filteredCoins, "search");


    const handleSelectCoin = (coin: React.SetStateAction<null>) => {
        setSelectedCoin(coin);
        console.log(selectedCoin);

        setShowCoins(false);
        setCalculatedData(null)
    };

    useEffect(() => {
        if (selectedCoin) {
            generateFutureData(selectedCoin.current_price, selectedCoin.id);
        }
    }, [selectedCoin]);




    const top10Coins = ['bitcoin', 'ethereum', 'binancecoin', 'cardano', 'ripple', 'solana', 'polkadot', 'dogecoin', 'shibainu', 'litecoin'];

    const generateFutureData = (currentPrice: number, id: string) => {
        const currentDate = new Date();
        let data = [];
        let price = currentPrice;

        if (top10Coins.includes(id)) {
            console.log("Top 10 coin:", id);

            const increasePercentages = [5, 15, 20, 60, 70, 10, 68, 30, 40, 60];

            // Start with the current year and current price


            let currentYear = currentDate.getFullYear();
            let currentPrice = price;

            // Push the data point for the current year


            data.push({ x: currentDate.getTime(), y: currentPrice });

            increasePercentages.forEach((annualChangeRate, index) => {
                // Set the year end date for the current year
                let yearEndDate = new Date(currentYear, 11, 31); // December 31st of the current year

                // Update the price with the annual change rate
                currentPrice *= 1 + (annualChangeRate / 100);

                // Push the data point for the current year
                data.push({ x: yearEndDate.getTime(), y: currentPrice });

                // Move to the next year
                currentYear++;
            });
        } else {
            // Handling for all other coins

            let annualChangeRate = 15;  // Default logic for other coins

            for (let year = 0; year <= 20; year++) {
                // Start with the next year after the current year
                let yearEndDate = new Date(currentDate.getFullYear() + year, 11, 31); // December 31st of the year
                price *= 1 + (annualChangeRate / 100);

                // Randomize the annual change rate every 3 years
                if (year % 3 === 0) {
                    annualChangeRate = (Math.random() * 8) - 3;
                }
                data.push({ x: yearEndDate.getTime(), y: price });
            }
        }

        setSeries([{ name: selectedCoin?.name, data }]);
    };






    const options = {
        chart: {
            type: 'area',
            stacked: false,
            height: 350,
            zoom: {
                type: 'x',
                enabled: true,
                autoScaleYaxis: true
            },
            toolbar: {
                autoSelected: 'zoom'
            }
        },
        dataLabels: {
            enabled: false
        },
        markers: {
            size: 0,
        },
        fill: {
            type: 'gradient',
            gradient: {
                shadeIntensity: 1,
                inverseColors: false,
                opacityFrom: 0.5,
                opacityTo: 0,
                stops: [0, 90, 100]
            },
        },
        yaxis: {
            labels: {
                style: {
                    colors: '#ffffff',  // 🧠 Make X-axis text white
                  },
                formatter: function (val: number) {
                    return `$${val.toFixed(2)}`;
                },
            },
            title: {
                text: 'Price'
            },
        },
        xaxis: {
            type: 'datetime',
            labels: {
                style: {
                    colors: '#ffffff',  // 🧠 Make X-axis text white
                  },
                formatter: function (val: string | number | Date) {
                    return new Date(val).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
                },
            },
        },
        tooltip: {
            shared: false,
            y: {
                formatter: function (val: number) {
                    return `$${val.toFixed(2)}`;
                }
            }
        }
    };

    return (
        <>
            <div className="relative isolate px-6 lg:px-8">

                <div className="mx-auto max-w-7xl py-32 sm:py-48 lg:py-32">

                    <div className="flex space-x-2 py-2 w-full max-w-2xl mx-auto bg-white/10   backdrop-blur-lg border border-white/20 rounded-2xl shadow-md px-4">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={handleChange}
                            placeholder="Search coins"
                            className="bg-transparent text-white placeholder-white focus:outline-none focus:ring-0 border-none w-full h-16  text-lg"
                        />
                        <button onClick={handleToggleCoins} className="text-white">
                            {showCoins ? (
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 18.75 7.5-7.5 7.5 7.5" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 7.5-7.5 7.5 7.5" />
                                </svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 5.25 7.5 7.5 7.5-7.5m-15 6 7.5 7.5 7.5-7.5" />
                                </svg>
                            )}
                        </button>
                    </div>

                    {showCoins && (
                        <div className="overflow-auto h-48 w-full max-w-2xl mx-auto bg-white shadow-md rounded-lg p-4">
                            {filteredCoins.length > 0 ? (
                                filteredCoins.map((coin) => (
                                    <div key={coin.id} onClick={() => handleSelectCoin(coin)} className="p-2 hover:bg-gray-100 flex flex-row items-center justify-between">
                                        <div className='flex flex-row'>
                                            <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full overflow-hidden">
                                                <img src={coin.image} alt="Coin Icon" className="h-8 w-8" />
                                            </div>
                                            <div className='ml-5'>
                                                {coin.name} ({coin.symbol})
                                            </div>
                                        </div>
                                        <div className='flex flex-row gap-5'>
                                            <h1 className="font-semibold text-md text-gray-700">$ {coin.current_price}</h1>
                                            <span className={coin.price_change_percentage_24h >= 0 ? "font-bold text-green-500" : "font-bold text-red-500"}>
                                                {coin.price_change_percentage_24h > 0 ? `+${coin.price_change_percentage_24h}%` : `${coin.price_change_percentage_24h}%`}
                                            </span>
                                        </div>

                                    </div>
                                ))
                            ) : (
                                <div className="text-center text-gray-500">No coins found.</div>
                            )}
                        </div>
                    )}

                    {selectedCoin && (
                        <div className="flex flex-row gap-10 mt-20 ">
                            {/* Left Side: Coin Details */}
                            <div className='md:w-[35%] h-auto  rounded-2xl shadow-xl backdrop-blur-lg border border-white/20  p-6 flex flex-col gap-6'>
                                {/* Header */}
                                <div className="flex items-center gap-4">
                                    <img src={selectedCoin?.image} className="w-10 h-10" />
                                    <div>
                                        <p className="text-lg font-semibold text-white">{selectedCoin?.name}</p>
                                        <p className="text-xs text-gray-500">{selectedCoin?.symbol}</p>
                                    </div>
                                </div>

                                {/* Current Price */}
                                <p className="text-4xl font-bold text-white">${selectedCoin?.current_price}</p>

                                {/* Market Data Blocks */}
                                <div className="flex flex-col gap-4 text-sm text-gray-700 bg-white p-5 rounded-xl shadow-sm">
                                    {[
                                        { label: "Market Cap", value: `$${selectedCoin?.market_cap}` },
                                        { label: "Volume (24h)", value: `$${selectedCoin?.market_cap_change_24h}` },
                                        { label: "Total Supply", value: selectedCoin?.total_volume },
                                        { label: "Circulating Supply", value: selectedCoin?.total_supply },
                                    ].map((item, index) => (
                                        <div key={index} className="flex justify-between items-center  pb-2">
                                            <p className="font-medium">{item.label}</p>
                                            <p className="text-right">{item.value}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* Price Performance */}
                                <div>
                                    <p className="text-base font-medium mb-3">Price Performance</p>
                                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                                        <div className="bg-white p-3 rounded-xl shadow-sm">
                                            <p className="font-medium">Low (24h)</p>
                                            <p className="text-gray-900 mt-1">${cryptoData?.market_data?.low_24h?.usd}</p>
                                        </div>
                                        <div className="bg-white p-3 rounded-xl shadow-sm">
                                            <p className="font-medium">High (24h)</p>
                                            <p className="text-gray-900 mt-1">${cryptoData?.market_data?.high_24h?.usd}</p>
                                        </div>
                                        <div className="bg-white p-3 rounded-xl shadow-sm col-span-2 flex justify-between">
                                            <div>
                                                <p className="font-medium">All-time High</p>
                                                <p className="text-gray-900 mt-1">$0.0000274</p>
                                            </div>
                                            <div>
                                                <p className="font-medium">All-time Low</p>
                                                <p className="text-gray-900 mt-1">$0.0000274</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Side: Chart */}
                            <div className="flex-1 bg-white/10   backdrop-blur-lg  rounded-2xl border border-white/20 shadow-xl p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <img src={selectedCoin?.image} className="w-10 h-10" />
                                        <div>
                                            <h2 className="text-xl font-semibold">{selectedCoin?.name}</h2>
                                            <p className="text-gray-500 text-sm">{selectedCoin?.symbol?.toUpperCase()}/USD</p>
                                        </div>
                                    </div>
                                    <div className="text-3xl font-bold">${selectedCoin?.current_price}</div>
                                </div>

                                <div className="mt-6">
                                    <ReactApexChart options={options} series={series} type="area" width={800} height={500} />
                                </div>


                            </div>
                        </div>
                    )}


                    <div className="bg-white shadow-md rounded-lg w-full max-w-2xl mx-auto p-4 mb-4 mt-10 relative ">
                        <div className="flex flex-col  gap-4   justify-center">
                            <div className="flex flex-row flex-grow gap-10">
                                <div className='flex flex-col'>
                                    <label htmlFor="amount" className="mb-1 font-medium">Amount Invested</label>
                                    <input
                                        id="amount"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        className="border border-gray-300 rounded-md px-3 py-2 mb-2"
                                    />

                                </div>
                                <div className='flex flex-row items-center mt-2'>
                                    <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full overflow-hidden">
                                        <img src={selectedCoin?.image} alt="Coin Icon" className="h-8 w-8" />
                                    </div>
                                    <div className='ml-5 mt-2'>
                                        {selectedCoin?.name} ({selectedCoin?.symbol})
                                    </div>
                                </div>

                            </div>


                            <div className="flex flex-row flex-grow gap-10" >

                                <div className='flex flex-col'>
                                    <label className="mb-1 font-medium">Buy Date:</label>
                                    <div className="border border-gray-300 rounded-md w-52 px-3 py-2 mb-2">
                                        {new Date().toISOString().split('T')[0]}
                                    </div>
                                </div>
                                {/* Display Date Picker for Sell Date */}
                                <div className='flex flex-col'>
                                    <label htmlFor="sellDate" className="mb-1 font-medium">Sell Date:</label>

                                    <DatePicker
                                        value={sellDate}
                                        onChange={handleValueChange}
                                        useRange={false}
                                        asSingle={true}
                                        className="border-2 border-gray-300 w-full"
                                    />




                                </div>

                            </div>
                        </div>
                        <button
                            className="bg-blue-500 text-white font-semibold py-2 px-4 rounded-md mt-2"
                            onClick={handleCalculate}
                        >
                            {loading ? 'Calculating...' : 'Calculate'}
                        </button>
                        {error && (
                            <div className="text-red-600 mt-5">{error}</div>
                        )}
                        {loading && (
                            <div className="absolute top-0 left-0 w-full h-full bg-blue-500 bg-opacity-50 flex justify-center items-center">
                                <div className="spinner"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#FFFFFF" className="w-10 h-10">
                                    <path fillRule="evenodd" d="M6.32 1.827a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V19.5a3 3 0 0 1-3 3H6.75a3 3 0 0 1-3-3V4.757c0-1.47 1.073-2.756 2.57-2.93ZM7.5 11.25a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H8.25a.75.75 0 0 1-.75-.75v-.008Zm.75 1.5a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H8.25Zm-.75 3a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H8.25a.75.75 0 0 1-.75-.75v-.008Zm.75 1.5a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V18a.75.75 0 0 0-.75-.75H8.25Zm1.748-6a.75.75 0 0 1 .75-.75h.007a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.007a.75.75 0 0 1-.75-.75v-.008Zm.75 1.5a.75.75 0 0 0-.75.75v.008c0 .414.335.75.75.75h.007a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75h-.007Zm-.75 3a.75.75 0 0 1 .75-.75h.007a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.007a.75.75 0 0 1-.75-.75v-.008Zm.75 1.5a.75.75 0 0 0-.75.75v.008c0 .414.335.75.75.75h.007a.75.75 0 0 0 .75-.75V18a.75.75 0 0 0-.75-.75h-.007Zm1.754-6a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75v-.008Zm.75 1.5a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75h-.008Zm-.75 3a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75v-.008Zm.75 1.5a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V18a.75.75 0 0 0-.75-.75h-.008Zm1.748-6a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75v-.008Zm.75 1.5a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75h-.008Zm-8.25-6A.75.75 0 0 1 8.25 6h7.5a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-.75.75h-7.5a.75.75 0 0 1-.75-.75v-.75Zm9 9a.75.75 0 0 0-1.5 0V18a.75.75 0 0 0 1.5 0v-2.25Z" clipRule="evenodd" />
                                </svg>
                                </div>
                            </div>
                        )}
                        {calculatedData && (
                            <div className='flex justify-between mt-5'>
                                <div>
                                    <div>Amount Invested: ${calculatedData.amount.toFixed(2)}</div>
                                    <div>Number of Coins: {calculatedData.numberOfCoins}</div>
                                    <div>You're in Profit: ${calculatedData.estimatedPrice}</div>
                                    {/* Calculate profit percentage */}
                                    {/* {selectedCoin && (
                                        <div>
                                            Profit Percentage: {(selectedCoin.current_price - calculatedData.estimatedPrice) / calculatedData.estimatedPrice * 100}%
                                        </div>
                                    )} */}
                                </div>

                                <button onClick={handleClick} className="bg-green-500 text-white font-semibold py-2 px-4 h-12 rounded-md mt-2 ml-2">
                                    Buy
                                </button>
                            </div>
                        )}

                    </div>
                </div>
                <Coinhistorytable coin={selectedCoin} />
            </div >

        </>
    );
}

export default Predictioncomponent;
