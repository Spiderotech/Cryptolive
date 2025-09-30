import axios from "../Utils/axios"
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { logout } from '../redux/reducer/AdminSlice';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

type RootState = {
  admin: {
    value: {
      id: string | null;
      email: string | null;

    };
  };
};

const Profilecard = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [profile, setprofile] = useState<any>(null);
    const admindata = useSelector((state: RootState) => state.admin.value);
    const Id = admindata?.id;

    useEffect(() => {
        axios
          .get("/getprofile?id=" + Id)
          .then((response) => {
            console.log(response.data.profiledata);
            
            setprofile(response.data.profiledata);
            
            
          })
          .catch((response) => {
            console.error(response.message);
          });
      }, [Id]);

      const handleLogout =() => {
        
           
            dispatch(logout());
            
           
            navigate('/');
          
        
      };

    return (
        <div
            className="max-w-2xl mx-4 sm:max-w-sm md:max-w-sm lg:max-w-sm xl:max-w-sm sm:mx-auto md:mx-auto lg:mx-auto xl:mx-auto mt-24 bg-white shadow-xl rounded-lg text-gray-900 mb-32 ">
            <div className="rounded-t-lg h-32 overflow-hidden">
                <img className="object-cover object-top w-full" src='https://images.unsplash.com/photo-1549880338-65ddcdfd017b?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=400&fit=max&ixid=eyJhcHBfaWQiOjE0NTg5fQ' alt='Mountain' />
            </div>
            <div className="mx-auto w-32 h-32 relative -mt-16 border-4 border-white rounded-full overflow-hidden">
                <img className="object-cover object-center h-32" src={profile?.image} alt='profile' />
            </div>
            <div className="text-center mt-2">
                <h2 className="font-semibold">{profile?.name}</h2>
                <p className="text-gray-500">{profile?.email}</p>
            </div>
            <ul className="py-4 mt-2 text-gray-700 flex items-center justify-around">
                <li className="flex flex-col items-center justify-around">
                    <svg className="w-4 fill-current text-blue-900" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path
                            d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                   
                </li>
                
            </ul>
            <div className="p-4 border-t mx-8 mt-2">
                <button  onClick={handleLogout} className=" block mx-auto rounded-full bg-gray-900 hover:shadow-lg font-semibold text-white px-6 py-2">Logout</button>
            </div>
        </div>
    )
}

export default Profilecard
