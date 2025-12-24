import React, { memo } from 'react';

const ChatMessages = memo(({ messages }) => {
  return (
    <div className="chat-messages">
      {messages.map((message) => (
        <div 
          key={message.id} 
          className={`chat-message ${message.sender === 'sarah' ? 'message-sarah' : 'message-user'}`}
        >
          {message.sender === 'sarah' && (
            <div className="message-avatar">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="16" fill="#e0f2fe"/>
                <circle cx="16" cy="13" r="5" fill="#007bff"/>
                <path d="M8 26C8 22.69 11.31 20 16 20C20.69 20 24 22.69 24 26" fill="#007bff"/>
              </svg>
            </div>
          )}
          <div className="message-content">
            <p className="message-text">{message.text}</p>
            <span className="message-timestamp">{message.timestamp}</span>
          </div>
        </div>
      ))}
    </div>
  );
});

ChatMessages.displayName = 'ChatMessages';

export default ChatMessages;


