import React, { memo } from 'react';

const ActionCards = memo(({ cards, onActionClick }) => {
  const getIcon = (iconType) => {
    switch (iconType) {
      case 'play':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 5V19L19 12L8 5Z" fill="#007bff"/>
          </svg>
        );
      case 'document':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" fill="#007bff"/>
            <path d="M14 2V8H20" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="8" y1="12" x2="16" y2="12" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="8" y1="16" x2="16" y2="16" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="action-cards">
      {cards.map((card) => (
        <button
          key={card.id}
          className="action-card"
          onClick={() => onActionClick(card.action)}
          aria-label={card.title}
        >
          <div className="action-card-icon">
            {getIcon(card.icon)}
          </div>
          <div className="action-card-content">
            <h4 className={`action-card-title ${card.id === 'start-assessment' ? 'primary' : 'secondary'}`}>
              {card.title}
            </h4>
            <p className="action-card-description">{card.description}</p>
          </div>
          <div className="action-card-arrow">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </button>
      ))}
    </div>
  );
});

ActionCards.displayName = 'ActionCards';

export default ActionCards;


