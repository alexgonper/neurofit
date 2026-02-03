import React from 'react';

const Button = ({ children, onClick, className = "", variant = "primary", size = "normal", disabled = false }) => {
    const baseStyle = "rounded-2xl font-bold transition-all transform active:scale-95 shadow-md flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700 border-b-4 border-blue-800",
        secondary: "bg-white text-gray-800 border-2 border-gray-200 hover:bg-gray-50",
        success: "bg-green-600 text-white hover:bg-green-700 border-b-4 border-green-800",
        danger: "bg-red-100 text-red-700 hover:bg-red-200",
        outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-50",
        warning: "bg-yellow-400 text-slate-900 hover:bg-yellow-500 border-b-4 border-yellow-600"
    };

    const sizes = {
        normal: "py-4 px-6 text-lg",
        large: "py-6 px-8 text-2xl w-full",
        small: "py-2 px-4 text-sm"
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
        >
            {children}
        </button>
    );
};

export default Button;
