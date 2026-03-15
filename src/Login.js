import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/Login';

const Login = () => {
  const [Details, setDetails] = useState({
    Name: "",
    Email: "",
    Password: ""
  });

  const navigate = useNavigate();

  const changeHandler = e => {
    setDetails({ ...Details, [e.target.name]: e.target.value });
  }

  const handleSubmit = e => {
    e.preventDefault();
    // Save login status
    localStorage.setItem("loggedIn", "true");
    navigate("/dashboard");
  }

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2 style={titleStyle}>Login</h2>

        <label style={labelStyle} htmlFor='Name'>Name:</label>
        <input
          type="text"
          name="Name"
          value={Details.Name}
          placeholder='Enter your name'
          onChange={changeHandler}
          style={inputStyle}
          required
        />

        <label style={labelStyle} htmlFor='Email'>Email:</label>
        <input
          type="email"
          name="Email"
          value={Details.Email}
          placeholder='Enter your email'
          onChange={changeHandler}
          style={inputStyle}
          required
        />

        <label style={labelStyle} htmlFor='Password'>Password:</label>
        <input
          type="password"
          name="Password"
          value={Details.Password}
          placeholder='Enter your password'
          onChange={changeHandler}
          style={inputStyle}
          required
        />

        <button type="submit" style={buttonStyle}>Login</button>
      </form>
    </div>
  )
}

export default Login;

// Styles
const containerStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '100vh',
  background: '#f0f2f5',
};

const formStyle = {
  background: '#fff',
  padding: '40px',
  borderRadius: '12px',
  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  width: '350px',
  display: 'flex',
  flexDirection: 'column',
};

const titleStyle = {
  textAlign: 'center',
  marginBottom: '20px',
  color: '#333',
};

const labelStyle = {
  marginBottom: '5px',
  color: '#555',
  fontWeight: '500',
};

const inputStyle = {
  padding: '10px',
  marginBottom: '15px',
  borderRadius: '8px',
  border: '1px solid #ccc',
  outline: 'none',
  fontSize: '14px',
};

const buttonStyle = {
  padding: '12px',
  background: '#3498db',
  color: '#fff',
  fontSize: '16px',
  fontWeight: 'bold',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  transition: 'background 0.3s',
};

buttonStyle[':hover'] = {
  background: '#2980b9'
};