import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    isLoading: false,
    productList: [],
};

// Add product

export const addNewProduct = createAsyncThunk("products/addNewProduct", async (formData) => {

    const result = await axios.post(`${import.meta.env.VITE_API_URL}/api/admin/products/add`, formData);

    return result.data;
}
);

// Get all products

export const fetchAllProducts = createAsyncThunk("products/fetchAllProducts", async () => {

    const result = await axios.get(`${import.meta.env.VITE_API_URL}/api/admin/products/get`);

    return result.data;
}
);

// Edit product

export const editProduct = createAsyncThunk("products/editProduct", async ({ id, formData }) => {

    const result = await axios.put(`${import.meta.env.VITE_API_URL}/api/admin/products/edit/${id}`, formData);

    return result.data;
}
);

// Delete product

export const deleteProduct = createAsyncThunk("products/deleteProduct", async (id) => {

    const result = await axios.delete(`${import.meta.env.VITE_API_URL}/api/admin/products/delete/${id}`);

    return result.data;
}
);

const AdminProductsSlice = createSlice({
    name: "adminProducts",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch products
            .addCase(fetchAllProducts.pending, (state) => {
                state.isLoading = true;
            })

            .addCase(fetchAllProducts.fulfilled, (state, action) => {
                state.isLoading = false;
                state.productList = action.payload.data;
            })

            .addCase(fetchAllProducts.rejected, (state) => {
                state.isLoading = false;
                state.productList = [];
            });
    },
});

export default AdminProductsSlice.reducer;