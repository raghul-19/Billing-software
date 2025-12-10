import React,{useState,useRef, use} from 'react'
import { assets } from '../../assets/assets';
import { SelectAllCategories } from '../../Services/Slices/categorySlice';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { actionTypes } from '../../Services/Saga/Types';
import {CategoryData, ItemData} from '../index'
import {Search} from 'lucide-react'
import { toast } from 'react-toastify';

const ManageCategories = () => {
 
  const {loading}=useSelector((state) => state.category);
  const dispatch=useDispatch();
  const categories=useSelector(SelectAllCategories);
  const [searchTerm,setSearchTerm]=useState("");
  const [image,setImage]=useState(null);
  const imageFileRef=useRef(null);
  const [focus,setFocus]=useState(false);
  const [category,setCategory]=useState({
    name:"",
    description:"",
    bgColor:"#FFFFFF",

  });
  const filteredCategories=searchTerm?categories.filter((category) => category.name.toLowerCase().includes(searchTerm.toLowerCase())):categories;

  const CategoryDataRender=() => {
    if(loading) {
      console.log("loading");
      return <></>
    } else {
      console.log(categories);
      
      const data=filteredCategories && filteredCategories.map((category,index) => {

        return (
          <CategoryData key={index} category={category}/>
        )
      })
      return data;
    }
  }
  const handleImageClick = () => {
    imageFileRef.current.click();
  }
  const uploadImage = (e) => {
    const file=e.target.files[0];
    if(file && file.type.startsWith("image/")) {
      setImage(file);
    } else {
      toast.error("Please upload a valid image file");
      setImage(null);
    }
  }
  const submitData=() => {
    const data=new FormData();
    if(category.name && category.description && image) {
      
      data.append("data",new Blob([JSON.stringify(category)], { type: "application/json" }));
      data.append("file",image);
      dispatch({type:actionTypes.ADD_CATEGORY,payload:data});
      setCategory({
        name:"",
        description:"",
        bgColor:"#FFFFFF",
      });
      setImage(null);
    } else {
      toast.error("Please fill all the fields");
    }
  }
  const handleData=(e) => {
    const {name,value}=e.target;
    setCategory((data) => ({...data,[name]:value}));

  }
  return (
    <div className="bg-[#2C3335] min-h-[calc(100vh-5rem)]  pb-3 min-w-[320px]">
      <div className="grid grid-cols-1 xl:grid-cols-10 px-3 gap-3 pt-10">
         <div className="border-1 col-span-full xl:col-span-7 border-[#ccc] rounded-sm p-4 text-white h-full">
            <div className="bg-[#2C3335] p-6 rounded-lg shadow-xl max-w-[540px]">
                <div className='w-20 h-20 rounded-xl cursor-pointer' onClick={handleImageClick}> 
                  {!image?<img src={assets.upload} className="w-15 h-15" />:<img src={URL.createObjectURL(image)} className="w-full h-full object-cover rounded-xl" alt="" />}
                  <input type="file" ref={imageFileRef} onChange={uploadImage} hidden/>
                </div>
                  <div className="flex flex-col mt-5">
                     <label htmlFor="name" className="text-base tracking-wide font-bold">Name</label>
                     <input value={category.name} name='name' onChange={handleData} onFocus={()=> setFocus(true)} onBlur={()=> setFocus(false)} type="text" placeholder='Category name' className={`font-semibold w-full h-10 outline-none p-3 mt-2 bg-white rounded-sm text-black text-base tracking-wide shadow-lg ${(focus && category.name)?"border-2 border-blue-500":""}`} />
                     <label htmlFor="message" className="mt-5 text-base tracking-wide font-bold">Description</label>
                     <textarea value={category.description} name='description' onChange={handleData}  onFocus={()=> setFocus(true)} onBlur={()=> setFocus(false)} type="text" placeholder='Write content here....' className={`font-semibold outline-none  shadow-sm bg-white text-black p-2 mt-2 rounded-sm  min-h-25  ${(focus && category.description)?"border-2 border-blue-500":""}`}/>
                     <label htmlFor='background-color' className="mt-5 text-white font-bold tracking-wide">Background Color</label>
                     <input type="color" value={category.bgColor} name='bgColor'  onChange={handleData} className="mt-2 outline-none cursor-pointer w-20  h-10"/>
                     <input type="button" onClick={submitData} className='w-full h-10 p-2 flex items-center justify-center bg-blue-600 text-white cursor-pointer mt-5 rounded font-semibold' value="Save" />
                  </div>
            </div>
            
            
          </div>
          <div className="border col-span-full xl:col-span-3 border-[#ccc] rounded-sm p-4 text-white h-full">
              <div className="flex flex-col gap-6 items-end">
                <div className="flex max-w-110 w-full h-10 bg-white rounded outline-none border-white border font-playwrite-sans">
                  <input type="text" value={searchTerm} className=" w-full outline-none text-black p-4 text-base font-semibold" placeholder='Search Categories...'  onChange={(e) => setSearchTerm(e.target.value)}/>
                  <div className="w-15 h-full bg-yellow-400 rounded-r text-black flex items-center justify-center cursor-pointer">
                    <Search className="w-5 h-6" ></Search>
                  </div>
                </div> 
                <div className="w-full pr-2 h-fit max-h-[500px]  gap-4 grid grid-cols-1 lg:grid-cols-2  xl:grid-cols-1  overflow-y-auto custom-scrollbar">
                  {CategoryDataRender()}
            
                  
                </div>
              </div>
          </div>
      </div>
         
    </div>
     
    
  )
}

export default ManageCategories
