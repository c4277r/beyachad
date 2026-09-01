import React, { useState } from 'react';
import Home from './pages/HomePage';
import DonatePage from './pages/DonatePage';

const App: React.FC = () => {
  // מנהל את המצב של העמוד הנוכחי: 'home' או 'donate'
  const [currentPage, setCurrentPage] = useState<'home' | 'donate'>('home');

  const navigateToDonate = () => {
    setCurrentPage('donate');
    window.scrollTo(0, 0); // מעביר את הגלילה לראש העמוד
  };

  const navigateToHome = () => {
    setCurrentPage('home');
    window.scrollTo(0, 0); // מעביר את הגלילה לראש העמוד
  };

  return (
    <main>
      {currentPage === 'home' && (
        <Home onNavigateToDonate={navigateToDonate} />
      )}
      {currentPage === 'donate' && (
        <DonatePage onNavigateToHome={navigateToHome} />
      )}
    </main>
  );
};

export default App;