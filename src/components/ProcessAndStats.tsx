import React from 'react';
import { SvgIcon } from './SvgIcon';
import { RollingButton } from './RollingButton';
import { PROCESS_STEPS_HOME1, PROCESS_STEPS_HOME3, STATS_ITEMS } from '../data/siteData';

interface ProcessAndStatsProps {
  variant?: 'home1' | 'home3';
}

export const ProcessAndStats: React.FC<ProcessAndStatsProps> = ({ variant = 'home1' }) => {
  const isHome3 = variant === 'home3';
  const steps = isHome3 ? PROCESS_STEPS_HOME3 : PROCESS_STEPS_HOME1;

  return (
    <section
      className="process-stats-section"
      style={{
        width: '100%',
        backgroundColor: isHome3 ? '#ffffff' : '#e3e3ff',
        borderTop: isHome3 ? 'none' : '1px solid #1d1d1d',
        padding: '160px 0',
      }}
    >
      <div className="meeko-container">
        {/* Top Part: Sticky Left Column + 4 Process Step Cards on Right */}
        <div
          className="process-split-grid"
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 120,
            marginBottom: 90,
          }}
        >
          {/* Sticky Left Content (540px) */}
          <div
            className="process-left-sticky"
            style={{
              width: 540,
              flexShrink: 0,
              position: 'sticky',
              top: 180,
            }}
          >
            <h2
              className="fvs-500 process-heading"
              style={{
                fontSize: 50,
                lineHeight: '56.25px',
                letterSpacing: '-2px',
                color: '#1d1d1d',
                marginBottom: 20,
              }}
            >
              High-quality work with real value considered.
            </h2>

            <p
              className="fvs-375"
              style={{
                fontSize: 18,
                lineHeight: '27.9px',
                color: '#1d1d1d',
                marginBottom: 40,
              }}
            >
              My working process revolves around an approach aimed at maximizing productivity and creativity with clarity and focus. It begins with thorough research and planning, where I gather relevant information and outline key objectives.
            </p>

            <RollingButton label="Learn More" to="/contact" width={133} height={54} />
          </div>

          {/* Right Column: 4 Process Cards (540px) */}
          <div
            className="process-right-cards"
            style={{
              width: 540,
              flexShrink: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 30,
            }}
          >
            {steps.map((step) => (
              <div
                key={step.num}
                className="process-step-card"
                style={{
                  width: '100%',
                  minHeight: 334,
                  backgroundColor: step.bg,
                  border: '1px solid #1d1d1d',
                  borderRadius: 20,
                  padding: 40,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                {/* Top Row: 72x72 Circle Icon + (01) Number */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 30,
                  }}
                >
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: 36,
                      backgroundColor: '#ffffff',
                      border: '1px solid #1d1d1d',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <SvgIcon id={step.iconId} width={48} height={48} />
                  </div>

                  <span
                    className="fvs-375"
                    style={{
                      fontSize: 18,
                      lineHeight: '27.9px',
                      color: '#1d1d1d',
                    }}
                  >
                    ({step.num})
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3
                    className="fvs-500"
                    style={{
                      fontSize: 30,
                      lineHeight: '40.5px',
                      color: '#1d1d1d',
                      marginBottom: 12,
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="fvs-375"
                    style={{
                      fontSize: 18,
                      lineHeight: '27.9px',
                      color: '#1d1d1d',
                    }}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Part: "My numbers say it all" Statistics (5 Pills) */}
        <div
          style={{
            paddingTop: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              maxWidth: 750,
              textAlign: 'center',
              marginBottom: 49,
            }}
          >
            <h2
              className="fvs-500 process-heading"
              style={{
                fontSize: 50,
                lineHeight: '56.25px',
                letterSpacing: '-2px',
                color: '#1d1d1d',
                marginBottom: 15,
              }}
            >
              My numbers say it all
            </h2>
            <p
              className="fvs-350"
              style={{
                fontSize: 24,
                lineHeight: '34.8px',
                color: '#1d1d1d',
              }}
            >
              These numbers reflect the <span className="bold-inline">experience</span> and{' '}
              <span className="bold-inline">consistency</span>, and measurable impact behind the work I’ve delivered over the years.
            </p>
          </div>

          {/* 5 Pills (3 on row 1, 2 on row 2 on desktop) */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '25px 25px',
              maxWidth: 1000,
            }}
          >
            {STATS_ITEMS.map((stat) => (
              <div
                key={stat.value}
                style={{
                  width: stat.width,
                  height: 92,
                  backgroundColor: '#ffffff',
                  border: '1px solid #1d1d1d',
                  borderRadius: 50,
                  padding: '0 25px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  gap: 14,
                }}
              >
                <span
                  className="stat-number-outlined"
                  style={{
                    color: stat.fillColor,
                  }}
                >
                  {stat.value}
                </span>
                <p
                  className="fvs-375"
                  style={{
                    fontSize: 18,
                    lineHeight: '22.5px',
                    color: '#1d1d1d',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 810px) and (max-width: 1299.98px) {
          .process-stats-section {
            padding: 140px 0 !important;
          }
          .process-split-grid {
            flex-direction: column !important;
            gap: 60px !important;
            margin-bottom: 80px !important;
          }
          .process-left-sticky {
            width: 100% !important;
            position: relative !important;
            top: 0 !important;
          }
          .process-right-cards {
            width: 100% !important;
            display: grid !important;
            grid-template-columns: repeat(2, minmax(50px, 1fr)) !important;
            gap: 30px !important;
          }
          .process-heading {
            font-size: 42px !important;
            line-height: 1.125em !important;
          }
        }
        @media (max-width: 809.98px) {
          .process-stats-section {
            padding: 100px 0 !important;
          }
          .process-split-grid {
            flex-direction: column !important;
            gap: 50px !important;
            margin-bottom: 80px !important;
          }
          .process-left-sticky,
          .process-right-cards {
            width: 100% !important;
            position: relative !important;
            top: 0 !important;
          }
          .process-step-card {
            padding: 30px !important;
          }
          .process-heading {
            font-size: 34px !important;
            line-height: 1.125em !important;
            letter-spacing: -0.04em !important;
          }
        }
      `}</style>
    </section>
  );
};
