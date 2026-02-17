import React from 'react'
import {useNavigate} from 'react-router-dom'

const Leanding = () => {
  const navigate = useNavigate()
  return (
    <div className='flex flex-col justify-center items-center h-120 w-full '>
    <div className='flex flex-col bg-gray-100 w-60 min-h-full justify-center items-center border-2'>
      <div className='rounded-full h-7 w-7 p-1 text-center  text-white bg-amber-500'>9</div>
      <div className='rounded-full h-7 w-7 p-1 text-center  text-white bg-amber-500'>8</div>
      <div className='rounded-full h-7 w-7 p-1 text-center  text-white bg-amber-500'>7</div>
      <div className='rounded-full h-7 w-7 p-1 text-center  text-white bg-amber-500'>6</div>
      <div className='rounded-full h-7 w-7 p-1 text-center  text-white bg-amber-500'>5</div>
      <div className='rounded-full h-7 w-7 p-1 text-center  text-white bg-amber-500'>4</div>
      <div className='rounded-full h-7 w-7 p-1 text-center  text-white bg-amber-500'>3</div>
      <div className='rounded-full h-7 w-7 p-1 text-center  text-white bg-amber-500'>2</div>
      <div className='rounded-full h-7 w-7 p-1 text-center  text-white bg-amber-500'>1</div>
      <div className='items-start mr-4'>
        <h1 className='text-blue-600 font-bold text-2xl'>
          Welcome To PopX
        </h1>
        <p className='text-gray-500 font-semibold text-1xl'>Lorem iposum dolor sit amit. <br /> consectetur adipisciing elit.</p>
      </div>
      <div className='flex flex-col'>
      <button onClick={(e) => navigate('/create')} className='w-full m-1 h-10 bg-blue-700 text-white rounded'>
        Create <span className='rounded-full h-7 w-7 text-center p-2 bg-amber-500'>9</span> Accounts
      </button>
      <button onClick={(e) => navigate('/login')} className='w-full m-1 p-1 h-10 bg-emerald-300 text-black rounded'> 
        Already Registered ? Login
      </button>
      </div>
    </div>
    </div>
  )
} 

export default Leanding