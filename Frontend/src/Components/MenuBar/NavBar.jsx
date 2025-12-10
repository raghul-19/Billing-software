import React,{useState, useRef, useEffect} from 'react'
import { assets } from '../../assets/assets'
import {navLink} from '../../assets/data'
import { useLocation } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import {X,MenuIcon} from 'lucide-react'
const NavBar = () => {
  const location=useLocation();
  const navigate=useNavigate();
  const [navBarOpen,setNavBarOpen]=useState(false);
  const navBarRef = useRef(null);

  useEffect(() => {
    if (!navBarOpen) return;
    function handleClickOutside(event) {
      if (navBarRef.current && !navBarRef.current.contains(event.target)) {
        setNavBarOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [navBarOpen]);

  const handleUserSignOut=() => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setNavBarOpen(false);
    navigate("/login");
  }
  return (
    <div className="bg-black backdrop-blur-lg h-20  sticky z-200">
        <div className="">
            <div className="flex flex-row items-center justify-between sm:pl-6 py-4 sm:pr-6 pl-1 pr-4">
                <div className="flex items-center">
                    <img src={assets.logo} className="w-40 h-15" alt="" />
                </div>
                <div className="hidden xl:flex gap-10">
                     {navLink.map((link,index) => {
                        return (
                            <div onClick={() => navigate(link.path)}className={`text-sm ${(link.path===location.pathname)?"text-white":"text-gray-500"} cursor-pointer hover:text-white transition-background duration-500`} key={index}>{link.name}</div>
                        )
                    })}
                    
                </div>
                <div className="hidden xl:flex items-center">
                    <button type="button" onClick={handleUserSignOut} className="flex justify-center items-center w-20 h-10 bg-blue-600 text-white outline-none font-playwrite-sans font-bold text-base rounded-sm cursor-pointer ">Sign Out</button>
                </div>
                <div className="xl:hidden flex items-center">
                    {(!navBarOpen)?<MenuIcon onClick={() => setNavBarOpen(!navBarOpen)} className="text-white w-7 h-7 cursor-pointer"/>:<X onClick={() => setNavBarOpen(!navBarOpen)} className="text-white w-7 h-7 cursor-pointer"/>}
                </div>
            </div>
            <div className={`absolute w-full bg-neutral-900/80 xl:hidden p-10 ${(navBarOpen)?"-bottom-140":"bottom-200"} rounded transition-bottom duration-800 ease-in-out flex flex-col gap-5 z-200`} ref={navBarRef}>
                    {navLink.map((link,index) => {
                        return (
                            <div className={`text-center w-full p-4 text-white text-sm  hover:text-black hover:bg-white cursor-pointer rounded ${link.path===location.pathname?"text-white bg-black":""} `} onClick={() => { setNavBarOpen(false); navigate(link.path); }} key={index}>{link.name}</div>
                        )
                    })}
                    <div className="flex items-center justify-center">
                        <button type="button" onClick={handleUserSignOut} className="flex justify-center items-center w-20 h-10 bg-blue-600 text-white outline-none font-playwrite-sans font-bold text-base rounded-sm cursor-pointer ">Sign Out</button>
                    </div>
            </div>
        </div>
    </div>
  )
}

export default NavBar
