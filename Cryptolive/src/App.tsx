import { useState, useEffect } from 'react';
import axios from "./Utils/axios"

import Homepage from './pages/Homepage'
import Coinpage from './pages/Coinpage'
import Cryptdetailpage from './pages/Cryptdetailpage';
import Exchangedetailpage from './pages/Exchangedetailpage';
import Exchangpage from './pages/Exchangpage';
import Predictionpage from './pages/Predictionpage';
import Profilepage from './pages/Profilepage';
import { login } from "./redux/reducer/AdminSlice";
import { useDispatch } from "react-redux";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useGoogleOneTapLogin } from 'react-google-one-tap-login';
import { useSelector } from 'react-redux';

type RootState = {
  admin: {
    value: {
      id: string | null;
      email: string | null;

    };
  };
};




function App() {
  const dispatch = useDispatch();
  const admindata = useSelector((state: RootState) => state.admin.value);
  const Id = admindata?.id;

  if(Id){
    
  }

  useGoogleOneTapLogin({
    onError: (error) => console.error('Google One Tap error:', error),
    onSuccess: (response) => {
      console.log('Google One Tap success:', response);
      saveUserData(response);
    },
    googleAccountConfigs: {
      client_id: '10281822974-ji67vn1i57snu4b67m0bpjp744pc5p90.apps.googleusercontent.com' 
    }
  });

  const saveUserData = async (userData: { given_name: any; email: any; picture: any; }) => {
    try {
      // Make API call to your backend using Axios
      console.log("working");
      
      const body={
        name: userData.given_name,
        email: userData.email,
        picture: userData.picture
      }
      const response = await axios.post('/login', body);
      console.log(response,'User data saved successfully');
      if (response.data.status === true) {

        console.log(response.data);


        localStorage.setItem(
            "access_token_admin",
            response.data.accessToken
        );

        dispatch(
            login({
                id: response.data.isuser.userId,
                email: response.data.isuser.userEmail,
                jwt: response.data.AccessToken,
            })
        );

       

    } else {

       console.log ("invalid email or password");
      

    }
    } catch (error) {
      console.error('Error saving user data:', error);
    }
  };
  


  return (
    <>
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/cryptocurrencies" element={<Coinpage  />} />
        <Route path="/cryptocurrencies/:id" element={<Cryptdetailpage />} />
        <Route path="/exchanges" element={<Exchangpage />} />
        <Route path="/exchanges/:id" element={<Exchangedetailpage />} />
        <Route path="/prediction" element={<Predictionpage />} />
        <Route path="/account" element={<Profilepage />} />
      </Routes>
    </BrowserRouter>

    
    
   
      
    </>
  )
}

export default App
