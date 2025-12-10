
import { createSlice, createEntityAdapter } from "@reduxjs/toolkit";

const dashBoardAdapter=createEntityAdapter({
    selectId:(data) => data.dashBoardId,
})

const initialState=dashBoardAdapter.getInitialState({
    loading:false,
})

const dashBoardSlice=createSlice({
    name:"dashboard",
    initialState,
    reducers:{
        setLoading:(state) => {
            state.loading=true;
        },
        removeLoading:(state) => {
            state.loading=false;
        },
        fetchDashBoardSlice:(state,action) => {
            dashBoardAdapter.addOne(state,action.payload);
        },
        deleteAllTheData:(state) => {
            dashBoardAdapter.removeAll(state);
        }
    }
})

export const {setLoading,removeLoading,fetchDashBoardSlice,deleteAllTheData}= dashBoardSlice.actions;
export const {selectAll:SelectDashBoard} = dashBoardAdapter.getSelectors((state) => state.dashBoard);
export default dashBoardSlice.reducer;