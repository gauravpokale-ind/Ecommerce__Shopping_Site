import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

// https://fakestoreapi.com/products/1
// https://api.escuelajs.co/api/v1/products

export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
     async () => {
        const response = await axios.get('https://fakestoreapi.com/products/');
        return response.data;
    }
)
const productSlice = createSlice({
    name: 'product', 
    initialState: {
        items: [],
        status: 'idle',
        searchQuery:"",
    },
    reducers:{
      setSearchQuery:(state,action)=>{
        state.searchQuery = action.payload
        console.log(state.searchQuery);
      }
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchProducts.pending, (state) =>{
            state.status = 'loading'
        })
        .addCase(fetchProducts.fulfilled,(state, action)=> {
            state.status = "succeeded"
            state.items=action.payload
        })
        .addCase(fetchProducts.rejected,(state)=>{
            state.status = "failed"
        })
    }
})
export const {setSearchQuery}=productSlice.actions
export default productSlice.reducer