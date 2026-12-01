import { useEffect } from 'react';
import { ContactSection } from '../components/ContactSection';
import { initScrollReveals } from '../utils/animations';

export function ContactPage() {
  useEffect(() => {
    document.title = 'Contact us - join the big league';
    return initScrollReveals(document);
  }, []);

  return (
    <main className="main-wrapper subpage-anim">
      <section className="contact-hero">
        <div className="page-padding">
          <div className="container">
            <div className="contact-hero-wrap">
              <div className="contact-hero-wrap-heading">
                <div className="hide">
                  <h1 className="c-hero-title">join the big league</h1>
                </div>
                <div anim-hero-content="" className="contact-hero-title">
                  join
                </div>
                <div anim-hero-content="2" className="contact-hero-title is-2">
                  the big
                </div>
                <div anim-hero-content="3" className="contact-hero-title is-3">
                  league
                </div>
                <div anim-hero-img="" className="contact-hero-bg">
                  <img
                    src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a42821612e0cc573dfdce46_contact-hero-1.avif"
                    loading="lazy"
                    width={385}
                    sizes="(max-width: 479px) 100vw, 385px"
                    alt=""
                    srcSet="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a42821612e0cc573dfdce46_contact-hero-1-p-500.avif 500w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a42821612e0cc573dfdce46_contact-hero-1.avif 770w"
                    className="contact-hero-img-1"
                  />
                  <img
                    src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a428216f09706e79ce56316_contact-hero-2.avif"
                    loading="lazy"
                    width={364}
                    sizes="(max-width: 479px) 100vw, 364px"
                    alt=""
                    srcSet="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a428216f09706e79ce56316_contact-hero-2-p-500.avif 500w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a428216f09706e79ce56316_contact-hero-2.avif 728w"
                    className="contact-hero-img-2"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ContactSection />
    </main>
  );
}
