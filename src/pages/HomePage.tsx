import React from 'react';
import Navbar from '../components/Navbar';

export const Home: React.FC = () => {
  return (
    <div>
      <Navbar />
      <main>
        <h1>ברוכים הבאים לדף הראשי</h1>
      </main>
    </div>
  );
};

export default Home;