import React, { memo } from 'react';
import './Header.css';

const Header = memo(() => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-logo">
          <div className="logo-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 2L4 8V16C4 22.6274 9.37258 28 16 28C22.6274 28 28 22.6274 28 16V8L16 2Z" fill="#007bff"/>
              <path d="M16 6L8 10V16C8 20.4183 11.5817 24 16 24C20.4183 24 24 20.4183 24 16V10L16 6Z" fill="white"/>
              <path d="M16 10L12 12V16C12 17.1046 12.8954 18 14 18H18C19.1046 18 20 17.1046 20 16V12L16 10Z" fill="#007bff"/>
            </svg>
          </div>
          <span className="logo-text">Skysecure</span>
        </div>
      </div>
    </header>
  );
});

Header.displayName = 'Header';

export default Header;


