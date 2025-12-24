import React, { memo, useState, useCallback } from 'react';

const MessageInput = memo(({ onSendMessage }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  }, [message, onSendMessage]);

  const handleKeyPress = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }, [handleSubmit]);

  const handleAttachment = useCallback(() => {
    console.log('Attachment clicked');
  }, []);

  return (
    <div className="message-input-container">
      <form className="message-input-form" onSubmit={handleSubmit}>
        <button
          type="button"
          className="attachment-button"
          onClick={handleAttachment}
          aria-label="Attach file"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 9.5L10.5 17C9.12 18.38 6.88 18.38 5.5 17C4.12 15.62 4.12 13.38 5.5 12L13 4.5C13.88 3.62 15.12 3.62 16 4.5C16.88 5.38 16.88 6.62 16 7.5L8.5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <input
          type="text"
          className="message-input"
          placeholder="Type your message here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          aria-label="Type your message"
        />
        <button
          type="submit"
          className="send-button"
          aria-label="Send message"
          disabled={!message.trim()}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 1L7.5 9.5L16 17M16 1L1 6.5L7.5 9.5M16 1L7.5 9.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </form>
      <p className="ai-engine-attribution">
        <span style={{ color: 'inherit', textDecoration: 'none' }}>Powered by Skysecure AI Engine</span>
      </p>
    </div>
  );
});

MessageInput.displayName = 'MessageInput';

export default MessageInput;


