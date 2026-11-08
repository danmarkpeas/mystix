import React from 'react';

export const FramerBadge: React.FC = () => {
  return (
    <div
      style={{
        position: 'fixed',
        right: 20,
        bottom: 20,
        zIndex: 999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 8,
        pointerEvents: 'auto',
      }}
    >
      <a
        href="https://framer.link/7Z1WaGW"
        target="_blank"
        rel="noopener noreferrer"
        className="desktop-only"
        style={{
          width: 138,
          height: 36,
          backgroundColor: '#e3e3ff',
          border: '1px solid #1d1d1d',
          borderRadius: 10,
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: 14,
          lineHeight: '16.8px',
          color: '#1d1d1d',
          textDecoration: 'none',
        }}
      >
        Use For Free
      </a>
      <a
        href="https://www.framer.com"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          width: 140,
          height: 36,
          backgroundColor: '#ffffff',
          borderRadius: 10,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08), inset 0 0 0 1px rgba(0, 0, 0, 0.06)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: 13,
          color: '#000000',
          textDecoration: 'none',
        }}
      >
        <svg width="12" height="18" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 0H12V6H6L0 0ZM0 6H6L12 12H6V18L0 12V6Z" fill="#000000" />
        </svg>
        <span>Made in Framer</span>
      </a>
    </div>
  );
};
