import React, { memo } from 'react';

const ChatHeader = memo(() => {
  const handleRefresh = () => {
    console.log('Refresh clicked');
  };

  const handleMoreOptions = () => {
    console.log('More options clicked');
  };

  return (
    <div className="chat-header">
      <div className="chat-header-info">
        <div className="chat-avatar">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="20" fill="#e0f2fe"/>
            <circle cx="20" cy="16" r="6" fill="#007bff"/>
            <path d="M10 32C10 27.58 14.42 24 20 24C25.58 24 30 27.58 30 32" fill="#007bff"/>
          </svg>
        </div>
        <div className="chat-header-text">
          <h3 className="chat-name">Sarah (AI Assistant)</h3>
          <p className="chat-status">Online • Typically replies instantly</p>
        </div>
      </div>
      <div className="chat-header-actions">
        <button 
          className="chat-action-button" 
          onClick={handleRefresh}
          aria-label="Refresh chat"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" fill="none"/>
            <path d="M13 7L10 4L7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M7 13L10 16L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button 
          className="chat-action-button" 
          onClick={handleMoreOptions}
          aria-label="More options"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="10" cy="5" r="1.5" fill="currentColor"/>
            <circle cx="10" cy="10" r="1.5" fill="currentColor"/>
            <circle cx="10" cy="15" r="1.5" fill="currentColor"/>
          </svg>
        </button>
      </div>
    </div>
  );
});

ChatHeader.displayName = 'ChatHeader';

export default ChatHeader;


