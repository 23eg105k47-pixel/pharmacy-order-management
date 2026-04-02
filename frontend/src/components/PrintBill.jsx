import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function PrintBill() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/api/orders/${id}`)
      .then(res => res.json())
      .then(data => setOrder(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!order) return <p style={{ textAlign: 'center', marginTop: '4rem' }}>Loading Bill...</p>;

  return (
    <div>
      <div className="bill-container">
        <div className="bill-header">
          <h1>RxPharmacy</h1>
          <p>123 Health Ave, Wellness City, 10001</p>
          <p>Phone: (555) 123-4567</p>
          <h2 style={{ marginTop: '1rem', color: 'var(--text-primary)' }}>TAX INVOICE</h2>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <div>
            <p><strong>Order No:</strong> #{order.id}</p>
            <p><strong>Date:</strong> {new Date(order.orderDate).toLocaleString()}</p>
            <p><strong>Served By:</strong> {order.employee?.username || 'Admin'}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p><strong>Customer:</strong> {order.customer.name}</p>
            <p><strong>Contact:</strong> {order.customer.contactNumber || 'N/A'}</p>
          </div>
        </div>

        <table style={{ marginBottom: '2rem' }}>
          <thead>
            <tr>
              <th>Item Description</th>
              <th style={{ textAlign: 'center' }}>Qty</th>
              <th style={{ textAlign: 'right' }}>Unit Price</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map(item => (
              <tr key={item.id}>
                <td>{item.medicine.name}</td>
                <td style={{ textAlign: 'center' }}>{item.quantity}</td>
                <td style={{ textAlign: 'right' }}>${item.price.toFixed(2)}</td>
                <td style={{ textAlign: 'right' }}>${(item.price * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ borderTop: '2px solid var(--text-primary)', paddingTop: '1rem', textAlign: 'right' }}>
          <h3>Total Amount: <span style={{ color: 'var(--primary-color)' }}>${order.totalAmount.toFixed(2)}</span></h3>
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--text-secondary)' }}>
          <p>Thank you for choosing RxPharmacy. Wish you a speedy recovery!</p>
        </div>
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <button onClick={() => window.print()} className="btn" style={{ marginRight: '1rem', fontSize: '1.1rem', padding: '1rem 2rem' }}>
          🖨️ Print Bill
        </button>
        <button onClick={() => navigate('/employee')} className="btn secondary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
          ← Back to POS
        </button>
      </div>
    </div>
  );
}

export default PrintBill;
