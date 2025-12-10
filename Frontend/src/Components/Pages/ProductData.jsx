import React from 'react'
import { assets } from '../../assets/assets'
import { ShoppingBag } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../Services/Slices/cartSlice'

const ProductData = ({product}) => {
  const dispatch=useDispatch();
  const addCartProduct=() => {
    dispatch(addToCart(product));
  }
  return (
    <div className="flex p-5 bg-black  max-w-75 rounded-lg flex-wrap gap-4  h-fit transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg ">
      <div className="w-20 h-20 rounded-xl ">
        <img src={product.imageUrl} alt=""  className="w-full h-full rounded-xl object-cover"/>
      </div>
      <div className="flex justify-between flex-grow gap-4">
        <div className="flex flex-col justify-start gap-3">
            <div className="font-semibold text-sm font-poppins-sans max-w-25 line-clamp-2">{product.name}</div>
            <div className="w-fit h-fit bg-yellow-400 px-2 outline-none border border-amber-400  text-black rounded-2xl font-playwrite-sans font-semibold text-sm">₹{product.price}</div>
        </div>
        <div className='flex flex-col justify-between'>
            <div className="flex justify-end mb-3">
                <ShoppingBag className="text-yellow-300 cursor-pointer"/>
                
            </div>
            <div className="flex justify-end">
                <div onClick={addCartProduct} className="flex justify-center items-center w-7 h-7 rounded text-white bg-green-600 font-bold cursor-pointer">+</div>
            </div>
        </div>
      </div>
      
    </div>
  )
}

export default ProductData

{/*  */}
