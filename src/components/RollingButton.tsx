import React from 'react';
import { Link } from 'react-router-dom';

interface RollingButtonProps {
  label: string;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  width?: number | string;
  height?: number | string;
  bg?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const RollingButton: React.FC<RollingButtonProps> = ({
  label,
  to,
  href,
  onClick,
  type = 'button',
  width,
  height = 54,
  bg = '#ffffff',
  className = '',
  style,
}) => {
  const combinedStyle: React.CSSProperties = {
    width: width === '100%' ? '100%' : 'fit-content',
    minHeight: height,
    height,
    padding: height === 57 ? '17px 25px 20px 25px' : '16px 25px 18px 25px',
    backgroundColor: bg,
    ...style,
  };

  const inner = (
    <span className="meeko-btn-inner">
      <span>{label}</span>
      <span aria-hidden="true">{label}</span>
    </span>
  );

  if (to) {
    if (to.startsWith('#')) {
      return (
        <a href={to} className={`meeko-btn ${className}`} style={combinedStyle} onClick={onClick}>
          {inner}
        </a>
      );
    }
    return (
      <Link to={to} className={`meeko-btn ${className}`} style={combinedStyle} onClick={onClick}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`meeko-btn ${className}`}
        style={combinedStyle}
        onClick={onClick}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type={type} className={`meeko-btn ${className}`} style={combinedStyle} onClick={onClick}>
      {inner}
    </button>
  );
};
