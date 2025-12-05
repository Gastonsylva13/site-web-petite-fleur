import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import MenuIcon from './icons/MenuIcon';
import XIcon from './icons/XIcon';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const NavLink: React.FC<{
  page: Page;
  currentPage: Page;
  onNavigate: (page: Page) => void;
  children: React.ReactNode;
  isMobile?: boolean;
}> = ({ page, currentPage, onNavigate, children, isMobile = false }) => {
  const isActive = currentPage === page;
  const baseClasses = `cursor-pointer font-medium transition-colors duration-300`;
  const mobileClasses = `block py-2 text-lg`;
  const desktopClasses = `py-2`;
  const activeClasses = `text-primary-700 border-b-2 border-primary-700`;
  const inactiveClasses = `text-gray-600 hover:text-primary-700`;

  return (
    <a
      onClick={() => onNavigate(page)}
      className={`${baseClasses} ${isMobile ? mobileClasses : desktopClasses} ${isActive ? activeClasses : inactiveClasses}`}
    >
      {children}
    </a>
  );
};


const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-primary-800 cursor-pointer" onClick={() => onNavigate('home')}>
            GSEMS LA PETITE FLEUR
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <NavLink page="home" currentPage={currentPage} onNavigate={onNavigate}>Accueil</NavLink>
            <NavLink page="about" currentPage={currentPage} onNavigate={onNavigate}>À Propos</NavLink>
            <NavLink page="information" currentPage={currentPage} onNavigate={onNavigate}>Informations</NavLink>
            <NavLink page="blog" currentPage={currentPage} onNavigate={onNavigate}>Blog</NavLink>
            <button onClick={() => onNavigate('contact')} className="bg-primary-700 text-white px-5 py-2 rounded-full hover:bg-primary-800 transition-colors duration-300 shadow-sm">
              Contact
            </button>
          </nav>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
              {isMenuOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-lg transition-transform duration-300 ease-in-out ${isMenuOpen ? 'transform translate-y-0' : 'transform -translate-y-full'}`}>
        {isMenuOpen && (
          <nav className="flex flex-col items-center space-y-4 p-6">
            <NavLink page="home" currentPage={currentPage} onNavigate={() => { onNavigate('home'); setIsMenuOpen(false); }} isMobile>Accueil</NavLink>
            <NavLink page="about" currentPage={currentPage} onNavigate={() => { onNavigate('about'); setIsMenuOpen(false); }} isMobile>À Propos</NavLink>
            <NavLink page="information" currentPage={currentPage} onNavigate={() => { onNavigate('information'); setIsMenuOpen(false); }} isMobile>Informations</NavLink>
            <NavLink page="blog" currentPage={currentPage} onNavigate={() => { onNavigate('blog'); setIsMenuOpen(false); }} isMobile>Blog</NavLink>
             <button onClick={() => { onNavigate('contact'); setIsMenuOpen(false); }} className="w-full text-center bg-primary-700 text-white px-5 py-3 rounded-full hover:bg-primary-800 transition-colors duration-300">
              Contact
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;