// components/LoadingSpinner.jsx
import React from 'react';
import { formatEpisodeCode } from '../utils/formatEpisode';
import { Loader2 } from 'lucide-react';

function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p className="loading-text">Loading episodes...</p>
    </div>
  );
}

export default LoadingSpinner;