import React, {useEffect, useState,useRef} from 'react'
import { useDispatch } from 'react-redux';
import { actionTypes } from '../../Services/Saga/Types';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { postApis } from '../../Services/Saga/postApis';
const Login = () => {
  const emailRef=useRef(null);
  const passwordRef=useRef(null);
  const dispatch=useDispatch();
  const navigate=useNavigate();
  const [users,setUsers]=useState({
    email:"",
    password:""
  });

  const handleUserInput=(e) => {
    const {name,value}=e.target;
    setUsers(prev => ({...prev,[name]:value}));
  }
  
  
  const handleLoginFlow=async () => {
    if(users.email.trim() && users.password.trim()) {
      const loginResponse=await postApis.login(users);
      if(loginResponse.status===200) {
        localStorage.setItem('token',loginResponse.data.token);
        localStorage.setItem('role',loginResponse.data.role);
        toast.success("Login successful")
        navigate('/');
      } else {
        toast.error("Invalid user credentials");
      }

      setUsers({
        email:"",
        password:"",
      })

    } else {
      toast.error("Fill all the details");
    }
  }

  return (
    <div className="min-h-screen w-full bg-[url('/bgImage.avif')] bg-cover bg-center bg-no-repeat">
        <div className="flex justify-center items-center w-full h-full">
            <div className="bg-transparent border border-white/50 backdrop-blur-lg  w-100 h-fit mt-30 rounded-lg shadow-[0_0_30px_rgba(0,0,0,0.5)] p-5">
                <h1 className="text-center  font-playwrite-sans font-bold text-2xl">Login</h1>
                <h5 className="text-center font-playwrite-sans">Sign in below to access your account</h5>
                <div className="relative mt-10 mb-10 w-full">
                    <input ref={emailRef} value={users.email} autoComplete='email'  required name="email" onChange={handleUserInput} type="text" className=" font-outfit-sans  text-sm  peer border-b-2 border-black bg-transparent w-full px-3 py-1 placeholder-transparent outline-none" />
                    <label htmlFor="email" className={` font-playwrite-sans absolute text-lg left-2 ${users.email?"-top-7":"top-0"} peer-focus:-top-7 transition-all duration-500 ease-in-out`}>Email</label>
                </div>
                <div className="relative mt-15 w-full">
                    <input ref={passwordRef} value={users.password} autoComplete='new-password' required name="password" onChange={handleUserInput} type="password" className=" font-outfit-sans  text-sm  peer border-b-2 border-black bg-transparent w-full px-3 py-1 placeholder-transparent outline-none" />
                    <label htmlFor="email" className={` font-playwrite-sans absolute text-lg left-2 ${users.password?"-top-7":"top-0"} peer-focus:-top-7 transition-all duration-500 ease-in-out`}>Password</label>
                </div>
                <button type='button' onClick={handleLoginFlow} className="flex  justify-center items-center w-full h-10 p-2 text-white bg-black mt-10 rounded-lg text-sm font-bold tracking-wide cursor-pointer">Sign in</button>
            </div>
        </div>
    </div>
  )

}
export default Login
