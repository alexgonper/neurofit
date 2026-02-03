import React from 'react';

const Card = ({ children, className = "" }) => (
    <div className={`bg-white rounded-3xl shadow-lg p-6 border-2 border-gray-100 ${className}`}>
        {children}
    </div>
);

export default Card;
