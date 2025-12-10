import { createSlice, createEntityAdapter } from "@reduxjs/toolkit";

const productAdapter=createEntityAdapter({
    selectId:(product) => product.productId,
})

const initialState=productAdapter.getInitialState({
    loading:false,
})

const productSlice=createSlice({
    name:"products",
    initialState,
    reducers:{
        productSagaPending:(state) => {
            state.loading=true;
        },
        productSagaSuccess:(state) => {
            state.loading=false;
        },
        fetchProductSlice:(state,action) => {
            productAdapter.addMany(state,action.payload);
        },
        addProductSlice:(state,action) => {
            productAdapter.upsertOne(state,action.payload);
        },
        deleteProductSlice:(state,action) => {
            productAdapter.removeOne(state,action.payload);
        },
        
    }
})

export const {productSagaPending,productSagaSuccess,fetchProductSlice,addProductSlice,deleteProductSlice} = productSlice.actions;
export const {selectAll:SelectAllProducts,selectById:SelectProductByIds} = productAdapter.getSelectors((state) => state.products);
export default productSlice.reducer;