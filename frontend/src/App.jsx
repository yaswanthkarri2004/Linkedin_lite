import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";
import Feed from "./components/Feed";
import Login from "./components/Login";
import Signup from "./components/Signup";
import CreatePost from "./components/CreatePost";

// Protected Route Component
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/" />;
};


export default function App() {
  return (
    <Router>
      <div
        style={{
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#f4f4f4",
          minHeight: "100vh",
        }}
      >
        <div className="container">
          <div
            style={{
              padding: 20,
              textAlign: "center",
              backgroundColor: "#fff",
              marginBottom: 20,
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h2 className="logo" style={{ color: "#0077b5", marginBottom: 10 }}>LinkedIn Lite</h2>
            <nav>
              <Link to="/" style={{ margin: "0 10px", color: "#0077b5", textDecoration: "none" }}>
                Login
              </Link>
              <Link to="/signup" style={{ margin: "0 10px", color: "#0077b5", textDecoration: "none" }}>
                Signup
              </Link>
              <Link to="/feed" style={{ margin: "0 10px", color: "#0077b5", textDecoration: "none" }}>
                Feed
              </Link>
              <Link to="/post" style={{ margin: "0 10px", color: "#0077b5", textDecoration: "none" }}>
                Create Post
              </Link>
            </nav>
          </div>

          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/post" element={<CreatePost />} />

            {/* Protected Route */}
            <Route
              path="/feed"
              element={
                <PrivateRoute>
                  <Feed />
                </PrivateRoute>
              }
            />

            {/* Catch-All Redirect */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
