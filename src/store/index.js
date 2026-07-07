import { configureStore } from "@reduxjs/toolkit";
import productsReducer from './slices/productsSlice.jsx'
import cartReducer from './slices/cartSlice.jsx'
import formReducer from './slices/formSlice.jsx'

export const store = configureStore({
    reducer:{
        products:productsReducer,
        cart:cartReducer,
        form:formReducer,
    },
})