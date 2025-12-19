import { useEffect, useState } from "react";
import API from "../../services/api";
import { Link } from "react-router-dom";
import React from 'react';
import { Routes, Route } from 'react-router-dom';


export default function ProductList() {
  const [products, setProducts] = useState([]);

 useEffect(() => {
  API.get("/products").then(res => {
    setProducts(res.data.products);
  });
  }, []);


  async function deleteProduct(id) {
    if (!window.confirm("Delete product?")) return;
    await API.delete(`/products/${id}`);
    setProducts(products.filter(p => p._id !== id));
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Image</th>
            <th>Title</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map(p => (
            <tr key={p._id} className="border-t">
              <td className="p-2">
                <img src={p.images[0]?.url} className="w-16" />
              </td>
              <td>{p.title}</td>
              <td>₹{p.price}</td>
              <td className="space-x-2">
               <Link to={`/admin/products/${p._id}/edit`}>
                  Edit
               </Link>

                <button
                  onClick={() => deleteProduct(p._id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
