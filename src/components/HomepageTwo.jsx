import React from 'react'
import { MdHome } from "react-icons/md";
import {useNavigate} from 'react-router-dom'
import Navbar from './Navbar.jsx';
import Leanding from './Leanding.jsx';
import Create from './Create.jsx';
import Login from './Login.jsx';
import Profile from './Profile.jsx';
import { RxDashboard } from "react-icons/rx";
import { LuLayoutList } from "react-icons/lu";
import { FaMessage } from "react-icons/fa6";
import { PiTriangleDashedDuotone } from "react-icons/pi"


const HomepageTwo = () => {
  const navigate = useNavigate();
  return (
    <div className='flex flex-col h-screen'>
         <Navbar/>
        <div className=' flex flex-row items-center text-4xl justify-end w-full h-20 mr-5 pr-5'>
            <a href="/homepageOne" onClick={(e) => {e.preventDefault(); navigate('/homepageOne')}}>
            <RxDashboard /></a>
            <a href="/homepageTwo" onClick={(e) => {e.preventDefault(); navigate('/homepageTwo')}}><LuLayoutList /></a>
        </div>
        <div className='flex flex-row items-start gap-4 p-5 border-2 hover:border-green-400' > 
           <div className='flex flex-row gap-4'>
            <div className='flex flex-col gap-4'>
               <h2 className='font-bold'>4 Screens</h2>  
               <p>Link Update: Feb 2026 4:00 PM</p>
            </div>
            
            <div className='flex flex-col gap-4 bg-white p-4 rounded-md border-2 hover:border-green-400'>
                <a href="" onClick={(e) => navigate('/leandingpage')}><Leanding/></a>
                <div className='flex flex-row justify-between items-center gap-2 p-2'>
                     <h3> Leanding Screen</h3>
                     <PiTriangleDashedDuotone />
                </div>
                <div className='flex flex-row items-center gap-2 p-2'>
                    <FaMessage />
                    <p>124</p>
                </div>
            </div>
            <div className='flex flex-col gap-4 bg-white p-4 rounded-md border-2 hover:border-green-400'>
                <a href=""  onClick={(e) => navigate('/createpage')}><Create /></a>
                <div className='flex flex-row justify-between items-center gap-2 p-2'>
                     <h3> Create Screen</h3>
                     <PiTriangleDashedDuotone />
                </div>
                <div className='flex flex-row items-center gap-2 p-2'>
                    <FaMessage />
                    <p>324</p>
                </div>
            </div>
            <div className='flex flex-col gap-4 bg-white p-4 rounded-md border-2 hover:border-green-400'>
                <a href=""nding  onClick={(e) => navigate('/loginpage')}><Login /></a>
                <div className='flex flex-row justify-between items-center gap-2 p-2'>
                     <h3> Login Screen</h3>
                     <PiTriangleDashedDuotone />
                </div>
                <div className='flex flex-row items-center gap-2 p-2'>
                    <FaMessage />
                    <p>324</p>
                </div>
            </div>
            <div className='flex flex-col gap-4 p-4 bg-white rounded-md  border-2 hover:border-green-400'>
                <a href=""nding  onClick={(e) => navigate('/profilepage')}><Profile/></a>
                <div className='flex flex-row justify-between items-center gap-2 p-2'>
                     <h3> Profile Screen</h3>
                     <PiTriangleDashedDuotone />
                </div>
                <div className='flex flex-row items-center gap-2 p-2 '>
                    <FaMessage />
                    <p>324</p>
                </div>

            </div> 
            </div>
        </div>   
    </div>
  )
}

export default HomepageTwo