import React, { use } from 'react'
import { assets } from '../../assets/assets'
import { ShoppingCart, ShoppingCartIcon } from 'lucide-react'
import { useSelector } from 'react-redux'
import { SelectDashBoard } from '../../Services/Slices/dashBoardSlice'
import { TimerIcon } from 'lucide-react'

const DashBoard = () => {
  const dashBoard=useSelector(SelectDashBoard);
  const {loading}=useSelector((state) => state.dashBoard);

  const tableDataRender=() => {
    if(loading) {
      return <></>;
    } else {
      const data=dashBoard[0] && 
      <div className="overflow-auto hide-scrollbar mt-10">
        <table className="w-full">
          <thead>
            <tr className="bg-neutral-400/20 text-white font-poppins-sans text-left">
              <th className="p-3">Order ID</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Payment</th>
                <th className="p-3">Status</th>
                <th className="p-3">Time</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {dashBoard[0].todayOrders.map((order,index) => {
              const time=order.createdAt.split(", ");
              return (
                <tr key={index} className="border-b  border-gray-500 text-white font-poppins-sans font-medium">
                   <td className="p-3 whitespace-nowrap">{order.orderId}</td>
                   <td className="p-3 whitespace-nowrap">{order.customerName}</td>
                   <td className="p-3 whitespace-nowrap">₹{(order.grandTotal).toFixed(2)}</td>
                   <td className="p-3 whitespace-nowrap">{order.paymentMethod}</td>
                   <td className="p-3 whitespace-nowrap">{order.paymentDetails.status}</td>
                   <td className="p-3 whitespace-nowrap">{time[2]}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      return data;
    }

  }

  const dataRender=() => {
    if(loading) {
        console.log("DashBoard data loading");
        return <></>;
    } else {
      console.log(dashBoard);
        const data=dashBoard[0] &&
            <div className="grid grid-cols-1 sm:grid-cols-2  gap-4">
              <div className="bg-gray-900/70  h-30   rounded-md flex items-center gap-4 px-5">
                <div className="w-12 h-12 rounded-full bg-green-500/40 text-green-500 font-semibold text-3xl flex items-center justify-center">
                  ₹
                </div>
                <div className="flex flex-col gap-2">
                  <div className="text-md font-semibold font-poppins-sans text-gray-400">Today's Sales</div>
                  <div className="text-xl font-bold font-poppins-sans text-white">₹{(dashBoard[0].todaySales?dashBoard[0].todaySales:0).toFixed(2)}</div>
                </div>
              </div>
              <div className="bg-gray-900/70  h-30   rounded-md flex items-center gap-4 px-5">
                <div className="w-12 h-12 rounded-full bg-green-500/40 flex items-center justify-center">
                  <ShoppingCartIcon className="w-7 h-7 text-green-500"/>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="text-md font-semibold font-poppins-sans text-gray-400">Today's Orders</div>
                  <div className="text-xl font-bold font-poppins-sans text-white">{dashBoard[0].orderCount}</div>
                </div>

              </div>
            </div>

            return data;  
      }
    }

  
  return (
    <div className="bg-[#2C3335] min-h-[calc(100vh-5rem)] min-w-[350px] p-4">
      <div className="flex flex-col gap-4 mt-10">
        {dataRender()}
        <div className="w-full h-fit p-5 bg-gray-900/70 rounded-lg">
           <div className="flex gap-2 items center">
              <TimerIcon  className="text-white w-10 h-8"/>
              <div className="font-poppins-sans text-white font-bold text-2xl">Recent Orders</div>
            </div>
            {tableDataRender()}
        </div>
      </div>

    </div>
  )
}

export default DashBoard
