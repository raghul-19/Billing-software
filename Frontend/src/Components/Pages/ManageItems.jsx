import React,{useState,useRef} from 'react'
import { assets } from '../../assets/assets';
import { useSelector } from 'react-redux';
import { actionTypes } from '../../Services/Saga/Types';
import { useDispatch } from 'react-redux';
import { SelectAllCategories } from '../../Services/Slices/categorySlice';
import { toast } from 'react-toastify';
import {Search} from 'lucide-react'
import ItemData from './ItemData';
import { SelectAllProducts } from '../../Services/Slices/productSlice';


const ManageItems = () => {
  const products=useSelector(SelectAllProducts);
  const dispatch=useDispatch();
  const {loading}=useSelector((state) => state.products);
  const [focus,setFocus]=useState(false);
  const [searchTerm,setSearchTerm]=useState('');
  const imageRef=useRef(null);
  const [image,setImage]=useState(null);
  const categories=useSelector(SelectAllCategories);
  const [product,setProducts]=useState({
    name:'',
    price:'',
    description:'',
    categoryId:'',
  })
  const handleProductInput=(e) => {
    const {name,value}=e.target;
    setProducts(prev => ({...prev,[name]:value}));
  }

  const imageFileClick=() => {
    imageRef.current.click();
  }
  const uploadImageFile=(e) => {
    const file=e.target.files[0];
    if(file && file.type.startsWith("image/")) {
      setImage(file);
    } else {
      toast.error("Select png or jpg files");
  
    }
  }

  const categoryGenerator=() => {
    const data=categories && categories.map((category) => {
      console.log("Testing 123",categories);
      return (
        <option value={category.categoryId} className='p-1 cursor-pointer'>{category.name}</option>
      )
    })
    return data;
  }
  const submitProductDetails=() =>{
    const data=new FormData();
    if(product.name.trim() && product.description.trim() && product.price.trim() && product.categoryId.trim() && image) {
      data.append('data',new Blob([JSON.stringify({...product,price:parseFloat(product.price)})],{type:"application/json"}));
      data.append('file',image);
      dispatch({type:actionTypes.ADD_PRODUCT,payload:data});
      setProducts({
        
        name:'',
        price:'',
        description:'',
        categoryId:'',
  
      });
      setImage(null);
    } else {
      toast.error("Fill all the necessary details");
    }
  }

  const dataRender=() => {
      if(loading) {
        console.log('Product loading');
        return <></>;
      } else {
        console.log(products);
        const filteredProducts=searchTerm ? products.filter((product) => product.name.toLowerCase().includes(searchTerm.toLowerCase())) : products;
        const data= filteredProducts.map((product) => {
          return(<ItemData product={product}/>)
        });
        return data;
      }
  }

  return (
        <div className="bg-[#2C3335] min-h-[calc(100vh-5rem)] pb-3 min-w-[320px]">
          <div className="grid grid-cols-1 xl:grid-cols-10 px-3 gap-3 pt-10">
             <div className="border-1 col-span-full xl:col-span-7 border-[#ccc] rounded-sm p-4 text-white h-full">
                <div className="bg-[#2C3335] p-6 rounded-lg shadow-xl max-w-[540px]">
                        
                     <div className=" cursor-pointer w-20 h-20 rounded-xl" onClick={imageFileClick}>
                      {image?<img src={URL.createObjectURL(image)} className="w-full h-full rounded-xl object-cover"/>:<img src={assets.upload} className="w-15 h-15"/>}
                      <input type="file" ref={imageRef} hidden onChange={uploadImageFile}/>
                     </div>
                      <div className="flex flex-col mt-2">
                         <label htmlFor="name" className="text-base tracking-wide font-bold">Name</label>
                         <input value={product.name} name="name" onChange={handleProductInput} onFocus={()=> setFocus(true)} onBlur={()=> setFocus(false)} type="text" placeholder='Category name' className={`font-semibold w-full h-10 outline-none p-3 mt-2 bg-white rounded-sm text-black text-base tracking-wide shadow-lg ${(focus && product.name)?"border-2 border-blue-500":""}`} />
                         <label htmlFor="category" className="mt-2 text-base tracking-wide font-bold">Category</label>
                         <select value={product.categoryId} name="categoryId" onChange={handleProductInput} onFocus={()=> setFocus(true)} onBlur={()=> setFocus(false)} className={`w-full h-10 p-2 mt-2 outline-none rounded font-semibold bg-gray-300 text-black cursor-pointer ${(focus && product.categoryId)?"border-2 border-blue-500":""}`} placeholder="">
                            <option value="">--SELECT CATEGORY--</option>
                            {categoryGenerator()}
                            
                         </select>
                         <label htmlFor="price" className="text-base tracking-wide font-bold mt-2">Price</label>
                         <div className={`w-full h-10 flex outline-none bg-white divide-x-2 divide-gray-300 mt-2 rounded ${product.price && focus ? "border-2 border-blue-500":""}`}>
                           <div className="flex justify-center items-center text-black w-1/9 font-bold">₹</div>
                           <input value={product.price} name="price" onChange={handleProductInput} onFocus={()=>{setFocus(true); }} className="text-black flex items-center pl-4 font-semibold w-full outline-none h-full" placeholder='200' type='text'/>
                         </div>
                         <label htmlFor="Description" className='text-base tracking-wide font-bold mt-2'>Description</label>
                         <textarea value={product.description} name="description" onChange={handleProductInput}  onFocus={()=> setFocus(true)} onBlur={()=> setFocus(false)} type="text" placeholder='Write content here....' className={`font-semibold outline-none  shadow-sm bg-white text-black p-2 mt-2 rounded-sm  min-h-25  ${(focus && product.description)?"border-2 border-blue-500":""}`}/>
                         <input type="button" onClick={submitProductDetails} value="Save" className='w-full h-10 p-2 flex justify-center items-center font-semibold text-sm mt-5 bg-blue-500 outline-none cursor-pointer rounded' />
                      </div>
                </div>
                
                
              </div>
              <div className="border col-span-full xl:col-span-3 border-[#ccc] rounded-sm p-4 text-white h-full">
                <div className="flex flex-col gap-6 items-end">
                    <div className="flex max-w-110  w-full h-10 bg-white rounded outline-none border-white border font-playwrite-sans">
                      <input type="text" value={searchTerm} className=" w-full outline-none text-black p-4 text-base font-semibold" placeholder='Search Items...'  onChange={(e) => setSearchTerm(e.target.value)}/>
                      <div className="w-15 h-full bg-yellow-400 rounded-r text-black flex items-center justify-center cursor-pointer">
                        <Search className="w-5 h-6" ></Search>
                      </div>
                    </div> 
                    <div className="w-full  pr-2 h-fit max-h-125  gap-4 grid grid-cols-1 lg:grid-cols-2  xl:grid-cols-1  overflow-y-auto custom-scrollbar">
                       {dataRender()}
                    </div>
                </div>
              </div>
          </div>
             
        </div>
  )
}

export default ManageItems
