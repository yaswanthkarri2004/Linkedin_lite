import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("name", res.data.name);
    navigate("/feed");
  };

  return (
    <div 
      style={{
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        minHeight:"80vh"
      }}
    >
      <div 
        style={{
          width:"100%",
          maxWidth:"380px",
          background:"#fff",
          borderRadius:"14px",
          padding:"30px",
          boxShadow:"0 4px 15px rgba(0,0,0,0.10)"
        }}
      >
        <h2 style={{textAlign:"center",color:"#0077b5",marginBottom:"20px"}}>Sign in</h2>

        <form onSubmit={handleLogin}>
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width:"100%",
              padding:"12px",
              marginBottom:"12px",
              borderRadius:"8px",
              border:"1px solid #ccc"
            }}
          />
          
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width:"100%",
              padding:"12px",
              marginBottom:"16px",
              borderRadius:"8px",
              border:"1px solid #ccc"
            }}
          />

          <button
            type="submit"
            style={{
              width:"100%",
              background:"#0077b5",
              border:"none",
              padding:"12px",
              color:"white",
              borderRadius:"8px",
              cursor:"pointer",
              fontWeight:"bold",
              transition:"0.2s",
            }}
            onMouseOver={(e)=>e.target.style.opacity="0.9"}
            onMouseOut={(e)=>e.target.style.opacity="1"}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
