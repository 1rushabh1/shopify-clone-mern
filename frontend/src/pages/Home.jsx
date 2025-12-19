import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { Link } from 'react-router-dom';
import { cld } from "../utils/cloudinary";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get('/products')
      .then(r => setProducts(r.data.products))
      .catch(console.error);
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ textAlign: "center", fontSize: 28, fontWeight: 700, marginBottom: 24 }}>
        Featured Products
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 20,
        }}
      >
        {products.map((p) => {
          const publicId = p.images?.[0]?.public_id;

          return (
            <div
              key={p._id}
              style={{
                border: '1px solid #e5e7eb',
                borderRadius: 12,
                padding: 16,
                backgroundColor: '#fff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Image Wrapper */}
              <div
                style={{
                  width: '100%',
                  height: 200,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 12,
                  overflow: 'hidden',
                  borderRadius: 10,
                  backgroundColor: '#f9fafb',
                }}
              >
                {publicId && (
                  <img
                    src={cld(publicId, "w_600,h_400,c_fill,f_auto,q_auto")}
                    alt={p.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                )}
              </div>

              {/* Title */}
              <Link
                  to={
                    localStorage.getItem("token")
                      ? `/product/${p._id}`
                      : "/admin/login"
                  }
                style={{ textDecoration: 'none', color: '#111827' }}
                >
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 600,
                    textAlign: 'center',
                    marginBottom: 6,
                  }}
                >
                  {p.title}
                </h3>
              </Link>

              {/* Description */}
              <p
                style={{
                  fontSize: 14,
                  color: '#6b7280',
                  textAlign: 'center',
                  marginBottom: 10,
                  lineHeight: 1.4,
                }}
              >
                {p.description}
              </p>

              {/* Price */}
              <p
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#2563eb',
                }}
              >
                ₹{p.price}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
