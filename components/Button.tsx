
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'normal' | 'large';
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', size = 'normal', ...props }) => {
  const baseClasses = "font-bold rounded-lg shadow-md transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100";
  
  const variantClasses = {
    primary: "bg-orange-500 text-white hover:bg-orange-600 active:bg-orange-700 transform hover:scale-105",
    secondary: "bg-slate-200 text-slate-800 hover:bg-slate-300 active:bg-slate-400 transform hover:scale-105"
  };

  const sizeClasses = {
      normal: "px-6 py-2 text-base",
      large: "px-8 py-3 text-lg"
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
