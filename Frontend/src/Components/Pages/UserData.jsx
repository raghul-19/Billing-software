import React from 'react'
import { TrashIcon } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { actionTypes } from '../../Services/Saga/Types'

const UserData = ({user}) => {
  const dispatch=useDispatch();
  const handleDeleteUser=() => {
    dispatch({type:actionTypes.DELETE_USER,payload:user.userId});
  }
  return (
    <div className="flex justify-between p-4 bg-black w-full rounded-sm text-white flex-wrap h-fit max-w-100">
      <div className="flex flex-col mr-2">
        <div className="font-bold text-lg font-poppins-sans mb-2">{user.name}</div>
        <div className="text-base font-poppins-sans font-semibold">{user.email}</div>
      </div>
      <div className='flex h-full mt-4'>
        <div className="w-8 h-8 rounded-sm bg-red-600 flex justify-center items-center outline-none cursor-pointer">
            <TrashIcon onClick={handleDeleteUser}/>
        </div>
      </div>
    </div>
  )
}

export default UserData
