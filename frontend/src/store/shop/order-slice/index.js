import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    approvalURL: null,
    isLoading: false,
    orderId: null,
    orderList: [],
    orderDetails: null,
};

// Create a new order

export const createNewOrder = createAsyncThunk("/order/createNewOrder", async (orderData) => {

    const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/shop/order/create`, orderData);

    return response.data;
}
);

// Capture payment

export const capturePayment = createAsyncThunk("/order/capturePayment", async ({ paypalOrderId, orderId }) => {

    const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/shop/order/capture`, { paypalOrderId, orderId });

    return response.data;
}
);

// Get all orders for a user

export const getAllOrdersByUserId = createAsyncThunk("/order/getAllOrdersByUserId", async (userId) => {

    const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/shop/order/list/${userId}`);

    return response.data;
}
);

// Get details of one order

export const getOrderDetails = createAsyncThunk("/order/getOrderDetails", async (id) => {

    const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/shop/order/details/${id}`);

    return response.data;
}
);

const shoppingOrderSlice = createSlice({
    name: "shoppingOrderSlice",
    initialState,

    reducers: {
        resetOrderDetails: (state) => {
            state.orderDetails = null;
        },

        resetOrderPayment: (state) => {
            state.approvalURL = null;
            state.orderId = null;
        },
    },

    extraReducers: (builder) => {
        builder
            // Create order

            .addCase(createNewOrder.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(createNewOrder.fulfilled, (state, action) => {
                state.isLoading = false;
                state.approvalURL = action.payload.approvalURL;
                state.orderId = action.payload.orderId;
            })
            .addCase(createNewOrder.rejected, (state) => {
                state.isLoading = false;
                state.approvalURL = null;
                state.orderId = null;
            })

            // Capture payment

            .addCase(capturePayment.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(capturePayment.fulfilled, (state) => {
                state.isLoading = false;
                state.approvalURL = null;
                state.orderId = null;
            })
            .addCase(capturePayment.rejected, (state) => {
                state.isLoading = false;
            })

            // Get user orders

            .addCase(getAllOrdersByUserId.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getAllOrdersByUserId.fulfilled, (state, action) => {
                state.isLoading = false;
                state.orderList = action.payload.data;
            })
            .addCase(getAllOrdersByUserId.rejected, (state) => {
                state.isLoading = false;
                state.orderList = [];
            })

            // Get order details
            
            .addCase(getOrderDetails.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getOrderDetails.fulfilled, (state, action) => {
                state.isLoading = false;
                state.orderDetails = action.payload.data;
            })
            .addCase(getOrderDetails.rejected, (state) => {
                state.isLoading = false;
                state.orderDetails = null;
            });
    },
});

export const { resetOrderDetails, resetOrderPayment } =
    shoppingOrderSlice.actions;

export default shoppingOrderSlice.reducer;
