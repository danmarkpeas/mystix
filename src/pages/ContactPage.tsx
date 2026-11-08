import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SvgIcon } from '../components/SvgIcon';
import { RollingButton } from '../components/RollingButton';
import { FaqAccordion } from '../components/FaqAccordion';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [validationNotice, setValidationNotice] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setValidationNotice(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please fill out all required fields (*).');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    // Per Stage D4 rules: do not invent a fake backend submission success if no submission service exists.
    setValidationNotice(
      'Form fields validated. Note: No external form submission backend is connected in this local environment.'
    );
  };

  return (
    <div style={{ width: '100%', minHeight: '100vh', backgroundColor: '#ffffff' }}>
      <div
        className="contact-page-wrap"
        style={{
          width: '100%',
          position: 'relative',
          paddingBottom: 160,
        }}
      >
        {/* Top Lavender Background (#e3e3ff) extending down 862px */}
        <div
          className="contact-top-bg"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 862,
            backgroundColor: '#e3e3ff',
            borderBottom: '1px solid #1d1d1d',
            zIndex: 0,
          }}
        />

        <div style={{ position: 'relative', zIndex: 2 }}>
          <Header variant="pill" bg="transparent" />

          <section className="contact-hero-sec" style={{ paddingTop: 124 }}>
            <div className="meeko-container" style={{ position: 'relative' }}>
              {/* Decorative Rainbow Left (x=176, y=315 -> relative to container: left=56, top=75) */}
              <div
                className="desktop-only"
                style={{
                  position: 'absolute',
                  left: 56,
                  top: 75,
                  width: 106,
                  height: 74,
                  pointerEvents: 'none',
                }}
              >
                <SvgIcon id="svg-597634109_9412" width={106} height={74} />
              </div>

              {/* Decorative Paper Plane Right (x=1139, y=271 -> relative to container: right=48, top=31) */}
              <div
                className="desktop-only"
                style={{
                  position: 'absolute',
                  right: 48,
                  top: 31,
                  width: 133,
                  height: 80,
                  pointerEvents: 'none',
                }}
              >
                <SvgIcon id="svg540574637_6082" width={133} height={80} />
              </div>

              {/* Page Heading & Intro (600px centered) */}
              <div
                className="contact-hero-header"
                style={{
                  maxWidth: 600,
                  margin: '0 auto 120px auto',
                  textAlign: 'center',
                }}
              >
                <h1
                  className="fvs-500 page-h1"
                  style={{
                    fontSize: 55,
                    lineHeight: '61.5px',
                    letterSpacing: '-2.2px',
                    color: '#1d1d1d',
                    marginBottom: 24,
                  }}
                >
                  How can I help you with your next project?
                </h1>
                <p
                  className="fvs-350 page-sub-p"
                  style={{
                    fontSize: 24,
                    lineHeight: '34.8px',
                    color: '#1d1d1d',
                  }}
                >
                  Whether you have a clear vision or just an idea, I’m here to help shape it into something meaningful.
                </p>
              </div>

              {/* Main Contact Card (1000px centered, border: 1px solid #1d1d1d, radius: 20px) */}
              <div
                className="contact-main-card"
                style={{
                  maxWidth: 1000,
                  margin: '0 auto 160px auto',
                  backgroundColor: '#ffffff',
                  border: '1px solid #1d1d1d',
                  borderRadius: 20,
                  padding: '95px 50px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: 60,
                }}
              >
                {/* Left Contact Info (350px) */}
                <div className="contact-left-col" style={{ maxWidth: 350, width: '100%' }}>
                  <h2
                    className="fvs-500 contact-card-h2"
                    style={{
                      fontSize: 38,
                      lineHeight: '44.65px',
                      letterSpacing: '-1.14px',
                      color: '#1d1d1d',
                      marginBottom: 15,
                    }}
                  >
                    Let&apos;s get in touch
                  </h2>
                  <p
                    className="fvs-375"
                    style={{
                      fontSize: 18,
                      lineHeight: '27.9px',
                      color: '#1d1d1d',
                      marginBottom: 42,
                    }}
                  >
                    Feel free to reach out for collaborations, project inquiries, or just to say hello.
                  </p>

                  {/* 3 Info Rows */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                    {/* Address */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20 }}>
                      <div style={{ width: 40, height: 40, flexShrink: 0, marginTop: 2 }}>
                        <SvgIcon id="851229852" width={40} height={40} />
                      </div>
                      <div>
                        <h4
                          className="fvs-500"
                          style={{
                            fontSize: 20,
                            lineHeight: '26px',
                            color: '#1d1d1d',
                            marginBottom: 4,
                          }}
                        >
                          Address
                        </h4>
                        <p
                          className="fvs-375"
                          style={{
                            fontSize: 18,
                            lineHeight: '27.9px',
                            color: '#1d1d1d',
                          }}
                        >
                          Moonshine St. 14/05, London
                        </p>
                      </div>
                    </div>

                    {/* Phone */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20 }}>
                      <div style={{ width: 40, height: 40, flexShrink: 0, marginTop: 2 }}>
                        <SvgIcon id="4116345686" width={40} height={40} />
                      </div>
                      <div>
                        <h4
                          className="fvs-500"
                          style={{
                            fontSize: 20,
                            lineHeight: '26px',
                            color: '#1d1d1d',
                            marginBottom: 4,
                          }}
                        >
                          Phone
                        </h4>
                        <a
                          href="tel:001234567890"
                          className="fvs-375"
                          style={{
                            fontSize: 18,
                            lineHeight: '27.9px',
                            color: '#1d1d1d',
                          }}
                        >
                          00 (123) 456 78 90
                        </a>
                      </div>
                    </div>

                    {/* E-mail */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20 }}>
                      <div style={{ width: 40, height: 40, flexShrink: 0, marginTop: 2 }}>
                        <SvgIcon id="2781490602" width={40} height={40} />
                      </div>
                      <div>
                        <h4
                          className="fvs-500"
                          style={{
                            fontSize: 20,
                            lineHeight: '26px',
                            color: '#1d1d1d',
                            marginBottom: 4,
                          }}
                        >
                          E-mail
                        </h4>
                        <a
                          href="mailto:info@email.com"
                          className="fvs-375"
                          style={{
                            fontSize: 18,
                            lineHeight: '27.9px',
                            color: '#1d1d1d',
                          }}
                        >
                          info@email.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Form (430px) */}
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="contact-right-form"
                  style={{
                    maxWidth: 430,
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 36,
                  }}
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="fvs-375"
                      style={{
                        display: 'block',
                        fontSize: 14,
                        lineHeight: '18px',
                        color: '#454545',
                        marginBottom: 4,
                      }}
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="What is your name*"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="fvs-375"
                      style={{
                        width: '100%',
                        height: 54,
                        border: 'none',
                        borderBottom: '1px solid #1d1d1d',
                        backgroundColor: 'transparent',
                        fontSize: 18,
                        color: '#1d1d1d',
                        outline: 'none',
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="fvs-375"
                      style={{
                        display: 'block',
                        fontSize: 14,
                        lineHeight: '18px',
                        color: '#454545',
                        marginBottom: 4,
                      }}
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="Your email address*"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="fvs-375"
                      style={{
                        width: '100%',
                        height: 54,
                        border: 'none',
                        borderBottom: '1px solid #1d1d1d',
                        backgroundColor: 'transparent',
                        fontSize: 18,
                        color: '#1d1d1d',
                        outline: 'none',
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="fvs-375"
                      style={{
                        display: 'block',
                        fontSize: 14,
                        lineHeight: '18px',
                        color: '#454545',
                        marginBottom: 8,
                      }}
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      placeholder="Tell me about your idea*"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="fvs-375"
                      style={{
                        width: '100%',
                        height: 140,
                        border: 'none',
                        borderBottom: '1px solid #1d1d1d',
                        backgroundColor: 'transparent',
                        fontSize: 18,
                        color: '#1d1d1d',
                        resize: 'vertical',
                        outline: 'none',
                      }}
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="fvs-500"
                      style={{ fontSize: 15, color: '#b91c1c' }}
                    >
                      {errorMsg}
                    </p>
                  )}

                  {validationNotice && (
                    <p
                      role="status"
                      className="fvs-375"
                      style={{
                        fontSize: 15,
                        color: '#1d1d1d',
                        backgroundColor: '#dbf5f0',
                        border: '1px solid #1d1d1d',
                        borderRadius: 10,
                        padding: '10px 14px',
                      }}
                    >
                      {validationNotice}
                    </p>
                  )}

                  <div>
                    <RollingButton
                      label="Send a Message"
                      type="submit"
                      width={171}
                      height={54}
                    />
                  </div>
                </form>
              </div>

              {/* FAQ Section ("Need more details?") */}
              <div>
                <div
                  className="contact-faq-header"
                  style={{
                    maxWidth: 550,
                    margin: '0 auto 55px auto',
                    textAlign: 'center',
                  }}
                >
                  <h2
                    className="fvs-500 contact-faq-h2"
                    style={{
                      fontSize: 50,
                      lineHeight: '56.25px',
                      letterSpacing: '-2px',
                      color: '#1d1d1d',
                      marginBottom: 15,
                    }}
                  >
                    Need more details?
                  </h2>
                  <p
                    className="fvs-350 contact-faq-sub"
                    style={{
                      fontSize: 24,
                      lineHeight: '34.8px',
                      color: '#1d1d1d',
                    }}
                  >
                    Here are a few answers to things clients usually ask before starting a project together with me.
                  </p>
                </div>

                <FaqAccordion />
              </div>
            </div>
          </section>
        </div>
      </div>

      <Footer showTopBadge={true} badgeBg="#ffe7a9" />

      <style>{`
        @media (max-width: 1299.98px) {
          .contact-page-wrap {
            padding-bottom: 140px !important;
          }
          .contact-top-bg {
            height: 885px !important;
          }
          .contact-hero-sec {
            padding-top: 104px !important;
          }
          .contact-hero-header {
            margin-bottom: 100px !important;
          }
          .page-h1 {
            font-size: 50px !important;
            line-height: 1.1em !important;
            letter-spacing: -0.04em !important;
          }
          .page-sub-p {
            font-size: 24px !important;
            line-height: 1.4em !important;
          }
          .contact-main-card {
            flex-direction: column !important;
            padding: 60px !important;
            gap: 50px !important;
            margin-bottom: 140px !important;
          }
          .contact-left-col,
          .contact-right-form {
            max-width: 100% !important;
          }
          .contact-card-h2 {
            font-size: 34px !important;
            line-height: 1.175em !important;
          }
          .contact-faq-h2 {
            font-size: 46px !important;
            line-height: 1.125em !important;
          }
          .contact-faq-sub {
            font-size: 22px !important;
            line-height: 1.45em !important;
          }
        }
        @media (max-width: 809.98px) {
          .contact-page-wrap {
            padding-bottom: 100px !important;
          }
          .contact-top-bg {
            height: 899px !important;
          }
          .contact-hero-sec {
            padding-top: 84px !important;
          }
          .contact-hero-header {
            margin-bottom: 80px !important;
          }
          .page-h1 {
            font-size: 38px !important;
            line-height: 1.1em !important;
            letter-spacing: -0.04em !important;
          }
          .page-sub-p {
            font-size: 22px !important;
            line-height: 1.4em !important;
          }
          .contact-main-card {
            padding: 40px 30px !important;
            gap: 40px !important;
            margin-bottom: 100px !important;
          }
          .contact-card-h2 {
            font-size: 28px !important;
            line-height: 1.2em !important;
          }
          .contact-faq-header {
            margin-bottom: 40px !important;
          }
          .contact-faq-h2 {
            font-size: 34px !important;
            line-height: 1.125em !important;
          }
          .contact-faq-sub {
            font-size: 20px !important;
            line-height: 1.45em !important;
          }
        }
      `}</style>
    </div>
  );
};
