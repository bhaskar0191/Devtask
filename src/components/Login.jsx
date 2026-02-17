import React from 'react'
import {useNavigate} from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()
  return (
    <div className='flex flex-col justify-center items-center h-120 w-full'>
       
      <form action="" className='flex flex-col bg-gray-100 w-70 h-120 justify-center items-start p-3 border-2'>
        <h1 className='font-bold text-2xl items-start mt-10  text-gray-600'>Signin Your <br /> 
          PopX account</h1>
          <p className='text-gray-500 font-semibold text-1xl'>Lorem iposum dolor sit amit. <br /> consectetur adipisciing elit.</p>
        <div className="flex flex-col w-60 mb-3 h-full">
          <label 
            className='font-semibold text-blue-500'  
            htmlFor="" >
              Uaer Number <span className='text-red-600'>*</span>
           </label>
              <input 
                 type="email" 
                 placeholder='email@gmail.com' 
                 className='border-2 border-blue-400 mt-0'/>
        </div>
        <div className="flex flex-col mb-3 w-60 h-full">
          <label 
            className='font-semibold  text-blue-500'  
            htmlFor="" >
              Password<span className='text-red-600'>*</span>
          </label>
              <input 
                 type="password" 
                 placeholder='*********' 
                 className='border-2 border-blue-300 mt-0'/>
        </div>
        <button onClick={(e) => navigate('/profile')} className='w-full h-10 p-2 mb-50 bg-gray-400 text-white font-bold'>Login</button>
      </form>
    </div>
  )
}

export default Login