

const Getprofile = async (Id,dbrepository) => {


    console.log(Id,"usecasse");
    
    try {

        const profiledata =await dbrepository.userProfile(Id)
       

        return { status: true, profiledata }

    } catch {
        return { message: 'Error getting user profile', status: false };

    }
}
export default Getprofile
