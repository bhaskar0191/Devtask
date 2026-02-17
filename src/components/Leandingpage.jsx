import {useNavigate} from 'react-router-dom'
import React from 'react'
import Navbar from './Navbar.jsx';
import Sidebar from './Sidebar.jsx';
import Leanding from './Leanding.jsx';
import { MdHome } from "react-icons/md";
import { FaAngleRight } from "react-icons/fa";
import { FaAngleLeft } from "react-icons/fa";


const Leandingpage = () => {
    const navigate = useNavigate();
  return (
    <div className='flex flex-col'>
      <Navbar/>
      <div className=' flex flex-row mt-5 items-start  gap-100'> 
        <Sidebar/>
        <div className=' flex flex-col mt-5 items-center gap-4'>  
           <Leanding/>
           <a href="" onClick={(e) => navigate('/homepageOne')} className='text-black text-3xl font-semibold'><MdHome/></a>
           <div className='flex flex-row items-center gap-2 text-gray-500 font-semibold'>
              <a href="/homepageOne" onClick={(e) => navigate('/homepageOne')}><FaAngleLeft /></a>
              <a href="/createpage" onClick={(e) => navigate('/createpage')}><FaAngleRight /></a>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Leandingpage