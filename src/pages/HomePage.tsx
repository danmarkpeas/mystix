import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { SvgIcon, FreelanceBadge } from "../components/SvgIcon";
import { RollingButton } from "../components/RollingButton";
import { ProcessAndStats } from "../components/ProcessAndStats";
import {
  HERO_AVATARS,
  FEATURE_CARDS,
  PROJECTS_DATA,
  HOME_TESTIMONIALS,
  SKILLS_DATA,
  CAPABILITIES_PILLS,
  BLOG_POSTS,
} from "../data/siteData";

export const HomePage: React.FC = () => {
  // 0. Automatic State / Region Location Detection (defaults to "People")
  const [locationName, setLocationName] = useState<string>(() => {
    if (typeof window !== "undefined") {
      return sessionStorage.getItem("meeko_user_state") || "People";
    }
    return "People";
  });

  useEffect(() => {
    let isMounted = true;

    const cleanRegionName = (raw: string): string => {
      const trimmed = raw.trim();
      if (/delhi/i.test(trimmed)) return "Delhi";
      return trimmed.replace(/^State of\s+/i, "");
    };

    const detectState = async () => {
      const endpoints = [
        {
          url: "https://ipwho.is/",
          extract: (d: Record<string, unknown>) =>
            typeof d?.region === "string" && d.region ? d.region : null,
        },
        {
          url: "https://ipapi.co/json/",
          extract: (d: Record<string, unknown>) =>
            typeof d?.region === "string" && d.region ? d.region : null,
        },
        {
          url: "https://freeipapi.com/api/json",
          extract: (d: Record<string, unknown>) =>
            typeof d?.regionName === "string" && d.regionName
              ? d.regionName
              : null,
        },
      ];

      for (const ep of endpoints) {
        try {
          const res = await fetch(ep.url);
          if (!res.ok) continue;
          const data = (await res.json()) as Record<string, unknown>;
          const region = ep.extract(data);
          if (region) {
            const formatted = cleanRegionName(region);
            if (isMounted && formatted) {
              setLocationName(formatted);
              sessionStorage.setItem("meeko_user_state", formatted);
            }
            return;
          }
        } catch {
          // Try next endpoint
        }
      }
    };

    detectState();
    return () => {
      isMounted = false;
    };
  }, []);

  // 1. Hero Avatar 3-frame cycling
  const [avatarIdx, setAvatarIdx] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setAvatarIdx((prev) => (prev + 1) % HERO_AVATARS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  // 2. Feature Cards scroll-driven fan-out (0 at scrollY=0 -> 1 at scrollY>=340)
  const [fanProgress, setFanProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 1300 : true,
  );

  useEffect(() => {
    const handleScrollAndResize = () => {
      const desk = window.innerWidth >= 1300;
      setIsDesktop(desk);
      if (!desk) {
        setFanProgress(1);
        return;
      }
      const p = Math.min(1, Math.max(0, window.scrollY / 320));
      setFanProgress(p);
    };
    handleScrollAndResize();
    window.addEventListener("scroll", handleScrollAndResize, { passive: true });
    window.addEventListener("resize", handleScrollAndResize);
    return () => {
      window.removeEventListener("scroll", handleScrollAndResize);
      window.removeEventListener("resize", handleScrollAndResize);
    };
  }, []);

  // 3. Testimonial active author state (defaults to index 1: Natalie Brooks)
  const [activeTestimonial, setActiveTestimonial] = useState(1);

  // 4. Skill bars IntersectionObserver fill animation
  const skillsRef = useRef<HTMLDivElement | null>(null);
  const [skillsVisible, setSkillsVisible] = useState(false);

  useEffect(() => {
    const el = skillsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setSkillsVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const homeProjects = PROJECTS_DATA.slice(0, 4);
  const homeBlogs = BLOG_POSTS.slice(0, 2);
  const currentQuote =
    HOME_TESTIMONIALS[activeTestimonial] || HOME_TESTIMONIALS[1];

  return (
    <div
      style={{ width: "100%", minHeight: "100vh", backgroundColor: "#ffffff" }}
    >
      {/* =========================================================
          HERO & HEADER WRAPPER (bg: #e3e3ff, height: 757px on Desktop)
          ========================================================= */}
      <div
        style={{
          width: "100%",
          backgroundColor: "#e3e3ff",
          position: "relative",
        }}
      >
        <Header variant="pill" bg="#e3e3ff" />

        <section
          aria-label="Hero"
          className="home1-hero-section"
          style={{
            width: "100%",
            minHeight: 641,
            paddingTop: 164,
            paddingBottom: 160,
            position: "relative",
          }}
        >
          <div
            className="meeko-container"
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Floating Decorative Elements (Desktop, Tablet & Mobile) */}
            {/* 1. Top-Left: "Post Production" Badge + Sparkles + Motion Lines */}
            <div
              className="hero-deco-tl"
              style={{
                position: "absolute",
                left: -4,
                top: 55,
                pointerEvents: "none",
                display: "flex",
                alignItems: "center",
              }}
            >
              {/* Sparkles */}
              <div
                style={{
                  position: "absolute",
                  left: -17,
                  top: -28,
                  width: 33,
                  height: 40,
                  zIndex: 2,
                }}
              >
                <SvgIcon id="svg1333339843_813" width={33} height={40} />
              </div>

              {/* Rotated Pill */}
              <div
                style={{
                  width: 178,
                  height: 52,
                  backgroundColor: "#e3f2ff",
                  border: "1px solid #1d1d1d",
                  borderRadius: 50,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: "rotate(-12deg)",
                }}
              >
                <p
                  className="fvs-500"
                  style={{
                    fontSize: 16,
                    lineHeight: "16px",
                    letterSpacing: "-0.32px",
                    color: "#1d1d1d",
                  }}
                >
                  Post Production
                </p>
              </div>

              {/* Right Motion Lines */}
              <div
                style={{
                  position: "absolute",
                  right: -22,
                  bottom: -2,
                  width: 20,
                  height: 24,
                }}
              >
                <SvgIcon id="svg1365699252_417" width={20} height={24} />
              </div>
            </div>

            {/* 2. Bottom-Left: Bezier Pen Tool Vector (76x76) */}
            <div
              className="hero-deco-bl"
              style={{
                position: "absolute",
                left: 30,
                top: 209,
                width: 76,
                height: 76,
                pointerEvents: "none",
              }}
            >
              <SvgIcon id="svg660515937_2915" width={76} height={76} />
            </div>

            {/* 3. Top-Right: Iced Drink Cup Vector (46x74) */}
            <div
              className="hero-deco-tr"
              style={{
                position: "absolute",
                right: 58,
                top: 29,
                width: 46,
                height: 74,
                pointerEvents: "none",
              }}
            >
              <SvgIcon id="svg-1948267209_9961" width={46} height={74} />
            </div>

            {/* 4. Bottom-Right: "Ai Automation" Badge + Peace Hand + Motion Lines */}
            <div
              className="hero-deco-br"
              style={{
                position: "absolute",
                right: -12,
                top: 210,
                pointerEvents: "none",
                display: "flex",
                alignItems: "center",
              }}
            >
              {/* Peace Hand */}
              <div
                style={{
                  position: "absolute",
                  left: 18,
                  top: -18,
                  width: 21,
                  height: 26,
                  zIndex: 2,
                }}
              >
                <SvgIcon id="svg-924708034_2605" width={21} height={26} />
              </div>

              {/* Rotated Pink Pill */}
              <div
                style={{
                  width: 165,
                  height: 52,
                  backgroundColor: "#ffe3fb",
                  border: "1px solid #1d1d1d",
                  borderRadius: 50,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: "rotate(13deg)",
                }}
              >
                <p
                  className="fvs-500"
                  style={{
                    fontSize: 16,
                    lineHeight: "16px",
                    letterSpacing: "-0.32px",
                    color: "#1d1d1d",
                  }}
                >
                  Ai Automation
                </p>
              </div>

              {/* Motion Lines */}
              <div
                style={{
                  position: "absolute",
                  right: -28,
                  top: 12,
                  width: 28,
                  height: 26,
                }}
              >
                <SvgIcon id="svg-1975994334_472" width={28} height={26} />
              </div>
            </div>

            {/* Main Hero Center Wrapper (750px max-width) */}
            <div
              style={{
                width: "100%",
                maxWidth: 750,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              {/* Tablet / Mobile Centered Avatar Above Heading */}
              <div
                className="mobile-tablet-only home1-mobile-avatar"
                style={{
                  width: 105,
                  height: 105,
                  borderRadius: "50%",
                  border: "1px solid #1d1d1d",
                  backgroundColor: ["#f5b23e", "#4fdec0", "#42b8ff"][avatarIdx],
                  transition: "background-color 0.35s ease",
                  overflow: "hidden",
                  marginBottom: 30,
                  flexShrink: 0,
                  position: "relative",
                }}
              >
                {HERO_AVATARS.map((src, idx) => (
                  <img
                    key={src}
                    src={src}
                    alt="Meeko Portrait"
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      opacity: avatarIdx === idx ? 1 : 0,
                      transition: "opacity 0.35s ease",
                    }}
                  />
                ))}
              </div>

              {/* Desktop Row 1: "Hello," + 105x105 Avatar + "{locationName}!" */}
              <div
                className="desktop-only"
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 25,
                  height: 105,
                }}
              >
                <h1
                  className="fvs-500"
                  style={{
                    fontSize: 90,
                    lineHeight: "94.5px",
                    letterSpacing: "-4.5px",
                    color: "#1d1d1d",
                  }}
                >
                  Hello,
                </h1>

                <div
                  style={{
                    width: 105,
                    height: 105,
                    borderRadius: 60,
                    border: "1px solid #1d1d1d",
                    backgroundColor: ["#f5b23e", "#4fdec0", "#42b8ff"][avatarIdx],
                    transition: "background-color 0.35s ease",
                    overflow: "hidden",
                    flexShrink: 0,
                    position: "relative",
                  }}
                >
                  {HERO_AVATARS.map((src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt="Meeko"
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        opacity: avatarIdx === idx ? 1 : 0,
                        transition: "opacity 0.35s ease",
                      }}
                    />
                  ))}
                </div>

                <h1
                  className="fvs-500"
                  style={{
                    fontSize: 90,
                    lineHeight: "94.5px",
                    letterSpacing: "-4.5px",
                    color: "#1d1d1d",
                    whiteSpace: "nowrap",
                  }}
                >
                  {locationName}!
                </h1>
              </div>

              {/* Desktop Row 2: "we create content." */}
              <h1
                className="fvs-500 desktop-only"
                style={{
                  fontSize: 90,
                  lineHeight: "94.5px",
                  letterSpacing: "-4.5px",
                  color: "#1d1d1d",
                  justifyContent: "center",
                }}
              >
                we create content.
              </h1>

              {/* Tablet / Mobile Combined Heading */}
              <h1
                className="fvs-500 mobile-tablet-only home1-mobile-h1"
                style={{
                  fontSize: 64,
                  lineHeight: "67.2px",
                  letterSpacing: "-3.2px",
                  color: "#1d1d1d",
                  textAlign: "center",
                  justifyContent: "center",
                }}
              >
                Hello, {locationName}!
                <br />
                we create content.
              </h1>

              {/* Supporting Description (26px, marginTop: 40px) */}
              <p
                className="fvs-350 home1-hero-sub"
                style={{
                  fontSize: 26,
                  lineHeight: "36.4px",
                  color: "#1d1d1d",
                  marginTop: 40,
                  maxWidth: 750,
                }}
              >
                Beaming Circle is a{" "}
                <span className="bold-inline">creative agency </span>{" "}
                <span>
                  turning brands into attention magnets through scroll-stopping
                  content, cinematic video production, bold branding, AI-powered
                  websites, and digital experiences that
                </span>{" "}
                <span className="bold-inline"> drive growth.</span>
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* =========================================================
          FEATURE NAVIGATION CARDS ("My Portfolio", "About Me", "Contact Me")
          Straddles #e3e3ff top half (170px) and #ffffff bottom half (170px)
          ========================================================= */}
      <section
        aria-label="Quick Navigation"
        style={{
          width: "100%",
          position: "relative",
          minHeight: 340,
        }}
      >
        {/* Top 170px Lavender Background with 1px bottom border */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 170,
            backgroundColor: "#e3e3ff",
            borderBottom: "1px solid #1d1d1d",
            zIndex: 0,
          }}
        />

        <div
          className="meeko-container"
          style={{
            position: "relative",
            zIndex: 2,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            className="feature-cards-row"
            style={{
              width: "100%",
              maxWidth: 1100,
              display: "grid",
              gridTemplateColumns: "repeat(3, 340px)",
              justifyContent: "space-between",
              gap: 40,
            }}
          >
            {FEATURE_CARDS.map((card, idx) => {
              // Deck-to-Grid interpolation on desktop
              const inv = 1 - fanProgress;
              let tx = 0;
              let rot = 0;
              let zIdx = idx + 1;
              if (isDesktop) {
                if (idx === 0) {
                  tx = 380 * inv;
                  rot = -6 * inv;
                  zIdx = 1;
                } else if (idx === 1) {
                  tx = 0;
                  rot = 2 * inv;
                  zIdx = 2;
                } else if (idx === 2) {
                  tx = -380 * inv;
                  rot = 5 * inv;
                  zIdx = 3;
                }
              }

              const isHash = card.to.startsWith("#");

              return (
                <div
                  key={card.title}
                  className="feature-card-item"
                  style={{
                    width: 340,
                    height: 340,
                    backgroundColor: "#ffffff",
                    border: "1px solid #1d1d1d",
                    borderRadius: 20,
                    padding: "40px 40px 36px 40px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    textAlign: "center",
                    transform: isDesktop
                      ? `translate3d(${tx}px, 0, 0) rotate(${rot}deg)`
                      : "none",
                    zIndex: zIdx,
                    willChange: isDesktop ? "transform" : undefined,
                  }}
                >
                  {/* Top Illustration (92x68) */}
                  <div
                    style={{
                      width: 92,
                      height: 68,
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    <SvgIcon id={card.iconId} width={92} height={68} />
                  </div>

                  {/* Middle Title & Description */}
                  <div style={{ marginTop: 10, marginBottom: 10 }}>
                    <h3
                      className="fvs-500"
                      style={{
                        fontSize: 22,
                        lineHeight: "28.05px",
                        letterSpacing: "-0.44px",
                        color: "#1d1d1d",
                        marginBottom: 8,
                      }}
                    >
                      {card.title}
                    </h3>
                    <p
                      className="fvs-375"
                      style={{
                        fontSize: 18,
                        lineHeight: "27.9px",
                        color: "#1d1d1d",
                        whiteSpace: "pre-line",
                      }}
                    >
                      {card.description}
                    </p>
                  </div>

                  {/* Bottom Arrow Pill Button (52x40) */}
                  {isHash ? (
                    <a
                      href={card.to}
                      aria-label={card.title}
                      style={{
                        width: 52,
                        height: 40,
                        borderRadius: 50,
                        backgroundColor: card.btnBg,
                        border: "1px solid #1d1d1d",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "transform 0.2s ease",
                      }}
                    >
                      <SvgIcon id="svg-1521064654_488" width={17} height={12} />
                    </a>
                  ) : (
                    <Link
                      to={card.to}
                      aria-label={card.title}
                      style={{
                        width: 52,
                        height: 40,
                        borderRadius: 50,
                        backgroundColor: card.btnBg,
                        border: "1px solid #1d1d1d",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "transform 0.2s ease",
                      }}
                    >
                      <SvgIcon id="svg-1521064654_488" width={17} height={12} />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          SELECTED PROJECTS ("My selected works", y=1097)
          ========================================================= */}
      <section
        aria-label="Selected Works"
        className="home1-works-section"
        style={{
          width: "100%",
          backgroundColor: "#ffffff",
          paddingTop: 160,
          paddingBottom: 160,
        }}
      >
        <div className="meeko-container">
          {/* Section Heading (850px centered) */}
          <div
            className="home1-section-header"
            style={{
              maxWidth: 850,
              margin: "0 auto 60px auto",
              textAlign: "center",
            }}
          >
            <h2
              className="fvs-500 section-h2"
              style={{
                fontSize: 50,
                lineHeight: "56.25px",
                letterSpacing: "-2px",
                color: "#1d1d1d",
                marginBottom: 15,
              }}
            >
              My selected works
            </h2>
            <p
              className="fvs-350 section-sub-p"
              style={{
                fontSize: 24,
                lineHeight: "34.8px",
                color: "#1d1d1d",
              }}
            >
              With my keen eye for detail and sharp critical thinking skills, I
              specialize in
              <br className="desktop-only" /> crafting captivating{" "}
              <span className="bold-inline">websites</span>,{" "}
              <span className="bold-inline">products</span>, and{" "}
              <span className="bold-inline">experiences</span>.
            </p>
          </div>

          {/* 4 Sticky Project Cards */}
          <div
            className="home1-projects-list"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 40,
            }}
          >
            {homeProjects.map((proj, idx) => (
              <div
                key={proj.slug}
                className="project-wide-card"
                style={{
                  width: "100%",
                  minHeight: 560,
                  backgroundColor: "#ffffff",
                  border: "1px solid #1d1d1d",
                  borderRadius: 20,
                  padding: 60,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 60,
                  position: "sticky",
                  top: 120 + idx * 10,
                  zIndex: idx + 1,
                }}
              >
                {/* Left Content (360px) */}
                <div
                  className="project-wide-card-left"
                  style={{
                    width: 360,
                    flexShrink: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                  }}
                >
                  <h2
                    className="fvs-500"
                    style={{
                      fontSize: 38,
                      lineHeight: "44.65px",
                      letterSpacing: "-1.14px",
                      color: "#1d1d1d",
                      marginBottom: 15,
                    }}
                  >
                    {proj.title}
                  </h2>

                  <p
                    className="fvs-475"
                    style={{
                      fontSize: 15,
                      lineHeight: "21px",
                      color: "#1d1d1d",
                      textTransform: "uppercase",
                      marginBottom: 25,
                    }}
                  >
                    {proj.categoryUpper}
                  </p>

                  <p
                    className="fvs-375"
                    style={{
                      fontSize: 18,
                      lineHeight: "27.9px",
                      color: "#1d1d1d",
                      marginBottom: 35,
                    }}
                  >
                    {proj.description}
                  </p>

                  <RollingButton
                    label="View Project"
                    to={`/projects/${proj.slug}`}
                    width={142}
                    height={54}
                  />
                </div>

                {/* Right Image (600x440) */}
                <Link
                  to={`/projects/${proj.slug}`}
                  className="project-wide-card-img hover-zoom-wrap"
                  style={{
                    width: 600,
                    height: 440,
                    borderRadius: 20,
                    border: "1px solid #1d1d1d",
                    flexShrink: 0,
                    display: "block",
                  }}
                >
                  <img
                    src={proj.cardImage}
                    alt={proj.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Link>
              </div>
            ))}
          </div>

          {/* Bottom "Are you ready to see more?" + "See All Works" */}
          <div
            style={{
              marginTop: 60,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
            }}
          >
            <p
              className="fvs-350"
              style={{
                fontSize: 26,
                lineHeight: "36.4px",
                color: "#1d1d1d",
              }}
            >
              Are you ready to see more?
            </p>
            <RollingButton
              label="See All Works"
              to="/projects"
              width={150}
              height={54}
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          TESTIMONIALS (y=4153, height: 534px)
          ========================================================= */}
      <section
        aria-label="Testimonials"
        className="home1-testimonials-section"
        style={{
          width: "100%",
          backgroundColor: "#ffffff",
          paddingBottom: 160,
        }}
      >
        <div className="meeko-container">
          <div
            style={{
              maxWidth: 850,
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            {/* Quote Icon (35x25) */}
            <div style={{ width: 35, height: 25, marginBottom: 30 }}>
              <SvgIcon id="svg878622480_1507" width={35} height={25} />
            </div>

            {/* Quote Text (28px/40.6px) */}
            <p
              className="fvs-350 testimonial-quote-text"
              style={{
                fontSize: 28,
                lineHeight: "40.6px",
                color: "#1d1d1d",
                maxWidth: 830,
                marginBottom: 30,
              }}
            >
              {currentQuote.quote}
            </p>

            {/* Author Name & Role */}
            <div style={{ marginBottom: 22 }}>
              <h3
                className="fvs-500"
                style={{
                  fontSize: 20,
                  lineHeight: "26px",
                  letterSpacing: "-0.4px",
                  color: "#1d1d1d",
                  marginBottom: 4,
                }}
              >
                {currentQuote.name}
              </h3>
              <p
                className="fvs-375"
                style={{
                  fontSize: 18,
                  lineHeight: "27.9px",
                  color: "#1d1d1d",
                }}
              >
                {currentQuote.role}
              </p>
            </div>

            {/* 3 Circular Avatars (64px, 80px active, 64px) */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 17,
              }}
            >
              {HOME_TESTIMONIALS.map((t, idx) => {
                const isActive = idx === activeTestimonial;
                const size = isActive ? 80 : 64;
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-label={`View testimonial from ${t.name}`}
                    onClick={() => setActiveTestimonial(idx)}
                    style={{
                      width: size,
                      height: size,
                      borderRadius: "50%",
                      border: "1px solid #1d1d1d",
                      padding: 0,
                      overflow: "hidden",
                      cursor: "pointer",
                      backgroundColor: "transparent",
                      transition: "all 0.25s ease",
                    }}
                  >
                    <img
                      src={t.avatar}
                      alt={t.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          WORKING PROCESS & STATISTICS (y=4688, bg: #e3e3ff)
          ========================================================= */}
      <ProcessAndStats variant="home1" />

      {/* =========================================================
          ABOUT ME & CAPABILITIES (y=6922, bg: #ffffff)
          ========================================================= */}
      <section
        id="about"
        aria-label="About Me and Capabilities"
        className="home1-about-section"
        style={{
          width: "100%",
          backgroundColor: "#ffffff",
          borderTop: "1px solid #1d1d1d",
          paddingTop: 160,
        }}
      >
        <div
          className="meeko-container home1-about-container"
          style={{
            borderBottom: "1px solid #1d1d1d",
            paddingBottom: 160,
          }}
        >
          {/* Top Row: Left Scalloped Portrait (560x560) + Right Content & Skills (560px) */}
          <div
            className="about-split-row"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 80,
              marginBottom: 90,
            }}
          >
            {/* Left Portrait (560x560) */}
            <div
              className="about-portrait-box"
              style={{
                width: 560,
                height: 560,
                position: "relative",
                flexShrink: 0,
              }}
            >
              {/* Patterned Tape at top center (247x62, top: -33px) */}
              <div
                className="about-tape-svg"
                style={{
                  position: "absolute",
                  top: -33,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 247,
                  height: 62,
                  zIndex: 4,
                  pointerEvents: "none",
                }}
              >
                <SvgIcon id="svg-737134162_9175" width={247} height={62} />
              </div>

              {/* Scalloped Masked Image */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  WebkitMaskImage:
                    "url(/assets/images/l4VPMjnVrts1LnZfu9b76lF7Cc.svg)",
                  maskImage:
                    "url(/assets/images/l4VPMjnVrts1LnZfu9b76lF7Cc.svg)",
                  WebkitMaskSize: "cover",
                  maskSize: "cover",
                  WebkitMaskPosition: "center",
                  maskPosition: "center",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                }}
              >
                <img
                  src="/assets/images/4MgLX6wnqVdlws8UZLo3hd8Zo.jpg"
                  alt="Meeko Portrait"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>

              {/* Scalloped 1px SVG Border Overlay */}
              <img
                src="/assets/images/MSKuXw5qR98nhhXXUauWSYxvlOw.svg"
                alt=""
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  pointerEvents: "none",
                  zIndex: 2,
                }}
              />

              {/* Bottom-Left Rotating "I AM AVAILABLE FOR FREELANCE" Badge */}
              <div
                className="about-freelance-badge"
                style={{
                  position: "absolute",
                  left: 28,
                  bottom: 28,
                  zIndex: 4,
                }}
              >
                <FreelanceBadge bg="#e3f2ff" size={130} />
              </div>
            </div>

            {/* Right Bio & 6 Skill Bars (560px) */}
            <div
              className="about-right-col"
              style={{
                width: 560,
                flexShrink: 0,
              }}
            >
              <h2
                className="fvs-500 section-h2"
                style={{
                  fontSize: 50,
                  lineHeight: "56.25px",
                  letterSpacing: "-2px",
                  color: "#1d1d1d",
                  marginBottom: 20,
                }}
              >
                Hey! That’s me.
              </h2>

              <p
                className="fvs-375"
                style={{
                  fontSize: 18,
                  lineHeight: "27.9px",
                  color: "#1d1d1d",
                  marginBottom: 20,
                }}
              >
                I am Meeko, a multidisciplinary designer and blogger based in
                the vibrant city of Los Angeles. With a keen eye for aesthetics
                and a knack for innovative solutions, I thrive in the dynamic
                intersection of design.
              </p>

              <p
                className="fvs-375"
                style={{
                  fontSize: 18,
                  lineHeight: "27.9px",
                  color: "#1d1d1d",
                  marginBottom: 40,
                }}
              >
                My journey in this dynamic and ever-evolving field has been a
                testament to my unwavering passion for meticulously crafting
                meaningful user experiences, leveraging cutting-edge
                technologies, and fearlessly pushing the boundaries of digital
                creativity.
              </p>

              {/* 6 Skill Progress Bars (2 columns × 3 rows) */}
              <div
                ref={skillsRef}
                className="skills-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  columnGap: 40,
                  rowGap: 24,
                }}
              >
                {SKILLS_DATA.map((skill) => (
                  <div key={skill.name}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 8,
                      }}
                    >
                      <span
                        className="fvs-375"
                        style={{
                          fontSize: 18,
                          lineHeight: "27.9px",
                          color: "#1d1d1d",
                        }}
                      >
                        {skill.name}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-urbanist)",
                          fontSize: 18,
                          fontWeight: 400,
                          lineHeight: "27.9px",
                          color: "#1d1d1d",
                        }}
                      >
                        {skill.percent}%
                      </span>
                    </div>

                    {/* Progress Track (height: 10px, 1px border, radius: 10px) */}
                    <div
                      style={{
                        width: "100%",
                        height: 10,
                        backgroundColor: "#ffffff",
                        border: "1px solid #1d1d1d",
                        borderRadius: 10,
                        overflow: "hidden",
                        position: "relative",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: skillsVisible ? `${skill.percent}%` : "0%",
                          backgroundColor: skill.color,
                          borderRight: "1px solid #1d1d1d",
                          transition:
                            "width 0.9s cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Row: "My capabilities" (7 Pills) */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                maxWidth: 800,
                textAlign: "center",
                marginBottom: 50,
              }}
            >
              <h2
                className="fvs-500 section-h2"
                style={{
                  fontSize: 50,
                  lineHeight: "56.25px",
                  letterSpacing: "-2px",
                  color: "#1d1d1d",
                  marginBottom: 15,
                }}
              >
                My capabilities
              </h2>
              <p
                className="fvs-350"
                style={{
                  fontSize: 24,
                  lineHeight: "34.8px",
                  color: "#1d1d1d",
                }}
              >
                The services I offer are meticulously crafted and tailored to
                cater
                <br className="desktop-only" /> specifically to your{" "}
                <span className="bold-inline">unique needs</span> and{" "}
                <span className="bold-inline">requirements</span>.
              </p>
            </div>

            {/* 7 Capability Pills */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "30px 25px",
                maxWidth: 1080,
              }}
            >
              {CAPABILITIES_PILLS.map((cap) => (
                <div
                  key={cap.title}
                  style={{
                    height: 62,
                    padding: "0 25px",
                    backgroundColor: "#ffffff",
                    border: "1px solid #1d1d1d",
                    borderRadius: 30,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <SvgIcon id={cap.iconId} width={24} height={24} />
                  <h3
                    className="fvs-500"
                    style={{
                      fontSize: 22,
                      lineHeight: "28.05px",
                      letterSpacing: "-0.44px",
                      color: "#1d1d1d",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {cap.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          BLOG SECTION ("From the blog", y=8237)
          ========================================================= */}
      <section
        aria-label="From the blog"
        className="home1-blog-section"
        style={{
          width: "100%",
          backgroundColor: "#ffffff",
          paddingTop: 160,
          paddingBottom: 160,
        }}
      >
        <div className="meeko-container">
          <div
            className="home1-section-header"
            style={{
              maxWidth: 750,
              margin: "0 auto 60px auto",
              textAlign: "center",
            }}
          >
            <h2
              className="fvs-500 section-h2"
              style={{
                fontSize: 50,
                lineHeight: "56.25px",
                letterSpacing: "-2px",
                color: "#1d1d1d",
                marginBottom: 15,
              }}
            >
              From the blog
            </h2>
            <p
              className="fvs-350 section-sub-p"
              style={{
                fontSize: 24,
                lineHeight: "34.8px",
                color: "#1d1d1d",
              }}
            >
              Here I share my insights as a freelancer, offering valuable{" "}
              <span className="bold-inline">tips, tricks</span>,
              <br className="desktop-only" /> and{" "}
              <span className="bold-inline">experiences</span> on navigating the
              freelancing landscape.
            </p>
          </div>

          {/* 2 Blog Post Cards (1040px centered, 500x613 each, gap 40px) */}
          <div
            className="blog-two-col-grid"
            style={{
              maxWidth: 1040,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(2, 500px)",
              justifyContent: "space-between",
              gap: 40,
            }}
          >
            {homeBlogs.map((post, idx) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className={`blog-card-item ${idx === 1 ? "blog-card-second" : ""}`}
                style={{
                  width: 500,
                  minHeight: 613,
                  backgroundColor: "#ffffff",
                  border: "1px solid #1d1d1d",
                  borderRadius: 20,
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* Top Image (500x331) */}
                <div
                  className="hover-zoom-wrap blog-card-img"
                  style={{
                    width: "100%",
                    height: 331,
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>

                {/* Bottom Content (borderTop: 1px solid #1d1d1d, padding: 35px) */}
                <div
                  className="blog-card-body"
                  style={{
                    flex: 1,
                    borderTop: "1px solid #1d1d1d",
                    padding: 35,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <h3
                      className="fvs-500"
                      style={{
                        fontSize: 25,
                        lineHeight: "31.25px",
                        letterSpacing: "-0.75px",
                        color: "#1d1d1d",
                        marginBottom: 15,
                      }}
                    >
                      {post.title}
                    </h3>
                    <p
                      className="fvs-375"
                      style={{
                        fontSize: 18,
                        lineHeight: "27.9px",
                        color: "#1d1d1d",
                      }}
                    >
                      {post.excerpt}
                    </p>
                  </div>

                  <div>
                    <div
                      style={{
                        width: "100%",
                        height: 1,
                        backgroundColor: "rgba(29, 29, 29, 0.2)",
                        margin: "25px 0 18px 0",
                      }}
                    />
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 15,
                      }}
                    >
                      <span
                        className="fvs-475"
                        style={{
                          fontSize: 15,
                          lineHeight: "21px",
                          color: "#1d1d1d",
                        }}
                      >
                        {post.date}
                      </span>
                      <span style={{ color: "#1d1d1d", fontSize: 12 }}>•</span>
                      <span
                        className="fvs-475"
                        style={{
                          fontSize: 15,
                          lineHeight: "21px",
                          color: "#1d1d1d",
                        }}
                      >
                        {post.category}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* See All Posts Button */}
          <div
            style={{
              marginTop: 40,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <RollingButton
              label="See All Posts"
              to="/blog"
              width={145}
              height={54}
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          FOOTER
          ========================================================= */}
      <Footer showTopBadge={true} badgeBg="#ffe7a9" />

      <style>{`
        @media (max-width: 1299.98px) {
          .home1-hero-section {
            padding-top: 84px !important;
            padding-bottom: 60px !important;
            min-height: auto !important;
          }
          .home1-mobile-avatar {
            margin-bottom: 52px !important;
          }
          .hero-deco-tl {
            left: calc(50% - 320px) !important;
            top: -10px !important;
            transform: scale(0.82) !important;
            transform-origin: top left !important;
          }
          .hero-deco-bl {
            left: calc(50% - 220px) !important;
            top: 82px !important;
            transform: scale(0.75) !important;
            transform-origin: top left !important;
          }
          .hero-deco-tr {
            right: calc(50% - 210px) !important;
            top: -10px !important;
            transform: scale(0.82) !important;
            transform-origin: top right !important;
          }
          .hero-deco-br {
            right: calc(50% - 310px) !important;
            top: 80px !important;
            transform: scale(0.82) !important;
            transform-origin: top right !important;
          }
          .feature-cards-row {
            grid-template-columns: repeat(2, minmax(50px, 1fr)) !important;
            max-width: 100% !important;
            gap: 30px !important;
          }
          .feature-card-item {
            width: 100% !important;
            height: auto !important;
            min-height: 295px !important;
            padding: 30px 30px 35px !important;
          }
          .feature-card-item:nth-child(3) {
            grid-column: span 2 !important;
          }
          .home1-works-section,
          .home1-blog-section {
            padding-top: 140px !important;
            padding-bottom: 140px !important;
          }
          .home1-testimonials-section,
          .home1-about-container {
            padding-bottom: 140px !important;
          }
          .home1-about-section {
            padding-top: 140px !important;
          }
          .project-wide-card {
            flex-direction: column-reverse !important;
            padding: 0 0 50px 0 !important;
            gap: 40px !important;
            position: relative !important;
            top: 0 !important;
            overflow: hidden !important;
          }
          .project-wide-card-left {
            width: 100% !important;
            padding: 0 40px !important;
          }
          .project-wide-card-img {
            width: 100% !important;
            height: auto !important;
            aspect-ratio: 1.363636 / 1 !important;
            border: none !important;
            border-bottom: 1px solid #1d1d1d !important;
            border-radius: 0 !important;
          }
          .about-split-row {
            flex-direction: column !important;
            gap: 50px !important;
            margin-bottom: 80px !important;
          }
          .about-portrait-box {
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
            aspect-ratio: 1 / 1 !important;
          }
          .about-right-col {
            width: 100% !important;
          }
          .blog-two-col-grid {
            grid-template-columns: 1fr !important;
            max-width: 100% !important;
            gap: 30px !important;
          }
          .blog-card-item {
            width: 100% !important;
            min-height: auto !important;
          }
        }
        @media (max-width: 809.98px) {
          .home1-hero-section {
            padding-top: 80px !important;
            padding-bottom: 50px !important;
          }
          .home1-mobile-avatar {
            margin-bottom: 46px !important;
          }
          .hero-deco-tl {
            left: calc(50% - 174px) !important;
            top: -6px !important;
            transform: scale(0.55) !important;
            transform-origin: top left !important;
          }
          .hero-deco-bl {
            left: calc(50% - 132px) !important;
            top: 66px !important;
            transform: scale(0.56) !important;
            transform-origin: top left !important;
          }
          .hero-deco-tr {
            right: calc(50% - 122px) !important;
            top: -6px !important;
            transform: scale(0.6) !important;
            transform-origin: top right !important;
          }
          .hero-deco-br {
            right: calc(50% - 168px) !important;
            top: 68px !important;
            transform: scale(0.55) !important;
            transform-origin: top right !important;
          }
          .feature-cards-row {
            grid-template-columns: 1fr !important;
          }
          .feature-card-item:nth-child(3) {
            grid-column: auto !important;
          }
          .home1-mobile-h1 {
            font-size: 50px !important;
            line-height: 1.05em !important;
            letter-spacing: -0.05em !important;
          }
          .home1-hero-sub {
            font-size: 22px !important;
            line-height: 1.4em !important;
            margin-top: 30px !important;
          }
          .home1-works-section,
          .home1-blog-section {
            padding-top: 100px !important;
            padding-bottom: 100px !important;
          }
          .home1-testimonials-section,
          .home1-about-container {
            padding-bottom: 100px !important;
          }
          .home1-about-section {
            padding-top: 100px !important;
          }
          .home1-section-header {
            margin-bottom: 40px !important;
          }
          .section-h2 {
            font-size: 34px !important;
            line-height: 1.125em !important;
            letter-spacing: -0.04em !important;
          }
          .section-sub-p {
            font-size: 20px !important;
            line-height: 1.45em !important;
          }
          .home1-projects-list {
            gap: 30px !important;
          }
          .project-wide-card {
            padding: 0 0 30px 0 !important;
            gap: 30px !important;
          }
          .project-wide-card-left {
            padding: 0 30px !important;
          }
          .testimonial-quote-text {
            font-size: 22px !important;
            line-height: 1.45em !important;
          }
          .about-split-row {
            gap: 40px !important;
            margin-bottom: 80px !important;
          }
          .about-tape-svg,
          .about-freelance-badge {
            display: none !important;
          }
          .skills-grid {
            grid-template-columns: 1fr !important;
          }
          .blog-card-second {
            display: none !important;
          }
          .blog-card-img {
            height: 219px !important;
          }
          .blog-card-body {
            padding: 30px !important;
          }
        }
      `}</style>
    </div>
  );
};
