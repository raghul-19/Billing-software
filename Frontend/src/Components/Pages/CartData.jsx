import React from 'react'
import { TrashIcon } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { updateCart,deleteCart } from '../../Services/Slices/cartSlice'

const CartData = ({product}) => {
  const dispatch=useDispatch();
  const incrementProductCount=() => {
    dispatch(updateCart({...product,quantity:product.quantity+1}))
  }
  const decrementProductCount=() => {
    dispatch(updateCart({...product,quantity:product.quantity-1}))
  }
  const deleteCartData=() => {
    dispatch(deleteCart(product.productId));
  }
  return (
    <div className="w-full bg-black p-5  rounded-md max-w-100">
      <div className="flex justify-between gap-2 flex-wrap">
        <div className="flex flex-col gap-3">
            <div className="text-sm font-semibold text-white line-clamp-2 max-w-25">{product.name}</div>
            <div className="flex gap-2 items-center">
                <div onClick={decrementProductCount} className={`w-7 h-7 rounded-sm bg-red-600 flex justify-center items-center outline-none cursor-pointer ${product.quantity>1?"":"hidden"}`}>-</div>
                <div className="text-sm text-white font-semibold">{product.quantity}</div>
                <div onClick={incrementProductCount} className="w-7 h-7 rounded-sm bg-blue-600 flex justify-center items-center outline-none cursor-pointer">+</div>
            </div>
        </div>
        <div className="flex flex-col justify-between">
          <div className="text-sm font-semibold text-white">₹{product.price}</div>
          <div onClick={deleteCartData} className="w-7 h-7 rounded-sm bg-red-600 flex justify-center items-center outline-none cursor-pointer">
              <TrashIcon/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartData
