import React from 'react';
import { useSelector } from 'react-redux';
import emptyGif from '../../public/img/empty.png'; // adjust path as needed

const Orders = () => {
  const orders = useSelector((state) => state.order.orders);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-center"><span className='text-primary shadow px-2 py-1'>My Orders</span></h2>

      {orders.length === 0 ? (
        <div className="text-center mt-10">
          <img src={emptyGif} alt="No Orders" className="mx-auto w-64" />
          <p className="mt-4 text-gray-600 text-lg">You haven’t placed any orders yet.</p>
        </div>
      ) : (
        <table className="min-w-full border text-left text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">#</th>
              <th className="p-2 border">Products</th>
              <th className="p-2 border">Quantity</th>
              <th className="p-2 border">Total Price</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Order Date</th>
              <th className="p-2 border">Expected Delivery</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <>
              <tr key={index} className="border-t">
                <td className="p-2 border">{index + 1}</td>
                <td className="p-2 border">
                  {order.items.map((item) => {
                    return (
                      <ul>
                        <li>{item.title}</li>
                      </ul>
                    )
                  })}
                </td>
                <td className="p-2 border">
                  {/* {order.items.reduce((sum, item) => sum + item.quantity, 0)} */}
                  {order.items.map((item) => {
                    return (
                      <ul>
                        <li>{item.quantity}</li>
                      </ul>
                    )
                  })}
                </td>
                <td className="p-2 border">
                  {order.items.map((item) => {
                    return (
                      <ul>
                        <li>{item.quantity * item.price}</li>
                      </ul>
                    )
                  })}
                  
                </td>
                <td className="p-2 border ">{order.status}</td>
                <td className="p-2 border">{order.date}</td>
                <td className="p-2 border">{order.expectedDelivery}</td>
              </tr>

                  <tr className=' ' >
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td style={{width:"270px"}} className='text-warning'>Total Amount: ₹{order.total.toFixed(2)}</td>
                    <td style={{width:"200px"}} className='text-success'>Payment Status: Paid</td>
                  </tr>
              </>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Orders;
