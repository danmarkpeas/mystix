import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/siteData';

export const FaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div
      style={{
        width: '100%',
        maxWidth: 750,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
      }}
    >
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            style={{
              width: '100%',
              backgroundColor: '#ffffff',
              border: '1px solid #1d1d1d',
              borderRadius: 15,
              overflow: 'hidden',
              transition: 'background-color 0.2s ease',
            }}
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              style={{
                width: '100%',
                minHeight: 77,
                padding: '24px 26px',
                backgroundColor: 'transparent',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 20,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <h3
                className="fvs-500"
                style={{
                  fontSize: 20,
                  lineHeight: '26px',
                  letterSpacing: '-0.4px',
                  color: '#1d1d1d',
                }}
              >
                {item.question}
              </h3>

              <span
                aria-hidden="true"
                style={{
                  width: 20,
                  height: 20,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M7 1V13M1 7H13"
                    stroke="#1D1D1D"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </button>

            {isOpen && (
              <div
                style={{
                  padding: '0 26px 24px 26px',
                }}
              >
                <p
                  className="fvs-375"
                  style={{
                    fontSize: 18,
                    lineHeight: '27.9px',
                    color: '#1d1d1d',
                  }}
                >
                  {item.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
