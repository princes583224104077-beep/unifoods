import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const OrderHistory = () => {
  const { token } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!token) return;
      axios.defaults.headers.common['Authorization'] = token;
      const res = await axios.get('http://localhost:5000/api/orders');
      setOrders(res.data);
    };
    fetchOrders();
  }, [token]);

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Order History</h1>
        {orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="bg-white p-4 rounded-lg shadow">
                <div className="flex justify-between items-center mb-2">
                  <h2 className="font-semibold">Order #{order._id.slice(-6)}</h2>
                  <span className={`px-2 py-1 rounded-full text-sm ${order.status === 'Delivered' ? 'bg-green-200 text-green-800' : order.status === 'Out for delivery' ? 'bg-yellow-200 text-yellow-800' : 'bg-orange-200 text-orange-800'}`}>
                    {order.status}
                  </span>
                </div>
                <p><strong>Total:</strong> ${order.totalAmount.toFixed(2)}</p>
                <p><strong>Address:</strong> {order.address}</p>
                <p><strong>Placed:</strong> {new Date(order.createdAt).toLocaleString()}</p>
                <div className="mt-3">
                  {order.items.map(item => (
                    <p key={item.food._id}>{item.quantity}x {item.food.name}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
