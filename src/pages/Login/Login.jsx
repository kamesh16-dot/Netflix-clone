import React, { useState } from 'react';
import Logo from '../../assets/logo.png';
import './Login.css';
import { login, signup } from '../../Firebase';
import Netflix_Spinner from '../../assets/Netflix_spinner.gif';

const Login = () => {
  const [signState, setsignState] = useState("Sign In");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [name, setname] = useState("");
  

  const user_auth = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      if (signState === "Sign In") {
        // Call login function from Firebase.js  
        await login(email, password);
        
      } else {
        // Call signup function from Firebase.js
        await signup(name, email, password);
        
      }
    } catch (err) {
      console.error(err);
      alert(err?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    loading ? <div className="net_spin"><img src={Netflix_Spinner} alt="" />
    </div> :
    <div className='login'>
      <img src={Logo} className='login-logo' alt="" />
      <div className="login-from">
        <h1>{signState}</h1>
        <form onSubmit={user_auth}>
          {signState === "Sign Up" ? (
            <input
              value={name}
              onChange={(e) => setname(e.target.value)}
              type="text"
              placeholder='YOUR NAME'
              required
            />
          ) : null}

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder='EMAIL'
            required
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder='PASSWORD'
            required
          />
          <button
            className='btn'
            type='submit'
            disabled={loading}
          >
            {loading ? 'Please wait...' : signState}
          </button>

          <div className="from-help">
            <div className="remember">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember Me</label>
            </div>
            <div className="need-help">
              <a href="#">Need Help?</a>
            </div>
          </div>
        </form>

        <div className="from-switch">
          {signState === "Sign In" ? (
            <p>New to Netflix? <span onClick={() => setsignState("Sign Up")}>Sign up Now</span></p>
          ) : (
            <p>Already have an account? <span onClick={() => setsignState("Sign In")}>Sign In Now</span></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
