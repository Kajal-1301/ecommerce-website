import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    isLoading: false,
    orderList: [],
    orderDetails: null,
};

// Get all orders for admin

export const getAllOrdersForAdmin = createAsyncThunk("/order/getAllOrdersForAdmin", async () => {

    const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/admin/orders/get`);

    return response.data;
});

// Get details of a specific order

export const getOrderDetailsForAdmin = createAsyncThunk("/order/getOrderDetailsForAdmin", async (id) => {

    const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/admin/orders/details/${id}`);

    return response.data;
});

// Update order status

export const updateOrderStatus = createAsyncThunk("/order/updateOrderStatus", async ({ id, orderStatus }) => {

    const response = await axios.put(`${import.meta.env.VITE_API_URL}/api/admin/orders/update/${id}`, { orderStatus });

    return response.data;
});



const adminOrderSlice = createSlice({

    name: "adminOrderSlice", initialState,

    reducers: {
        resetOrderDetails: (state) => {
            state.orderDetails = null;
        },
    },

    extraReducers: (builder) => {
        builder
            // Get all orders
            .addCase(getAllOrdersForAdmin.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getAllOrdersForAdmin.fulfilled, (state, action) => {
                state.isLoading = false;
                state.orderList = action.payload.data;
            })
            .addCase(getAllOrdersForAdmin.rejected, (state) => {
                state.isLoading = false;
                state.orderList = [];
            })

            // Get order details
            .addCase(getOrderDetailsForAdmin.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getOrderDetailsForAdmin.fulfilled, (state, action) => {
                state.isLoading = false;
                state.orderDetails = action.payload.data;
            })
            .addCase(getOrderDetailsForAdmin.rejected, (state) => {
                state.isLoading = false;
                state.orderDetails = null;
            })

            // Update order status
            .addCase(updateOrderStatus.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(updateOrderStatus.fulfilled, (state) => {
                state.isLoading = false;
            })
            .addCase(updateOrderStatus.rejected, (state) => {
                state.isLoading = false;
            });
    },
});

export const { resetOrderDetails } = adminOrderSlice.actions;

export default adminOrderSlice.reducer;
