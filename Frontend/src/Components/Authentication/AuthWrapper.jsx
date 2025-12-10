import React,{useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom';
import { postApis } from '../../Services/Saga/postApis';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';

const AuthWrapper = (props) => {
  
  const navigate=useNavigate();
  const [loading,setLoading]=useState(true);

  useEffect(() => {
    const token=localStorage.getItem('token');
    if(!token) {
        navigate("/login");
        return;
    } 
    const validateToken= async () => {
      const token=localStorage.getItem('token');
      try {
        const tokenResponse=await axios.put(`http://localhost:8080/validateAuthToken?token=${token}`);
        setLoading(false);
      } catch(error) {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        toast.error("Session Expired, Please Log in again");
        navigate("/login");
        return;
      }
      
     
    }
    validateToken();
  },[])

  if(loading) {
    return <></>
  }

  return props.children;
}

export default AuthWrapper
