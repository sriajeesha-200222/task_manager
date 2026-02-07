import React from "react";
import { GoTasklist } from "react-icons/go";
import "./Login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const nav = useNavigate();

  return (
    <>
      <div className="login-page">
        <div className="login-card">
          
          <div className="login-title">
            <h1 className="title">
              <GoTasklist className="login-icon icons" />
              TaskFlow
            </h1>
            <p className="login-subtitle">Manage your tasks efficiently</p>
          </div>

    
          <h2 className="welcome-title">Welcome</h2>
          <p className="welcome-text">
            Sign in to your account or create a new one
          </p>

         
          <div className="tab-container">
            <p className="tab active">Login</p>
            <p className="tab">Sign Up</p>
          </div>

         
          <form className="login-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="test@gmail.com"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                id="password"
                placeholder="••••••"
                className="form-input"
              />
            </div>

            <button
              type="button"
              className="submit-btn"
              onClick={() => nav("/dashboard")}
            >
              Create Account
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
