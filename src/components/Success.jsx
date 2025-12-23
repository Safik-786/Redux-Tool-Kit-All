// import React, { useEffect, useState } from 'react';
// import successImg from '../../public/img/successful.png';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
import { placeOrder } from '../ReduxToolkit/Slices/orderSlice';
import { clearCart } from '../ReduxToolkit/Slices/cartSlice';
// // import { placeOrder } from '../slices/orderSlice'; // Adjust path as needed
// // import { clearCart } from '../slices/cartSlice';

// const Success = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const cartItems = useSelector((state) => state.cart.items);
//   const total = useSelector((state) => state.cart.total);
//   const [orderPlaced, setOrderPlaced] = useState(false);

//   useEffect(() => {
//     // Prevent dispatch on refresh or if already placed
//     if (cartItems.length > 0 && !orderPlaced) {
//       dispatch(placeOrder({ items: cartItems, total }));
//       dispatch(clearCart());
//       setOrderPlaced(true);
//     }
//   }, [cartItems, total, dispatch, orderPlaced]);

//   return (
//     <>
//       <div className="text-center py-5">
//         <img src={successImg} width={300} alt="Success" />
//         <h2 className="text-green-600 font-semibold mt-4">Payment Successful! 🎉</h2>
//       </div>
//       <div className="text-center">
//         <button
//           onClick={() => navigate('/order')}
//           className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
//         >
//           Go to the Ordered Page
//         </button>
//       </div>
//     </>
//   );
// };

// export default Success;


import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
// import { placeOrder } from '../slices/orderSlice';
// import { clearCart } from '../slices/cartSlice';
import { useNavigate } from 'react-router-dom';
import successImg from '../../public/img/successful.png';


const Success = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem('cart'));
        console.log("savedCart= ", savedCart)
        if (savedCart && savedCart.items.length > 0) {
            dispatch(placeOrder({
                items: savedCart.items,
                total: savedCart.total,
                date: new Date().toLocaleDateString(),
                expectedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString(),
                status: "Processing"
            }));
            dispatch(clearCart());
        }
    }, [dispatch]);

    return (
        <div className='text-center py-5'>
            <img src={successImg} width={300} alt="Success" />
            <p className="text-lg mt-4">Your order has been placed successfully!</p>
            <button
                onClick={() => navigate('/order')}
                className="mt-4 px-4 py-2 btn btn-outline-primary"
            >
                Go to Order Page
            </button>
        </div>
    );
};

export default Success;
