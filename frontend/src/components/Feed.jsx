import React, { useEffect, useState } from 'react';
import API from '../api/api';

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
        <div key={p._id} style={{border:'1px solid #ddd', padding:10, margin:10}}>
          <strong>{p.user?.name || 'Unknown'}</strong>
          <p>{p.text}</p>
          <small>{new Date(p.createdAt).toLocaleString()}</small>
        </div>
      ))}
    </div>
  );
}
