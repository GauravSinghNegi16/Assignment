import React from "react";

const Button = ({ children, onClick, className }) => {
  return (
    <button
      onClick={onClick}
      className={`w-full py-3 rounded-lg text-white font-semibold ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;