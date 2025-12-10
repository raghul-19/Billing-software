import axios from 'axios';

export const postApis={
    fetchCategories: async () => axios.get("http://localhost:8080/categories",{
        headers:{
            'Authorization':`Bearer ${localStorage.getItem('token')}` 
        }
    }),

    addCategory: async (formData) => axios.post("http://localhost:8080/admin/categories",formData,{
        headers:{
            'Authorization':`Bearer ${localStorage.getItem('token')}`
        }
    }),

    deleteCategory: async (categoryId) => axios.delete(`http://localhost:8080/admin/categories/${categoryId}`,{
        headers:{
            'Authorization':`Bearer ${localStorage.getItem('token')}`
        }
    }),

    login:async(authRequest) => axios.post("http://localhost:8080/login",authRequest),

    fetchUsers: async () => axios.get("http://localhost:8080/admin/users",{
        headers:{
            'Authorization':`Bearer ${localStorage.getItem('token')}`
        }
    }),

    addUsers: async (userRequest) => axios.post("http://localhost:8080/admin/register",userRequest,{
        headers:{
            'Authorization':`Bearer ${localStorage.getItem('token')}`
        }
    }),

    deleteUser: async (userId) => axios.delete(`http://localhost:8080/admin/users/${userId}`,{
        headers:{
            'Authorization':`Bearer ${localStorage.getItem('token')}`
        }
    }),

    fetchProducts: async () => axios.get("http://localhost:8080/products",{
        headers:{
            'Authorization':`Bearer ${localStorage.getItem('token')}`
        }
    }),

    addProducts: async (formData) => axios.post("http://localhost:8080/admin/products",formData,{
        headers:{
            'Authorization':`Bearer ${localStorage.getItem('token')}`
        }
    }),

    deleteProducts: async (productId) => axios.delete(`http://localhost:8080/admin/products/${productId}`,{
        headers:{
            'Authorization':`Bearer ${localStorage.getItem('token')}`
        }
    }),

    fetchOrders: async () => axios.get("http://localhost:8080/orders/latest",{
        headers:{
            'Authorization':`Bearer ${localStorage.getItem('token')}`
        }
    }),

    addOrder: async (OrderRequest) => axios.post("http://localhost:8080/orders",OrderRequest,{
        headers:{
            'Authorization':`Bearer ${localStorage.getItem('token')}`
        }
    }),

    deleteOrder: async (orderId) => axios.delete(`http://localhost:8080/orders/${orderId}`,{
        headers:{
            'Authorization':`Bearer ${localStorage.getItem('token')}`
        }
    }),

    createRazorOrder: async (paymentRequest) => axios.post("http://localhost:8080/payment/create-order",paymentRequest,{
        headers:{
            'Authorization':`Bearer ${localStorage.getItem('token')}`
        }
    }),

    verifyPayment: async (PaymentVerificationRequest) => axios.put("http://localhost:8080/payment/verify-payment",PaymentVerificationRequest,{
        headers:{
            'Authorization':`Bearer ${localStorage.getItem('token')}`
        }
    }),
    fetchDashBoardData:async () => axios.get("http://localhost:8080/dashboard",{
        headers:{
            'Authorization':`Bearer ${localStorage.getItem('token')}`
        }
    }),

}