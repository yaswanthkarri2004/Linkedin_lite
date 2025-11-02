import React, { useEffect, useState } from 'react';
import API from '../api/api';
import '../App.css';

export default function Feed(){
  const [posts, setPosts] = useState([]);
  useEffect(()=> {
    (async ()=>{
      const res = await API.get('/posts');
      setPosts(res.data);
    })();
  },[]);
  return (
    <div>
      {posts.map(p => (
        <div key={p._id} style={{border:'1px solid #ddd',color:"black", padding:10, margin:10}} className='card'>
          <strong style={{color:"black"}}>{p.user?.name || 'Unknown'}</strong>
          <br/>
          <sub style={{color:"black"}}>{p.user?.email||'example@123'}</sub><br/>
          <p>{p.text}</p>
          <small>{new Date(p.createdAt).toLocaleString()}</small>
        </div>
      ))}
    </div>
  );
}
