import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SvgIcon } from '../components/SvgIcon';
import { RollingButton } from '../components/RollingButton';
import { PROJECTS_DATA } from '../data/siteData';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS_DATA.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const relatedProjects = project.relatedSlugs
    .map((rSlug) => PROJECTS_DATA.find((p) => p.slug === rSlug))
    .filter((p): p is typeof project => Boolean(p));

  return (
    <div style={{ minHeight: '100vh', background: '#ffffff', color: '#1d1d1d', overflowX: 'clip' }}>
      <Header variant="pill" />

      {/* Hero Header (h1 at y=240, p at y=322, Hero image at y=461) */}
      <section
        className="proj-detail-hero-sec"
        style={{
          paddingTop: 124,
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
          <h1
            className="fvs-500 proj-detail-h1"
            style={{
              fontSize: 56,
              lineHeight: '61.6px',
              letterSpacing: '-2.24px',
              margin: '0 auto 20px',
            }}
          >
            {project.title}
          </h1>
          <p
            className="fvs-350 proj-detail-sub"
            style={{
              fontSize: 26,
              lineHeight: '36.4px',
              maxWidth: 750,
              margin: '0 auto 66px',
            }}
          >
            {project.description}
          </p>
        </motion.div>

        {/* Primary Showcase Image (1200x870 natural aspect ratio) */}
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
            src={project.gridImage}
            alt={project.title}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </motion.div>
      </section>

      {/* Metadata + Project Overview Split (1000px centered) */}
      <section
        style={{
          paddingTop: 0,
          paddingBottom: 70,
          maxWidth: 1048,
          margin: '0 auto',
          paddingLeft: 24,
          paddingRight: 24,
        }}
      >
        <div
          className="stack-mobile"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 60,
          }}
        >
          {/* Left Metadata Sidebar (220px) */}
          <div style={{ width: 220, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 24, paddingTop: 10 }}>
            <div>
              <div
                className="fvs-475"
                style={{
                  fontSize: 15,
                  lineHeight: '21px',
                  textTransform: 'uppercase',
                  marginBottom: 4,
                }}
              >
                CLIENT:
              </div>
              <h4
                className="fvs-500"
                style={{
                  fontSize: 20,
                  lineHeight: '28px',
                  letterSpacing: '-0.4px',
                  margin: 0,
                }}
              >
                {project.title}
              </h4>
            </div>

            <div>
              <div
                className="fvs-475"
                style={{
                  fontSize: 15,
                  lineHeight: '21px',
                  textTransform: 'uppercase',
                  marginBottom: 4,
                }}
              >
                CATEGORY:
              </div>
              <h4
                className="fvs-500"
                style={{
                  fontSize: 20,
                  lineHeight: '28px',
                  letterSpacing: '-0.4px',
                  margin: 0,
                }}
              >
                {project.categoryLabel}
              </h4>
            </div>

            <div>
              <div
                className="fvs-475"
                style={{
                  fontSize: 15,
                  lineHeight: '21px',
                  textTransform: 'uppercase',
                  marginBottom: 4,
                }}
              >
                MY ROLE:
              </div>
              <h4
                className="fvs-500"
                style={{
                  fontSize: 20,
                  lineHeight: '28px',
                  letterSpacing: '-0.4px',
                  margin: 0,
                }}
              >
                {project.role}
              </h4>
            </div>

            <div style={{ paddingTop: 10 }}>
              <RollingButton label="Live Preview" href="https://framer.com" />
            </div>
          </div>

          {/* Right Overview Column (680px) */}
          <div style={{ maxWidth: 680, flex: 1 }}>
            <h2
              className="fvs-500 proj-detail-h2"
              style={{
                fontSize: 36,
                lineHeight: '43.2px',
                letterSpacing: '-1.08px',
                margin: '0 0 24px 0',
              }}
            >
              I am an expert in creating unique and immersive micro environments that give your space a special touch.
            </h2>
            <p
              className="fvs-375"
              style={{
                fontSize: 18,
                lineHeight: '27.9px',
                margin: '0 0 20px 0',
              }}
            >
              Ultrices lobortis varius elit dolor turpis venenatis. In etiam lacus tellus eget. Massa vitae pellentesque
              proin non malesuada. Non gravida id eu mi sed tristique felis lobortis rutrum. Eu sed leo non porttitor
              lacus. Ut vel et auctor eu lacus, egestas. Velit amet adipiscing porttitor nunc, neque tristique.
            </p>
            <p
              className="fvs-375"
              style={{
                fontSize: 18,
                lineHeight: '27.9px',
                margin: 0,
              }}
            >
              Tristique luctus amet commodo lobortis ut tellus mauris, purus dictumst. Tincidunt diam aenean commodo odio
              cras augue a donec eget. Posuere interdum neque morbi nec ut enim ipsum lacus, aliquam.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Image 1 (1200px natural aspect ratio) */}
      <section style={{ maxWidth: 1248, margin: '0 auto', padding: '0 24px 70px' }}>
        <div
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
            src={project.galleryImages[0]}
            alt={`${project.title} gallery 1`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
      </section>

      {/* "What we do in this project." Split (1000px centered) */}
      <section style={{ maxWidth: 1048, margin: '0 auto', padding: '0 24px 70px' }}>
        <div
          className="stack-mobile"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 60,
          }}
        >
          <div style={{ width: 260, flexShrink: 0 }}>
            <h2
              className="fvs-500 proj-detail-h2"
              style={{
                fontSize: 36,
                lineHeight: '43.2px',
                letterSpacing: '-1.08px',
                margin: 0,
              }}
            >
              What we do in this project.
            </h2>
          </div>

          <div style={{ maxWidth: 680, flex: 1 }}>
            <p
              className="fvs-350"
              style={{
                fontSize: 24,
                lineHeight: '34.8px',
                margin: '0 0 20px 0',
              }}
            >
              We take great pride in our expertise, dedicating ourselves to expertly crafting immersive micro environments.
            </p>
            <p
              className="fvs-375"
              style={{
                fontSize: 18,
                lineHeight: '27.9px',
                margin: '0 0 20px 0',
              }}
            >
              Ultrices lobortis varius elit dolor turpis venenatis. In etiam lacus tellus eget. Massa vitae pellentesque
              proin non malesuada. Non gravida id eu mi sed tristique felis lobortis rutrum. Eu sed leo non porttitor
              lacus. Ut vel et auctor eu lacus, egestas in eu. Velit amet adipiscing porttitor nunc, neque tristique.
              Ornare amet, gravida tellus nisl.
            </p>
            <p
              className="fvs-375"
              style={{
                fontSize: 18,
                lineHeight: '27.9px',
                margin: 0,
              }}
            >
              Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Donec sed odio dui. Nullam id dolor id nibh
              ultricies vehicula ut id elit. Nulla vitae elit libero pharetra augue.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Image 2 (1200px natural aspect ratio) */}
      <section style={{ maxWidth: 1248, margin: '0 auto', padding: '0 24px 70px' }}>
        <div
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
            src={project.galleryImages[1]}
            alt={`${project.title} gallery 2`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
      </section>

      {/* Centered Testimonial Quote (850px) */}
      <section style={{ maxWidth: 898, margin: '0 auto', padding: '0 24px 70px', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
          <SvgIcon id="svg878622480_1507" width={55} height={55} />
        </div>
        <p
          className="fvs-350 proj-detail-quote"
          style={{
            fontSize: 28,
            lineHeight: '40.6px',
            margin: '0 0 28px 0',
          }}
        >
          “I’ve worked with many designers before, but this experience was on another level. The attention to detail and
          thoughtful approach made the process smooth and enjoyable.”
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
              src="/assets/blog-images/6lFzpUPJ2cPz2ba3EGHWArC8cdU.jpg"
              alt="Natalie Brooks"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div>
            <h4 className="fvs-500" style={{ fontSize: 20, lineHeight: '28px', letterSpacing: '-0.4px', margin: 0 }}>
              Natalie Brooks
            </h4>
            <div className="fvs-375" style={{ fontSize: 16, lineHeight: '24.8px' }}>
              Marketing Manager
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Image 3 (1200px natural aspect ratio) */}
      <section style={{ maxWidth: 1248, margin: '0 auto', padding: '0 24px 100px' }}>
        <div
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
            src={project.galleryImages[2]}
            alt={`${project.title} gallery 3`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
      </section>

      {/* Related Projects Section (1200px) */}
      <section className="proj-detail-related-sec" style={{ maxWidth: 1248, margin: '0 auto', padding: '0 24px 160px' }}>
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
            className="fvs-500 proj-detail-related-h2"
            style={{
              fontSize: 38,
              lineHeight: '45.6px',
              letterSpacing: '-1.14px',
              margin: 0,
            }}
          >
            Related Projects
          </h2>
          <RollingButton label="See All Projects" to="/projects" />
        </div>

        <div
          className="proj-detail-related-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 40,
          }}
        >
          {relatedProjects.map((rel) => (
            <Link
              key={rel.slug}
              to={`/projects/${rel.slug}`}
              className="project-image-zoom proj-detail-related-card"
              style={{
                display: 'block',
                position: 'relative',
                height: 420,
                borderRadius: 20,
                border: '1px solid #1d1d1d',
                overflow: 'hidden',
              }}
            >
              <img
                src={rel.gridImage}
                alt={rel.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </Link>
          ))}
        </div>
      </section>

      <Footer showTopBadge={true} />

      <style>{`
        @media (max-width: 1299.98px) {
          .proj-detail-hero-sec {
            padding-top: 86px !important;
          }
          .proj-detail-h1 {
            font-size: 50px !important;
            line-height: 1.1em !important;
            letter-spacing: -0.04em !important;
          }
          .proj-detail-sub {
            font-size: 22px !important;
            line-height: 1.45em !important;
            margin-bottom: 50px !important;
          }
          .proj-detail-h2 {
            font-size: 32px !important;
            line-height: 1.175em !important;
          }
          .proj-detail-quote {
            font-size: 24px !important;
            line-height: 1.45em !important;
          }
          .proj-detail-related-sec {
            padding-bottom: 140px !important;
          }
          .proj-detail-related-h2 {
            font-size: 34px !important;
          }
          .proj-detail-related-grid {
            gap: 30px !important;
          }
          .proj-detail-related-card {
            height: auto !important;
            aspect-ratio: 2400 / 1740 !important;
          }
        }
        @media (max-width: 809.98px) {
          .proj-detail-hero-sec {
            padding-top: 66px !important;
          }
          .proj-detail-h1 {
            font-size: 38px !important;
            line-height: 1.1em !important;
            letter-spacing: -0.04em !important;
          }
          .proj-detail-sub {
            font-size: 20px !important;
            line-height: 1.45em !important;
            margin-bottom: 40px !important;
          }
          .proj-detail-h2 {
            font-size: 26px !important;
            line-height: 1.2em !important;
          }
          .proj-detail-quote {
            font-size: 22px !important;
            line-height: 1.45em !important;
          }
          .proj-detail-related-sec {
            padding-bottom: 100px !important;
          }
          .proj-detail-related-h2 {
            font-size: 28px !important;
          }
          .proj-detail-related-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
