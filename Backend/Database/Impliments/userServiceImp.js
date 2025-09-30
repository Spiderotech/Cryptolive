import config from "../../config/config.js"
import jwt from 'jsonwebtoken';

const userServiceImp = () => {
    const generateAccessToken=(user)=>jwt.sign({user},config.ACESS_TOKEN_SCERET,{expiresIn:'25m'})

    return{
        generateAccessToken

    }
}

export default userServiceImp
