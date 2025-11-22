import React, { useState } from 'react'
import Swal from "sweetalert2";   // 👈 SweetAlert2 import karna na bhoolna
import './Support.css'

const Support = () => {
  const [support, setsupport] = useState([
    { id: 1, name: "Shiva", product: "Shoes", status: "pending" }
  ]);

  const [showModel, setShowModel] = useState(false);
  const [newOrder, setNewOrder] = useState({
    name: "",
    product: "",
    status: ""
  });

  const handleAddOrder = () => {
    if (!newOrder.name || !newOrder.product || !newOrder.status) {
      Swal.fire({
        icon: "warning",
        title: "Oops...",
        text: "Please fill all fields!",
      });
      return;
    }

    const newEntry = {
      id: support.length + 1,
      ...newOrder,
    };

    setsupport([...support, newEntry]);  
    setNewOrder({ name: "", product: "", status: "" }); 
    setShowModel(false);

  
    Swal.fire({
      icon: "success",
      title: "Support Added!",
      text: "New support request has been created successfully.",
      timer: 2000,
      showConfirmButton: false,
    });
  };

  return (
    <div className='support-container'>
      <h1 style={{margin:"10px 0"}}>Support</h1>
      <button className='create-btn' onClick={() => setShowModel(true)}>
        Create Support
      </button>
      <table className='order-table'>
        <thead>
          <tr>
            <th>Support Id</th>
            <th>Name</th>
            <th>Product</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {support.map((support) => (
            <tr key={support.id}>
              <td>{support.id}</td>
              <td>{support.name}</td>
              <td>{support.product}</td>
              <td>{support.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModel && (
        <div className='model-overlay'>
          <div className='model-content'>
            <h2 style={{ textAlign: "center", padding: "10px", fontWeight: "800" }}>Create Support</h2>
            <input type='text'
              placeholder='Name'
              value={newOrder.name}
              onChange={(e) => setNewOrder({ ...newOrder, name: e.target.value })}
            />
            <input type='text'
              placeholder='Product'
              value={newOrder.product}
              onChange={(e) => setNewOrder({ ...newOrder, product: e.target.value })}
            />

            <select value={newOrder.status}
              onChange={(e) => setNewOrder({ ...newOrder, status: e.target.value })}>
              <option value="">-- Select Status --</option>
              <option value="Pending">Pending</option>
              <option value="Underprossesing">Underprossesing</option>
              <option value="Solved">Solved</option>
            </select>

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

export default Support;
