
import { takeEvery, put} from 'redux-saga/effects';
import { postApis } from './postApis';
import { actionTypes} from './Types';
import {fetchCategorySlice,addCategorySlice,deleteCategorySlice,createSagaPending,createSagaSuccess,updateProductCounts} from '../Slices/categorySlice'
import {fetchUserSlice,addUserSlice,deleteUserSlice,userSagaPending,userSagaSuccess} from '../Slices/userSlice'
import {fetchProductSlice,addProductSlice,deleteProductSlice,productSagaPending,productSagaSuccess} from '../Slices/productSlice'
import {addRecentOrderSlice,deleteAllOrders,fetchOrderSlice,orderPlacedStatus, orderSagaPending, orderSagaSuccess} from '../Slices/orderSlice';
import { deleteAllTheData, fetchDashBoardSlice, removeLoading, setLoading } from '../Slices/dashBoardSlice';
import { toast } from 'react-toastify';
import store from '../store';
import { deleteAllTheCartProducts } from '../Slices/cartSlice';



function * fetchCategories() {
    try {
        yield put(createSagaPending());
        const response=yield postApis.fetchCategories();
        yield put(fetchCategorySlice(response.data));
        yield put(createSagaSuccess());
    } catch(error) {
        console.log(error.message);
        toast.error("Internal Server Error");
    }
}



function * addCategory(action) {

    const role=localStorage.getItem('role');
    if(role==="admin") {
        try {
    
            const response=yield postApis.addCategory(action.payload);
            yield put(addCategorySlice(response.data));
            toast.success("Category Added Successfully");
        }catch(error) {
            console.log(error.message);
            toast.error("Something went wrong while adding category");
        }
    } else {
        toast.error("You are not authorized to access this request");
    }
    
}

function * deleteCategory(action) {
    const role=localStorage.getItem('role');
    if(role==='admin') {
         try {
            yield postApis.deleteCategory(action.payload);
            yield put(deleteCategorySlice(action.payload));
            toast.success("Category Deleted Successfully");
        }catch(error) {
            console.log(error.message);
            toast.error("Something went wrong while deleting category");
        }
    } else {
        toast.error("You are not authorized to access this request");
    }
   
}


function * fetchUsers() {
    const role=localStorage.getItem('role');
    if(role==="admin") {
        try {
            yield put(userSagaPending());
            const response=yield postApis.fetchUsers();
            yield put(fetchUserSlice(response.data));
            yield put(userSagaSuccess());
        } catch(error) {
            console.log(error.message);
            toast.error("Internal Server error");
        }
    } else {
        toast.error("You are not authorized to access this request");
    }
}

function * addUsers(action) {
    const role=localStorage.getItem('role');
    if(role==='admin') {
        try {
            const response=yield postApis.addUsers(action.payload);
            yield put(addUserSlice(response.data));
            toast.success("New User added");
        } catch(error) {
            console.log(error.message);
            toast.error("Something went wrong while adding new user");
        }
    } else {
        toast.error("You are not authorized to access this request");
    }
}

function * deleteUsers(action) {
    const role=localStorage.getItem('role');
    if(role==='admin') {
        try {
            yield postApis.deleteUser(action.payload);
            yield put(deleteUserSlice(action.payload));
            toast.success("User data deleted successfully");

        } catch(error) {
            console.log(error.message);
            toast.error("Something went wrong while deleting new user")
        }
    } else {
        toast.error("You are not authorized to access this request");
    }
}

function * fetchProducts() {
    try {
        yield put(productSagaPending());
        const response=yield postApis.fetchProducts();
        yield put(fetchProductSlice(response.data));
        yield put(productSagaSuccess());
    } catch(error) {
        console.log(error.message);
        toast.error("Internal Server error");
    }
}

function * addProducts(action) {
    const role=localStorage.getItem('role');
    if(role==='admin') {
        try {
            const response=yield postApis.addProducts(action.payload);
            yield put(addProductSlice(response.data));
            const updatedResponse=yield postApis.fetchCategories();
            yield put(updateProductCounts(updatedResponse.data));
            toast.success("Product added successfully");

        } catch (error) {
            console.log(error.message);
            toast.error("Something went wrong while adding new product")
        }
    } else {
        toast.error("You are not authorized to access this request");
    }
}

function * deleteProducts(action) {
    const role=localStorage.getItem('role');
    if(role==='admin') {
        try {
            yield postApis.deleteProducts(action.payload);
            yield put(deleteProductSlice(action.payload));
            const updatedResponse=yield postApis.fetchCategories();
            yield put(updateProductCounts(updatedResponse.data));
            toast.success("Product deleted successfully");
        } catch(error) {
            console.log(error.message);
            toast.error("Something went wrong while deleting new product");
        }
    } else {
        toast.error("You are not authorized to access this request")
    }
}

const loadRazorCheckoutScript=async() => {
    return new Promise((resolve) => {
        const script=document.createElement("script");
        script.src="https://checkout.razorpay.com/v1/checkout.js";
        script.onload=() => resolve(true);
        script.onerror=() => resolve(false);
        document.body.appendChild(script);
    } )
}

const verifyPayment=async (response,orderResponse) => {

    try {
    
        const finalOrderResponse=await postApis.verifyPayment({
            paymentOrderId:response.razorpay_order_id,
            paymentId:response.razorpay_payment_id,
            signature:response.razorpay_signature,
            orderId:orderResponse.data.orderId,
        });
        store.dispatch(addRecentOrderSlice(finalOrderResponse.data));
        const updatedOrderResponse=await postApis.fetchOrders();
        store.dispatch(deleteAllOrders());
        store.dispatch(fetchOrderSlice(updatedOrderResponse.data));
        const dashBoardResponse=await postApis.fetchDashBoardData();
        store.dispatch(deleteAllTheData());
        store.dispatch(fetchDashBoardSlice(dashBoardResponse.data));
        store.dispatch(orderPlacedStatus());
        store.dispatch(deleteAllTheCartProducts());
        toast.success("Order Placed");
        return;

    } catch(error) {
        await postApis.deleteOrder(orderResponse.data.orderId);
        console.log(error.message);
        toast.error("payment verification failed");
        
    }
}

function * placeOrder(action) {

    try {

        const orderResponse=yield postApis.addOrder(action.payload);
        if(orderResponse.data.paymentMethod.toLowerCase()==='cash') {
            yield put(addRecentOrderSlice(orderResponse.data));
            const updatedOrderResponse=yield postApis.fetchOrders();
            yield put(deleteAllOrders());
            yield put(fetchOrderSlice(updatedOrderResponse.data));
            
            const dashBoardResponse=yield postApis.fetchDashBoardData();
            yield put(deleteAllTheData());
            yield put(fetchDashBoardSlice(dashBoardResponse.data));
            yield put(orderPlacedStatus());
            toast.success("Order Placed");
            return;
        } 
        const loadRazorScript=yield loadRazorCheckoutScript();
        if(!loadRazorScript) {
            yield postApis.deleteOrder(orderResponse.data.orderId);
            toast.error("Unable to load the payment process");
        
            return;
        }
        const razorOrderResponse=yield postApis.createRazorOrder({amount:orderResponse.data.grandTotal,currency:"INR"});
        const options={
            key:"rzp_test_PwHmE1iRQNzPf2",
            amount:razorOrderResponse.data.amount,
            currency:razorOrderResponse.data.currency,
            order_id:razorOrderResponse.data.razorOrderId,
            name:"Inventory shop",
            description:"Razor payment gateway to confirm order payments",
            handler:async(response) => {
               await verifyPayment(response,orderResponse);

            },
            prefill:{
                name:orderResponse.data.customerName,
                contact:orderResponse.data.customerNumber,
            },
            theme:{
                color:"#3399cc",
            },//
            modal:{
                ondismiss:async () => {
                    await postApis.deleteOrder(orderResponse.data.orderId);
                    toast.error("Payment cancelled");

                }
            }
        }
        const razorPay=new window.Razorpay(options);
        razorPay.on("payment failed",async (response) => {
            await postApis.deleteOrder(orderResponse.data.orderId);
            toast.error("Payment failed");
            console.log(response.error.description);
        })
        razorPay.open();


    } catch(error) {
        console.log(error.message);
        toast.error("something went wrong");
    }

}

function * fetchOrders() {

    try {
        yield put(orderSagaPending());
        const response=yield postApis.fetchOrders();
        yield put(fetchOrderSlice(response.data));
        yield put(orderSagaSuccess());

    } catch(error) {
        toast.error("Internal server error");
        console.log(error.message);
    }
}


function * fetchDashBoard() {
    try {
        yield put(setLoading());
        const response=yield postApis.fetchDashBoardData();
        yield put(fetchDashBoardSlice(response.data));
        yield put(removeLoading());

    } catch(error) {
        console.log(error.message);
        toast.error("Internal server error");
    }
}




export function * watchAsyncFunctions() {
    yield takeEvery(actionTypes.FETCH_CATEGORIES,fetchCategories);
    yield takeEvery(actionTypes.ADD_CATEGORY,addCategory);
    yield takeEvery(actionTypes.DELETE_CATEGORY,deleteCategory);
    yield takeEvery(actionTypes.FETCH_USERS,fetchUsers);
    yield takeEvery(actionTypes.ADD_USER,addUsers);
    yield takeEvery(actionTypes.DELETE_USER,deleteUsers);
    yield takeEvery(actionTypes.FETCH_PRODUCTS,fetchProducts);
    yield takeEvery(actionTypes.ADD_PRODUCT,addProducts);
    yield takeEvery(actionTypes.DELETE_PRODUCT,deleteProducts);
    yield takeEvery(actionTypes.PLACE_ORDER,placeOrder);
    yield takeEvery(actionTypes.FETCH_ORDERS,fetchOrders);
    yield takeEvery(actionTypes.FETCH_DASHBOARD,fetchDashBoard);
}