                                                        //Login Page

//Key Login Functions
import { useState, useContext } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import toast from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext.jsx';
import { register, emailLogin, googleLogin } from '../services/authService.js';
import '../styles/login.css';

function LoginPage() {
  const { user, login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // If user is already logged in, redirect to home
  if (user) return <Navigate to="/" />;

}


//Handling Email/Password Submit
const handleSubmit = async (e) => {
  e.preventDefault();
  if (loading) return;

  if (!email || !password) return toast.error("Please fill in all fields.");
  if (isSignUp && !name) return toast.error("Please enter your name.");
  if (password.length < 6)
    return toast.error("Password must be at least 6 characters.");

  setLoading(true);
  try {
    const result = isSignUp
      ? await register(name, email, password)
      : await emailLogin(email, password);
    login(result.token, result.user);
    toast.success(
      isSignUp
        ? `Welcome, ${result.user.name}!`
        : `Welcome back, ${result.user.name}!`,
    );
    navigate("/");
  } catch (err) {
    toast.error(err.response?.data?.message || "Something went wrong.");
  } finally {
    setLoading(false);
  }
};


//Handling Google Login
const handleGoogleSuccess = async (credentialResponse) => {
  try {
    const result = await googleLogin(credentialResponse.credential);
    login(result.token, result.user);
    toast.success(`Welcome, ${result.user.name}!`);
    navigate("/");
  } catch {
    toast.error("Login failed. Please try again.");
  }
};

//Using the Googlelogin component
<GoogleLogin
  onSuccess={handleGoogleSuccess}
  onError={() => toast.error("Google login failed.")}
  theme="outline"
  shape="rectangular"
  size="large"
  text="continue_with"
  width="300"
/>