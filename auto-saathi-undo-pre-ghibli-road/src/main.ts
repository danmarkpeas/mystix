import './styles.css';
import { preloadAssets } from './assets';
import { StreetRenderer } from './renderer';
import { buildStreetWorld } from './streetWorld';
import { TrafficSimulation } from './trafficSim';

const CHAPTER_LABELS = [
  'Chapter 1: Priya stands on the street holding her glowing smartphone, requesting an auto-rickshaw from Raju bhaiya.',
  'Chapter 2: Raju bhaiya accepts the ride and drives his green-and-yellow AS 01 auto down the street toward Priya.',
  'Chapter 3: The auto stops at the corner and Priya steps into the passenger seat.',
  'Chapter 4: Priya and Raju bhaiya ride together down the bustling Indian street past tea stalls, kirana stores, and banyan shade.',
  'Chapter 5: They arrive at the marigold-decorated Gandhi Chowk gate, waving happily.',
];

const CHAPTER_TARGETS_T = [0.15, 0.72, 1.16, 2.38, 3.92];
const REDUCED_MOTION_T = [0.15, 0.72, 1.16, 2.38, 3.92];

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function getTargetChapter(t: number): number {
  if (t < 0.4) return 0;
  if (t < 0.96) return 1;
  if (t < 1.36) return 2;
  if (t < 3.44) return 3;
  return 4;
}

async function init(): Promise<void> {
  const loader = document.getElementById('loader')!;
  const loaderPct = document.getElementById('loader-pct')!;
  const canvas = document.getElementById('scene-canvas') as HTMLCanvasElement;
  const ctx = canvas.getContext('2d')!;
  const dots = Array.from(document.querySelectorAll<HTMLButtonElement>('.dot-btn'));

  const phoneBadge = document.getElementById('phone-badge')!;
  const phoneRoutePath = document.getElementById('phone-route-path') as unknown as SVGPathElement;
  const phoneAutoMarker = document.getElementById('phone-auto-marker') as unknown as SVGGElement;
  const phoneEtaPill = document.getElementById('phone-eta-pill')!;
  const phoneRideTitle = document.getElementById('phone-ride-title')!;
  const phoneRideSub = document.getElementById('phone-ride-sub')!;
  const phoneActionBtn = document.getElementById('phone-action-btn')!;
  const ctaRunway = document.getElementById('cta-scroll-runway');
  const ctaSection = document.getElementById('app-cta');
  const ctaPhoneDuo = document.getElementById('cta-phone-duo');
  const duoFoldRig = document.getElementById('duo-fold-rig');
  const ctaReplayBtn = document.getElementById('cta-replay-btn');

  const assets = await preloadAssets((loaded, total) => {
    const pct = Math.round((loaded / total) * 100);
    loaderPct.textContent = `${pct}%`;
  });

  // Ensure webfonts are ready for canvas speech bubbles
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const world = buildStreetWorld();
  const sim = new TrafficSimulation(world);
  const renderer = new StreetRenderer(assets, world);
  const debugMode = new URLSearchParams(window.location.search).get('debug') === '1';

  let vw = window.innerWidth;
  let vh = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const resize = () => {
    vw = window.innerWidth;
    vh = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedQuery.matches;
  reducedQuery.addEventListener('change', (e) => {
    reducedMotion = e.matches;
  });

  let rawT = clamp(window.scrollY / Math.max(1, vh), 0, 4);
  let smoothT = rawT;
  let activeChapter = -1;

  const onScroll = () => {
    rawT = clamp(window.scrollY / Math.max(1, window.innerHeight), 0, 4);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  const scrollToChapter = (idx: number) => {
    const clampedIdx = clamp(idx, 0, 5);
    const targetY =
      clampedIdx === 5 && ctaRunway
        ? ctaRunway.offsetTop
        : CHAPTER_TARGETS_T[clamp(clampedIdx, 0, 4)] * window.innerHeight;
    window.scrollTo({
      top: targetY,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  dots.forEach((btn, idx) => {
    btn.addEventListener('click', () => scrollToChapter(idx));
    btn.addEventListener('keydown', (e) => {
      const maxIdx = dots.length - 1;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        const next = Math.min(maxIdx, idx + 1);
        dots[next].focus();
        scrollToChapter(next);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = Math.max(0, idx - 1);
        dots[prev].focus();
        scrollToChapter(prev);
      } else if (e.key === 'Home') {
        e.preventDefault();
        dots[0].focus();
        scrollToChapter(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        dots[maxIdx].focus();
        scrollToChapter(maxIdx);
      }
    });
  });

  if (ctaReplayBtn) {
    ctaReplayBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  }

  // Trigger staggered cinematic reveal once CTA section enters viewport
  if (ctaSection) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              ctaSection.classList.add('is-revealed');
              io.disconnect();
            }
          }
        },
        { threshold: 0.16 }
      );
      io.observe(ctaSection);
    } else {
      ctaSection.classList.add('is-revealed');
    }

    // Subtle desktop mouse parallax for hero iPhone duo
    ctaSection.addEventListener(
      'pointermove',
      (e) => {
        if (reducedMotion || !ctaPhoneDuo || e.pointerType !== 'mouse') return;
        const rect = ctaSection.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        ctaPhoneDuo.style.setProperty('--px', `${(nx * 14).toFixed(1)}px`);
        ctaPhoneDuo.style.setProperty('--py', `${(ny * 10).toFixed(1)}px`);
      },
      { passive: true }
    );
    ctaSection.addEventListener('pointerleave', () => {
      if (!ctaPhoneDuo) return;
      ctaPhoneDuo.style.setProperty('--px', '0px');
      ctaPhoneDuo.style.setProperty('--py', '0px');
    });
  }

  const updatePhoneApp = (t: number, elapsedSec: number) => {
    // Move auto marker along quadratic Bezier M26 20 Q96 28 152 64 synced to V6 pacing
    let u = 0.15;
    if (t < 0.4) {
      u = reducedMotion ? 0.2 : 0.14 + 0.1 * Math.sin(elapsedSec * 2.4);
    } else if (t < 0.96) {
      const p = clamp((t - 0.4) / 0.56, 0, 1);
      u = 1 - p * p * (3 - 2 * p);
    } else if (t < 1.36) {
      u = 0.02;
    } else {
      const p = clamp((t - 1.36) / 2.08, 0, 1);
      u = p * p * (3 - 2 * p);
    }
    const omt = 1 - u;
    const ax = omt * omt * 26 + 2 * omt * u * 96 + u * u * 152;
    const ay = omt * omt * 20 + 2 * omt * u * 28 + u * u * 64;
    phoneAutoMarker.setAttribute('transform', `translate(${ax.toFixed(1)}, ${ay.toFixed(1)})`);

    if (t < 0.4) {
      phoneBadge.textContent = 'Booking';
      phoneBadge.className = 'phone-badge phone-badge--marigold';
      phoneRoutePath.setAttribute('stroke', '#F2A516');
      phoneRoutePath.setAttribute('stroke-dasharray', '5 5');
      phoneEtaPill.textContent = 'Finding Auto…';
      phoneRideTitle.textContent = 'Auto Rickshaw';
      phoneRideSub.textContent = 'Nearest auto • 2 min';
      phoneActionBtn.textContent = 'Book ₹80';
      phoneActionBtn.className = 'phone-action-btn phone-action-btn--pulse';
    } else if (t < 0.96) {
      phoneBadge.textContent = 'Live';
      phoneBadge.className = 'phone-badge phone-badge--green';
      phoneRoutePath.setAttribute('stroke', '#1FA766');
      phoneRoutePath.removeAttribute('stroke-dasharray');
      phoneEtaPill.textContent = t < 0.7 ? '2 min Away' : '1 min Away';
      phoneRideTitle.textContent = 'Raju Bhaiya • AS 01';
      phoneRideSub.textContent = 'Accepted ✓ Coming';
      phoneActionBtn.textContent = 'Accepted ✓';
      phoneActionBtn.className = 'phone-action-btn phone-action-btn--green';
    } else if (t < 1.36) {
      phoneBadge.textContent = 'Arrived';
      phoneBadge.className = 'phone-badge phone-badge--green';
      phoneRoutePath.setAttribute('stroke', '#1FA766');
      phoneRoutePath.removeAttribute('stroke-dasharray');
      phoneEtaPill.textContent = 'OTP: 4821';
      phoneRideTitle.textContent = 'Auto Pahunch Gaya';
      phoneRideSub.textContent = 'Raju Bhaiya waiting';
      phoneActionBtn.textContent = 'Baithiye';
      phoneActionBtn.className = 'phone-action-btn';
    } else if (t < 3.44) {
      phoneBadge.textContent = 'On Trip';
      phoneBadge.className = 'phone-badge phone-badge--green';
      phoneRoutePath.setAttribute('stroke', '#1FA766');
      phoneRoutePath.removeAttribute('stroke-dasharray');
      phoneEtaPill.textContent = 'On Trip →';
      phoneRideTitle.textContent = 'Gandhi Chowk ki taraf';
      phoneRideSub.textContent = 'Safe & smooth ride';
      phoneActionBtn.textContent = '₹80';
      phoneActionBtn.className = 'phone-action-btn phone-action-btn--green';
    } else {
      phoneBadge.textContent = 'Arrived ✓';
      phoneBadge.className = 'phone-badge phone-badge--green';
      phoneRoutePath.setAttribute('stroke', '#1FA766');
      phoneRoutePath.removeAttribute('stroke-dasharray');
      phoneEtaPill.textContent = 'Manzil aa gayi 🙏';
      phoneRideTitle.textContent = '★★★★★';
      phoneRideSub.textContent = 'Safe, sasta, time pe';
      phoneActionBtn.textContent = 'Shukriya!';
      phoneActionBtn.className = 'phone-action-btn phone-action-btn--green';
    }
  };

  let lastNow = performance.now();
  let avgFrameMs = 16.6;
  let smoothFold = 0;

  const smoothstep01 = (x: number): number => {
    const c = clamp(x, 0, 1);
    return c * c * (3 - 2 * c);
  };

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      lastNow = performance.now();
    }
  });

  const frame = (now: number) => {
    const dtMs = clamp(now - lastNow, 0, 100);
    lastNow = now;
    avgFrameMs = avgFrameMs * 0.92 + dtMs * 0.08;

    if (reducedMotion) {
      const ch = getTargetChapter(rawT);
      smoothT = REDUCED_MOTION_T[ch];
    } else {
      // Smooth responsive damping while preserving exact scroll reversibility
      smoothT += (rawT - smoothT) * 0.22;
      if (Math.abs(rawT - smoothT) < 0.0005) smoothT = rawT;
    }

    const ctaAnchorTop = ctaRunway ? ctaRunway.offsetTop : ctaSection ? ctaSection.offsetTop : Infinity;
    const ctaActive = window.scrollY >= ctaAnchorTop - vh * 0.62;
    document.body.classList.toggle('is-cta-active', ctaActive);

    // Scroll-driven 3D Apple iPhone Duo unfold (0 = closed single screen -> 1 = open duo screen)
    if (duoFoldRig && ctaRunway && ctaSection) {
      let rawFold = 0;
      if (reducedMotion) {
        rawFold = 1;
      } else if (ctaRunway.offsetHeight > vh * 1.15) {
        const span = Math.max(1, ctaRunway.offsetHeight - vh);
        const p = clamp((window.scrollY - ctaRunway.offsetTop) / span, 0, 1);
        rawFold = smoothstep01((p - 0.1) / 0.76);
      } else {
        const rect = ctaSection.getBoundingClientRect();
        rawFold = smoothstep01((vh * 0.55 - rect.top) / Math.max(1, vh * 0.55));
      }

      if (reducedMotion) {
        smoothFold = 1;
      } else {
        smoothFold += (rawFold - smoothFold) * 0.18;
        if (Math.abs(rawFold - smoothFold) < 0.001) smoothFold = rawFold;
      }

      const halfW = duoFoldRig.offsetWidth * 0.5;
      const shiftX = -halfW * 0.5 * (1 - smoothFold);
      const flipDeg = -180 * smoothFold;
      const tiltX = Math.sin(smoothFold * Math.PI) * 5.5;
      const creaseAlpha = Math.sin(smoothFold * Math.PI) * 0.85 + 0.08;

      duoFoldRig.style.setProperty('--shift-x', `${shiftX.toFixed(1)}px`);
      duoFoldRig.style.setProperty('--flip-deg', `${flipDeg.toFixed(2)}deg`);
      duoFoldRig.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      duoFoldRig.style.setProperty('--crease-alpha', creaseAlpha.toFixed(2));
      document.body.dataset.duoFold = smoothFold.toFixed(2);
    }

    const chapter = ctaActive ? 5 : getTargetChapter(smoothT);
    if (chapter !== activeChapter) {
      activeChapter = chapter;
      if (chapter < CHAPTER_LABELS.length) {
        canvas.setAttribute('aria-label', CHAPTER_LABELS[chapter]);
      }
      dots.forEach((d, idx) => {
        if (idx === chapter) d.setAttribute('aria-current', 'true');
        else d.removeAttribute('aria-current');
      });
    }

    sim.advance(dtMs * 0.001, smoothT, document.hidden || reducedMotion);
    renderer.render(ctx, vw, vh, dpr, smoothT, sim.simTime, reducedMotion, sim, debugMode);
    updatePhoneApp(smoothT, sim.simTime);

    const fps = Math.round(1000 / Math.max(1, avgFrameMs));
    document.body.dataset.fps = String(fps);
    document.body.dataset.frameMs = avgFrameMs.toFixed(1);
    document.body.dataset.violations = String(sim.violationCount);
    document.body.dataset.despawns = String(sim.visibleDespawnViolations);
    document.body.dataset.maxPen = sim.maxPenetration.toFixed(2);
    document.body.dataset.cowState = sim.cow.state;

    (window as unknown as Record<string, unknown>).__autoSaathiPerf = {
      avgFrameMs: Number(avgFrameMs.toFixed(2)),
      fps,
      chapter,
      t: Number(smoothT.toFixed(2)),
    };

    requestAnimationFrame(frame);
  };

  requestAnimationFrame(frame);

  // Hide loader cleanly
  loader.classList.add('is-hidden');
}

init().catch((err) => {
  console.error('Auto Saathi failed to initialize:', err);
});
