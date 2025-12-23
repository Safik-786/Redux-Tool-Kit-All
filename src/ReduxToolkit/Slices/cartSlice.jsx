import { createSlice } from '@reduxjs/toolkit'

// // const initialState= [];

// const initialState = {
//     items: [],
//     total: 0,
// };

// const cartSlice = createSlice({
//     name: 'cart',
//     initialState,
//     reducers: {
//         add(state, action) {
//             // state.push(action.payload)
//             // console.log("state.items ", [...state.items])
//             // Corner case if we try to add the same item again.
//             const existingItem = state.items.find(item => item.id === action.payload.id);
//             if (existingItem) {
//                 console.log("existingItem ", existingItem)
//                 existingItem.quantity += 1;
//             } else {
//                 state.items.push({ ...action.payload, quantity: 1 });
//             }
//             state.total += action.payload.price;
//         },
//         remove(state, action) {
//             console.log("remove Execuet.....")
//             const itemToRemove = state.items.find(item => item.id === action.payload);
//             if (itemToRemove) {
//                 state.total -= itemToRemove.price * itemToRemove.quantity;
//                 state.items = state.items.filter(item => item.id !== action.payload);
//             }
//         },
//         increaseQuantity(state, action) {
//             console.log("increase Quantity state execute")
//             const item = state.items.find(item => item.id === action.payload);
//             if (item) {
//                 item.quantity += 1;
//                 state.total += item.price;
//             }
//         },
//         decreaseQuantity(state, action) {
//             console.log("decrease Quantity state execute")
//             const item = state.items.find(item => item.id === action.payload);
//             if (item && item.quantity > 1) {
//                 item.quantity -= 1;
//                 state.total -= item.price;
//             }
//         },
//         clearCart(state) {
//             state.items = [];
//             state.total = 0;
//         }
//     }
// })
// console.log("cartSlice", cartSlice)

// export const { add, remove, increaseQuantity, decreaseQuantity, clearCart  } = cartSlice.actions

// export default cartSlice.reducer



const savedCart = JSON.parse(localStorage.getItem('cart')) || {
    items: [],
    total: 0
};

const cartSlice = createSlice({
    name: 'cart',
    initialState: savedCart,
    reducers: {
        add(state, action) {
            const existingItem = state.items.find(item => item.id === action.payload.id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({ ...action.payload, quantity: 1 });
            }
            state.total += action.payload.price;
            localStorage.setItem('cart', JSON.stringify(state));  // Save on change
        },
        remove(state, action) {
            const itemToRemove = state.items.find(item => item.id === action.payload);
            if (itemToRemove) {
                state.total -= itemToRemove.price * itemToRemove.quantity;
                state.items = state.items.filter(item => item.id !== action.payload);
            }
            localStorage.setItem('cart', JSON.stringify(state));
        },
        increaseQuantity(state, action) {
            const item = state.items.find(item => item.id === action.payload);
            if (item) {
                item.quantity += 1;
                state.total += item.price;
            }
            localStorage.setItem('cart', JSON.stringify(state));
        },
        decreaseQuantity(state, action) {
            const item = state.items.find(item => item.id === action.payload);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
                state.total -= item.price;
            }
            localStorage.setItem('cart', JSON.stringify(state));
        },
        clearCart(state) {
            state.items = [];
            state.total = 0;
            localStorage.removeItem('cart');
        }
    }
});


console.log("cartSlice=", cartSlice);


export const { add, remove, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions

export default cartSlice.reducer