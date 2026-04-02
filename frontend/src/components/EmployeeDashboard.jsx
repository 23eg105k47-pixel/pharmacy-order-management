import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function EmployeeDashboard({ user }) {
  const [medicines, setMedicines] = useState([]);
  const [cart, setCart] = useState([]);
  const [customerInfo, setCustomerInfo] = useState({ name: '', contactNumber: '', email: '' });
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:8080/api/medicines')
      .then(res => res.json())
      .then(data => setMedicines(data))
      .catch(err => console.error(err));
  }, []);

  const addToCart = (med) => {
    const existing = cart.find(c => c.id === med.id);
    if (existing) {
      if (existing.quantity + 1 > med.stockQuantity) return alert('Not enough stock');
      setCart(cart.map(c => c.id === med.id ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      if (med.stockQuantity < 1) return alert('Out of stock');
      setCart([...cart, { ...med, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(c => c.id !== id));
  };

  const handleCheckout = async () => {
    if (!customerInfo.name || cart.length === 0) {
      return alert('Please enter customer name and add items to cart.');
    }

    try {
      const custRes = await fetch('http://localhost:8080/api/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(customerInfo)
      });
      const customer = await custRes.json();

      const orderReq = {
        customerId: customer.id,
        employeeId: user.id,
        items: cart.map(c => ({ medicineId: c.id, quantity: c.quantity }))
      };

      const orderRes = await fetch('http://localhost:8080/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderReq)
      });

      if (orderRes.ok) {
        const newOrder = await orderRes.json();
        navigate(`/print-bill/${newOrder.id}`);
      } else {
        const errorText = await orderRes.text();
        alert('Checkout failed: ' + errorText);
      }
    } catch (e) {
      console.error(e);
      alert('Error during checkout');
    }
  };

  const cartTotal = cart.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);

  return (
    <div>
      <h2 style={{ color: 'var(--secondary-color)' }}>Point of Sale (POS)</h2>
      
      <div className="pos-layout">
        <div className="card">
          <h3>Available Medicines</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
            {medicines.map(m => (
              <div key={m.id} style={{ border: '1px solid var(--border-color)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <h4>{m.name}</h4>
                <p>Price: ${m.price.toFixed(2)}</p>
                <p>Stock: {m.stockQuantity}</p>
                <button onClick={() => addToCart(m)} className="btn secondary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={m.stockQuantity === 0}>
                  {m.stockQuantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>Customer Details</h3>
          <div className="form-group">
            <input type="text" placeholder="Customer Name *" className="form-control" value={customerInfo.name} onChange={e => setCustomerInfo({...customerInfo, name: e.target.value})} />
          </div>
          <div className="form-group">
            <input type="text" placeholder="Contact Number" className="form-control" value={customerInfo.contactNumber} onChange={e => setCustomerInfo({...customerInfo, contactNumber: e.target.value})} />
          </div>
          
          <h3 style={{ marginTop: '2rem' }}>Cart</h3>
          {cart.length === 0 ? <p>Cart is empty</p> : (
            <div>
              {cart.map(c => (
                <div key={c.id} className="cart-item">
                  <div style={{ fontWeight: '600' }}>{c.name}</div>
                  <div className="item-row">
                    <span>${c.price.toFixed(2)} x {c.quantity}</span>
                    <span>${(c.price * c.quantity).toFixed(2)}</span>
                  </div>
                  <button onClick={() => removeFromCart(c.id)} className="btn danger" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', marginTop: '0.5rem' }}>Remove</button>
                </div>
              ))}
              <div style={{ marginTop: '1rem', borderTop: '2px solid var(--border-color)', paddingTop: '1rem', fontSize: '1.25rem', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between' }}>
                <span>Total:</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <button onClick={handleCheckout} className="btn" style={{ width: '100%', marginTop: '1rem', fontSize: '1.1rem' }}>
                Generate Bill & Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EmployeeDashboard;
