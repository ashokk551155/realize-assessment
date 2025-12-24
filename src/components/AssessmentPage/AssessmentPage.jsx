import React, { memo, useState, useCallback, useEffect, useRef } from 'react';
import './AssessmentPage.css';

const AssessmentPage = memo(({ onBack }) => {
  const [message, setMessage] = useState('');
  const [showFirstMessage, setShowFirstMessage] = useState(false);
  const [showFirstTypingIndicator, setShowFirstTypingIndicator] = useState(false);
  const [showVerifyingMessage, setShowVerifyingMessage] = useState(false);
  const [showTypingIndicator, setShowTypingIndicator] = useState(false);
  const [showVerificationComplete, setShowVerificationComplete] = useState(false);
  const [showAdminQuestion, setShowAdminQuestion] = useState(false);
  const [showAdminVerifying, setShowAdminVerifying] = useState(false);
  const [showProcessingVerification, setShowProcessingVerification] = useState(false);
  const [showProcessingTyping, setShowProcessingTyping] = useState(false);
  const [showAdminVerificationSuccess, setShowAdminVerificationSuccess] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showSubscriptionPlans, setShowSubscriptionPlans] = useState(false);
  const [showRazorpayRedirect, setShowRazorpayRedirect] = useState(false);
  const [showPurchaseSuccess, setShowPurchaseSuccess] = useState(false);
  const [showLicenseSelection, setShowLicenseSelection] = useState(false);
  const [showLicenseChosen, setShowLicenseChosen] = useState(false);
  const [selectedLicenseMessage, setSelectedLicenseMessage] = useState('');
  const [showDefenderWaiting, setShowDefenderWaiting] = useState(false);
  const [showConnectingAgents, setShowConnectingAgents] = useState(false);
  const [showGatheringData, setShowGatheringData] = useState(false);
  const [showSetupComplete, setShowSetupComplete] = useState(false);

  const messagesEndRef = useRef(null);
  const chatContentRef = useRef(null);

  useEffect(() => {
    const timers = [];

    // Step 1: Show typing indicator for first message immediately
    const timer0 = setTimeout(() => {
      setShowFirstTypingIndicator(true);

      // Step 2: Show first message after typing indicator
      const timer1 = setTimeout(() => {
        setShowFirstMessage(true);
        setShowFirstTypingIndicator(false);

        // Step 3: Show typing indicator for verifying message almost at the same time
        const timer2 = setTimeout(() => {
          setShowTypingIndicator(true);

          // Step 4: Show verifying message after 2 second typing indicator buffer
          const timer3 = setTimeout(() => {
            setShowVerifyingMessage(true);
            setShowTypingIndicator(false);

            // Step 5: Hide verifying message and show verification complete after 2 seconds
            const timer4 = setTimeout(() => {
              setShowVerifyingMessage(false);
              setShowVerificationComplete(true);

              // Step 6: Show admin question after 1 second
              const timer5 = setTimeout(() => {
                setShowAdminQuestion(true);
              }, 1000);
              timers.push(timer5);
            }, 2000);
            timers.push(timer4);
          }, 2000);
          timers.push(timer3);
        }, 2000);
        timers.push(timer2);
      }, 1500);
      timers.push(timer1);
    }, 500);
    timers.push(timer0);

    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }, []);

  // Auto-scroll to bottom when messages appear
  useEffect(() => {
    const scrollToBottom = () => {
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
      } else if (chatContentRef.current) {
        chatContentRef.current.scrollTop = chatContentRef.current.scrollHeight;
      }
    };

    // Scroll when any message state changes
    const timeoutId = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timeoutId);
  }, [
    showFirstMessage,
    showFirstTypingIndicator,
    showVerifyingMessage,
    showTypingIndicator,
    showVerificationComplete,
    showAdminQuestion,
    showAdminVerifying,
    showProcessingVerification,
    showProcessingTyping,
    showAdminVerificationSuccess,
    selectedPlan,
    showSubscriptionPlans,
    showRazorpayRedirect,
    showPurchaseSuccess,
    showLicenseChosen,
    showLicenseSelection,
    showDefenderWaiting,
    showConnectingAgents,
    showGatheringData,
    showSetupComplete
  ]);

  const handleCopyTenantId = useCallback(() => {
    navigator.clipboard.writeText('TN-Y4GKLAEG6');
    console.log('Tenant ID copied');
  }, []);

  const handleAdminAction = useCallback((hasAccess) => {
    console.log('Admin access:', hasAccess);
    // Keep the cards visible - don't hide them
    if (hasAccess) {
      console.log('User has admin access');

      // Show first admin verification message immediately
      setShowAdminVerifying(true);

      // Show typing indicator for processing message after a short delay
      setTimeout(() => {
        setShowProcessingTyping(true);

        // Show processing verification message after typing indicator
        setTimeout(() => {
          setShowProcessingVerification(true);
          setShowProcessingTyping(false);

          // Replace with success message after 2 seconds
          setTimeout(() => {
            setShowProcessingVerification(false);
            setShowAdminVerificationSuccess(true);

            // Show subscription plans after 1 second
            setTimeout(() => {
              setShowSubscriptionPlans(true);
            }, 1000);
          }, 2000);
        }, 1500);
      }, 2000);
    } else {
      console.log('User does not have admin access');
    }
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (message.trim()) {
      console.log('Message sent:', message);
      setMessage('');
    }
  }, [message]);

  const handleKeyPress = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }, [handleSubmit]);

  const handleRefresh = () => {
    console.log('Refresh clicked');
  };

  const handleMoreOptions = () => {
    console.log('More options clicked');
  };

  const handleAttachment = () => {
    console.log('Attachment clicked');
  };

  const handlePlanSelection = useCallback((name, price) => {
    setSelectedPlan({ name, price });
    setShowPurchaseSuccess(false);
    setShowLicenseSelection(false);
    setShowRazorpayRedirect(true);
    setTimeout(() => {
      setShowRazorpayRedirect(false);
      setShowPurchaseSuccess(true);
      setTimeout(() => {
        setShowLicenseSelection(true);
      }, 1500);
    }, 2000);
  }, []);

  const handleSelectBasic = useCallback(() => {
    handlePlanSelection('Basic Suite', '₹50,000/month');
  }, [handlePlanSelection]);

  const handleSelectEnterprise = useCallback(() => {
    handlePlanSelection('Enterprise Suite', '₹1,50,000/month');
  }, [handlePlanSelection]);

  const handleSelectCustom = useCallback(() => {
    handlePlanSelection('Custom Suite', 'Custom pricing');
  }, [handlePlanSelection]);

  const handleSelectLicense = useCallback((title, subtitle) => {
    const message = `I selected ${title} ${subtitle}`;
    setSelectedLicenseMessage(message);
    setShowLicenseChosen(true);
    setShowDefenderWaiting(true);
    setTimeout(() => {
      setShowDefenderWaiting(false);
      setShowConnectingAgents(true);

      setTimeout(() => {
        setShowConnectingAgents(false);
        setShowGatheringData(true);

        setTimeout(() => {
          setShowGatheringData(false);
          setShowSetupComplete(true);
        }, 2000);
      }, 2000);
    }, 2000);
  }, []);

  const handleProceedToDashboard = useCallback(() => {
    console.log('Proceeding to dashboard...');
    onBack();
  }, [onBack]);

  return (
    <div className="assessment-page">
      <div className="assessment-container">
        {/* Chat Header */}
        <div className="assessment-chat-header">
          <div className="assessment-header-info">
            <div className="assessment-avatar">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="20" fill="#e0f2fe" />
                <circle cx="20" cy="16" r="6" fill="#007bff" />
                <path d="M10 32C10 27.58 14.42 24 20 24C25.58 24 30 27.58 30 32" fill="#007bff" />
              </svg>
            </div>
            <div className="assessment-header-text">
              <h3 className="assessment-chat-name">Sarah (AI Assistant)</h3>
              <p className="assessment-chat-status">
                <span className="status-dot"></span>
                Online â€¢ Typically replies instantly
              </p>
            </div>
          </div>
          <div className="assessment-header-actions">
            <button
              className="assessment-action-button"
              onClick={handleRefresh}
              aria-label="Refresh chat"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <path d="M13 7L10 4L7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7 13L10 16L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              className="assessment-action-button"
              onClick={handleMoreOptions}
              aria-label="More options"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="5" r="1.5" fill="currentColor" />
                <circle cx="10" cy="10" r="1.5" fill="currentColor" />
                <circle cx="10" cy="15" r="1.5" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>

        {/* Chat Content */}
        <div className="assessment-chat-content" ref={chatContentRef}>
          <div className="assessment-messages">
            {/* First message with typing indicator */}
            {(showFirstTypingIndicator || showFirstMessage) && (
              <div className="assessment-message assessment-message-sarah">
                <div className="assessment-message-avatar">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <circle cx="16" cy="13" r="5" fill="#007bff" />
                    <path d="M8 26C8 22.69 11.31 20 16 20C20.69 20 24 22.69 24 26" fill="#007bff" />
                  </svg>
                </div>
                <div className="assessment-message-content">
                  <p className={`assessment-message-text ${showFirstTypingIndicator && !showFirstMessage ? 'typing-only' : ''}`}>
                    {showFirstMessage ? (
                      "Let's start the Realize Assessment! ðŸš€"
                    ) : showFirstTypingIndicator ? (
                      <span className="typing-indicator">
                        <span className="typing-dot"></span>
                        <span className="typing-dot"></span>
                        <span className="typing-dot"></span>
                      </span>
                    ) : null}
                  </p>
                  {showFirstMessage && (
                    <span className="assessment-message-timestamp">Just now</span>
                  )}
                </div>
              </div>
            )}

            {/* Verifying message with typing indicator */}
            {(showTypingIndicator || showVerifyingMessage) && (
              <div className="assessment-message assessment-message-sarah">
                <div className="assessment-message-avatar">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <circle cx="16" cy="13" r="5" fill="#007bff" />
                    <path d="M8 26C8 22.69 11.31 20 16 20C20.69 20 24 22.69 24 26" fill="#007bff" />
                  </svg>
                </div>
                <div className="assessment-message-content">
                  <p className="assessment-message-text">
                    Verifying your Tenant ID
                    {showTypingIndicator && (
                      <span className="typing-indicator">
                        <span className="typing-dot"></span>
                        <span className="typing-dot"></span>
                        <span className="typing-dot"></span>
                      </span>
                    )}
                  </p>
                </div>
              </div>
            )}

            {/* Verification Complete Message */}
            {showVerificationComplete && (
              <div className="assessment-message assessment-message-sarah">
                <div className="assessment-message-avatar">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <circle cx="16" cy="13" r="5" fill="#007bff" />
                    <path d="M8 26C8 22.69 11.31 20 16 20C20.69 20 24 22.69 24 26" fill="#007bff" />
                  </svg>
                </div>
                <div className="assessment-message-content">
                  <div className="assessment-message-text verification-message">
                    <div className="verification-header">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="checkmark-icon">
                        <circle cx="10" cy="10" r="9" fill="#10b981" stroke="#10b981" strokeWidth="1" />
                        <path d="M6 10L9 13L14 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <strong>Verification Complete</strong>
                    </div>
                    <p className="tenant-label">Your Tenant ID:</p>
                    <button className="tenant-id-button" onClick={handleCopyTenantId}>
                      <span className="tenant-id-text">TN-Y4GKLAEG6</span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="copy-icon">
                        <path d="M13.3333 6H9.33333C8.59695 6 8 6.59695 8 7.33333V13.3333C8 14.0697 8.59695 14.6667 9.33333 14.6667H13.3333C14.0697 14.6667 14.6667 14.0697 14.6667 13.3333V7.33333C14.6667 6.59695 14.0697 6 13.3333 6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M4.66667 10H2.66667C2.31305 10 2 9.68695 2 9.33333V2.66667C2 2.31305 2.31305 2 2.66667 2H9.33333C9.68695 2 10 2.31305 10 2.66667V4.66667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                  <span className="assessment-message-timestamp">Just now</span>
                </div>
              </div>
            )}

            {/* Admin Access Question Message */}
            {showAdminQuestion && (
              <div className="assessment-message assessment-message-sarah">
                <div className="assessment-message-avatar">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <circle cx="16" cy="13" r="5" fill="#007bff" />
                    <path d="M8 26C8 22.69 11.31 20 16 20C20.69 20 24 22.69 24 26" fill="#007bff" />
                  </svg>
                </div>
                <div className="assessment-message-content">
                  <div className="assessment-message-text assessment-message-with-cards">
                    <p>To continue with your assessment process, I need to verify your global admin credentials.</p>
                    <p style={{ marginTop: '12px', fontWeight: '600' }}>Do you have Global Admin access?</p>
                    <div className="admin-action-cards">
                      <button
                        className="admin-action-card admin-action-card-yes"
                        onClick={() => handleAdminAction(true)}
                      >
                        <div className="admin-card-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="10" fill="#10b981" />
                            <path d="M8 12L11 15L16 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div className="admin-card-content">
                          <h4 className="admin-card-title">Yes, I have Global Admin</h4>
                          <p className="admin-card-description">Proceed with verification</p>
                        </div>
                        <div className="admin-card-arrow">
                          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </button>
                      <button
                        className="admin-action-card admin-action-card-no"
                        onClick={() => handleAdminAction(false)}
                      >
                        <div className="admin-card-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="10" fill="#9ca3af" />
                            <path d="M9 9L15 15M15 9L9 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div className="admin-card-content">
                          <h4 className="admin-card-title">No, I don't</h4>
                          <p className="admin-card-description">Need admin access</p>
                        </div>
                        <div className="admin-card-arrow">
                          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </button>
                    </div>
                  </div>
                  <span className="assessment-message-timestamp">Just now</span>
                </div>
              </div>
            )}

            {/* Admin Verifying Message */}
            {showAdminVerifying && (
              <div className="assessment-message assessment-message-sarah">
                <div className="assessment-message-avatar">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <circle cx="16" cy="13" r="5" fill="#007bff" />
                    <path d="M8 26C8 22.69 11.31 20 16 20C20.69 20 24 22.69 24 26" fill="#007bff" />
                  </svg>
                </div>
                <div className="assessment-message-content">
                  <p className="assessment-message-text">
                    Verifying your global admin ID
                  </p>
                  <span className="assessment-message-timestamp">Just now</span>
                </div>
              </div>
            )}

            {/* Processing Verification Message */}
            {(showProcessingTyping || showProcessingVerification) && (
              <div className="assessment-message assessment-message-sarah">
                <div className="assessment-message-avatar">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <circle cx="16" cy="13" r="5" fill="#007bff" />
                    <path d="M8 26C8 22.69 11.31 20 16 20C20.69 20 24 22.69 24 26" fill="#007bff" />
                  </svg>
                </div>
                <div className="assessment-message-content">
                  <p className="assessment-message-text">
                    Processing verification
                    {showProcessingTyping && (
                      <span className="typing-indicator">
                        <span className="typing-dot"></span>
                        <span className="typing-dot"></span>
                        <span className="typing-dot"></span>
                      </span>
                    )}
                  </p>
                </div>
              </div>
            )}

            {/* Admin Verification Success Message */}
            {showAdminVerificationSuccess && (
              <div className="assessment-message assessment-message-sarah">
                <div className="assessment-message-avatar">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <circle cx="16" cy="13" r="5" fill="#007bff" />
                    <path d="M8 26C8 22.69 11.31 20 16 20C20.69 20 24 22.69 24 26" fill="#007bff" />
                  </svg>
                </div>
                <div className="assessment-message-content">
                  <p className="assessment-message-text" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', fontWeight: '600' }}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="10" cy="10" r="9" fill="#10b981" stroke="#10b981" strokeWidth="1" />
                      <path d="M6 10L9 13L14 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Global Admin ID successfully verified
                  </p>
                  <span className="assessment-message-timestamp">Just now</span>
                </div>
              </div>
            )}

            {/* Subscription Plans Message */}
            {showSubscriptionPlans && (
              <div className="assessment-message assessment-message-sarah">
                <div className="assessment-message-avatar">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <circle cx="16" cy="13" r="5" fill="#007bff" />
                    <path d="M8 26C8 22.69 11.31 20 16 20C20.69 20 24 22.69 24 26" fill="#007bff" />
                  </svg>
                </div>
                <div className="assessment-message-content">
                  <div className="assessment-message-text subscription-plans-message">
                    <h3 style={{ textAlign: 'center', marginBottom: '12px', fontWeight: '600', fontSize: '15px' }}>Choose a subscription plan to proceed</h3>
                    <div className="subscription-plans-container">
                      {/* Basic Suite */}
                      <div className="subscription-plan-card subscription-plan-basic">
                        <div className="plan-header">
                          <div className="plan-icon" style={{ color: '#9333ea' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect x="3" y="3" width="18" height="18" rx="2" fill="currentColor" opacity="0.2" />
                              <rect x="6" y="6" width="12" height="12" rx="1" fill="currentColor" />
                            </svg>
                          </div>
                          <h4 className="plan-title">Basic Suite</h4>
                        </div>
                        <div className="plan-price">
                          <span className="plan-amount">â‚¹50,000</span>
                          <span className="plan-period">/month</span>
                        </div>
                        <ul className="plan-features">
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#9333ea' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Basic security assessment
                          </li>
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#9333ea' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Identity & Device insights
                          </li>
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#9333ea' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Monthly reports
                          </li>
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#9333ea' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Up to 5 users
                          </li>
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#9333ea' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Email support
                          </li>
                        </ul>
                        <button
                          className="plan-select-button plan-button-basic"
                          onClick={() => handlePlanSelection('Basic Suite', 'â‚¹50,000/month')}
                        >
                          Select Basic
                        </button>
                      </div>

                      {/* Enterprise Suite */}
                      <div className="subscription-plan-card subscription-plan-enterprise">
                        <div className="plan-popular-badge">Most Popular</div>
                        <div className="plan-header">
                          <div className="plan-icon" style={{ color: '#007bff' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M3 21H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                              <path d="M5 21V7L12 2L19 7V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M9 9V13H15V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                          <h4 className="plan-title">Enterprise Suite</h4>
                        </div>
                        <div className="plan-price">
                          <span className="plan-amount">â‚¹1,50,000</span>
                          <span className="plan-period">/month</span>
                        </div>
                        <ul className="plan-features">
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#007bff' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Everything in Basic
                          </li>
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#007bff' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Advanced threat analytics
                          </li>
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#007bff' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Azure Sentinel integration
                          </li>
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#007bff' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Up to 25 users
                          </li>
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#007bff' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Priority support (24/7)
                          </li>
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#007bff' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Weekly reports
                          </li>
                        </ul>
                        <button
                          className="plan-select-button plan-button-enterprise"
                          onClick={() => handlePlanSelection('Enterprise Suite', 'â‚¹1,50,000/month')}
                        >
                          Select Enterprise
                        </button>
                      </div>

                      {/* Custom Suite */}
                      <div className="subscription-plan-card subscription-plan-custom">
                        <div className="plan-header">
                          <div className="plan-icon" style={{ color: '#10b981' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor" />
                            </svg>
                          </div>
                          <h4 className="plan-title">Custom Suite</h4>
                        </div>
                        <div className="plan-price">
                          <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span className="plan-amount">Custom Pricing</span>
                            <span style={{ fontSize: '14px', color: 'var(--gray-600)', marginTop: '4px' }}>Pricing</span>
                          </div>
                        </div>
                        <ul className="plan-features">
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#10b981' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Everything in Enterprise
                          </li>
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#10b981' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Unlimited users
                          </li>
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#10b981' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Custom playbooks
                          </li>
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#10b981' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            SLA guarantees
                          </li>
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#10b981' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Dedicated account manager
                          </li>
                          <li>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#10b981' }}>
                              <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Custom integrations
                          </li>
                        </ul>
                        <button
                          className="plan-select-button plan-button-custom"
                          onClick={() => handlePlanSelection('Custom Suite', 'Custom pricing')}
                        >
                          Contact Sales
                        </button>
                      </div>
                    </div>
                  </div>
                  <span className="assessment-message-timestamp">Just now</span>
                </div>
              </div>
            )}

            {/* User selected subscription plan */}
            {selectedPlan && (
              <div className="assessment-message assessment-message-user">
                <div className="assessment-message-avatar user-avatar">
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <path d="M16 16C13.79 16 12 14.21 12 12C12 9.79 13.79 8 16 8C18.21 8 20 9.79 20 12C20 14.21 18.21 16 16 16Z" fill="#0ea5e9" />
                    <path d="M9 24C9 20.69 11.69 18 16 18C20.31 18 23 20.69 23 24" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="assessment-message-content user-message-content">
                  <div className="assessment-message-text user-selection-card">
                    <div className="user-selection-title">
                      I selected the <strong>{selectedPlan.name}</strong>
                    </div>
                    {selectedPlan.price && (
                      <div className="user-selection-price">{selectedPlan.price}</div>
                    )}
                  </div>
                  <span className="assessment-message-timestamp">Just now</span>
                </div>
              </div>
            )}

            {/* Razorpay Redirect Message */}
            {showRazorpayRedirect && (
              <div className="assessment-message assessment-message-sarah">
                <div className="assessment-message-avatar">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <circle cx="16" cy="13" r="5" fill="#007bff" />
                    <path d="M8 26C8 22.69 11.31 20 16 20C20.69 20 24 22.69 24 26" fill="#007bff" />
                  </svg>
                </div>
                <div className="assessment-message-content">
                  <p className="assessment-message-text">
                    Redirecting to Razorpay
                    <span className="typing-indicator">
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                    </span>
                  </p>
                  <span className="assessment-message-timestamp">Just now</span>
                </div>
              </div>
            )}



            {/* Purchase Success Message */}
            {showPurchaseSuccess && (
              <div className="assessment-message assessment-message-sarah">
                <div className="assessment-message-avatar">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <circle cx="16" cy="13" r="5" fill="#007bff" />
                    <path d="M8 26C8 22.69 11.31 20 16 20C20.69 20 24 22.69 24 26" fill="#007bff" />
                  </svg>
                </div>
                <div className="assessment-message-content">
                  <div className="assessment-message-text purchase-success-message">
                    <div className="purchase-success-header">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" fill="#16A34A" />
                        <path d="M8 12L11 15L16 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Purchased {selectedPlan?.name || 'Enterprise Suite'} successfully
                    </div>
                    <div className="payment-confirmation-box">
                      Payment of {selectedPlan?.price || '₹1,50,000/month'} confirmed
                    </div>
                  </div>
                  <span className="assessment-message-timestamp">Just now</span>
                </div>
              </div>
            )}



            {/* License Selection Message */}
            {showLicenseSelection && (
              <div className="assessment-message assessment-message-sarah">
                <div className="assessment-message-avatar">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <circle cx="16" cy="13" r="5" fill="#007bff" />
                    <path d="M8 26C8 22.69 11.31 20 16 20C20.69 20 24 22.69 24 26" fill="#007bff" />
                  </svg>
                </div>
                <div className="assessment-message-content">
                  <div className="assessment-message-text license-selection-container">
                    <h3 className="license-selection-header">Choose the license you want to start assessment</h3>
                    <div className="license-grid">
                      {/* Microsoft Defender */}
                      <div
                        className="license-card license-card-defender"
                        onClick={() => handleSelectLicense('Microsoft Defender', 'Management')}
                      >
                        <div className="license-icon-wrapper">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2L4 5V11.09C4 16.14 7.41 20.85 12 22C16.59 20.85 20 16.14 20 11.09V5L12 2Z" fill="#9333ea" />
                          </svg>
                        </div>
                        <h4 className="license-title" style={{ color: '#6b21a8' }}>Microsoft Defender</h4>
                        <p className="license-subtitle" style={{ color: '#a855f7' }}>Management</p>
                      </div>

                      {/* Microsoft Entra ID */}
                      <div className="license-card license-card-entra" onClick={() => handleSelectLicense('Microsoft Entra ID', 'Access Security')}>
                        <div className="license-icon-wrapper">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="#2563eb" />
                            <path d="M16 16C16 17.1 15.1 18 14 18" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                        </div>
                        <h4 className="license-title" style={{ color: '#1e40af' }}>Microsoft Entra ID</h4>
                        <p className="license-subtitle" style={{ color: '#3b82f6' }}>Access Security</p>
                      </div>

                      {/* Microsoft Purview */}
                      <div className="license-card license-card-purview" onClick={() => handleSelectLicense('Microsoft Purview', 'Data Governance')}>
                        <div className="license-icon-wrapper">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 17C9.24 17 7 14.76 7 12C7 9.24 9.24 7 12 7C14.76 7 17 9.24 17 12C17 14.76 14.76 17 12 17Z" fill="#0d9488" />
                            <path d="M12 15C10.34 15 9 13.66 9 12C9 10.34 10.34 9 12 9C13.66 9 15 10.34 15 12" stroke="white" strokeWidth="2" />
                          </svg>
                        </div>
                        <h4 className="license-title" style={{ color: '#115e59' }}>Microsoft Purview</h4>
                        <p className="license-subtitle" style={{ color: '#14b8a6' }}>Data Governance</p>
                      </div>

                      {/* Microsoft Intune */}
                      <div className="license-card license-card-intune" onClick={() => handleSelectLicense('Microsoft Intune', 'Endpoint Management')}>
                        <div className="license-icon-wrapper">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="7" y="4" width="10" height="16" rx="2" fill="#4f46e5" />
                            <path d="M11 17H13" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                          </svg>
                        </div>
                        <h4 className="license-title" style={{ color: '#3730a3' }}>Microsoft Intune</h4>
                        <p className="license-subtitle" style={{ color: '#6366f1' }}>Endpoint Management</p>
                      </div>
                    </div>
                  </div>
                  <span className="assessment-message-timestamp">Just now</span>
                </div>
              </div>
            )}


            {/* User selected license message */}
            {showLicenseChosen && selectedLicenseMessage && (
              <div className="assessment-message assessment-message-user">
                <div className="assessment-message-avatar user-avatar">
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <path d="M16 16C13.79 16 12 14.21 12 12C12 9.79 13.79 8 16 8C18.21 8 20 9.79 20 12C20 14.21 18.21 16 16 16Z" fill="#0ea5e9" />
                    <path d="M9 24C9 20.69 11.69 18 16 18C20.31 18 23 20.69 23 24" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="assessment-message-content user-message-content">
                  <div className="assessment-message-text user-selection-card">
                    <div className="user-selection-title">
                      {selectedLicenseMessage}
                    </div>
                  </div>
                  <span className="assessment-message-timestamp">Just now</span>
                </div>
              </div>
            )}


            {/* Defender Waiting Message */}
            {showDefenderWaiting && (
              <div className="assessment-message assessment-message-sarah">
                <div className="assessment-message-avatar">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <circle cx="16" cy="13" r="5" fill="#007bff" />
                    <path d="M8 26C8 22.69 11.31 20 16 20C20.69 20 24 22.69 24 26" fill="#007bff" />
                  </svg>
                </div>
                <div className="assessment-message-content">
                  <p className="assessment-message-text">
                    Waiting to retrieve information
                    <span className="typing-indicator">
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                    </span>
                  </p>
                  <span className="assessment-message-timestamp">Just now</span>
                </div>
              </div>
            )}



            {/* Connecting Agents Message */}
            {showConnectingAgents && (
              <div className="assessment-message assessment-message-sarah">
                <div className="assessment-message-avatar">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <circle cx="16" cy="13" r="5" fill="#007bff" />
                    <path d="M8 26C8 22.69 11.31 20 16 20C20.69 20 24 22.69 24 26" fill="#007bff" />
                  </svg>
                </div>
                <div className="assessment-message-content">
                  <p className="assessment-message-text">
                    Connecting agents
                    <span className="typing-indicator">
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                    </span>
                  </p>
                  <span className="assessment-message-timestamp">Just now</span>
                </div>
              </div>
            )}



            {/* Gathering Data Message */}
            {showGatheringData && (
              <div className="assessment-message assessment-message-sarah">
                <div className="assessment-message-avatar">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <circle cx="16" cy="13" r="5" fill="#007bff" />
                    <path d="M8 26C8 22.69 11.31 20 16 20C20.69 20 24 22.69 24 26" fill="#007bff" />
                  </svg>
                </div>
                <div className="assessment-message-content">
                  <p className="assessment-message-text">
                    Gathering data
                    <span className="typing-indicator">
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                    </span>
                  </p>
                  <span className="assessment-message-timestamp">Just now</span>
                </div>
              </div>
            )}



            {/* Setup Complete Message */}
            {showSetupComplete && (
              <div className="assessment-message assessment-message-sarah">
                <div className="assessment-message-avatar">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#e0f2fe" />
                    <circle cx="16" cy="13" r="5" fill="#007bff" />
                    <path d="M8 26C8 22.69 11.31 20 16 20C20.69 20 24 22.69 24 26" fill="#007bff" />
                  </svg>
                </div>
                <div className="assessment-message-content" style={{ maxWidth: '100%' }}>
                  <div className="setup-complete-card">
                    <div className="setup-complete-header">
                      <div className="setup-complete-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <div className="setup-complete-text">
                        <h3>Assessment Setup Complete!</h3>
                        <p>All systems ready to proceed</p>
                      </div>
                    </div>
                    <button
                      className="dashboard-button"
                      onClick={handleProceedToDashboard}
                    >
                      Proceed to Dashboard
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.16666 10H15.8333" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M10 4.16667L15.8333 10L10 15.8333" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                  <span className="assessment-message-timestamp">Just now</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Message Input */}
        <div className="assessment-message-input-container">
          <form className="assessment-message-input-form" onSubmit={handleSubmit}>
            <button
              type="button"
              className="assessment-attachment-button"
              onClick={handleAttachment}
              aria-label="Attach file"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 9.5L10.5 17C9.12 18.38 6.88 18.38 5.5 17C4.12 15.62 4.12 13.38 5.5 12L13 4.5C13.88 3.62 15.12 3.62 16 4.5C16.88 5.38 16.88 6.62 16 7.5L8.5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <input
              type="text"
              className="assessment-message-input"
              placeholder="Type your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              aria-label="Type your message"
            />
            <button
              type="submit"
              className="assessment-send-button"
              aria-label="Send message"
              disabled={!message.trim()}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 1L7.5 9.5L16 17M16 1L1 6.5L7.5 9.5M16 1L7.5 9.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </form>
          <p className="assessment-ai-engine-attribution">
            Powered by Skysecure AI Engine
          </p>
        </div>
      </div>
    </div>
  );
});

AssessmentPage.displayName = 'AssessmentPage';

export default AssessmentPage;















