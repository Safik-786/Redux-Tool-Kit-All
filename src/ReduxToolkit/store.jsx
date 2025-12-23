import { configureStore } from '@reduxjs/toolkit'
// import cartReducer from './cartSlice'
import cartSlice from './Slices/cartSlice'
import productSlice from './Slices/productSlice'
import orderReducer from './Slices/orderSlice'
import taskSlice from './Slices/taskSlice'
import counterReducer from './Slices/counterSlice'
import albumSlice from './Slices/albumSlice'
import { fetchAlbum } from './Slices/usersQuery'
import userQuerySlice from './Slices/usersQuery'
const store = configureStore({
    reducer: {
        cart: cartSlice,
        order: orderReducer,
        product: productSlice,
        tasks: taskSlice,
        album: albumSlice,
        counter: counterReducer, 

        //  For the fetchAlbum Query 
        // [fetchAlbum.reducerPath]: fetchAlbum.reducer, 
        usersApi: userQuerySlice
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(fetchAlbum.middleware), // for the fetchAlbum Query
})

export default store