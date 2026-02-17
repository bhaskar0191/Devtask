import React from 'react'
import {useNavigate} from 'react-router-dom'
import Navbar from './Navbar.jsx';
import Sidebar from './Sidebar.jsx';
import Profile from './Profile.jsx';
import { MdHome } from "react-icons/md";
import { FaAngleRight } from "react-icons/fa";
import { FaAngleLeft } from "react-icons/fa";


const Profilepage = () => {
  const navigate = useNavigate();
  return (
    <div className='flex flex-col'>
      <Navbar/>
      <div className=' flex flex-row mt-5 items-start  gap-100'> 
        <Sidebar/>
        <div className=' flex flex-col mt-5 items-center gap-4'>  
          <Profile/>
          <a href="" onClick={(e) => navigate('/homepageOne')} className='text-black text-3xl font-semibold'><MdHome/></a>
          <div className='flex flex-row items-center gap-2 text-gray-500 font-semibold'>
           <a href="/loginpage" onClick={(e) => navigate('/loginpage')}><FaAngleLeft /></a>
           <a href="/homepageOne" onClick={(e) => navigate('/homepageOne')}><FaAngleRight /></a>
        </div>
        </div>
      </div>
    </div>
  )
}

export default Profilepage