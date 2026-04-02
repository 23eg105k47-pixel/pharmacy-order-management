import React, { useEffect, useState } from 'react';

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [medicines, setMedicines] = useState([]);

  useEffect(() => {
    fetchOrders();
    fetchMedicines();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch('http://localhost:8080/api/orders');
      if (res.ok) setOrders(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const fetchMedicines = async () => {
    try {
      const res = await fetch('http://localhost:8080/api/medicines');
      if (res.ok) setMedicines(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div>
      <h2 style={{ color: 'var(--primary-color)' }}>Admin Dashboard</h2>
      
      <div className="dashboard-grid">
        <div className="card">
          <h3>Recent Orders</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id}>
                  <td>#{o.id}</td>
                  <td>{o.customer.name}</td>
                  <td>{new Date(o.orderDate).toLocaleDateString()}</td>
                  <td>${o.totalAmount.toFixed(2)}</td>
                </tr>
              ))}
              {orders.length === 0 && <tr><td colSpan="4">No orders yet.</td></tr>}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h3>Inventory Status</h3>
          <table>
            <thead>
              <tr>
                <th>Medicine</th>
                <th>Stock</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {medicines.map(m => (
                <tr key={m.id}>
                  <td>{m.name}</td>
                  <td>
                    <span style={{ color: m.stockQuantity < 10 ? 'var(--danger-color)' : 'inherit', fontWeight: m.stockQuantity < 10 ? 'bold' : 'normal' }}>
                      {m.stockQuantity}
                    </span>
                  </td>
                  <td>${m.price.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
