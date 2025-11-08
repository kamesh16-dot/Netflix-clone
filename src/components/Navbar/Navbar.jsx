import React, { useEffect, useRef } from 'react';
import './Navbar.css';
import Logo from '../../assets/Logo.png';
import Search_icon from '../../assets/search_icon.svg';
import bell_icon from '../../assets/bell_icon.svg';
import profile_img from '../../assets/profile_img.png';
import caret_icon from '../../assets/caret_icon.svg';
import { logout } from '../../Firebase';

const Navbar = () => {
  const navRef = useRef();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 80) {
        navRef.current.classList.add('navbar-dark');
      } else {
        navRef.current.classList.remove('navbar-dark');
      }
    };

    window.addEventListener('scroll', handleScroll);

   
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className='navbar' ref={navRef}>
      <div className="navbar-left">
        <img src={Logo} alt="Logo" className='logo' />

        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>

      <div className="navbar-right">
        <img src={Search_icon} alt="icon" className='icon' />
        <p>Children</p>
        <img src={bell_icon} alt="icon" className='icon' />

        <div className="navbar-profile">
          <img src={profile_img} alt="profile" className='profile' />
          <img src={caret_icon} alt="icon" />

          <div className="dropdown">
          
            <p onClick={() => logout()}>Sign out</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
