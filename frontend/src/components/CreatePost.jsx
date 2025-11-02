import React, { useState } from 'react';
import API from '../api/api';

export default function CreatePost({ onNewPost }){
  const [text,setText] = useState('');
  const submit = async (e)=>{
    e.preventDefault();
    if(!text.trim()) return;
    try {
      const res = await API.post('/posts/', { text });
      // onNewPost(res.data);
      setText('');
    } catch(err){ alert('Error creating post'+err); }
  };
  return (
    <form onSubmit={submit}>
      <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="What's on your mind?"/>
      <button type="submit">Post</button>
    </form>
  );
}
