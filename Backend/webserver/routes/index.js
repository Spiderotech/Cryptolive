import CryptoRouter from "./user/auth.js"

const  routes=( app,express)=>{
    app.use('/api/v1/crypto',CryptoRouter(express))
    

}
export default routes