import React from 'react';
import { PROFILE } from '../data/profile';

interface NavbarProps {
  onGoHome: () => void;
  onContactClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onGoHome, onContactClick }) => {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          href="#/"
          className="brand-link"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
        >
          <span>{PROFILE.brandName}</span>
        </a>

        <button
          type="button"
          className="btn-pill-dark"
          onClick={onContactClick}
        >
          Contact me
        </button>
      </div>
    </header>
  );
};
