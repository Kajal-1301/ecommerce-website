
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    isLoading: false,
    featureImageList: [],
};

// Get all feature images

export const getFeatureImages = createAsyncThunk("/common/getFeatureImages", async () => {

    const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/common/feature/get`);

    return response.data;
}
);

// Add a feature image

export const addFeatureImage = createAsyncThunk("/common/addFeatureImage", async (image) => {

    const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/common/feature/add`, { image });

    return response.data;
}
);

const commonSlice = createSlice({
    name: "commonSlice",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder
            // Get feature images

            .addCase(getFeatureImages.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getFeatureImages.fulfilled, (state, action) => {
                state.isLoading = false;
                state.featureImageList = Array.isArray(action.payload?.data)
                    ? action.payload.data
                    : [];
            })
            .addCase(getFeatureImages.rejected, (state) => {
                state.isLoading = false;
                state.featureImageList = [];
            })

            // Add feature image

            .addCase(addFeatureImage.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(addFeatureImage.fulfilled, (state) => {
                state.isLoading = false;
            })
            .addCase(addFeatureImage.rejected, (state) => {
                state.isLoading = false;
            });
    },
});

export default commonSlice.reducer;
