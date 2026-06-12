import { configureStore } from "@reduxjs/toolkit"
import cartReducer from "./Slice"
import productReducer from "./ProductsSlice"

const store = configureStore({
    reducer: {
        cart: cartReducer,
        products: productReducer
    }
})

export default store;