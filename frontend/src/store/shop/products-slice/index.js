
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const initialState = {
    isLoading: false,
    productList: [],
    productDetails: null,
    currentRequestId: null,
};


// Fetch all filtered products

export const fetchAllFilteredProducts = createAsyncThunk(
    "/products/fetchAllProducts",
    async ({ filterParams, sortParams }) => {

        const query = new URLSearchParams({
            ...filterParams,
            sortBy: sortParams,
        });

        const result = await axios.get(
            `${import.meta.env.VITE_API_URL}/api/shop/products/get?${query}`
        );

        return result?.data;
    }
);


// Fetch product details
export const fetchProductDetails = createAsyncThunk(
    "/products/fetchProductDetails",
    async (id) => {

        const result = await axios.get(
            `${import.meta.env.VITE_API_URL}/api/shop/products/get/${id}`
        );

        return result?.data;
    }
);


const shoppingProductSlice = createSlice({
    name: "shoppingProducts",
    initialState,

    reducers: {
        setProductDetails: (state) => {
            state.productDetails = null;
        },
    },

    extraReducers: (builder) => {

        builder

            // Fetch all filtered products
            .addCase(fetchAllFilteredProducts.pending, (state, action) => {
                state.isLoading = true;
                state.currentRequestId = action.meta.requestId;
            })

            .addCase(fetchAllFilteredProducts.fulfilled, (state, action) => {

                if (state.currentRequestId === action.meta.requestId) {
                    state.isLoading = false;
                    state.productList = action.payload.data;
                    state.currentRequestId = null;
                }

            })

            .addCase(fetchAllFilteredProducts.rejected, (state, action) => {

                if (state.currentRequestId === action.meta.requestId) {
                    state.isLoading = false;
                    state.currentRequestId = null;
                }

            })


            // Fetch product details
            .addCase(fetchProductDetails.pending, (state) => {
                state.isLoading = true;
            })

            .addCase(fetchProductDetails.fulfilled, (state, action) => {
                state.isLoading = false;
                state.productDetails = action.payload.data;
            })

            .addCase(fetchProductDetails.rejected, (state) => {
                state.isLoading = false;
                state.productDetails = null;
            });

    },
});


export const { setProductDetails } = shoppingProductSlice.actions;

export default shoppingProductSlice.reducer;
