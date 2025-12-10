import { createSlice,createEntityAdapter } from "@reduxjs/toolkit";

const userAdapter=createEntityAdapter({
    selectId:(user) => user.userId,
});

const initialState=userAdapter.getInitialState({
    loading:false,
})


const userSlice=createSlice({
    name:"users",
    initialState,
    reducers:{
        userSagaPending:(state,action) => {
            state.loading=true;
        },
        userSagaSuccess:(state,action) => {
            state.loading=false;
        },
        fetchUserSlice:(state,action) => {
            userAdapter.addMany(state,action.payload);
        },

        addUserSlice:(state,action) => {
            userAdapter.upsertOne(state,action.payload);
        },

        deleteUserSlice:(state,action) => {
            userAdapter.removeOne(state,action.payload);
        }
    }
})

export const {userSagaPending,userSagaSuccess,fetchUserSlice,addUserSlice,deleteUserSlice}=userSlice.actions;

export const {selectAll:SelectAllUsers,selectById:SelectUsersByIds}=userAdapter.getSelectors((state) => state.users);

export default userSlice.reducer;