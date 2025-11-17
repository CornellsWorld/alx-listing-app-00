import React from 'react';
import { ButtonProps } from '../../interfaces';

const Button: React.FC<ButtonProps> = ({ label, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="
        px-5 py-2.5 
        rounded-lg 
        bg-gradient-to-r from-pink-500 to-rose-600 
        text-white font-medium 
        shadow-md hover:shadow-lg
        hover:opacity-90 
        active:scale-95
        transition-all duration-200
      "
    >
      {label}
    </button>
  );
};

export default Button;
