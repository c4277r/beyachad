import React from 'react';
import './Navbar.css';

interface NavbarProps {
  onOpenContact?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactClick = () => {
    // הפונקציה מפעילה רק את פתיחת המודאל ללא גלילת הדף
    if (onOpenContact) {
      onOpenContact();
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-menu">
        <button 
          className="nav-button" 
          onClick={() => scrollToSection('about-us')}
        >
          אודותינו
        </button>

        <button 
          className="nav-button" 
          onClick={() => scrollToSection('our-work')}
        >
          העשיה שלנו
        </button>

        <button 
          className="nav-button" 
          onClick={() => scrollToSection('gallery')}
        >
          גלריה
        </button>

        <button 
          className="nav-button" 
          onClick={() => scrollToSection('words-of-kids')}
        >
          המלצות
        </button>

        <button 
          className="nav-button" 
          onClick={() => scrollToSection('faq')}
        >
          שאלות ותשובות
        </button>

        <button 
          className="nav-button" 
          onClick={handleContactClick}
        >
          צור קשר
        </button>
      </div>

      <div className="navbar-donate">
        <button 
          className="nav-button donate-button" 
          onClick={() => scrollToSection('donate')}
        >
          תרום
        </button>
      </div>
    </nav>
  );
};

export default Navbar;