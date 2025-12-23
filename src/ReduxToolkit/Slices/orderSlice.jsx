import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    orders: [],
};

const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        placeOrder(state, action) {
            const newOrder = {
                ...action.payload,
                id: Date.now(), // or use uuid
                date: new Date().toLocaleString(),
                status: 'Processing',
                expectedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString(), // +5 days
            };
            state.orders.push(newOrder);
        },
    },
});

console.log("Order Slice", orderSlice);

export const { placeOrder } = orderSlice.actions;

export default orderSlice.reducer;
