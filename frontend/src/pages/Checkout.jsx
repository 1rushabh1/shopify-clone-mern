import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import API from '../services/api';
import { clear } from '../store/slices/cartSlice';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBKEY || '');

function CheckoutForm({clientSecret, onSuccess}){
  const stripe = useStripe();
  const elements = useElements();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!stripe || !elements) return;
    const res = await stripe.confirmCardPayment(clientSecret, {
      payment_method: { card: elements.getElement(CardElement) }
    });
    if(res.error) return alert(res.error.message);
    onSuccess(res.paymentIntent);
  };
  return (
    <form onSubmit={handleSubmit}>
      <CardElement />
      <button type="submit">Pay</button>
    </form>
  );
}

export default function Checkout(){
  const items = useSelector(s=>s.cart.items);
  const dispatch = useDispatch();
  const [clientSecret, setClientSecret] = useState(null);
  const [shipping, setShipping] = useState({ name:'', address:'', city:'', postal:'' });

  const startPayment = async () => {
    const { data } = await API.post('/orders/create-payment-intent', { items });
    setClientSecret(data.clientSecret);
  };

  const onSuccess = async (paymentIntent) => {
    await API.post('/orders/place', { items, shipping, total: items.reduce((s,i)=>s+i.price*i.qty,0), paymentIntentId: paymentIntent.id });
    dispatch(clear());
    alert('Payment successful, order placed!');
  };

  return (
    <div>
      <h2>Checkout</h2>
      <div>
        <input placeholder="Name" value={shipping.name} onChange={e=>setShipping({...shipping,name:e.target.value})} />
        <input placeholder="Address" value={shipping.address} onChange={e=>setShipping({...shipping,address:e.target.value})} />
        <input placeholder="City" value={shipping.city} onChange={e=>setShipping({...shipping,city:e.target.value})} />
        <input placeholder="Postal" value={shipping.postal} onChange={e=>setShipping({...shipping,postal:e.target.value})} />
      </div>
      <button onClick={startPayment}>Start payment</button>
      {clientSecret && (
        <Elements stripe={stripePromise}>
          <CheckoutForm clientSecret={clientSecret} onSuccess={onSuccess} />
        </Elements>
      )}
    </div>
  );
}
