
import {configureStore} from '@reduxjs/toolkit';
import categoryReducer from './Slices/categorySlice'
import createSagaMiddleware from 'redux-saga';
import rootSaga from './Saga/Saga';
import productReducer from './Slices/productSlice'
import userReducer from './Slices/userSlice'
import cartReducer from './Slices/cartSlice'
import orderReducer from './Slices/orderSlice'
import dashBoardReducer from './Slices/dashBoardSlice'

const sagaMiddleware=createSagaMiddleware();
const store=configureStore({
    reducer:{
        category:categoryReducer,
        users:userReducer,
        products:productReducer,
        cart:cartReducer,
        order:orderReducer,
       dashBoard:dashBoardReducer,
    },
    middleware:(getDefaultMiddleware) => getDefaultMiddleware({thunk:false,serializableCheck: false}).concat(sagaMiddleware)
})
sagaMiddleware.run(rootSaga);

export default store;