import React from 'react'
import { TrashIcon } from 'lucide-react'
import { actionTypes } from '../../Services/Saga/Types'
import { useDispatch } from 'react-redux'
const ItemData = ({product}) => {
  const dispatch=useDispatch();
  const handleDeleteOperation=() => {
    dispatch({type:actionTypes.DELETE_PRODUCT,payload:product.productId});
  }
  return (
    <div className="flex p-5 bg-gray-900  w-full xl:max-w-100 max-w-80 rounded-sm flex-wrap gap-4  h-fit">
      <div className="w-20 h-20 rounded-xl ">
        <img src={product.imageUrl} alt=""  className="w-full h-full rounded-xl object-cover"/>
      </div>
      <div className="flex justify-between flex-grow gap-4">
        <div className="flex flex-col justify-start gap-2">
            <div className="font-semibold text-sm line-clamp-1 max-w-25">{product.name}</div>
            <div className="text-sm   font-semibold">Category: {product.categoryName}</div>
            <div className="w-fit h-fit bg-yellow-400 px-2 outline-none border border-amber-400  text-black rounded-2xl font-playwrite-sans font-semibold text-sm">₹{product.price}</div>
        </div>
        <div className='flex mt-4'>
            <div className="w-8 h-8 rounded-sm bg-red-600 flex justify-center items-center outline-none cursor-pointer" onClick={handleDeleteOperation}>
                <TrashIcon />
            </div>
        </div>
      </div>
      
    </div>
  )
}

export default ItemData
