import React from 'react';

const MemoryCard = ({ date, title, description, imageUrl, isLeftAligned = true, className = '' }) => {
  return (
    <div className={`memory-card ${className}`}>
      <h3>{date}</h3>
      <h4 className="heading-font">{title}</h4>
      {imageUrl && (
        <img src={imageUrl} alt={title} className="memory-image" />
      )}
      <p>{description}</p>
    </div>
  );
};

export default MemoryCard;