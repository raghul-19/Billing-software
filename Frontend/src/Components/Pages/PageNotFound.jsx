
import React from 'react'
import { useNavigate } from 'react-router-dom'

const PageNotFound = () => {
  const navigate=useNavigate();
  return (
    <div className='w-full h-screen flex items-center justify-center p-4'>
        <div className="w-full max-w-150 p-4 shadow-lg flex flex-col items-center">
          <h1 className="font-poppins-sans font-extrabold text-red-600 text-6xl">404</h1>
          <div className="text-lg font-poppins-sans font-bold mt-3">Oops! Page not found!</div>
          <div className="text-md font-medium mt-3 text-center">Page you're looking for doesn't exist or has been removed</div>
          <div onClick={() => navigate("/explore")} className="mt-3 p-3 rounded-md font-medium bg-blue-600 text-white cursor-pointer">Go to homePage</div>
        </div>
    </div>
  )
}

export default PageNotFound
