import React from 'react'
import { RxDashboard } from "react-icons/rx";
import { IoIosArrowForward } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import { FaRegCircleQuestion } from "react-icons/fa6";
import { FaRegBell } from "react-icons/fa6";
import {useNavigate} from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  return (
    <div className='flex items-center justify-between w-full h-20 border-2'>
      <div className='flex flex-row items-center text-2xl'>
        <a href="/homepageOne" onClick={(e) => {e.preventDefault(); navigate('/homepageOne')}}><RxDashboard /></a>
      <h2 className='font-bold text-gray-600 ml-1 text-2xl'>devtask</h2>
      <IoIosArrowForward />
      </div>
      <div className='flex flex-row items-center text-2xl gap-2 mr-3' >
        <input type ='search' className='mr-0' /><CiSearch />
        <a href=""><FaRegCircleQuestion /></a>
        <a href=""><FaRegBell /></a>
        <a href="" className='h-10 w-10 rounded-full bg-amber-700 text-amber-50 text-center'>B</a>
      </div>
    </div>
  )
}

export default Navbar