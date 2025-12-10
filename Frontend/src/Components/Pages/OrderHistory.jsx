
import React from 'react'
import { useSelector } from 'react-redux'
import {SelectAllOrders } from '../../Services/Slices/orderSlice'

const OrderHistory = () => {
 
  const orders=useSelector(SelectAllOrders);
  const {loading}=useSelector((state) => state.order);
  const dataRender=() => {
    if(loading) {
        console.log("loading");
        return <></>
    } else {
        if(orders.length<=0) {
            return <p className="text-center text-xl text-white p-4">No orders</p>
        } 

        const data=<table className="w-full rounded-lg  bg-white">
                <thead>
                    <tr className="bg-neutral-900 text-white text-left font-poppins-sans">
                        <th className="p-3 w-20">Order ID</th>
                        <th className="p-3 w-30">Customer</th>
                        <th className="p-3">Items</th>
                        <th className="p-3 w-20">Total</th>
                        <th className="p-3 w-10">Payment</th>
                        <th className="p-3 w-30">Status</th>
                        <th className="p-3 w-45">Date</th>
                    </tr>
                </thead>
                  <tbody className="text-sm">
                        {orders.map((order, index) => (
                            <tr key={index} className="border-b  border-gray-300 text-black font-poppins-sans font-semibold">
                                <td className="p-3 whitespace-nowrap">{order.orderId}</td>
                                <td className="p-3 whitespace-nowrap">
                                    <p className="mb-1">{order.customerName}</p>
                                    <p className="text-neutral-500 font-medium">{order.customerNumber}</p>
                                </td>
                                <td className="p-3 whitespace-nowrap">
                                    {order.orderedProducts.map((item,index) => {
                                        return <span>{item.name} x {item.quantity}{index!==order.orderedProducts.length-1?",":""}</span>
                                    })}
                                </td>
                                <td className="p-3 whitespace-nowrap">
                                    ₹{(order.grandTotal).toFixed(2)}
                                </td>
                                <td className="p-3 whitespace-nowrap">
                                    {order.paymentMethod}
                                </td>
                                <td className="p-3 whitespace-nowrap">
                                    {order.paymentDetails.status==="COMPLETED"?<div className="w-fit bg-green-600 text-white py-1 px-2 rounded-md text-sm font-bold">COMPLETED</div>:<div className="w-full bg-red-600 text-white py-1 px-2 rounded-md text-sm font-bold">PENDING</div>}
                                </td>
                                <td className='p-3 whitespace-nowrap'>
                                    {order.createdAt}
                                </td>
                            </tr>
                        ))}
                   </tbody>
        </table>
        return data;
    }
  }
  return (
    <div className="bg-[#2C3335] min-h-[calc(100vh-5rem)] p-4">
        <h2 className="mb-5 font-poppins-sans text-xl font-bold text-white">Order Summary</h2>
       <div className="rounded-lg shadow-md border overflow-auto hide-scrollbar">
        {dataRender()}
       </div>
      
    </div>
  )
}

export default OrderHistory
