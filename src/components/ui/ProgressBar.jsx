import React from 'react';

const ProgressBar = ({ current, total }) => {
    const w = (current / total) * 100;
    return (
        <div className="w-full bg-gray-200 h-2 rounded-full mb-4">
            <div className="bg-blue-500 h-2 rounded-full transition-all duration-500" style={{ width: `${w}%` }}></div>
        </div>
    );
};

export default ProgressBar;
