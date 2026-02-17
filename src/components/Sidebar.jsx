import React from 'react'
import { FaMessage } from "react-icons/fa6";
import { FaCode } from "react-icons/fa";
import { LuBraces } from "react-icons/lu";
import { FaFilter } from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className='flex flex-col justify-between w-15 h-150 bg-gray-100 rounded-lg '>
        <div className='flex flex-col items-center mt-10 gap-10 text-2xl text-gray-500 font-semibold'>
        <FaMessage />
        <FaCode />
        <LuBraces />
        </div>
        <FaFilter />
    </div>
  )
}

export default Sidebar