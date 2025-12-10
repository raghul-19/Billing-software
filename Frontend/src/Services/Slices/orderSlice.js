import { createSlice, createEntityAdapter } from "@reduxjs/toolkit";
import { deleteAllTheCartProducts } from "./cartSlice";

const orderEntityAdapter=createEntityAdapter({
    selectId:(order) => order.orderId
})

const initialState=orderEntityAdapter.getInitialState({
    loading:false,
    recentOrder:null,
    status:false,
})

const orderSlice=createSlice({
    name:"order",
    initialState,
    reducers:{
        orderSagaPending:(state) => {
            state.loading=true;
        },
        orderSagaSuccess:(state) => {
            state.loading=false;
        },
        fetchOrderSlice:(state,action) => {
            orderEntityAdapter.addMany(state,action.payload);
        },
        addRecentOrderSlice:(state,action) => {
            state.recentOrder=action.payload;
        },
        deleteOrderSlice:(state,action) => {
            orderEntityAdapter.removeOne(state,action.payload);
        },
        orderPlacedStatus:(state) => {
            state.status=true;
        },
        changeOrderStatus:(state) => {
            state.status=false;
        },
        deleteAllOrders:(state) => {
            orderEntityAdapter.removeAll(state);
        }
    }
})

export const {orderSagaPending,orderSagaSuccess,fetchOrderSlice,addRecentOrderSlice,deleteOrderSlice,orderPlacedStatus,changeOrderStatus,deleteAllOrders}=orderSlice.actions;
export const {selectAll:SelectAllOrders, selectById:SelectOrderById}= orderEntityAdapter.getSelectors((state) => state.order);
export default orderSlice.reducer;