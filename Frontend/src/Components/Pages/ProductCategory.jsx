import React from 'react'
const ProductCategory = ({category,isSelected,onClick}) => {
  return (
    <div onClick={onClick} style={{backgroundColor:category.bgColor}} className={`w-60 rounded p-4  flex flex-none relative transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer`}>
      <div className="w-15 h-15 rounded-lg">
        <img src={category.imgUrl} className="w-full h-full object-cover rounded-lg" alt="" />
      </div>
      <div className="flex flex-col justify-center ml-3 gap-1">
        <div className="text-base font-semibold font-poppins-sans max-w-25">{category.name}</div>
        <div className="text-sm font-medium tracking-wide">{category.items} Items</div>
      </div>
      {isSelected && <div className="absolute w-2 h-2 right-2 rounded-full bg-white"></div>}
    </div>
  )
}

export default ProductCategory
