import React from 'react'
import {useNavigate} from 'react-router-dom'

const Create = () => {
  const navigate = useNavigate()
  return (
    <div className='flex flex-col justify-center items-center h-120 w-full '>
      <form action="" className='flex flex-col bg-gray-100 w-70  h-120 justify-center items-center ml-2 border-2'>
        <h1 className='font-semibold text-2xl items-start mt-5  text-gray-600'>Create Your <span className='h-7 m-3 w-7 rounded-full p-1 bg-amber-800 text-white'>1</span> <br /> PopX account</h1>
        <div className="flex flex-col w-60 mb-1 ">
          <label 
            className='font-semibold text-blue-500'  
            htmlFor="" >
              Full Name <span className='text-red-600'>*</span>
           </label>
              <input 
                 type="text" 
                 placeholder='bhaskar'   
                 className='border-2 border-blue-300 mt-0'/>
        </div>
        <div className="flex flex-col mb-3 w-60 ">
          <label 
            className='font-semibold  text-blue-500'  
            htmlFor="" >
              Phone Number<span className='text-red-600'>*</span>
          </label>
              <input 
                 type="text" 
                 placeholder='992233444' 
                 className='border-2 border-blue-300 mt-0'/>
        </div>
        <div className="flex flex-col mb-1 w-60 ">
          <label 
            className='font-semibold  text-blue-500'  
            htmlFor="" >
              Email Address <span className='text-red-600'>*</span>
          </label>
              <input 
                 type="email" 
                 placeholder='emai@gmail.com' 
                 className='border-2 border-blue-300 mt-0'/>
        </div>
        <div className="flex flex-col mb-1 w-60 ">
          <label 
            className='font-semibold  text-blue-500'  
            htmlFor="" >
              Password<span className='text-red-600'>*</span>
          </label>
              <input 
                 type="password" 
                 placeholder='*******' 
                 className='border-2 border-blue-300 mt-0'/>
        </div>
        <div className="flex flex-col mb-1 w-60 h-full">
          <label 
            className='font-semibold  text-blue-500'  
            htmlFor="" >
              Company Name<span className='text-red-600'>*</span>
          </label>
              <input 
                 type="text" 
                 placeholder='bhaskar Pvt.Ltd' 
                 className='border-2 border-blue-300  ' />
        </div>
        <div className='flex flex-col w-60 '>
          <h3>Are You an Agency? <samp className='text-red-600'>*</samp></h3>
          <div className='flex flex-row'>    
          <div className='flex flex-row'>
          <input type="radio" /> <h3 className='font-semibold m-3'>Yes</h3>
          </div>
          <div className='flex flex-row'>
          <input type="radio" /> <h2 className='font-semibold m-3'>No</h2>
        </div>
        </div>
         <button onClick={(e) => navigate('/loginpage')} className='w-full h-10 p-2 mb-3 bg-blue-700 text-white font-semibold'>Create Account</button>
      </div>
      </form>
      </div>
  )
}

export default Create