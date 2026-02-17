import React from 'react'
import {useNavigate} from 'react-router-dom'
import Navbar from './Navbar.jsx';
import Sidebar from './Sidebar.jsx';
import Create from './Create.jsx';
import { MdHome } from "react-icons/md";
import { FaAngleRight } from "react-icons/fa";
import { FaAngleLeft } from "react-icons/fa";

function Createpage() {
  const navigate = useNavigate();

  return (
    <div className='flex flex-col'>
      <Navbar/>
      <div className=' flex flex-row mt-5 items-start  gap-100'> 
        <Sidebar/>
        <div className='flex flex-col items-center gap-5'>
        <Create/>
        <a href="" onClick={(e) => navigate('/homepageOne')} className='text-black text-3xl font-semibold'><MdHome/></a>
        <div className='flex flex-row items-center gap-2 text-gray-500 font-semibold'>
           <a href="/leandingpage" onClick={(e) => navigate('/leandingpage')}><FaAngleLeft /></a>
           <a href="/loginpage" onClick={(e) => navigate('/loginpage')}><FaAngleRight /></a>
        </div>
        </div>
      </div>
    </div>
  )
}

export default Createpage