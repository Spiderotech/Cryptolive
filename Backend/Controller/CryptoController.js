import axios from "axios";
import NodeCache from "node-cache";
import Login from "../Interface/usecase/Login.js";
import Getprofile from "../Interface/usecase/Getprofile.js";


const myCache = new NodeCache({ stdTTL: 300 }); // Cache for 5 minutes

const CryptoController = (userAuthInt,userAuthImp,userServiceInt,userServiceImp) => {

    const dbrepository = userAuthInt(userAuthImp())
    const authService = userServiceInt(userServiceImp())

    const getallcoins = async (req, res) => {


        try {
            const cacheKey = "allcoins";
            const cachedData = myCache.get(cacheKey);

            if (cachedData) {
                console.log("Serving from cache") ;
                res.json(cachedData);
            } else {
                const response = await axios.get('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=true&locale=en');
                console.log(response.data[0], "Fetched from API");
                myCache.set(cacheKey, response.data);
                res.json(response.data);
            }
        } catch (error) {
            console.error('Error fetching crypto data:', error);
            res.status(500).json({ error: 'Error fetching crypto data' });
        }
    }


    const getAllExchanges = async (req, res) => {
        try {
            const cacheKey = "allexchanges";
            const cachedData = myCache.get(cacheKey);

            if (cachedData) {
                console.log("Serving exchanges from cache");
                res.json(cachedData);
            } else {
                const response = await axios.get('https://api.coingecko.com/api/v3/exchanges');
                console.log(response.data[0], "Fetched exchanges from API");
                myCache.set(cacheKey, response.data);
                res.json(response.data);
            }
        } catch (error) {
            console.error('Error fetching exchanges:', error);
            res.status(500).json({ error: 'Error fetching exchanges' });
        }
    };


    const getCoinDetail = async (req, res) => {
        const { coinId } = req.params;
        const cacheKey = `coin_${coinId}`;
        const cachedData = myCache.get(cacheKey);
        if (cachedData) {
            console.log("Serving coin detail from cache");
            res.json(cachedData);
        } else {
            try {
                const response = await axios.get(`https://api.coingecko.com/api/v3/coins/${coinId}`);
                myCache.set(cacheKey, response.data);
                res.json(response.data);
            } catch (error) {
                console.error(`Error fetching details for coin ${coinId}:`, error);
                res.status(500).json({ error: `Error fetching details for coin ${coinId}` });
            }
        }
    };

    const getExchangeDetail = async (req, res) => {
        const { exchangeId } = req.params;
        const cacheKey = `exchange_${exchangeId}`;
        const cachedData = myCache.get(cacheKey);
        if (cachedData) {
            console.log("Serving exchange detail from cache");
            res.json(cachedData);
        } else {
            try {
                const response = await axios.get(`https://api.coingecko.com/api/v3/exchanges/${exchangeId}`);
                myCache.set(cacheKey, response.data);
                res.json(response.data);
            } catch (error) {
                console.error(`Error fetching details for exchange ${exchangeId}:`, error);
                res.status(500).json({ error: `Error fetching details for exchange ${exchangeId}` });
            }
        }
    };

    const usercreation = async (req, res) => {
        // Extract user data from the request body
       

        console.log(req.body,"opdd");

        const { name,email,picture } = req.body
    
        try {
            Login(name,email,picture, dbrepository, authService).then((response) => {
                console.log(response, "login");
                res.json(response)
    
            }).catch((err) => console.log(err))
        } catch (error) {
            console.error('Error saving user data:', error);
            
            res.status(500).json({ message: 'Internal server error' });
        }
    };

    const selectprofiledata=(req,res)=>{
        const Id = req.query.id;
        console.log(Id,"auth");
       
        Getprofile(Id,dbrepository).then((response)=>{
            console.log(response);
            res.json(response)
    
        }).catch((err)=>console.log(err))
    
     }
    

    return {
        getallcoins,
        getAllExchanges,
        getCoinDetail,
        getExchangeDetail,
        usercreation,
        selectprofiledata
    }
}

export default CryptoController;
