import React from 'react';
import { MystixProduct } from '../data/mystixCatalogData';

interface ProductHardwareVisualProps {
  type: MystixProduct['svgIllustrationType'];
  className?: string;
  accentColor?: string;
  compact?: boolean;
}

/**
 * Original, royalty-free bespoke hardware vector renders engineered specifically for MYSTIX.
 * Never uses unauthorized scraped brand photography.
 */
export const ProductHardwareVisual: React.FC<ProductHardwareVisualProps> = ({
  type,
  className = 'w-full h-full',
  accentColor = '#8656FF',
  compact = false,
}) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 240 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_12px_24px_rgba(134,86,255,0.28)]"
        role="img"
        aria-label={`MYSTIX ${type} hardware illustration`}
      >
        <defs>
          <linearGradient id={`chassis-${type}`} x1="20" y1="15" x2="210" y2="165" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#262D47" />
            <stop offset="50%" stopColor="#15192B" />
            <stop offset="100%" stopColor="#0A0D18" />
          </linearGradient>
          <linearGradient id={`neon-${type}`} x1="0" y1="0" x2="240" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={accentColor} />
            <stop offset="100%" stopColor="#33D9FF" />
          </linearGradient>
          <radialGradient id={`glow-${type}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.36" />
            <stop offset="65%" stopColor="#33D9FF" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#080A12" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Holographic Aura */}
        <ellipse cx="120" cy="95" rx={compact ? '75' : '92'} ry={compact ? '55' : '68'} fill={`url(#glow-${type})`} />

        {type === 'controller' && (
          <g>
            {/* Gamepad Body */}
            <path
              d="M68 52 H172 C194 52 206 72 202 104 L194 138 C190 152 175 156 164 144 L146 122 H94 L76 144 C65 156 50 152 46 138 L38 104 C34 72 46 52 68 52 Z"
              fill={`url(#chassis-${type})`}
              stroke={`url(#neon-${type})`}
              strokeWidth="2.2"
            />
            {/* Top Triggers */}
            <path d="M72 45 H102 V52 H72 Z M138 45 H168 V52 H138 Z" fill="#33D9FF" fillOpacity="0.45" />
            {/* Left Hall-Effect Stick */}
            <circle cx="82" cy="84" r="15" fill="#0B0E1A" stroke="#8656FF" strokeWidth="2" />
            <circle cx="82" cy="84" r="8" fill="#1F253D" stroke="#33D9FF" strokeWidth="1.2" />
            {/* Right Hall-Effect Stick */}
            <circle cx="142" cy="104" r="15" fill="#0B0E1A" stroke="#33D9FF" strokeWidth="2" />
            <circle cx="142" cy="104" r="8" fill="#1F253D" stroke="#8656FF" strokeWidth="1.2" />
            {/* D-Pad */}
            <path d="M95 100 H105 V118 H95 Z M91 105 H109 V113 H91 Z" fill="#A6AEC8" fillOpacity="0.7" />
            {/* ABXY Mechanical Buttons */}
            <circle cx="164" cy="74" r="4.5" fill="#33D9FF" />
            <circle cx="176" cy="84" r="4.5" fill="#FF4DD8" />
            <circle cx="152" cy="84" r="4.5" fill="#8656FF" />
            <circle cx="164" cy="94" r="4.5" fill="#42E8AB" />
            {/* Center Telemetry Bar */}
            <rect x="108" y="62" width="24" height="6" rx="3" fill="#33D9FF" fillOpacity="0.8" />
          </g>
        )}

        {type === 'smartwatch' && (
          <g>
            {/* Upper & Lower Sport Band Straps */}
            <path d="M96 16 H144 L148 48 H92 L96 16 Z" fill="#181D31" stroke="#8656FF" strokeWidth="1.4" />
            <path d="M92 132 H148 L144 164 H96 L92 132 Z" fill="#181D31" stroke="#8656FF" strokeWidth="1.4" />
            {/* Apple Watch SE Squircle Aluminum Case */}
            <rect
              x="76"
              y="44"
              width="88"
              height="92"
              rx="22"
              fill={`url(#chassis-${type})`}
              stroke={`url(#neon-${type})`}
              strokeWidth="2.8"
            />
            <rect x="83" y="51" width="74" height="78" rx="17" fill="#060810" stroke="#33D9FF" strokeWidth="1.2" />
            {/* Digital Crown & Side Button */}
            <rect x="165" y="64" width="6" height="16" rx="3" fill="#33D9FF" />
            <rect x="165" y="88" width="4" height="12" rx="2" fill="#8656FF" />
            {/* Activity Rings & Watch Face */}
            <circle cx="120" cy="84" r="16" stroke="#FF4DD8" strokeWidth="2.5" fill="none" />
            <circle cx="120" cy="84" r="11.5" stroke="#42E8AB" strokeWidth="2.5" fill="none" />
            <circle cx="120" cy="84" r="7" stroke="#33D9FF" strokeWidth="2.5" fill="none" />
            <text x="120" y="116" textAnchor="middle" fill="#F7F8FC" fontSize="9" fontWeight="700" fontFamily="monospace">
              WATCH SE
            </text>
          </g>
        )}

        {type === 'earbuds' && (
          <g>
            {/* Translucent Cyber Charging Case */}
            <rect
              x="64"
              y="56"
              width="112"
              height="86"
              rx="26"
              fill={`url(#chassis-${type})`}
              stroke={`url(#neon-${type})`}
              strokeWidth="2.2"
            />
            <path d="M64 92 H176" stroke="#33D9FF" strokeWidth="1.4" strokeOpacity="0.6" />
            {/* Left & Right ANC Earbuds Emerging */}
            <path
              d="M84 44 C84 32 106 32 106 46 V72 C106 77 98 80 94 76 V54 H84 Z"
              fill="#1E243B"
              stroke="#33D9FF"
              strokeWidth="1.8"
            />
            <path
              d="M156 44 C156 32 134 32 134 46 V72 C134 77 142 80 146 76 V54 H156 Z"
              fill="#1E243B"
              stroke="#8656FF"
              strokeWidth="1.8"
            />
            {/* Front ANC Telemetry LED */}
            <rect x="104" y="110" width="32" height="6" rx="3" fill="#42E8AB" />
            <text x="120" y="129" textAnchor="middle" fill="#A6AEC8" fontSize="8" fontFamily="monospace">
              42dB HYBRID ANC
            </text>
          </g>
        )}

        {type === 'powerbank' && (
          <g>
            {/* GaN Power Bank Monolith */}
            <rect
              x="74"
              y="26"
              width="92"
              height="130"
              rx="14"
              fill={`url(#chassis-${type})`}
              stroke={`url(#neon-${type})`}
              strokeWidth="2.2"
            />
            {/* Smart Telemetry OLED Window */}
            <rect x="86" y="40" width="68" height="44" rx="6" fill="#05070E" stroke="#33D9FF" strokeWidth="1.3" />
            <text x="120" y="61" textAnchor="middle" fill="#42E8AB" fontSize="14" fontWeight="700" fontFamily="monospace">
              65.0W
            </text>
            <text x="120" y="75" textAnchor="middle" fill="#33D9FF" fontSize="8" fontFamily="monospace">
              20,000mAh PD3.0
            </text>
            {/* Circuit Lines */}
            <path d="M88 102 H152 M88 114 H136 M88 126 H144" stroke="#8656FF" strokeWidth="1.5" strokeOpacity="0.65" />
            <rect x="108" y="140" width="24" height="6" rx="3" fill="#33D9FF" />
          </g>
        )}

        {type === 'headset' && (
          <g>
            {/* Headband Arch */}
            <path
              d="M64 96 C64 40 176 40 176 96"
              stroke={`url(#neon-${type})`}
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            {/* Left & Right Dual-Chamber Earcups */}
            <rect x="48" y="82" width="26" height="50" rx="12" fill={`url(#chassis-${type})`} stroke="#33D9FF" strokeWidth="2" />
            <rect x="166" y="82" width="26" height="50" rx="12" fill={`url(#chassis-${type})`} stroke="#FF4DD8" strokeWidth="2" />
            {/* Detachable Boom Mic */}
            <path d="M62 126 Q82 152 114 144" stroke="#33D9FF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <circle cx="117" cy="143" r="5" fill="#42E8AB" />
          </g>
        )}

        {type === 'charger' && (
          <g>
            {/* Fitness Band Slim Top & Bottom Straps */}
            <path d="M104 14 H136 L139 46 H101 L104 14 Z" fill="#181D31" stroke="#8656FF" strokeWidth="1.4" />
            <path d="M101 134 H139 L136 166 H104 L101 134 Z" fill="#181D31" stroke="#8656FF" strokeWidth="1.4" />
            {/* Capsule AMOLED Fitness Tracker Body */}
            <rect
              x="92"
              y="40"
              width="56"
              height="100"
              rx="28"
              fill={`url(#chassis-${type})`}
              stroke={`url(#neon-${type})`}
              strokeWidth="2.5"
            />
            <rect x="98" y="47" width="44" height="86" rx="22" fill="#060810" stroke="#33D9FF" strokeWidth="1.1" />
            {/* Heart Rate Pulse Wave & Steps */}
            <path
              d="M104 86 L111 86 L115 74 L120 98 L125 80 L129 86 L136 86"
              stroke="#42E8AB"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="120" y="68" textAnchor="middle" fill="#F7F8FC" fontSize="10" fontWeight="700" fontFamily="monospace">
              98 BPM
            </text>
            <text x="120" y="114" textAnchor="middle" fill="#33D9FF" fontSize="8" fontFamily="monospace">
              FIT BAND
            </text>
          </g>
        )}

        {type === 'keypad' && (
          <g>
            {/* 65% Mechanical Keyboard Chassis */}
            <rect
              x="34"
              y="52"
              width="172"
              height="78"
              rx="12"
              fill={`url(#chassis-${type})`}
              stroke={`url(#neon-${type})`}
              strokeWidth="2.4"
            />
            {/* RGB Underglow Strip */}
            <rect x="42" y="58" width="156" height="66" rx="8" fill="#080B14" stroke="#8656FF" strokeWidth="1.1" />
            {/* Row 1 Mechanical Keycaps */}
            {[0, 1, 2, 3, 4, 5, 6].map((col) => (
              <rect
                key={`r1-${col}`}
                x={48 + col * 21}
                y={64}
                width="17"
                height="15"
                rx="3"
                fill="#151A2E"
                stroke={col === 0 ? '#FF4DD8' : '#33D9FF'}
                strokeWidth="1.3"
              />
            ))}
            {/* Row 2 Mechanical Keycaps */}
            {[0, 1, 2, 3, 4, 5, 6].map((col) => (
              <rect
                key={`r2-${col}`}
                x={48 + col * 21}
                y={83}
                width="17"
                height="15"
                rx="3"
                fill="#151A2E"
                stroke={col === 6 ? '#42E8AB' : '#8656FF'}
                strokeWidth="1.3"
              />
            ))}
            {/* Row 3 Modifiers + Spacebar */}
            <rect x="48" y="102" width="24" height="15" rx="3" fill="#151A2E" stroke="#33D9FF" strokeWidth="1.3" />
            <rect x="76" y="102" width="88" height="15" rx="3" fill="#1E2540" stroke="#FF4DD8" strokeWidth="1.5" />
            <rect x="168" y="102" width="24" height="15" rx="3" fill="#151A2E" stroke="#33D9FF" strokeWidth="1.3" />
          </g>
        )}

        {type === 'dac' && (
          <g>
            {/* USB-C Plug */}
            <rect x="46" y="76" width="38" height="28" rx="6" fill={`url(#chassis-${type})`} stroke="#33D9FF" strokeWidth="2" />
            {/* Braided Silver Cable */}
            <path d="M84 90 Q114 72 138 90" stroke="#A6AEC8" strokeWidth="5" strokeDasharray="4 3" fill="none" />
            {/* 32-Bit DAC Amp Body */}
            <rect x="136" y="66" width="62" height="48" rx="10" fill={`url(#chassis-${type})`} stroke={`url(#neon-${type})`} strokeWidth="2.2" />
            <circle cx="154" cy="90" r="5" fill="#42E8AB" />
            <text x="174" y="93" textAnchor="middle" fill="#F7F8FC" fontSize="8" fontFamily="monospace">
              384kHz
            </text>
          </g>
        )}

        {type === 'smartphone' && (
          <g>
            {/* iPhone 16 Sleek Titanium/Aluminum Frame */}
            <rect
              x="76"
              y="18"
              width="88"
              height="144"
              rx="18"
              fill={`url(#chassis-${type})`}
              stroke={`url(#neon-${type})`}
              strokeWidth="2.6"
            />
            {/* Super Retina XDR Bezel */}
            <rect x="81" y="23" width="78" height="134" rx="14" fill="#070913" stroke="#33D9FF" strokeWidth="1" />
            {/* Dynamic Island Pill */}
            <rect x="104" y="29" width="32" height="8" rx="4" fill="#000000" stroke="#8656FF" strokeWidth="1.2" />
            <circle cx="129" cy="33" r="2" fill="#33D9FF" />
            {/* Dual Vertical Camera Island Hint & Glowing Wallpaper Arc */}
            <circle cx="120" cy="92" r="24" fill={`url(#glow-${type})`} stroke="#FF4DD8" strokeWidth="1.6" />
            <circle cx="120" cy="92" r="12" stroke="#33D9FF" strokeWidth="1.4" />
            <text x="120" y="138" textAnchor="middle" fill="#F7F8FC" fontSize="9.5" fontWeight="700" fontFamily="monospace">
              iPHONE 16
            </text>
          </g>
        )}

        {type === 'console' && (
          <g>
            {/* PlayStation 5 Base Stand */}
            <ellipse cx="120" cy="156" rx="42" ry="7" fill="#101424" stroke="#33D9FF" strokeWidth="1.5" />
            {/* Left & Right Curved White/Silver PS5 Side Plates */}
            <path
              d="M84 22 C78 58 80 116 86 154 L102 154 L100 28 Z"
              fill="#E8ECF7"
              stroke={`url(#neon-${type})`}
              strokeWidth="2"
            />
            <path
              d="M156 22 C162 58 160 116 154 154 L138 154 L140 28 Z"
              fill="#E8ECF7"
              stroke={`url(#neon-${type})`}
              strokeWidth="2"
            />
            {/* Glossy Black Center Core & Blue LED Vent Glow */}
            <path
              d="M100 26 H140 L138 154 H102 Z"
              fill="#070912"
              stroke="#33D9FF"
              strokeWidth="1.8"
            />
            <path d="M103 36 L104 115 M137 36 L136 115" stroke="#13CFFF" strokeWidth="2.4" strokeLinecap="round" />
            <text x="120" y="96" textAnchor="middle" fill="#F7F8FC" fontSize="10" fontWeight="700" fontFamily="monospace">
              PS5
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
