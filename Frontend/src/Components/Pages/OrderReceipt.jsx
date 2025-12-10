import React from 'react';
import { useDispatch } from 'react-redux';
import { changeOrderStatus } from '../../Services/Slices/orderSlice';
import { assets } from '../../assets/assets';

const OrderReceipt = ({order}) => {
  
  const dispatch=useDispatch();
  const onCloseReceipt=() => {
    dispatch(changeOrderStatus());
  }

  return (
    <div className="modal-overlay text-black">
      <div className="receipt-modal">
        <div className="flex justify-center mb-3"><img src={assets.tick} className='w-13 h-15' alt="" /></div>
        <h2 className=" font-poppins-sans tracking-wide font-bold text-2xl mb-2">Order Receipt</h2>
        <div className="flex flex-col divide-y-2 divide-gray-300">
            <div className="pb-4 pt-4 flex flex-col gap-3">
                <div className="font-poppins-sans font-bold text-base tracking-wide">Order ID: <span className="font-poppins-sans font-medium text-md">{order.orderId}</span></div>
                <div className="font-poppins-sans font-bold text-base tracking-wide">Name: <span className="font-poppins-sans font-medium text-md">{order.customerName}</span></div>
                <div className="font-poppins-sans font-bold text-base tracking-wide">Phone: <span className="font-poppins-sans font-medium text-md">{order.customerNumber}</span></div>    
            </div>
            <div className="flex flex-col gap-4 py-4">
                <div className="font-poppins-sans tracking-wide font-semibold text-lg">Items Ordered</div>
                <div className="flex flex-col gap-2">
                    {order.orderedProducts.map((item) => {
                        return (
                            <div className="flex justify-between gap-2 flex-wrap">
                                <div className="text-lg font-poppins-sans line-clamp-1">{item.name} x {item.quantity}</div>
                                <div className="text-lg font-poppins-sans line-clamp-1 tracking-wide">₹{(item.price*item.quantity).toFixed(2)}</div>
                            </div>
                        )
                    })}
                </div>
            </div>

            <div className="flex flex-col gap-3 py-4">
                <div className="flex gap-2 justify-between flex-wrap">
                    <div className="text-base font-poppins-sans font-bold tracking-wide">Subtotal:</div>
                    <div className="font-poppins-sans text-base">₹{(order.subTotal).toFixed(2)}</div>
                </div>
                <div className="flex gap-2 justify-between flex-wrap">
                    <div className="text-base font-poppins-sans font-bold tracking-wide">Tax(1%):</div>
                    <div className="font-poppins-sans text-base">₹{(order.tax).toFixed(2)}</div>
                </div>
                <div className="flex gap-2 justify-between flex-wrap">
                    <div className="text-base font-poppins-sans font-bold tracking-wide">Grand Total:</div>
                    <div className="font-poppins-sans text-base">₹{(order.grandTotal).toFixed(2)}</div>
                </div>
                <div className="text-base font-bold tracking-wide font-poppins-sans">Payment Method: <span className="font-medium">{order.paymentMethod}</span></div>
                <div className="flex flex-wrap justify-between gap-2 pt-4">
                    <button onClick={() => window.print()} className="w-30 h-10 p-2  bg-green-500 flex justify-center items-center rounded-sm text-white cursor-pointer">Print</button>
                    <button onClick={onCloseReceipt} className="w-30 h-10 p-2 bg-red-500 flex justify-center items-center rounded-sm text-white cursor-pointer">Close</button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default OrderReceipt;
