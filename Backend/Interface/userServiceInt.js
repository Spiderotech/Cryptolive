

const userServiceInt = (repository) => {

    const generateAccessToken = (userId) => repository.generateAccessToken(userId);



  return{
    generateAccessToken

  }
}

export default userServiceInt
