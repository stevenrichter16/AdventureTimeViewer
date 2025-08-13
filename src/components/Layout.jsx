import React from 'react';
import { formatEpisodeCode } from '../utils/formatEpisode';

function Layout({ children }) {
  return (
    <div className="app-container">
      <header className="header">
        <h1>🗡️ Adventure Time Database 🗡️</h1>
        <p>Explore the Land of Ooo</p>
      </header>
      
      <main className="main-content">
        {children}
      </main>
      
      <footer className="footer">
        <p>Adventure Time Episode Database © 2024</p>
      </footer>
    </div>
  );
}

export default Layout;