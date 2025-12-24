import React, { memo } from 'react';
import { ChatProvider, useChat } from './context/ChatContext';
import Header from './components/Header';
import LeftContent from './components/LeftContent';
import ChatInterface from './components/ChatInterface';
import AssessmentPage from './components/AssessmentPage';
import Footer from './components/Footer';
import './styles/global.css';
import './App.css';

const AppContent = memo(() => {
  const { currentView, navigateToChat } = useChat();

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        {currentView === 'chat' ? (
          <>
            <LeftContent />
            <ChatInterface />
          </>
        ) : (
          <AssessmentPage onBack={navigateToChat} />
        )}
      </main>
      <Footer />
    </div>
  );
});

AppContent.displayName = 'AppContent';

const App = memo(() => {
  return (
    <ChatProvider>
      <AppContent />
    </ChatProvider>
  );
});

App.displayName = 'App';

export default App;

