import { createSlice, createEntityAdapter } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
const cartAdapter=createEntityAdapter({
    selectId:(product) => product.productId
});

const cartSlice=createSlice({
    name:"cart",
    initialState:cartAdapter.getInitialState(),
    reducers:{
        addToCart:(state,action) => {
            try {
                const cartData=action.payload
                cartAdapter.upsertOne(state,{productId:cartData.productId,name:cartData.name,price:cartData.price,quantity:1});
                toast.success("Product added to cart");
            } catch(error) {
                console.log(error.message);
                toast.error("Something went wrong");
            }
            
        },
        updateCart:(state,action) => {
            try {
                cartAdapter.upsertOne(state,action.payload);
            } catch(error) {
                console.log(error.message);
                toast.error("Something went wrong");
            }
            
        },
        deleteCart:(state,action) => {
            try {
                cartAdapter.removeOne(state,action.payload);
                toast.success("Product deleted from cart");
            } catch(error) {
                console.log(error.message);
                toast.error("Something went wrong");
            }
        },
        deleteAllTheCartProducts:(state) => {
            cartAdapter.removeAll(state);
        }
    }
})

export const {updateCart,addToCart,deleteCart,deleteAllTheCartProducts}=cartSlice.actions;
export const {selectAll:SelectAllCartProducts, selectById: SelectAllCartByIds} = cartAdapter.getSelectors((state) => state.cart);
export default cartSlice.reducer;