import React from 'react';

const AnimatedButton = ({ children, onClick, className = '', ...props }) => {
  return (
    <button 
      className={`pink-button pulse ${className}`} 
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default AnimatedButton;