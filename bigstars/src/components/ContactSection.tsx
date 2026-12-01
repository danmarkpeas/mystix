import { FormEvent, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const inputWrappers = section.querySelectorAll<HTMLElement>('.contact-input-wr');
    const cleanups: (() => void)[] = [];

    inputWrappers.forEach((wrapper) => {
      const label = wrapper.querySelector<HTMLElement>('.contact-label');
      const input = wrapper.querySelector<HTMLElement>('.contact-input');

      const handleActivate = () => {
        const tl = gsap.timeline();
        const isDesktop = window.matchMedia('(min-width: 480px)').matches;

        if (label) {
          tl.to(
            label,
            {
              fontSize: isDesktop ? '2rem' : '1rem',
              y: 0,
              duration: 0.5,
              ease: 'power1.out',
            },
            0
          );
        }

        if (input) {
          tl.to(
            input,
            {
              opacity: 1,
              duration: 0.5,
              ease: 'power2.out',
            },
            0.1
          );
          if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) {
            input.focus();
          }
        }
      };

      wrapper.addEventListener('click', handleActivate, { once: true });
      cleanups.push(() => wrapper.removeEventListener('click', handleActivate));
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={sectionRef} className="contact">
      <div className="container">
        <div className="contact-wrap">
          <div className="contact-heading">
            <h2 anim-title-splide-up="" className="contact-title">
              CONTACT US
            </h2>
            <div className="contact-links-wr" />
          </div>

          <div anim-splide-up="" className="contact-form w-form">
            {!submitted ? (
              <form id="email-form" name="email-form" onSubmit={handleSubmit}>
                <div className="contact-form-top-wr">
                  <div className="heading-style-56">Please fill out this form</div>
                </div>
                <div className="contact-inputs-wr">
                  <div className="contact-inputs-row">
                    <div className="contact-input-wr is-1">
                      <div className="contact-label">First Name</div>
                      <input
                        className="contact-input w-input"
                        maxLength={256}
                        name="First-Name"
                        placeholder="e.g. Nikola"
                        type="text"
                        id="First-Name"
                        required
                      />
                    </div>
                    <div className="contact-input-wr">
                      <div className="contact-label">Last Name</div>
                      <input
                        className="contact-input w-input"
                        maxLength={256}
                        name="Last-Name"
                        placeholder="e.g. Tesla"
                        type="text"
                        id="Last-Name"
                        required
                      />
                    </div>
                  </div>
                  <div className="contact-input-wr">
                    <div className="contact-label">Email</div>
                    <input
                      className="contact-input w-input"
                      maxLength={256}
                      name="Email"
                      placeholder="nikolatesla@jobmail.com"
                      type="email"
                      id="Email"
                      required
                    />
                  </div>
                  <div className="contact-input-wr is-text-area">
                    <div className="contact-label">Message</div>
                    <textarea
                      id="Message"
                      name="Message"
                      maxLength={5000}
                      placeholder="Hi, I'm Nikola Tesla, inventor of 300+ patents, currently open to new job opportunities. Here's my portfolio: nikolateslaportfolio.com"
                      className="contact-input is-text-area w-input"
                    />
                  </div>
                </div>
                <div className="contact-submit-wr">
                  <div className="contact-submit-info-wr">
                    <img
                      loading="lazy"
                      src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a26cbd14f2d0ec7c3759038_contact-submit.svg"
                      alt=""
                      className="contact-submit-ifo-img"
                    />
                    <p className="text-size-16 is-mob-14">
                      By submitting this form, you agree that any personal data you provide will be processed in accordance with BigStars{' '}
                      <Link to="/privacy-policy" className="text-link">
                        Privacy Policy
                      </Link>
                      , and you consent to receive updates from us.
                    </p>
                  </div>
                  <input type="submit" className="button w-button" value="Submit" />
                </div>
              </form>
            ) : (
              <div className="w-form-done" style={{ display: 'block' }}>
                <div>Thank you! Your submission has been received!</div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div id="form" className="anchor-link is-about" />
    </section>
  );
}
