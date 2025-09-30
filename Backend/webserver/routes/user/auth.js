
import CryptoController from "../../../Controller/CryptoController.js"
import userAuthImp from "../../../Database/Impliments/userAuthImp.js"
import userAuthInt from "../../../Interface/userAuthInt.js"
import userServiceImp from "../../../Database/Impliments/userServiceImp.js"
import userServiceInt from "../../../Interface/userServiceInt.js"


const CryptoRouter=(express)=>{
    const router=express.Router()
    const controller=CryptoController(userAuthInt,userAuthImp,userServiceInt,userServiceImp)
    
    router.route('/getallcoins').get(controller.getallcoins)
    router.route('/getallexchanges').get(controller.getAllExchanges)
    router.route('/getcoindetail/:coinId').get(controller.getCoinDetail)
    router.route('/getexchangesdetail').get(controller.getExchangeDetail)
    router.route('/login').post(controller.usercreation)
    router.route('/getprofile').get(controller.selectprofiledata)
   

    

    return router;

}
export default CryptoRouter ;