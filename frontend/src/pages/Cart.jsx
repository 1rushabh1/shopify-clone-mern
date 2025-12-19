import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { updateQty, removeItem } from '../store/slices/cartSlice';
import LogoutButton from "../components/admin/LogoutButton";

export default function Cart(){
  const { items } = useSelector(s=>s.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const subtotal = items.reduce((s,i)=>s + i.price*i.qty,0);
  return (
    <div>
      <h2>Cart</h2>
      {items.length===0 ? <p>Your cart is empty. <Link to="/">Shop now</Link></p> : (
        <div>
          {items.map(it=>(
            <div key={it.product} style={{display:'flex', justifyContent:'space-between', padding:8, borderBottom:'1px solid #eee'}}>
              <div>{it.title}</div>
              <div>
                <input type="number" min="1" value={it.qty} onChange={e=>dispatch(updateQty({product:it.product, qty: Number(e.target.value)}))} />
                <button onClick={()=>dispatch(removeItem(it.product))}>Remove</button>
              </div>
            </div>
          ))}
          <h3>Subtotal: ₹{subtotal}</h3>
          <button onClick={()=>navigate('/checkout')}>Proceed to checkout</button>
        </div>
      )}
      {/* Logout at bottom */}
      <div className="border-t border-gray-700 pt-4">
          <LogoutButton />
      </div>
    </div>
  );
}
