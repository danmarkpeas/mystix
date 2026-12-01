import { useEffect } from 'react';
import { initScrollReveals } from '../utils/animations';

export function PrivacyPolicyPage() {
  useEffect(() => {
    document.title = 'Privacy Notice - Big Stars';
    return initScrollReveals(document);
  }, []);

  return (
    <main className="main-wrapper">
      <section data-section="hero" className="privacy">
        <div className="page-padding">
          <div className="container">
            <div className="privacy-wrap">
              <div className="privacy-heading">
                <h1 className="privacy-title">Privacy Notice</h1>
              </div>
              <div className="privacy-wr">
                <div className="text-rich-text-18 w-richtext">
                  <h2>Table of Content</h2>
                  <ol role="list">
                    <li>Background</li>
                    <li>Data Protection Principles</li>
                    <li>What Does This Notice Cover?</li>
                    <li>Categories of Personal Data</li>
                    <li>Purposes of Processing of Personal Data</li>
                    <li>Cookies and Tracking Technologies</li>
                    <li>Your Rights</li>
                    <li>Data Retention</li>
                    <li>Sharing and Transferring Your Personal Data</li>
                    <li>Contacting Us</li>
                    <li>Changes to Our Privacy Notice</li>
                  </ol>
                  <h2>
                    <strong>1. Background</strong>
                  </h2>
                  <p>
                    This website is operated by [Big Stars] (&quot;<strong>We</strong>&quot;, &quot;<strong>us</strong>&quot;, &quot;
                    <strong>our</strong>&quot; or &quot;<strong>Company</strong>”) that provides this Privacy Notice (&quot;
                    <strong>Notice</strong>&quot;) to give you a better understanding of our practices regarding the collection, use, transfer,
                    storage and other processing of personal data we collect about website visitors, customers, candidates and job applicants
                    (&quot;<strong>You</strong>&quot;, &quot;<strong>you</strong>&quot;) and the reason why we collect such data, the manner in
                    which we process this data, the entities with whom we share the said personal data, your rights in relation to the
                    collection, processing and sharing of such data and any other pertinent matter relating to privacy and security of your
                    personal data.
                  </p>
                  <p>
                    We understand that your privacy is important to you and that you care about how your personal data is used, processed and
                    shared. We respect and value the privacy of everyone who visits our website or otherwise interacts with us and will only
                    collect and use personal data in ways that are described in this Notice.
                    <br />
                    <br />
                    Please read this Notice carefully and ensure that you understand it. Note that this Notice <strong>does not</strong> form
                    part of any contract of employment or other contract to provide services.
                  </p>
                  <h2>
                    <strong>2. Data Protection Principles</strong>
                  </h2>
                  <p>We are committed to ensure that the personal data we use, collect, and process about you will be:</p>
                  <ul role="list">
                    <li>Used lawfully, fairly and in a transparent manner;</li>
                    <li>Collected for specified, explicit and legitimate purposes, and not further processed in a manner that is incompatible with such purposes;</li>
                    <li>Adequate, relevant and limited to what is necessary in relation to those purposes;</li>
                    <li>Accurate and kept up to date;</li>
                    <li>Kept only as long as necessary for those purposes; and</li>
                    <li>Kept securely, including in compliance with applicable law.</li>
                  </ul>
                  <h2>
                    <strong>3. What Does this Notice Cover?</strong>
                  </h2>
                  <p>This Notice applies to the processing of your personal data by us in the context of:</p>
                  <ul role="list">
                    <li>The processing of your personal data in connection to our communication with you;</li>
                    <li>The processing of any of your queries;</li>
                    <li>The assessment of your job applications, recruitment and candidacy;</li>
                    <li>The process of onboarding you as a Company employee;</li>
                    <li>The Company&apos;s compliance with legal requirements we are subject to as an employer;</li>
                    <li>The management of our relationship with you as a customer or client with whom we enter into an agreement; and</li>
                    <li>Any other relationship with you that is not covered by a separate privacy notice.</li>
                  </ul>
                  <p>This Notice does not apply to employees who are covered under a separate Employee Privacy Notice.</p>
                  <h2>
                    <strong>4. Categories of Personal Data</strong>
                  </h2>
                  <p>The paragraphs below outline the categories of personal data which we process, including the following:</p>
                  <p>
                    <strong>Personal data</strong> - This type of data may include your full name, email address, telephone/mobile number,
                    postal address, the company you represent and your title, date of birth, government identification numbers (such as social
                    insurance numbers, tax payer ID&apos;s and driver&apos;s license, citizenship/residency), personal status (marital status),
                    photos, communications history, support requests feedback or queries.
                  </p>
                  <p>
                    <strong>Candidates qualifications data</strong> - This type of data may include your full name, your employment history,
                    your education and qualifications, your age and gender, diploma, and any other data pertinent to your evaluation as a
                    prospective employee.
                  </p>
                  <p>
                    <strong>Website activity and technical data</strong> - This type of data may include your activity on the website, the pages
                    you visit, the links you click on, traffic data, IP location, and browser/device information.
                  </p>
                  <p>
                    <strong>Payment and financial information</strong> – This type of data may include your billing address, payment card
                    details, bank account information, invoicing and payments status.
                  </p>
                  <p>
                    <strong>Contractual information</strong> – This type of data may include the contract details, order history, communications
                    relating to the products/services, preferences and feedback.
                  </p>
                  <h2>
                    <strong>5. Purposes of Processing of Personal Data</strong>
                  </h2>
                  <p>The Company uses and otherwise processes personal data to the extent necessary or appropriate for the following purposes:</p>
                </div>

                <div className="legal-table">
                  <div className="legal-table-item _50">
                    <div className="text-rich-text-18 w-richtext">
                      <p>
                        <strong>Purpose</strong>
                      </p>
                    </div>
                  </div>
                  <div className="legal-table-item _50">
                    <div className="text-rich-text-18 w-richtext">
                      <p>
                        <strong>Legal basis</strong>
                      </p>
                    </div>
                  </div>
                  <div className="legal-table-item _50">
                    <div className="text-rich-text-18 is-in-legal-table w-richtext">
                      <p>Managing candidate applications and recruitment process.</p>
                    </div>
                  </div>
                  <div className="legal-table-item _50">
                    <div className="text-rich-text-18 is-in-legal-table w-richtext">
                      <p>
                        Where applicable, the legal bases for processing personal data in this context are your consent, taking steps at your
                        request prior to entering into a contract, or the performance of a contract.
                      </p>
                    </div>
                  </div>
                  <div className="legal-table-item _50">
                    <div className="text-rich-text-18 is-in-legal-table w-richtext">
                      <p>Answering business inquiries and customer support requests.</p>
                    </div>
                  </div>
                  <div className="legal-table-item _50">
                    <div className="text-rich-text-18 is-in-legal-table w-richtext">
                      <p>
                        Where applicable, the legal basis for processing this data is necessary for the performance of a contract and our
                        legitimate interest.
                      </p>
                    </div>
                  </div>
                  <div className="legal-table-item _50">
                    <div className="text-rich-text-18 is-in-legal-table w-richtext">
                      <p>Establishing and maintaining business relationships with you or the entity you represent.</p>
                    </div>
                  </div>
                  <div className="legal-table-item _50">
                    <div className="text-rich-text-18 is-in-legal-table w-richtext">
                      <p>Where applicable, the legal basis for processing this data is necessary for the performance of the contract.</p>
                    </div>
                  </div>
                </div>

                <div className="text-rich-text-18 w-richtext">
                  <h2>
                    <strong>6. Cookies and Tracking Technologies</strong>
                  </h2>
                  <p>
                    We use cookies and similar technologies to enhance site functionality, measure performance, and support personalized
                    advertising. Some cookies are strictly necessary, while others require your consent.
                  </p>
                  <h2>
                    <strong>7. Your Rights</strong>
                  </h2>
                  <p>
                    Depending on where you reside you have certain rights under applicable data protection laws. Please contact us at{' '}
                    <a href="mailto:info@bigstars.com">info@bigstars.com</a> for more information, or to exercise these rights.
                  </p>
                  <h2>
                    <strong>8. Data Retention</strong>
                  </h2>
                  <p>
                    We do not process your personal data for any longer than is necessary for the purposes of processing for which it was first
                    collected, except as otherwise permitted or required by applicable law or regulatory requirements.
                  </p>
                  <h2>
                    <strong>9. Sharing and Transferring your Personal Data</strong>
                  </h2>
                  <p>
                    We may share your personal data with competent authorities having jurisdiction over us, corporate group companies, and
                    selected third-party service providers under strict contractual safeguards.
                  </p>
                  <h2>
                    <strong>10. Contact Us</strong>
                  </h2>
                  <p>
                    If you have any questions about this Notice, please contact us at{' '}
                    <a href="mailto:info@bigstars.com">info@bigstars.com</a>.
                  </p>
                  <h2>
                    <strong>11. Changes to Our Privacy Notice</strong>
                  </h2>
                  <p>
                    We may change this Privacy Notice from time to time. Please note that changes will be posted on the website.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
