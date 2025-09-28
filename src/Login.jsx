import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import "./Login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [userRole, setUserRole] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!userRole) {
        alert("Please select a user role");
        return;
      }
      
      // Simple validation - in a real app, you would validate against a backend
      if (username && password) {
        // Set up user data with role
        const userData = {
          username,
          role: userRole
        };
        
        // Call login function from auth context
        await login(userData);
        
        // Redirect based on selected role
        switch(userRole) {
          case 'admin':
            navigate("/admin");
            break;
          case 'teacher':
            navigate("/teacher-dashboard");
            break;
          case 'student':
            navigate("/student-dashboard");
            break;
          default:
            navigate("/");
        }
      } else {
        alert("Please enter both username and password");
      }
    } catch (error) {
      console.error("Login failed:", error);
      alert("Login failed. Please try again.");
    }
  };
  
  const handleRoleSelect = (role) => {
    setUserRole(role);
    // You can add visual feedback for the selected role if needed
  };

  const handleBackToHome = () => {
    navigate("/");
  };

  const handleForgotPassword = () => {
    alert("Forgot password functionality coming soon!");
  };

  return (
    <div className="login-body">
      <button onClick={handleBackToHome} className="back-btn">
        ← Back to Home
      </button>
      <div className="login-container">
        <div className="login-form-container">
          <div className="login-header">
            <div className="logo">S</div>
            <h1>SchoolLife</h1>
            <p>Connect. Share. Learn.</p>
          </div>
          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group">
              <i className="fas fa-user"></i>
              <input
                type="text"
                id="username"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <i className="fas fa-lock"></i>
              <input
                type="password"
                id="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="remember-forgot">
              <label>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={handleForgotPassword}
                className="forgot-link"
              >
                Forgot password?
              </button>
            </div>
            <button type="submit" className="login-btn">
              Login
            </button>
            <div className="register-link">
              <p>Don't have an account?{' '}
                <a 
                  href="/register" 
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/register');
                  }}
                >
                  Register your school
                </a>
              </p>
            </div>
            <div className="login-as">
              <p className="text-center">Login as:</p>
              <div className=" flex justify-center gap-4 p-3">
              <button 
                type="button"
                onClick={() => handleRoleSelect('teacher')}
                className={`center ${userRole === 'teacher' ? 'bg-green-700' : 'bg-green-600'} bottom-21 left- rounded-xl w-40 h-14 flex items-center justify-center text-white text-base font-medium`}
              >
                Teacher
              </button>
              <button 
                type="button"
                onClick={() => handleRoleSelect('student')}
                className={`center ${userRole === 'student' ? 'bg-green-700' : 'bg-green-600'} bottom-21 left- rounded-xl w-40 h-14 flex items-center justify-center text-white text-base font-medium`}
              >
                Student
              </button>
              <button 
                type="button"
                onClick={() => handleRoleSelect('admin')}
                className={`center ${userRole === 'admin' ? 'bg-green-700' : 'bg-green-600'} bottom-21 left- rounded-xl w-40 h-14 flex items-center justify-center text-white text-base font-medium`}
              >
                Admin
              </button>
              </div>
            </div>
          </form>
        </div>
        <div className="login-image">
          <div className="image-overlay">
            <h2>Welcome to SchoolLife</h2>
            <p>
              Your central hub for school information, events, and community.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
