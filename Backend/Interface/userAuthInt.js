

const userAuthInt = (repository) => {
    const userexistemail=(email)=>repository.userexistemail(email);
    const create=(newUser)=>repository.create(newUser);
    const userProfile=(Id)=>repository.userProfile(Id)


  return {
    userexistemail,
    create,
    userProfile

  }
}

export default userAuthInt
