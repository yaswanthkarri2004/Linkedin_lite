import React, { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

export default function Navbar(){
  const { user, setUser } = useContext(AuthContext);
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };
  return (
    <nav>
      <h3>LinkedIn Clone</h3>
      <div>
        {user ? (
          <>
            <span>Hello, {user.name}</span>
            <button onClick={logout}>Logout</button>
          </>
        ):(
          <>
            <a href="/login">Login</a>
            <a href="/register">Register</a>
          </>
        )}
      </div>
    </nav>
  );
}
