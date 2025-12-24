import React, { memo, useCallback, useMemo } from 'react';
import { useChat } from '../../context/ChatContext';
import ChatHeader from './ChatHeader';
import ChatMessages from './ChatMessages';
import ActionCards from './ActionCards';
import MessageInput from './MessageInput';
import './ChatInterface.css';

const ChatInterface = memo(() => {
  const { messages, addMessage } = useChat();

  const handleSendMessage = useCallback((messageText) => {
    if (!messageText.trim()) return;
    
    addMessage({
      sender: 'user',
      text: messageText
    });
  }, [addMessage]);

  const { navigateToAssessment } = useChat();

  const handleActionClick = useCallback((actionType) => {
    if (actionType === 'start-assessment') {
      navigateToAssessment();
    } else {
      console.log('Action clicked:', actionType);
    }
  }, [navigateToAssessment]);

  const actionCards = useMemo(() => [
    {
      id: 'start-assessment',
      icon: 'play',
      title: 'Start Assessment',
      description: 'Begin security evaluation',
      action: 'start-assessment'
    },
    {
      id: 'view-reports',
      icon: 'document',
      title: 'View Past Reports',
      description: 'Access previous assessments',
      action: 'view-reports'
    }
  ], []);

  return (
    <section className="chat-interface">
      <div className="chat-container">
        <ChatHeader />
        <div className="chat-content">
          <ChatMessages messages={messages} />
          <ActionCards cards={actionCards} onActionClick={handleActionClick} />
          <MessageInput onSendMessage={handleSendMessage} />
        </div>
      </div>
    </section>
  );
});

ChatInterface.displayName = 'ChatInterface';

export default ChatInterface;

