
import React,{useEffect} from 'react'
import { actionTypes } from '../../Services/Saga/Types'
import { useDispatch } from 'react-redux'

const AppContextDataLoader = (props) => {

    const dispatch=useDispatch();
  
    useEffect(() => {
        if(localStorage.getItem('token')) {
            dispatch({type:actionTypes.FETCH_CATEGORIES})
            dispatch({type:actionTypes.FETCH_PRODUCTS})
            dispatch({type:actionTypes.FETCH_USERS})
            dispatch({type:actionTypes.FETCH_ORDERS})
            dispatch({type:actionTypes.FETCH_DASHBOARD})
        }
    },[])

    return props.children;
}

export default AppContextDataLoader
