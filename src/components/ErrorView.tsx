import React from "react";

interface ErrorViewProps {
  message: string;
  onRetry: () => void;
}

export const ErrorView: React.FC<ErrorViewProps> = ({ message, onRetry }) => (
  <div className="error-container">
    <p>{message}</p>
    <button onClick={onRetry}>Повторить запрос</button>
  </div>
);
