import React from 'react';
import { FiAlertCircle, FiX } from 'react-icons/fi';
import './ErrorMessage.css';

const ErrorMessage = ({ message, onClose, retry }) => {
    if (!message) return null;

    return (
        <div className="error-message">
            <div className="error-content">
                <FiAlertCircle className="error-icon" />
                <p>{message}</p>
            </div>
            <div className="error-actions">
                {retry && (
                    <button onClick={retry} className="btn-retry">
                        Retry
                    </button>
                )}
                {onClose && (
                    <button onClick={onClose} className="btn-close">
                        <FiX />
                    </button>
                )}
            </div>
        </div>
    );
};

export default ErrorMessage;
