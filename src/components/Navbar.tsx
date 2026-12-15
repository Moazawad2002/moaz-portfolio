import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface NavbarProps {
  onGoHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  onContactClick: () => void;
}

const NAV_ITEMS = [
  { id: 'works', label: 'Works' },
  { id: 'websites', label: 'Websites' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Credentials' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({
  onGoHome,
  onNavigateSection,
  onContactClick,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleMobileNav = (sectionId: string) => {
    setMenuOpen(false);
    onNavigateSection(sectionId);
  };

  const handleMobileContact = () => {
    setMenuOpen(false);
    onContactClick();
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          href="#/"
          className="brand-link"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            onGoHome();
          }}
        >
          <span>{PROFILE.brandName}</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="nav-desktop" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="nav-text-link"
              onClick={() => onNavigateSection(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            className="btn-pill-dark"
            onClick={onContactClick}
          >
            Contact me
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="nav-mobile-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          className="nav-mobile-drawer"
          aria-label="Mobile navigation"
        >
          <div className="container nav-mobile-list">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="nav-mobile-item"
                onClick={() => handleMobileNav(item.id)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className="btn-pill-dark nav-mobile-cta"
              onClick={handleMobileContact}
            >
              Contact me
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
