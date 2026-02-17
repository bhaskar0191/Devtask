import React from 'react'
import Navbar from '../components/Navbar.jsx'
import { RxDashboard } from "react-icons/rx";
import { LuLayoutList } from "react-icons/lu";
import {useNavigate} from 'react-router-dom'
import HomepageOne from '../components/HomepageOne.jsx';
import HomepageTwo from '../components/HomepageTwo.jsx';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext.jsx';

const Homepage = () => {

  const navigate = useNavigate()
  
  const {activeComponent} = useContext(AppContext)

  return (
    <div className='flex flex-col'>
        <Navbar/>
        <div className=' flex flex-row items-center text-4xl justify-end w-full h-20 mr-5 pr-5'>
            <a href="/homepageOne" onClick={(e) => {e.preventDefault(); navigate('/homepageOne')}}>
            <RxDashboard /></a>
            <LuLayoutList />
        </div>
        {activeComponent === "homepageOne" && <HomepageOne/>}
        {activeComponent === "homepageTwo" && <HomepageTwo/>}
    </div>
  )
}

export default Homepage