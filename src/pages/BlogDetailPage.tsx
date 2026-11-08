import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SvgIcon } from '../components/SvgIcon';
import { RollingButton } from '../components/RollingButton';
import { BLOG_POSTS } from '../data/siteData';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const decodedSlug = slug ? decodeURIComponent(slug) : '';

  const post = BLOG_POSTS.find(
    (p) =>
      p.slug === decodedSlug ||
      p.encodedSlug === slug ||
      p.slug.replace(/[’']/g, "'") === decodedSlug.replace(/[’']/g, "'")
  );

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const otherPosts = post.otherSlugs
    .map((oSlug) =>
      BLOG_POSTS.find(
        (p) =>
          p.slug === oSlug ||
          p.slug.replace(/[’']/g, "'") === oSlug.replace(/[’']/g, "'")
      )
    )
    .filter((p): p is typeof post => Boolean(p));

  return (
    <div style={{ minHeight: '100vh', background: '#ffffff', color: '#1d1d1d', overflowX: 'clip' }}>
      <Header variant="pill" />

      {/* Article Hero Header (Meta at y=245, Title at y=291, Excerpt at y=439, Cover Image at y=579) */}
      <section
        className="blog-detail-hero-sec"
        style={{
          paddingTop: 129,
          paddingBottom: 70,
          maxWidth: 1248,
          margin: '0 auto',
          paddingLeft: 24,
          paddingRight: 24,
          textAlign: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="fvs-475"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 15,
              lineHeight: '21px',
              textTransform: 'uppercase',
              marginBottom: 25,
            }}
          >
            <span>{post.category}</span>
          </div>

          <h1
            className="fvs-500 blog-detail-h1"
            style={{
              fontSize: 56,
              lineHeight: '61.6px',
              letterSpacing: '-2.24px',
              maxWidth: 800,
              margin: '0 auto 24px',
            }}
          >
            {post.title}
          </h1>

          <p
            className="fvs-350 blog-detail-sub"
            style={{
              fontSize: 26,
              lineHeight: '36.4px',
              maxWidth: 750,
              margin: '0 auto 67px',
            }}
          >
            {post.excerpt}
          </p>
        </motion.div>

        {/* Cover Image (1200x795 natural aspect ratio) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            width: '100%',
            maxWidth: 1200,
            margin: '0 auto',
            borderRadius: 20,
            border: '1px solid #1d1d1d',
            overflow: 'hidden',
          }}
        >
          <img
            src={post.coverImage}
            alt={post.title}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </motion.div>
      </section>

      {/* Editorial Body Container (850px centered, x=295, w=850) */}
      <section className="blog-detail-body-sec" style={{ maxWidth: 898, margin: '0 auto', padding: '0 24px 136px' }}>
        <h2
          className="fvs-500 blog-detail-h2"
          style={{
            fontSize: 36,
            lineHeight: '43.2px',
            letterSpacing: '-1.08px',
            margin: '0 0 22px 0',
          }}
        >
          How thoughtful design transforms complex ideas into meaningful, user-focused experiences.
        </h2>

        <p
          className="fvs-375"
          style={{
            fontSize: 18,
            lineHeight: '27.9px',
            margin: '0 0 20px 0',
          }}
        >
          Purposeful design begins long before any visuals are created; it starts with understanding the needs,
          motivations, and frustrations of the people who will interact with the final product. By breaking down complex
          information into clear, digestible components, designers can guide users through experiences that feel intuitive
          and supportive. This approach ensures that every element—layout, color, spacing, and hierarchy—works together to
          deliver clarity and emotional connection rather than noise or confusion.
        </p>

        <p
          className="fvs-375"
          style={{
            fontSize: 18,
            lineHeight: '27.9px',
            margin: '0 0 60px 0',
          }}
        >
          When ideas are shaped through research-driven insights and consistent refinement, they evolve into experiences
          that not only look polished but also function seamlessly in real-world scenarios. A thoughtful design process
          encourages collaboration, invites iteration, and ultimately produces solutions that resonate with audiences on a
          deeper level. This alignment between human needs and visual strategy is what allows modern brands to build
          trust, and stand out in increasingly crowded digital landscapes.
        </p>

        {/* Centered Pull Quote */}
        <div style={{ textAlign: 'center', padding: '0 0 50px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
            <SvgIcon id="svg878622480_1507" width={55} height={55} />
          </div>
          <p
            className="fvs-350 blog-detail-quote"
            style={{
              fontSize: 28,
              lineHeight: '40.6px',
              margin: '0 0 28px 0',
            }}
          >
            "{post.quote}"
          </p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16, textAlign: 'left' }}>
            <div
              style={{
                width: 70,
                height: 70,
                borderRadius: '50%',
                border: '1px solid #1d1d1d',
                overflow: 'hidden',
              }}
            >
              <img
                src={post.authorAvatar}
                alt={post.authorName}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div>
              <h4 className="fvs-500" style={{ fontSize: 20, lineHeight: '28px', letterSpacing: '-0.4px', margin: 0 }}>
                {post.authorName}
              </h4>
              <div className="fvs-375" style={{ fontSize: 16, lineHeight: '24.8px' }}>
                {post.authorRole}
              </div>
            </div>
          </div>
        </div>

        <p
          className="fvs-375"
          style={{
            fontSize: 18,
            lineHeight: '27.9px',
            margin: '0 0 20px 0',
          }}
        >
          Every project begins with a set of constraints—technical limitations, brand guidelines, business goals, or user
          expectations—and it’s within these boundaries that creativity truly flourishes. Designers examine problems from
          multiple angles, searching for patterns that reveal underlying opportunities. Through user research,
          prototyping, and testing, raw ideas start gaining structure and clarity. This process ensures that design
          decisions are not arbitrary but carefully crafted responses to actual needs.
        </p>

        <p
          className="fvs-375"
          style={{
            fontSize: 18,
            lineHeight: '27.9px',
            margin: '0 0 50px 0',
          }}
        >
          Once insights are synthesized, they become the foundation for building systems that communicate with precision
          and purpose. Effective design does more than simply attract attention; it guides behavior, enhances usability,
          and strengthens the relationship between brand and audience. By approaching each challenge with curiosity and
          intention, designers create solutions that not only meet immediate project goals but also offer long-term value,
          scalability, and emotional resonance.
        </p>

        {/* Secondary Inline Image (850x563) */}
        <div
          style={{
            width: '100%',
            borderRadius: 20,
            border: '1px solid #1d1d1d',
            overflow: 'hidden',
            marginBottom: 40,
          }}
        >
          <img
            src={post.secondaryImage}
            alt={post.title}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>

        <h2
          className="fvs-500"
          style={{
            fontSize: 30,
            lineHeight: '36px',
            letterSpacing: '-0.6px',
            margin: '0 0 20px 0',
          }}
        >
          Revolutionise your checkout with new features.
        </h2>

        <p
          className="fvs-375"
          style={{
            fontSize: 18,
            lineHeight: '27.9px',
            margin: '0 0 20px 0',
          }}
        >
          A cohesive visual system is essential for brands that aim to communicate with authenticity and confidence across
          multiple platforms. When typography, color, spacing, and tone follow a unified logic, they give users a sense of
          familiarity and reliability. This consistency reduces cognitive load, allowing customers to focus on the message
          rather than deciphering the interface. Such systems also streamline creative workflows, ensuring that new assets
          feel aligned with the brand’s identity.
        </p>

        <p
          className="fvs-375"
          style={{
            fontSize: 18,
            lineHeight: '27.9px',
            margin: 0,
          }}
        >
          Over time, these frameworks become living structures that adapt and expand as the brand evolves. By grounding
          design decisions in strategy and user understanding, companies build foundations strong enough to support future
          campaigns, new products, and changing market demands. A well-developed system ultimately becomes more than a set
          of guidelines—it becomes a storytelling tool that strengthens recognition, elevates trust, and fuels long-term
          engagement.
        </p>
      </section>

      {/* Other Posts Section (1040px centered) */}
      <section className="blog-detail-other-sec" style={{ maxWidth: 1088, margin: '0 auto', padding: '0 24px 160px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 40,
            flexWrap: 'wrap',
            gap: 20,
          }}
        >
          <h2
            className="fvs-500 blog-detail-other-h2"
            style={{
              fontSize: 38,
              lineHeight: '45.6px',
              letterSpacing: '-1.14px',
              margin: 0,
            }}
          >
            Other Posts
          </h2>
          <RollingButton label="See All Posts" to="/blog" />
        </div>

        <div
          className="blog-detail-other-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 40,
          }}
        >
          {otherPosts.map((other) => (
            <Link
              key={other.slug}
              to={`/blog/${other.encodedSlug || other.slug}`}
              className="project-image-zoom blog-detail-other-card"
              style={{
                minHeight: 613,
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 20,
                border: '1px solid #1d1d1d',
                background: '#ffffff',
                overflow: 'hidden',
              }}
            >
              <div
                className="blog-detail-other-img"
                style={{
                  width: '100%',
                  height: 331,
                  flexShrink: 0,
                  overflow: 'hidden',
                }}
              >
                <img
                  src={other.coverImage}
                  alt={other.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div
                className="blog-detail-other-body"
                style={{
                  borderTop: '1px solid #1d1d1d',
                  padding: 35,
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <h3
                    className="fvs-500 blog-detail-other-h3"
                    style={{
                      fontSize: 25,
                      lineHeight: '31.25px',
                      letterSpacing: '-0.75px',
                      margin: '0 0 15px 0',
                    }}
                  >
                    {other.title}
                  </h3>
                  <p
                    className="fvs-375"
                    style={{
                      fontSize: 18,
                      lineHeight: '27.9px',
                      margin: 0,
                    }}
                  >
                    {other.excerpt}
                  </p>
                </div>
                <div>
                  <div
                    style={{
                      width: '100%',
                      height: 1,
                      backgroundColor: '#1d1d1d',
                      margin: '25px 0 18px 0',
                    }}
                  />
                  <div
                    className="fvs-475"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 15,
                      fontSize: 15,
                      lineHeight: '21px',
                      textTransform: 'uppercase',
                    }}
                  >
                    <span>{other.date}</span>
                    <span>•</span>
                    <span>{other.category}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer showTopBadge={true} />

      <style>{`
        @media (max-width: 1299.98px) {
          .blog-detail-hero-sec {
            padding-top: 86px !important;
          }
          .blog-detail-h1 {
            font-size: 50px !important;
            line-height: 1.1em !important;
            letter-spacing: -0.04em !important;
          }
          .blog-detail-sub {
            font-size: 22px !important;
            line-height: 1.45em !important;
            margin-bottom: 50px !important;
          }
          .blog-detail-body-sec {
            padding-bottom: 100px !important;
          }
          .blog-detail-h2 {
            font-size: 32px !important;
            line-height: 1.175em !important;
          }
          .blog-detail-quote {
            font-size: 24px !important;
            line-height: 1.45em !important;
          }
          .blog-detail-other-sec {
            padding-bottom: 140px !important;
          }
          .blog-detail-other-h2 {
            font-size: 34px !important;
          }
          .blog-detail-other-grid {
            gap: 30px !important;
          }
          .blog-detail-other-card {
            min-height: auto !important;
          }
          .blog-detail-other-img {
            height: 250px !important;
          }
        }
        @media (max-width: 809.98px) {
          .blog-detail-hero-sec {
            padding-top: 66px !important;
          }
          .blog-detail-h1 {
            font-size: 38px !important;
            line-height: 1.1em !important;
            letter-spacing: -0.04em !important;
          }
          .blog-detail-sub {
            font-size: 20px !important;
            line-height: 1.45em !important;
            margin-bottom: 40px !important;
          }
          .blog-detail-body-sec {
            padding-bottom: 80px !important;
          }
          .blog-detail-h2 {
            font-size: 26px !important;
            line-height: 1.2em !important;
          }
          .blog-detail-quote {
            font-size: 22px !important;
            line-height: 1.45em !important;
          }
          .blog-detail-other-sec {
            padding-bottom: 100px !important;
          }
          .blog-detail-other-h2 {
            font-size: 28px !important;
          }
          .blog-detail-other-grid {
            grid-template-columns: 1fr !important;
          }
          .blog-detail-other-img {
            height: 219px !important;
          }
          .blog-detail-other-body {
            padding: 30px !important;
          }
          .blog-detail-other-h3 {
            font-size: 22px !important;
            line-height: 1.25em !important;
          }
        }
      `}</style>
    </div>
  );
};
