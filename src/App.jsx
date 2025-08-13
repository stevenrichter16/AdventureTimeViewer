// App.jsx - Updated with character route
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import EpisodePage from './pages/EpisodePage';
import CharacterPage from './pages/CharacterPage';  // Add this import
import Layout from './components/Layout';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/episode/:id" element={<EpisodePage />} />
          <Route path="/character/:name" element={<CharacterPage />} />  {/* Add this route */}
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;