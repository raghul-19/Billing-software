
import { createSlice } from "@reduxjs/toolkit";
import { createEntityAdapter } from "@reduxjs/toolkit";

const categoryAdapter=createEntityAdapter({
    selectId:(category) => category.categoryId,
});
const initialState=categoryAdapter.getInitialState({
    loading:false,
    errorMessage:null,
    error:false,
});

const categorySlice=createSlice({
    name:"category",
    initialState,
    reducers:{
        createSagaPending:(state) => {
            state.loading=true;
        },
        createSagaSuccess:(state) => {
            state.loading=false;    
        },
        createSagaErrorHandler:(state,action) => {
            state.loading=false;
            state.error=true;
            state.errorMessage=action.payload;
        },
        fetchCategorySlice:(state,action) => {
            categoryAdapter.addMany(state,action.payload);
        },
        addCategorySlice:(state,action) => {
            categoryAdapter.upsertOne(state,action.payload);
        },
        deleteCategorySlice:(state,action) => {
            categoryAdapter.removeOne(state,action.payload);
        },
        updateProductCounts:(state,action) => {
            categoryAdapter.upsertMany(state,action.payload);
        }
    }
})

export const {fetchCategorySlice,addCategorySlice,deleteCategorySlice,createSagaSuccess,createSagaPending,createSagaErrorHandler,updateProductCounts}=categorySlice.actions;
export const {selectAll:SelectAllCategories,selectById:SelectCategoryByIds} =categoryAdapter.getSelectors((state) => state.category);
export default categorySlice.reducer;