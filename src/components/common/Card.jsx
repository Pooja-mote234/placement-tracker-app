import React from 'react';
import './Card.css';

const Card = ({ children, className = '', hover = false, onClick }) => {
    const cardClass = `card ${hover ? 'card-hover' : ''} ${className}`;

    return (
        <div className={cardClass} onClick={onClick}>
            {children}
        </div>
    );
};

export default Card;
