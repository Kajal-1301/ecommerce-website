import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios";

const initialState = {
    isAuthenticated: false,
    isLoading: true,
    user: null,
};


export const registerUser = createAsyncThunk("/auth/signup", async (formData, { rejectWithValue }) => {

    try {
        const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/signup`, formData,
            {
                withCredentials: true,
            }
        )
        return response.data;

    } catch (error) {
        console.log("ERROR:", error);
        console.log("SERVER ERROR:", error.response?.data);

        return rejectWithValue(error.response?.data?.message || error.message || "Something went wrong");
    }

}
);


export const loginUser = createAsyncThunk("/auth/login", async (formData, { rejectWithValue }) => {

    try {
        const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/login`, formData,
            {
                withCredentials: true,
            }
        );
        return response.data;

    } catch (error) {
        console.log("LOGIN ERROR:", error);
        console.log("SERVER ERROR:", error.response?.data);

        return rejectWithValue(error.response?.data?.message || error.message || "Something went wrong");
    }
}
);


export const logoutUser = createAsyncThunk("/auth/logout", async (_, { rejectWithValue }) => {
    try {
        const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/logout`, {},
            {
                withCredentials: true,
            }
        );
        return response.data;

    } catch (error) {
        console.log("LOGOUT ERROR:", error);
        console.log("SERVER ERROR:", error.response?.data);

        return rejectWithValue(error.response?.data?.message || error.message || "Logout failed");
    }
}
);


export const checkAuth = createAsyncThunk("/auth/checkauth", async (_, { rejectWithValue }) => {
    try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/auth/check-auth`,
            {
                withCredentials: true,
                headers: {
                    "Cache-Control":
                        "no-store, no-cache, must-revalidate, proxy-revalidate",
                },
            }
        );

        return response.data;

    } catch (error) {

        // User is not logged in
        if (error.response?.status === 401) {
            return {
                success: false,
                isAuthenticated: false,
                user: null,
            };
        }

        // Handle other unexpected errors
        return rejectWithValue(
            error.response?.data?.message ||
            error.message ||
            "Authentication check failed"
        );
    }
}
);

// Slice --------------------------

const authSlice = createSlice({

    name: "auth",
    initialState,
    reducers: {
        setUser: (state, action) => { }
    },
    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = null;
                state.isAuthenticated = false;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.isLoading = false;
                state.user = null;
                state.isAuthenticated = false;
            })
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload.success ? action.payload.user : null;
                state.isAuthenticated = action.payload.success;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false;
                state.user = null;
                state.isAuthenticated = false;
            })
            .addCase(checkAuth.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(checkAuth.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload.success ? action.payload.user : null;
                state.isAuthenticated = action.payload.success;
            })
            .addCase(checkAuth.rejected, (state, action) => {
                state.isLoading = false;
                state.user = null;
                state.isAuthenticated = false;
            })
            .addCase(logoutUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = null;
                state.isAuthenticated = false;
            });
    }

})


export const { setUser } = authSlice.actions
export default authSlice.reducer