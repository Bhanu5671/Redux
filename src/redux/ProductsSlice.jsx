import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProduct = createAsyncThunk("products", async () => {
    const res = await fetch("https://dummyjson.com/products");
    const jsonRes = await res.json();
    return jsonRes;
})

const initialState = {
    items: [],
    status: undefined,
    error: ""
}

const productSlice = createSlice({
    name: "productsSlice",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchProduct.fulfilled, (state, action) => {
            state.status = "successed",
                state.items = action.payload
        })
    }
})

export default productSlice.reducer;