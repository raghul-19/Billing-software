import React from 'react'
import { TrashIcon } from 'lucide-react'
import {useDispatch} from 'react-redux'
import { actionTypes } from '../../Services/Saga/Types'

const CategoryData = ({category}) => {
  const dispatch=useDispatch();
  const handleDeleteCategory=() => {
    dispatch({type:actionTypes.DELETE_CATEGORY,payload:category.categoryId});
  }
  return (
    <div className={`flex gap-4 w-full p-5  rounded-sm  flex-wrap  max-w-100 h-fit`} style={{backgroundColor: category.bgColor}}>
        <div className="w-20 h-20 rounded-xl">
            <img src={category.imgUrl}  className="w-full h-full rounded-xl object-cover" alt="" />
        </div>
        <div className="flex justify-between gap-4 flex-grow">
            <div className="flex flex-col gap-2  justify-center h-full">
              <div className="font-semibold text-base text-white">{category.name}</div>
              <div className="font-semibold text-sm text-white">{category.items} items</div>
            </div>
          <div className="flex mt-4">
              <div className="w-8 h-8 rounded-sm bg-red-600 flex justify-center items-center outline-none cursor-pointer" onClick={handleDeleteCategory}>
                <TrashIcon/>
              </div>
          </div>
        </div>
        
    </div>
  )
}

export default CategoryData
