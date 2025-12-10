import React,{useState} from 'react'
import {Search, User} from 'lucide-react'
import {UserData} from '../index'
import { useSelector } from 'react-redux'
import { SelectAllUsers } from '../../Services/Slices/userSlice'
import { useDispatch } from 'react-redux'
import { actionTypes } from '../../Services/Saga/Types'
import { toast } from 'react-toastify'
const ManageUsers = () => {
  const [focus,setFocus]=useState(false);
  const dispatch=useDispatch();
  const [user,setUsers]=useState({
    name:"",
    email:"",
    password:"",
    role:"user",
  });
  const {loading}=useSelector((state) => state.users);
  const users=useSelector(SelectAllUsers);
  const [searchTerm,setSearchTerm]=useState("");
  const handleUserInputs=(e) => {
    const {name,value}=e.target;
    setUsers(prev => ({...prev,[name]:value}));
  }

  const dataRender=() => {
    if(loading) {
      console.log("loading");
      return <></>;
    } else {
      const filteredUsers=searchTerm ? users.filter((user) => user.name.toLowerCase().includes(searchTerm.toLowerCase())):users;
      const data=filteredUsers && filteredUsers.map((user) => {
        return <UserData user={user}/>
      })

      return data;
    }
  }
  const handleAddUsers=() => {
    if(user.email.trim() && user.password.trim() && user.name.trim()) {
      dispatch({type:actionTypes.ADD_USER,payload:user});
      setUsers({
        name:'',
        email:'',
        password:'',
        role:'user',
      })
    } else {
      toast.error("Fill all the necessary fields");
    }
  }
  return (
   <div className="bg-[#2C3335] min-h-[calc(100vh-5rem)] pb-3">
      <div className="grid grid-cols-1 xl:grid-cols-10 px-3 gap-3 pt-10">
         <div className="border-1 col-span-full xl:col-span-7 border-[#ccc] rounded-sm p-4 text-white h-full">
            <div className="bg-[#2C3335] p-6 rounded-lg shadow-xl max-w-[540px]">
                    
                  <div className="flex flex-col mt-10">
                     <label htmlFor="name" className="text-base tracking-wide font-bold">Name</label>
                     <input value={user.name} name="name" placeholder='John Doe' onChange={handleUserInputs} onFocus={()=> setFocus(true)} onBlur={()=> setFocus(false)} type="text"  className={`font-semibold w-full h-10 outline-none p-3 mt-2 text-sm bg-white rounded-sm text-black  tracking-wide shadow-lg ${(focus && user.name)?"border-2 border-blue-500":""}`} />
                     <label htmlFor="email"  className="text-base mt-5 tracking-wide font-bold">Email</label>
                     <input placeholder='name@example.com'value={user.email} name="email" onChange={handleUserInputs} onBlur={()=> setFocus(false)} type="text"  className={`font-semibold w-full h-10 outline-none p-3 mt-2 bg-white text-sm rounded-sm text-black tracking-wide shadow-lg ${(focus && user.email)?"border-2 border-blue-500":""}`} />
                     <label htmlFor="password" className="text-base tracking-wide font-bold mt-5">Password</label>
                     <input placeholder='password_19' value={user.password} name="password" onChange={handleUserInputs} onBlur={()=> setFocus(false)} type="password"  className={`font-semibold w-full h-10 outline-none p-3 mt-2 bg-white text-sm rounded-sm text-black tracking-wide shadow-lg ${(focus && user.password)?"border-2 border-blue-500":""}`} />
                     <input onClick={handleAddUsers} type="button" className="w-full flex items-center justify-center h-10 p-2 text-white font-semibold bg-blue-500 mt-6 cursor-pointer" value="Save"/>
                  </div>
            </div>
            
            
          </div>
          <div className="border col-span-full xl:col-span-3 border-[#ccc] rounded-sm p-4 text-white h-full">
            <div className="flex flex-col gap-6 items-end">
               <div className="flex max-w-110 w-full h-10 bg-white rounded outline-none border-white border font-playwrite-sans">
                  <input autoComplete="new" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} type="text"  className=" w-full outline-none text-black p-4 text-base font-semibold" placeholder='Search Users...'/>
                  <div className="w-15 h-full bg-yellow-400 rounded-r text-black flex items-center justify-center cursor-pointer">
                    <Search className="w-5 h-6" ></Search>
                  </div>
                </div>
                <div className="w-full pr-2 h-fit max-h-110 gap-4 grid grid-cols-1 lg:grid-cols-2  xl:grid-cols-1  overflow-y-auto custom-scrollbar">
                  {dataRender()}
                  
                </div>
            </div>
          </div>
      </div>
         
    </div>
  )
}

export default ManageUsers
