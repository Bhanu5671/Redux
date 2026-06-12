import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: localStorage.getItem("cart") ? JSON.parse(localStorage.getItem("cart")) : []
}

const addToCart = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addItem: (state, action) => {
            state.items.push(action.payload);
            localStorage.setItem("cart", JSON.stringify(state.items));
        },
        removeItem: (state, action) => {
            state.items = state.items.filter(item => item.id != action.payload.id);
            localStorage.setItem("cart", JSON.stringify(state.items));
        },
        clearItem: (state) => {
            state.items = []
        }
    }
})

export const { addItem, removeItem, clearItem } = addToCart.actions;
export default addToCart.reducer