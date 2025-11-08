import React, { useEffect } from 'react';
import Home from './pages/Home';
import { Route, Routes, useNavigate } from 'react-router-dom';
import Login from './pages/Login/Login';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './Firebase';
 import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  const navigate = useNavigate(); 

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log('User is logged in:', user);
        navigate('/');
      } else {
        console.log('User is logged out');
        navigate('/login');
      }
    });

   
    return () => unsubscribe();
  }, [navigate]);

  return (
    <div>
       <ToastContainer  theme='dark' />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
      </Routes>
    </div>
  );
};

export default App;
