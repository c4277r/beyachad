import React from 'react';
import './Navbar.css';
import logoImg from '../images/logo.png'; // ייבוא התמונה מתיקיית images

export const Navbar: React.FC = () => {
  const handleNavigation = (destination: string) => {
    console.log(`מנווט אל: ${destination}`);
  };

  return (
    <nav className="navbar">
      {/* אזור הלוגו מימין */}
      <div className="navbar-logo-container">
        <img 
          src={logoImg} 
          alt="Logo" 
          className="navbar-logo" 
        />
      </div>

      {/* קונטיינר עבור שורת הכפתורים בלבד */}
      <div className="navbar-menu-container">
        {/* שורת הכפתורים */}
        <div className="navbar-menu">
          <button 
            className="nav-button" 
            onClick={() => handleNavigation('about-us')}
          >
            אודותינו
          </button>

          <button 
            className="nav-button" 
            onClick={() => handleNavigation('our-work')}
          >
            העשיה שלנו
          </button>

          <button 
            className="nav-button" 
            onClick={() => handleNavigation('gallery')}
          >
            גלריה
          </button>

          <button 
            className="nav-button" 
            onClick={() => handleNavigation('faq')}
          >
            שאלות ותשובות
          </button>

          <button 
            className="nav-button" 
            onClick={() => handleNavigation('contact')}
          >
            צור קשר
          </button>
        </div>
      </div>

      {/* הכיתוב התחתון - ממוקם ישירות ב-navbar כדי לאפשר מירכוז על כל הסרגל */}
      {/* כל אות עטופה ב-span עבור האנימציה */}
      <div className="navbar-subtitle animate-text">
        <span>ה</span><span>ב</span><span>י</span><span>ת</span><span>&nbsp;</span>
        <span>ה</span><span>ש</span><span>ל</span><span>ם</span><span>&nbsp;</span>
        <span>ש</span><span>ל</span><span>&nbsp;</span>
        <span>ה</span><span>י</span><span>ל</span><span>ד</span><span>י</span><span>ם</span><span>.</span>
      </div>
    </nav>
  );
};

export default Navbar;