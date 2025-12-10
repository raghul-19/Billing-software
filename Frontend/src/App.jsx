import React from 'react'
import {NavBar,DashBoard,Explore,ManageCategories,ManageItems,ManageUsers,Login,AuthWrapper,AppContextDataLoader, OrderHistory,PageNotFound} from './Components/index'
import { Routes,Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import { useLocation } from 'react-router-dom';


const App = () => {
  const location=useLocation();
  const notableUrls=["/login","*"];

  return (
    <>
      {notableUrls.includes(location.pathname)?<></>:<NavBar/>}
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        toastClassName={() =>
          "rounded-xl shadow-2xl font-semibold text-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-6 border-2 border-white"
        }
        bodyClassName={() =>
          "font-sans"
        }
        className="Toastify__toast-container--centered"
      />
      <Routes>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/" element={<AuthWrapper><AppContextDataLoader><DashBoard/></AppContextDataLoader></AuthWrapper>}></Route>
        <Route path="/explore" element={<AuthWrapper><AppContextDataLoader><Explore/></AppContextDataLoader></AuthWrapper>}></Route>
        <Route path="/items" element={<AuthWrapper><AppContextDataLoader><ManageItems/></AppContextDataLoader></AuthWrapper>}></Route>
        <Route path="/categories" element={<AuthWrapper><AppContextDataLoader><ManageCategories/></AppContextDataLoader></AuthWrapper>}></Route>
        <Route path="/users" element={<AuthWrapper><AppContextDataLoader><ManageUsers/></AppContextDataLoader></AuthWrapper>}></Route>
        <Route path="/orders" element={<AuthWrapper><AppContextDataLoader><OrderHistory/></AppContextDataLoader></AuthWrapper>}></Route>
        <Route path="*" element={<PageNotFound/>}/>
      </Routes>
    </>
  )
}

export default App
