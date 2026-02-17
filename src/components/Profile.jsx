import React from 'react'
import { FaCamera } from "react-icons/fa";


const Profile = () => {
  return (
    <div className='flex flex-col justify-center items-center h-120 w-full'>
      <div className='flex flex-col bg-gray-300 w-70  h-120 justify-center items-center border-2'>
      <h2 className='h-10 w-full bg-white border-1xl font-bold  p-2'>Account Settings</h2>
      <div className='flex flex-row gap-3 h-full '>
        <div className='flex flex-row  '>
        <img src="" alt=""  className='h-20 w-20 rounded-full  bg-amber-300' />
        <FaCamera className='mt-10'/>
        </div>
        <div>
          <h2>Bhaskar</h2>
          <p>Email@gmail.com</p>
        </div>
      </div>
        <p className='ml-3 mb-40'>When designers add colors and character styles to the assets panel in XD, they will appear here as design variables for you to use.</p> 
      </div>
    
    </div>
   
  )
}

export default Profile