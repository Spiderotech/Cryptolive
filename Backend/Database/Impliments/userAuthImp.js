import User from "../Models/userModel.js"
const userAuthImp = () => {

    const userexistemail = (email) => User.findOne({ email: email });


    const create = (newUser) => {
       
        const newuser = new User({
          name:newUser.name,
          email:newUser.email,
          image:newUser.picture,
    
        })
        return newuser.save()
    
      }

      const userProfile = async (userId) => {
       
        return await User.findById(userId)
      }
  


    return{
        userexistemail,
        create,
        userProfile

    }
}

export default userAuthImp
