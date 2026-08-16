import React from 'react';

export const SmartLogo: React.FC = () => {
  return (
    <div className="smart-logo">
      <div className="smart-logo-icon">
        <svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Back Card - Red */}
          <rect x="24" y="14" width="48" height="58" rx="8" fill="#EF4444" transform="rotate(-15 48 43)" />
          {/* Middle Left Card - Blue */}
          <rect x="18" y="22" width="48" height="58" rx="8" fill="#3B82F6" transform="rotate(-6 42 51)" />
          {/* Middle Right Card - Orange */}
          <rect x="34" y="22" width="48" height="58" rx="8" fill="#F97316" transform="rotate(8 58 51)" />
          {/* Front Main Card - Green */}
          <rect x="26" y="26" width="48" height="58" rx="8" fill="#22C55E" />
          {/* Star in front card */}
          <path
            d="M50 40L53.5 47.5L61.5 48.5L55.5 54L57 62L50 58L43 62L44.5 54L38.5 48.5L46.5 47.5L50 40Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
      <div className="smart-logo-text">
        <span className="smart-text" style={{ color: '#002B49', fontWeight: 800, fontSize: '1.5rem', lineHeight: '1.1' }}>
          Smart
        </span>
        <span className="flashcards-text" style={{ color: '#22C55E', fontWeight: 800, fontSize: '1.5rem', lineHeight: '1.1' }}>
          Flash Cards
        </span>
      </div>
    </div>
  );
};
