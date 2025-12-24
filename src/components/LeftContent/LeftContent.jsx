import React, { memo } from 'react';
import './LeftContent.css';

const LeftContent = memo(() => {
  return (
    <section className="left-content">
      <div className="left-content-wrapper">
        <div className="assessment-label">
          <svg 
            className="label-icon" 
            width="16" 
            height="16" 
            viewBox="0 0 16 16" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path 
              d="M2 2V14H14" 
              stroke="currentColor" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
            <path 
              d="M11 6L8 9L6 7" 
              stroke="currentColor" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
          <span>Assessment Tool v2.0</span>
        </div>
        
        <h1 className="main-title">Realize Assessment</h1>
        
        <p className="description">
          Comprehensive insights across Identity, Devices, Threat Protection, and Data Security 
          to strengthen your Microsoft security posture.
        </p>
      </div>
    </section>
  );
});

LeftContent.displayName = 'LeftContent';

export default LeftContent;


