import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { remove, increaseQuantity, decreaseQuantity } from '../ReduxToolkit/Slices/cartSlice'
import { useNavigate } from 'react-router-dom'
import { loadStripe } from '@stripe/stripe-js';


function Cart() {
  const navigate = useNavigate()
  const cartProducts = useSelector((state) => state.cart.items)
  const totalPrice = useSelector((state) => state.cart.total)
  // here i have subscribed to the cart
  console.log("cartProducts: ", cartProducts)
  const dispatch = useDispatch()
  const handleRemove = (id) => {
    dispatch(remove(id))
  }
  // handle Payment Integration
  const handlePayment = async () => {
    const stripe = await loadStripe("pk_test_51RVn412cUcIEQyw9d7gBwWHKSvB5JuJfdJnHFpTW0YrizB2bAUEhdkiRl9DCXEwfKVCMddQQNkjlrqtK3eiyWvyQ00VNmdnq3e")
    const body = {
      products: cartProducts
    }
    const header = {
      "Content-Type": "Application/json"
    }
    const response = await fetch("http://localhost:7000/api/create-checkout-session", {
      method: "POST",
      headers: header,
      body: JSON.stringify(body)
    })
    const session = await response.json()
    // This responsible to redirect to the checkout page
    const result = stripe.redirectToCheckout({
      sessionId: session.id
    })
    if (result.error) {
      console.log("Error at frontend during fetching, ", result.error)
    }
  }
  return (
    <div className='container'>
      {
        cartProducts[0] ?
          <div>
            <table className='table my-5 ' style={{ tableLayout: "fixed" }}>
              <thead className='table-primary'>
                <tr>
                  <th className='text-left'>IMAGE</th>
                  <th className='text-left'>TITLE</th>
                  <th className='text-left'>PRICE</th>
                  <th className='text-left'>RATING</th>
                  <th className='text-center'>REMOVE</th>
                  <th className='text-center'>QUANTITY</th>
                  <th className='text-center'>TOTAL</th>
                </tr>
              </thead>
              <tbody>
                {
                  cartProducts.map((prod, key) => {
                    return (
                      <tr key={key}>
                        <td><img src={prod.image} alt="" height="40px" /></td>
                        <td style={{ maxWidth: "150px", overflowX: "auto", whiteSpace: "nowrap" }}> {prod.title} </td>

                        <td ><p style={{ width: "60px", borderRadius: "7px", paddingLeft: "6px" }} className='bg-success text-white px-1'>{prod.rating.rate} <i className="fa-solid fa-star text-white"></i></p>   </td>
                        <td style={{ width: "100px" }}> <span>${prod.price} -/</span>  </td>
                        <td className='text-center cursor-pointer' style={{ cursor: "pointer" }}> <i onClick={() => handleRemove(prod.id)} className="fa-solid fa-trash text-danger"></i></td>

                        {/* Handle Quantity */}

                        <td className='text-center' >
                          <span
                            onClick={() => prod.quantity > 1 ? dispatch(decreaseQuantity(prod.id)) : dispatch(remove(prod.id))}
                            className='mx-3 bg-warning d-inline-block text-center'
                            style={{ height: "20px", width: "20px", borderRadius: "50%", lineHeight: "15px", cursor: "pointer" }}
                          >
                            −
                          </span>

                          <span>
                            {prod.quantity}
                          </span>


                          <span onClick={() => dispatch(increaseQuantity(prod.id))} className='mx-3 text-white bg-success d-inline-block  text-center' style={{ height: "20px", width: "20px", borderRadius: "50%", lineHeight: "15px", cursor: "pointer" }}>+</span>
                        </td>
                        <td className='text-center'>${prod.price * prod.quantity}-/</td>
                      </tr>
                    )
                  })
                }
                <tr>
                </tr>
              </tbody>
            </table>
            <div className='text-end border'>Net Total: <b>$ {Number(totalPrice).toFixed(2)}</b>  -/only</div>
            <div className='text-end my-3 px-5'><button onClick={handlePayment} className='btn btn-outline-warning btn-sm '>Checkout</button></div>
          </div>
          :
          <div className='text-center' onClick={() => navigate("/")}>
            <img src="https://img.freepik.com/free-vector/supermarket-shopping-cart-concept-illustration_114360-22408.jpg?size=626&ext=jpg&ga=GA1.1.59391120.1701828459&semt=ais" height='400' alt="" />
          </div>
      }

    </div>
  )
}

export default Cart

















