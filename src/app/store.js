import {configureStore} from '@reduxjs/toolkit'
import productReducer from '../state/productSlice.js'
import cartReducer from '../state/cartSlice.js'

const store  = configureStore({
    reducer:{
        products: productReducer,
        cart:cartReducer
    }
})

export default store;