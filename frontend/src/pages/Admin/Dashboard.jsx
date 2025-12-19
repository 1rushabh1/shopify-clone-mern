import React, { useEffect, useState } from 'react';
import API from '../../services/api';


export default function Dashboard(){
  const [data, setData] = useState(null);
  useEffect(()=>{ API.get('/admin/dashboard').then(r=>setData(r.data)).catch(e=>console.error(e)); }, []);
  return (
    <div>
      <h2>Admin Dashboard</h2>
      {data ? <div><div>Products: {data.products}</div></div> : <div>Loading...</div>}
    </div>
  );
}
