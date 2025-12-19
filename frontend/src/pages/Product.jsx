import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/slices/cartSlice';
import LogoutButton from "../components/admin/LogoutButton";

export default function Product(){
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const dispatch = useDispatch();
  useEffect(()=>{ API.get('/products/'+id).then(r=>setProduct(r.data)).catch(console.error); }, [id]);
  if(!product) return <div>Loading...</div>;
  return (
    <div>
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p>₹{product.price}</p>
      <div>
        <input type="number" min="1" value={qty} onChange={e=>setQty(Number(e.target.value))} />
        <button onClick={()=>{ dispatch(addItem({ product: product._id, title: product.title, price: product.price, qty })); navigate('/cart'); }}>Add to cart</button>
      </div>
       {/* Logout at bottom */}
      <div className="border-t border-gray-700 pt-4">
          <LogoutButton />
      </div>
    </div>
  );
}
