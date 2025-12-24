import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

const ChatContext = createContext(null);

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'sarah',
      text: "Hi there! 👋 I'm Sarah, your assessment assistant. I'll help you evaluate your Microsoft security posture across all critical domains.",
      timestamp: 'Just now'
    },
    {
      id: 2,
      sender: 'sarah',
      text: "Let's start the journey! What would you like to do today?",
      timestamp: 'Just now'
    }
  ]);

  const [currentView, setCurrentView] = useState('chat'); // 'chat' or 'assessment'

  const addMessage = useCallback((message) => {
    setMessages(prev => [...prev, {
      id: prev.length + 1,
      ...message,
      timestamp: message.timestamp || 'Just now'
    }]);
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  const navigateToAssessment = useCallback(() => {
    setCurrentView('assessment');
  }, []);

  const navigateToChat = useCallback(() => {
    setCurrentView('chat');
  }, []);

  const value = useMemo(() => ({
    messages,
    addMessage,
    clearMessages,
    currentView,
    navigateToAssessment,
    navigateToChat
  }), [messages, addMessage, clearMessages, currentView, navigateToAssessment, navigateToChat]);

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};


