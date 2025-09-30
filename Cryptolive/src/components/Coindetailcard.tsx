import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import ReactApexChart from 'react-apexcharts';
import dayjs from 'dayjs';
import axios from "../Utils/axios"
import Coinhistorytable from './Coinhistorytable';

function Coindetailcard() {

    const { id } = useParams();


    console.log(id);

    const [cryptoData, setCryptoData] = useState([]);
    const [cryptochartData, setCryptochartData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(`/getcoindetail/${id}`);
                setCryptoData(response.data);
            } catch (error) {
                console.error('Error fetching crypto data:', error);
            }
        };

        fetchData();
    }, []);
    console.log(cryptoData);


    const [chartType, setChartType] = useState('candlestick');

    const [selectedInterval, setSelectedInterval] = useState('1');
    const lineColor = '#00E396';


    const [chartData, setChartData] = useState({
        series: [{ data: [] }],
        options: {
          chart: {
            height: 350,
            type: 'candlestick',
            background: 'transparent',  // (optional) transparent background
            toolbar: { show: false },   // (optional) hide download menu
          },
          annotations: {},
          tooltip: {
            enabled: true,
            theme: 'dark', // (optional) make tooltip dark to match dark theme
          },
          xaxis: {
            type: 'category',
            labels: {
              style: {
                colors: '#ffffff',  // 🧠 Make X-axis text white
              },
              formatter: function (val) {
                return dayjs(val).format('MMM DD HH:mm');
              },
            },
          },
          yaxis: {
            labels: {
              style: {
                colors: '#ffffff',  // 🧠 Make Y-axis text white
              },
            },
            tooltip: {
              enabled: true,
            },
          },
          grid: {
            borderColor: 'rgba(255,255,255,0.1)', // (optional) soft white grid lines
          },
        },
      });
      

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(`https://api.coingecko.com/api/v3/coins/${id}/ohlc?vs_currency=usd&days=${selectedInterval}`);
                const formattedData = response.data.map(item => ({
                    x: new Date(item[0]),
                    y: chartType === 'candlestick' ? [item[1], item[2], item[3], item[4]] : item[4]
                }));
                setChartData(prevData => ({
                    ...prevData,
                    series: [{ name: chartType, data: formattedData }],
                    options: {
                        ...prevData.options,
                        chart: {
                            ...prevData.options.chart,
                            type: chartType,
                        },
                        colors: chartType === 'line' ? [lineColor] : ['#FF456', '#008FFB']
                    }
                }));
            } catch (error) {
                console.error('Error fetching chart data:', error);
            }
        };
        fetchData();
    }, [id, selectedInterval, chartType]);

    const handleIntervalChange = (interval: React.SetStateAction<string>) => {
        setSelectedInterval(interval);
    };

    const handleChartTypeChange = (type) => {
        setChartType(type);
    };





    return (
        <div className="mx-auto max-w-3xl  px-4 py-5 sm:px-6 sm:py-2 lg:max-w-7xl lg:px-8 mt-28   ">
            <div className='flex flex-col md:flex-row gap-5 mb-20'>
                <div className='md:w-[35%] h-auto  rounded-2xl shadow-xl bg-white/10   backdrop-blur-lg border border-white/20  p-6 flex flex-col gap-6'>
                    {/* Header */}
                    <div className="flex items-center gap-4">
                        <img src={cryptoData?.image?.large} className="w-10 h-10" />
                        <div>
                            <p className="text-lg font-semibold text-white">{cryptoData?.name}</p>
                            <p className="text-xs text-gray-500">{cryptoData?.symbol?.toUpperCase()}</p>
                        </div>
                    </div>

                    {/* Current Price */}
                    <p className="text-4xl font-bold text-white">${cryptoData?.market_data?.current_price?.usd}</p>

                    {/* Market Data Blocks */}
                    <div className="flex flex-col gap-4 text-sm text-gray-700 bg-white p-5 rounded-xl shadow-sm">
                        {[
                            { label: "Market Cap", value: `$${cryptoData?.market_data?.market_cap?.usd}` },
                            { label: "Volume (24h)", value: `$${cryptoData?.market_data?.total_volume?.usd}` },
                            { label: "Total Supply", value: cryptoData?.market_data?.total_supply },
                            { label: "Circulating Supply", value: cryptoData?.market_data?.circulating_supply },
                        ].map((item, index) => (
                            <div key={index} className="flex justify-between items-center  pb-2">
                                <p className="font-medium">{item.label}</p>
                                <p className="text-right">{item.value}</p>
                            </div>
                        ))}
                    </div>

                    {/* Price Performance */}
                    <div>
                        <p className="text-base font-medium mb-3 text-white">Price Performance</p>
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

                <div className="flex-1 bg-white/10   backdrop-blur-lg  rounded-2xl border border-white/20 shadow-xl p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <img src={cryptoData?.image?.large} className="w-10 h-10" />
                            <div>
                                <h2 className="text-xl font-semibold text-white">{cryptoData?.name}</h2>
                                <p className="text-white text-sm">{cryptoData?.symbol?.toUpperCase()}/USD</p>
                            </div>
                        </div>
                        <div className="text-3xl font-bold text-white">${cryptoData?.market_data?.current_price?.usd}</div>
                    </div>

                    <div className="mt-6">
                        <ReactApexChart options={chartData.options} series={chartData.series} type={chartType} height={400} />
                    </div>

                    <div className="flex  gap-5 mt-4">
                        {["1", "7", "30", "365"].map(interval => (
                            <button
                                key={interval}
                                onClick={() => setSelectedInterval(interval)}
                                className={`text-sm px-4 py-1 rounded-full ${selectedInterval === interval ? "bg-gray-800 text-white" : "bg-gray-100 text-gray-600"}`}
                            >
                                {interval === "1" ? "1D" : interval === "7" ? "7D" : interval === "30" ? "1M" : "1Y"}
                            </button>
                        ))}
                    </div>
                </div>

            </div>
            <Coinhistorytable coin={cryptoData} />

        </div>
    )
}

export default Coindetailcard
