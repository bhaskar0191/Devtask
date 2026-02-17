import React from 'react'
import { MdHome } from "react-icons/md";
import {useNavigate} from 'react-router-dom'
import Leanding from './Leanding.jsx';
import Create from './Create.jsx';
import Login from './Login.jsx';
import Profile from './Profile.jsx';
import Navbar from './Navbar.jsx';
import { RxDashboard } from "react-icons/rx";
import { LuLayoutList } from "react-icons/lu";

const HomepageOne = () => {
  const navigate = useNavigate();
  return (
     <div className='flex flex-col'>
        <Navbar/>
        <div className=' flex flex-row items-center text-4xl justify-end w-full h-20 mr-5 pr-5'>
            <a href="/homepageOne" onClick={(e) => {e.preventDefault(); navigate('/homepageOne')}}>
            <RxDashboard /></a>
            <a href="/homepageTwo" onClick={(e) => {e.preventDefault(); navigate('/homepageTwo')}}><LuLayoutList /></a>
        </div>
    <div className='flex flex-row h-screen justify-center items-start mt-5'>   
      <div className='flex flex-row h-screen justify-center-safe items-start mt-4 gap-2'>
        <div>
          <h3 className='ml-5'>Leanding screen</h3>
          <div className='flex flex-row'>
             <MdHome className='bg-blue-500 rounded-bl-md text-emerald-100'/>
             <a href=""nding  onClick={(e) => navigate('/leandingpage')}><Leanding /></a>
          </div>
        </div>
          <div>
            <h3> Create Screen</h3>
            <a href="" onClick={(e) => navigate('/createpage')}><Create/></a>
          </div>
          <div>
            <h3>Login Screen</h3>
              <a href="" onClick={(e) => navigate('/loginpage')}> <Login/></a>
          </div>
          <div>
            <h3>Profile Screen</h3>
            <a href="" onClick={(e) => navigate('/profilepage')}><Profile/></a>
          </div>
      </div>
    </div>
    </div>
  )
}

export default HomepageOne