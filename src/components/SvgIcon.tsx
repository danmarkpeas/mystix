import React from 'react';
import { Link } from 'react-router-dom';
import { SVG_DEFS } from '../data/svgRegistry';

export const SvgSpriteDefs: React.FC = () => {
  const allMarkup = Object.values(SVG_DEFS).join('\n');
  return (
    <div
      id="meeko-svg-sprite-defs"
      aria-hidden="true"
      style={{
        position: 'absolute',
        width: 0,
        height: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
      dangerouslySetInnerHTML={{ __html: allMarkup }}
    />
  );
};

interface SvgIconProps {
  id: string;
  width?: number | string;
  height?: number | string;
  className?: string;
  style?: React.CSSProperties;
}

export const SvgIcon: React.FC<SvgIconProps> = ({
  id,
  width = '100%',
  height = '100%',
  className,
  style,
}) => {
  const def = SVG_DEFS[id];
  if (def) {
    // Extract viewBox and inner HTML from SVG_DEFS so it renders cleanly anywhere without ID collisions
    const vbMatch = def.match(/viewBox=["']([^"']+)["']/);
    const viewBox = vbMatch ? vbMatch[1] : undefined;
    const inner = def.replace(/^<svg[^>]*>/i, '').replace(/<\/svg>$/i, '');
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={viewBox}
        width={width}
        height={height}
        overflow="visible"
        className={className}
        style={{ display: 'block', flexShrink: 0, ...style }}
        dangerouslySetInnerHTML={{ __html: inner }}
      />
    );
  }

  return (
    <svg
      width={width}
      height={height}
      className={className}
      style={{ display: 'block', flexShrink: 0, ...style }}
    >
      <use href={`#${id}`} />
    </svg>
  );
};

export const SocialIcon: React.FC<{ type: 'x' | 'dribbble' | 'instagram' }> = ({ type }) => {
  if (type === 'x') {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12.6009 1.15234H15.0544L9.69434 7.27866L16 15.6152H11.0629L7.19566 10.5591L2.77086 15.6152H0.315918L6.04904 9.06238L0 1.15234H5.0625L8.55811 5.7738L12.6009 1.15234ZM11.7399 14.1469H13.0993L4.32393 2.54355H2.86509L11.7399 14.1469Z"
          fill="#1D1D1D"
        />
      </svg>
    );
  }
  if (type === 'dribbble') {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M8 16C12.4183 16 16 12.4183 16 8C16 3.58172 12.4183 0 8 0C3.58172 0 0 3.58172 0 8C0 12.4183 3.58172 16 8 16ZM13.306 3.6946C14.2348 4.8286 14.8037 6.2654 14.827 7.8398C13.7998 7.6254 11.9694 7.3678 10.1726 7.6278C10.0086 7.2358 9.8326 6.8358 9.647 6.4422C11.559 5.647 12.8886 4.267 13.306 3.6946ZM12.423 2.7574C12.0454 3.2686 10.8286 4.5454 9.0486 5.2638C8.111 3.5454 7.0654 2.1262 6.867 1.8638C8.9262 1.3646 11.0078 1.7902 12.423 2.7574ZM5.543 2.299C5.7542 2.559 6.7822 3.9702 7.7278 5.663C4.9838 6.391 2.5678 6.375 1.375 6.3486C1.8358 4.5046 3.431 2.9462 5.543 2.299ZM1.1718 8.0086C1.167 7.907 1.167 7.8046 1.1702 7.7022C2.3926 7.7294 5.2398 7.6862 8.275 6.819C8.4638 7.187 8.6414 7.5622 8.807 7.9422C5.8694 8.771 3.791 10.9718 2.8686 12.239C1.8078 11.1062 1.1798 9.6302 1.1718 8.0086ZM3.8822 13.199C4.687 12.0294 6.551 9.899 9.299 9.155C10.023 11.0334 10.3358 12.9694 10.4278 13.9782C8.1654 14.9222 5.5886 14.5254 3.8822 13.199ZM11.6942 13.255C11.5854 12.3574 11.2982 10.5878 10.6318 8.867C12.275 8.6102 13.947 8.9246 14.7494 9.1398C14.439 10.8758 13.287 12.383 11.6942 13.255Z"
          fill="#1D1D1D"
        />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4.8 0H11.2C13.8509 0 16 2.14903 16 4.8V11.2C16 13.8509 13.8509 16 11.2 16H4.8C2.14903 16 0 13.8509 0 11.2V4.8C0 2.14903 2.14903 0 4.8 0ZM11.2 1.6H4.8C3.03269 1.6 1.6 3.03269 1.6 4.8V11.2C1.6 12.9673 3.03269 14.4 4.8 14.4H11.2C12.9673 14.4 14.4 12.9673 14.4 11.2V4.8C14.4 3.03269 12.9673 1.6 11.2 1.6ZM8 4C5.79086 4 4 5.79086 4 8C4 10.2091 5.79086 12 8 12C10.2091 12 12 10.2091 12 8C12 5.79086 10.2091 4 8 4ZM5.6 8C5.6 6.67452 6.67452 5.6 8 5.6C9.32548 5.6 10.4 6.67452 10.4 8C10.4 9.32548 9.32548 10.4 8 10.4C6.67452 10.4 5.6 9.32548 5.6 8ZM12.2 4.6C12.6418 4.6 13 4.24183 13 3.8C13 3.35817 12.6418 3 12.2 3C11.7582 3 11.4 3.35817 11.4 3.8C11.4 4.24183 11.7582 4.6 12.2 4.6Z"
        fill="#1D1D1D"
      />
    </svg>
  );
};

interface FreelanceBadgeProps {
  bg?: string;
  size?: number;
  style?: React.CSSProperties;
  className?: string;
}

export const FreelanceBadge: React.FC<FreelanceBadgeProps> = ({
  bg = '#e3f2ff',
  size = 130,
  style,
  className,
}) => {
  const uniqueCurveId = React.useId().replace(/:/g, '');
  return (
    <Link
      to="/contact"
      aria-label="Available for freelance - Contact Me"
      className={className}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: '100px',
        backgroundColor: bg,
        border: '1px solid #1d1d1d',
        flexShrink: 0,
        ...style,
      }}
    >
      <div
        className="spin-badge-text"
        style={{
          position: 'absolute',
          inset: 9,
        }}
      >
        <svg
          viewBox="0 0 100 100"
          width="100%"
          height="100%"
          overflow="visible"
          style={{ display: 'block' }}
        >
          <path
            id={uniqueCurveId}
            d="M 0 50 A 50 50 0 1 1 100 50 A 50 50 0 1 1 0 50"
            fill="transparent"
          />
          <text>
            <textPath
              href={`#${uniqueCurveId}`}
              startOffset="0"
              dominantBaseline="hanging"
              style={{
                letterSpacing: '0.415em',
                fontFamily: '"Uncut Sans Variable Variable", sans-serif',
                fontSize: '10px',
                fontWeight: 1000,
                fontVariationSettings: '"ital" 0, "wght" 500',
                fill: '#1d1d1d',
              }}
            >
              – I AM AVAILABLE – FOR FREELANCE
            </textPath>
          </text>
        </svg>
      </div>
      <div style={{ width: 28, height: 19, position: 'relative', zIndex: 2 }}>
        <SvgIcon id="svg1593212362_4682" width={28} height={19} />
      </div>
    </Link>
  );
};
