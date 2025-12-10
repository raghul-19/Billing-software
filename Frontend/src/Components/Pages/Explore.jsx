import React,{useEffect, useState} from 'react'
import {ProductCategory,ProductData,CartData,OrderReceipt} from '../index'
import { SelectAllProducts } from '../../Services/Slices/productSlice'
import { SelectAllCategories } from '../../Services/Slices/categorySlice'
import {Search} from 'lucide-react'
import { useSelector } from 'react-redux'
import { SelectAllCartProducts } from '../../Services/Slices/cartSlice'
import { useDispatch } from 'react-redux'
import { actionTypes } from '../../Services/Saga/Types'
import { toast } from 'react-toastify'
import { assets } from '../../assets/assets'
const Explore = () => {
  const [subTotal,setSubTotal]=useState(0);
  const dispatch=useDispatch();
  const [taxAmount,setTaxAmount]=useState(0);
  const [grandTotal,setGrandTotal]=useState(0);
  const categories=useSelector(SelectAllCategories);
  const cartProducts=useSelector(SelectAllCartProducts);
  const [selectedId,setSelectedId]=useState('');
  const products=useSelector(SelectAllProducts);
  const [searchTerm,setSearchTerm]=useState('');
  const {loading:categoryLoading}=useSelector((state) => state.category);
  const {loading:productLoading}=useSelector((state) => state.products);
  const [paymentMethod,setPaymentMethod]=useState("cash");
  const [customerName,setCustomerName]=useState('');
  const [phoneNumber,setPhoneNumber]=useState('');
  const {status,recentOrder}=useSelector((state) => state.order);

  const categoryDataRender=() => {
    if(categoryLoading) {
      console.log("Category data loading in explore");
      return<></>;
    } else {
      const updatedCategories=categories && categories.map((category) => ({...category,isSelected:false}));
      const data=updatedCategories && updatedCategories.map((category) => {
        return (
          <ProductCategory category={category} isSelected={category.categoryId===selectedId} onClick={() => setSelectedId(category.categoryId)}/>
        )
      })
      return data;
    }
  }

  const productDataRender=() => {
    if(productLoading) {
      console.log("Product data loading on explore");
      return <></>;
    } else {
      const filteredProducts=selectedId?products.filter((product) => product.categoryId===selectedId):products;
      const updateFilter=searchTerm ? filteredProducts.filter((product) => product.name.toLowerCase().includes(searchTerm.toLowerCase())):filteredProducts;
      const data=updateFilter && updateFilter.map((product) => {
        return (
          <ProductData product={product}/>
        )
      })
      return data;
    }
  }

  const cartDataRender=() => {
    
    if(cartProducts.length!=0) {
      const data=cartProducts.map((product) => {
        return (<CartData product={product}/>)
      })
      return data;
    }
    return <h2 className="font-playwrite-sans text-md">Your cart is empty</h2>
  }

  useEffect(() => {
    let subTotal=0;
    cartProducts.forEach((product) => {
      subTotal=subTotal+(product.quantity*product.price);
    })
    const tax=(subTotal)*(1/100);
    const grandTotal=subTotal+tax;
    setSubTotal(subTotal.toFixed(2));
    setTaxAmount(tax.toFixed(2));
    setGrandTotal(grandTotal.toFixed(2));
  },[cartProducts])

  const placeOrder=async () => {
     if(customerName.trim() && phoneNumber.trim() && cartProducts.length>=1) {
      const orderData={
        customerName,
        customerNumber:phoneNumber,
        orderedProducts:cartProducts,
        paymentMethods:paymentMethod,
        subTotal,
        tax:taxAmount,
        grandTotal,
      };
      dispatch({type:actionTypes.PLACE_ORDER,payload:orderData})
      setCustomerName('');
      setPhoneNumber('');

     } else {
      console.log(customerName," ",phoneNumber);
      toast.error("Fill all the details and add some items to cart");
     }
  }
  const loadOrderReceipt=() => {
    if(status) {
      return <OrderReceipt order={recentOrder}/>
    } else {
      return <></>
    }
  }
  return (
    <div className="bg-[#2C3335] min-h-[calc(100vh-5rem)] min-w-[350px]">
      <div className="grid  grid-cols-1 xl:grid-cols-10 gap-5 p-5 h-full">
        <div className="col-span-full xl:col-span-7 border-1 border-[#ccc] p-4 rounded-sm text-white h-full">
          <div className="grid grid-cols-1 divide-y-2 divide-gray-600">
            <div className="pb-25 p-2 flex  overflow-x-auto  space-x-4   hide-scrollbar z-20">
                {categories && <ProductCategory category={{bgColor:"black",imgUrl:assets.product,name:"All Items",items:products.length}} isSelected={selectedId===''} onClick={() =>setSelectedId('')}/>}
                {categoryDataRender()}
                  
            </div>
            <div className="pt-10 flex flex-col gap-7">
              <div className="flex justify-end">
               <div className="flex  w-65 h-10 bg-white rounded outline-none border-white border">
                  <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full outline-none text-black p-2 text-base font-semibold" placeholder='Search Items...' />
                  <div className="w-15 h-full bg-yellow-400 rounded-r text-black flex items-center justify-center cursor-pointer">
                    <Search className="w-5 h-6" ></Search>
                  </div>
               </div> 
              </div>
              <div className="w-full pr-2 h-fit max-h-65 gap-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3   overflow-y-auto custom-scrollbar">
                {productDataRender()}
                
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-full xl:col-span-3 border border-[#ccc] p-5 rounded-sm text-white h-full">
          <div className="flex flex-col divide-y-2 divide-gray-600">
            <div className="flex flex-col gap-5 p-3">
              <div className="flex justify-between items-center gap-2">
                <div  className="text-white text-sm font-medium">Customer name</div>
                <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} type="text" placeholder='John Dae' className="w-2/3 text-black h-8 p-2 rounded-sm text-sm font-semibold bg-white outline-none" />
              </div>
              <div className="flex justify-between items-center gap-2 pb-2">
                <div   className="text-white text-sm font-medium">Mobile number</div>
                <input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} type="number" placeholder='9790xxxx13' className="ml-2 w-2/3 text-black h-8 p-2 rounded-sm text-sm font-semibold bg-white outline-none" />
              </div>
            </div>
            <div className="mt-6 pl-3">
              <div className="flex flex-col gap-2 h-60 overflow-y-auto items-center pr-3 custom-scrollbar">
                  {cartDataRender()}
              </div>
            </div>
            <div className="mt-2">
              <div className="flex justify-between">
                <div className="text-white text-sm font-medium">Items:</div>
                <div className="text-white text-sm font-medium mb-2">₹{subTotal}</div>
              </div>
              <div className="flex justify-between">
                <div className="text-white text-sm font-medium">Tax(1%):</div>
                <div className="text-white text-sm font-medium mb-2">₹{taxAmount}</div>
              </div>
              <div className="flex justify-between">
                <div className="text-white text-sm font-medium">Total:</div>
                <div className="text-white text-sm font-medium mb-2">₹{grandTotal}</div>
              </div>
              <div className="flex w-full mt-2 gap-2">
                <button onClick={() => setPaymentMethod("cash")} className={`w-1/2 ${paymentMethod==='cash'?"bg-blue-800":"bg-gray-800"} h-10 text-white flex justify-center items-center rounded-sm text-base cursor-pointer`}>Cash</button>
                <button onClick={() => setPaymentMethod("upi")} className={`w-1/2 ${paymentMethod==='upi'?"bg-blue-800":"bg-gray-800"} h-10 text-white flex justify-center items-center rounded-sm text-base  cursor-pointer`}>UPI</button>
              </div>
              <div onClick={placeOrder} className="mt-2 w-full h-10 bg-yellow-700 text-black rounded-sm flex justify-center items-center text-base cursor-pointer">Place Order</div>
               {loadOrderReceipt()}
            </div>
          </div>
        </div>
      </div>
    </div> 
  )
}

export default Explore
