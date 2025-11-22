import React, { useState } from 'react'
import './Orders.css'

const Orders = () => {

  const [orders, setOrders] = useState([
    { id: 1, customer: "Shiva", amount: 1200, status: "Pending", date: "2025-09-25" }
  ]);
  const [showModel, setShowModel] = useState(false)
  const [newOrder, setNewOrder] = useState({
    customer: "",
    amount: "",
    status: "",
    date: ""
  })

  const handleAddOrder = () => {
    if (!newOrder.customer || !newOrder.amount || !newOrder.date) {
      alert("Please fill all fields");
      return;
    }

    const newEntry = {
      id: orders.length + 1,
      ...newOrder,
      amount: Number(newOrder.amount),
    };

    setOrders([...orders, newEntry]);  
    setNewOrder({ customer: "", amount: "", status: "", date: "" }); 
    setShowModel(false);
  };


  return (
    <div className='orders-container'>
      <h1>Orders</h1>
      <button className='create-btn' onClick={() => setShowModel(true)}>
        Create Order
      </button>
      <table className='order-table'>
        <thead>
          <tr>
            <th>Order Id</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.customer}</td>
              <td>{order.amount}</td>
              <td>{order.status}</td>
              <td>{order.date}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModel && (
        <div className='model-overlay'>
          <div className='model-content'>
            <h2 style={{ textAlign: "center", padding: "10px", fontWeight: "800" }}>Create New Order</h2>
            <input type='text'
              placeholder='Customer Name'
              value={newOrder.customer}
              onChange={(e) => setNewOrder({ ...newOrder, customer: e.target.value })}
            />
            <input type='number'
              placeholder='Amount'
              value={newOrder.amount}
              onChange={(e) => setNewOrder({ ...newOrder, amount: e.target.value })}
            />

            <select value={newOrder.status}
              onChange={(e) => setNewOrder({ ...newOrder, status: e.target.value })}>
              <option value="Pending">Pending</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
            </select>

            <input type='date'
              placeholder='Date'
              value={newOrder.date}
              onChange={(e) => setNewOrder({ ...newOrder, date: e.target.value })}
            />
            <div className='model-actions'>
              <button className='save-btn' onClick={handleAddOrder}>Save</button>
              <button className='cancel-btn' onClick={() => setShowModel(false)}>Cancel</button>
            </div>

          </div>
        </div>
      )}
    </div>
  )
}

export default Orders
