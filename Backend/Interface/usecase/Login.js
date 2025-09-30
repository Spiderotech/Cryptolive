const Login = async (name, email, picture, dbrepository, authService) => {
    console.log(name, email, picture);

    try {
        // Check if the user exists based on the provided email
        const existingUser = await dbrepository.userexistemail(email);

        if (existingUser) {
            // User exists, perform login
            const isuser = {
                userId: existingUser._id,
                userName: existingUser.name,
                userEmail: existingUser.email,
                userimage: existingUser.image
            };

            // Generate access token
            const accessToken = await authService.generateAccessToken(isuser);

            return { status: true, isuser, accessToken };
        } else {
            // User does not exist, create a new user
            const newUser = {
                name,
                email,
                picture
                // Add other user properties as needed
            };

            // Create the new user
            const createdUser = await dbrepository.create(newUser);

            const isuser = {
                userId: createdUser._id,
                userName: createdUser.name,
                userEmail: createdUser.email,
                userimage: createdUser.image
            };

            // Generate access token for the newly created user
            const accessToken = await authService.generateAccessToken(isuser);

            return { status: true, isuser, accessToken };
        }
    } catch (error) {
        console.error('Error during login:', error);
        return { message: 'Internal server error', status: false };
    }
};

export default Login;
