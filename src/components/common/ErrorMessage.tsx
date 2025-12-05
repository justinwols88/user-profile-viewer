import React from 'react';
import './ErrorMessage.css';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ 
  message, 
  onRetry 
}) => {
  return (
    <div className="error-message" role="alert">
      <div className="error-icon">⚠️</div>
      <div className="error-content">
        <h3>Error</h3>
        <p>{message}</p>
        {onRetry && (
          <button 
            className="retry-button"
            onClick={onRetry}
            aria-label="Retry loading data"
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};