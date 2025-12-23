import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const STATUSES = Object.freeze({
    IDLE: 'idle',
    ERROR: 'error',
    LOADING: 'loading'
})

const initialState = {
    data: [],
    status: STATUSES.IDLE,
};


const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {
        setProducts(state, action) {
            state.data = action.payload
        },
        setStatus(state, action) {
            state.status = action.payload
        },
    }
})




export const { setProducts, setStatus } = productSlice.actions

export default productSlice.reducer
// we can fetch api inside slice by using a middleware Thunks

export function fetchProducts() {
    return async function fetchProductThunk(dispatch, getState) {
        dispatch(setStatus(STATUSES.LOADING))
        try {
            const res = await fetch('https://fakestoreapi.com/products')
            const data = await res.json();
            dispatch(setProducts(data))
            dispatch(setStatus(STATUSES.IDLE))
        }
        catch (error) {
            console.log(err)
            dispatch(setStatus(STATUSES.ERROR))
        }
    }
}


// import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

// export const fetchProducts = createAsyncThunk('prod/fetchProducts', async () => {
//     const response = await fetch('https://fakestoreapi.com/products');
//     const data = await response.json();
//     return data;
// });


// const productSlice = createSlice({
//     name: 'products',
//     initialState: {
//         data: [],
//         status: STATUSES.IDLE,  // idle | loading | succeeded | error
//     },
//     extraReducers: (builder) => {
//         builder
//             .addCase(fetchProducts.pending, (state) => {
//                 state.status = STATUSES.LOADING;
//             })
//             .addCase(fetchProducts.fulfilled, (state, action) => {
//                 state.data = action.payload;
//                 state.status = STATUSES.IDLE;
//             })
//             .addCase(fetchProducts.rejected, (state) => {
//                 state.status = STATUSES.ERROR;
//             });
//     }
// });

// export default productSlice.reducer;
