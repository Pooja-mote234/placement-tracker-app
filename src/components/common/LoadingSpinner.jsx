import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ fullPage = false, size = 'medium' }) => {
    if (fullPage) {
        return (
            <div className="loading-spinner-fullpage">
                <div className={`spinner spinner-${size}`}></div>
                <p>Loading...</p>
            </div>
        );
    }

    return <div className={`spinner spinner-${size}`}></div>;
};

export default LoadingSpinner;
