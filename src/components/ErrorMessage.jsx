// components/ErrorMessage.jsx
import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-container">
      <div className="error-box">
        <div className="error-header">
          <AlertCircle />
          <h2 className="error-title">Something went wrong</h2>
        </div>
        <p className="error-message">{message}</p>
        {onRetry && (
          <button onClick={onRetry} className="retry-button">
            <RefreshCw />
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}

export default ErrorMessage;