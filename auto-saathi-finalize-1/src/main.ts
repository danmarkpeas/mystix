import './styles.css';
import { preloadAssets } from './assets';
import { AutoSaathiAudioEngine } from './audio/audioEngine';
import { ComicBubbleManager } from './comicBubbles';
import { computeBlackAutoCorridor, computeHeroCorridor } from './physicsWorld';
import { StreetRenderer } from './renderer';
import { buildStreetWorld } from './streetWorld';
import { TrafficSimulation } from './trafficSim';

const CHAPTER_LABELS = [
  'Scene 1: Deepa books an auto to Gandhi Chowk for ₹80 on the dark RIDEORA app.',
  'Scene 2: A black-and-yellow auto-rickshaw approaches and stops beside Deepa.',
  'Scene 3: The driver asks for ₹40 extra (₹120 total); Deepa rejects and cancels the ride.',
  'Scene 4: Deepa switches to the colorful Auto Saathi app and books for a transparent ₹80 with ₹0 extra.',
  'Scene 5: Raju Bhaiya arrives in the green-and-yellow AS 01 Auto Saathi, confirms ₹0 extra, and Deepa boards.',
  'Scene 6: Deepa and Raju Bhaiya enjoy a happy ride through the Indian town and under the Gandhi Chowk gate.',
  'Scene 7: At Gandhi Chowk, Deepa pays the exact ₹80 fare and waves a warm farewell.',
];

const CHAPTER_TARGETS_T = [0.25, 1.15, 2.05, 3.40, 4.65, 6.20, 10.42];
const REDUCED_MOTION_T = [0.25, 1.15, 2.05, 3.40, 4.65, 6.20, 10.42];

type ArrivalState =
  | 'NONE'
  | 'DESTINATION_REACHED'
  | 'RIDE_COMPLETED'
  | 'PAYMENT_PENDING'
  | 'PAYMENT_PROCESSING'
  | 'PAYMENT_SUCCESS'
  | 'TRIP_RECEIPT'
  | 'DRIVER_RATING'
  | 'THANK_YOU'
  | 'FAREWELL';

type SoundEventName =
  | 'destination_reached'
  | 'ride_completed'
  | 'payment_sheet_opened'
  | 'payment_button_tapped'
  | 'payment_processing_started'
  | 'payment_success'
  | 'receipt_revealed'
  | 'rating_selected'
  | 'rating_completed'
  | 'done_tapped';

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function getTargetChapter(t: number): number {
  if (t < 0.65) return 0;
  if (t < 1.45) return 1;
  if (t < 3.05) return 2;
  if (t < 3.85) return 3;
  if (t < 5.20) return 4;
  if (t < 7.35) return 5;
  return 6;
}

async function init(): Promise<void> {
  const loader = document.getElementById('loader')!;
  const loaderPct = document.getElementById('loader-pct')!;
  const canvas = document.getElementById('scene-canvas') as HTMLCanvasElement;
  const ctx = canvas.getContext('2d')!;
  const dots = Array.from(document.querySelectorAll<HTMLButtonElement>('.dot-btn'));

  const phoneScreen = document.getElementById('phone-screen')!;
  const phoneHomescreen = document.getElementById('phone-homescreen')!;
  const phoneSplash = document.getElementById('phone-splash')!;
  const phoneCancelModal = document.getElementById('phone-cancel-modal')!;
  const cancelConfirmBtn = document.getElementById('cancel-confirm-btn')!;
  const phoneAppName = document.getElementById('phone-app-name')!;
  const phoneGreeting = document.getElementById('phone-greeting')!;
  const phoneFare = document.getElementById('phone-fare')!;
  const phoneBadge = document.getElementById('phone-badge')!;
  const phoneMapBg = document.getElementById('phone-map-bg')!;
  const phoneMapBlocks = document.getElementById('phone-map-blocks')!;
  const phoneMapParks = document.getElementById('phone-map-parks')!;
  const phoneMapRoads = document.getElementById('phone-map-roads')!;
  const phoneMapLbl1 = document.getElementById('phone-map-lbl1')!;
  const phoneMapLbl2 = document.getElementById('phone-map-lbl2')!;
  const phoneRouteGlow = document.getElementById('phone-route-glow') as unknown as SVGPathElement;
  const phoneRoutePath = document.getElementById('phone-route-path') as unknown as SVGPathElement;
  const phoneMarkerBody = document.getElementById('phone-marker-body')!;
  const phoneMarkerRoof = document.getElementById('phone-marker-roof')!;
  const phoneAutoMarker = document.getElementById('phone-auto-marker') as unknown as SVGGElement;
  const phoneEtaPill = document.getElementById('phone-eta-pill')!;
  const phoneFareStrip = document.getElementById('phone-fare-strip')!;
  const phoneStripLeft = document.getElementById('phone-strip-left')!;
  const phoneStripRight = document.getElementById('phone-strip-right')!;
  const phoneRideTitle = document.getElementById('phone-ride-title')!;
  const phoneRideSub = document.getElementById('phone-ride-sub')!;
  const phoneActionBtn = document.getElementById('phone-action-btn')!;
  const phoneDestRing = document.getElementById('phone-dest-ring')!;
  const phoneArrivalFlow = document.getElementById('phone-arrival-flow')!;
  const afPayBtn = document.getElementById('af-pay-btn')!;
  const afDoneBtn = document.getElementById('af-done-btn')!;
  const afRateConfirm = phoneArrivalFlow.querySelector<HTMLElement>('.af-rate-confirm')!;
  const afStars = Array.from(phoneArrivalFlow.querySelectorAll<SVGElement>('.af-star'));
  const comicBubbles = new ComicBubbleManager(document.getElementById('comic-bubbles-layer')!);
  const audio = new AutoSaathiAudioEngine();
  const audioControl = document.getElementById('audio-control')!;
  const audioToggleBtn = document.getElementById('audio-toggle-btn') as HTMLButtonElement;

  const syncAudioControlUi = () => {
    // Always reflect actual playback state: muted with "Tap to enable sound" after refresh,
    // switching to green ON icon only after the user clicks to unmute.
    const playing = audio.canPlayAudio();
    const needsUnlock = !audio.isActivated();
    audioControl.classList.toggle('is-sound-on', playing);
    audioControl.classList.toggle('needs-unlock', needsUnlock);
    audioToggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    audioToggleBtn.setAttribute(
      'aria-label',
      playing ? 'Mute sound' : needsUnlock ? 'Tap to enable sound' : 'Unmute sound'
    );
    audioToggleBtn.setAttribute(
      'title',
      playing ? 'Mute sound' : needsUnlock ? 'Tap to enable sound' : 'Unmute sound'
    );
    document.body.dataset.audioState = playing ? 'on' : needsUnlock ? 'locked' : 'muted';
  };
  audio.setOnStateChange(syncAudioControlUi);
  syncAudioControlUi();

  // Trusted user click handler on speaker button: unlocks on first tap or toggles mute/unmute
  audioToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!audio.isActivated()) {
      audio
        .unlockAudio(smoothT, true)
        .then(() => {
          syncAudioControlUi();
          audio.playUnlockChime();
        })
        .catch(() => {
          syncAudioControlUi();
        });
    } else {
      audio.toggleMute();
      syncAudioControlUi();
    }
  });

  const ctaRunway = document.getElementById('cta-scroll-runway');
  const ctaSection = document.getElementById('app-cta');
  const ctaPhoneDuo = document.getElementById('cta-phone-duo');
  const duoFoldRig = document.getElementById('duo-fold-rig');
  const ctaReplayBtn = document.getElementById('cta-replay-btn');

  const loaderTrack = document.getElementById('loader-track');
  const loaderFill = document.getElementById('loader-fill');
  const loaderAuto = document.getElementById('loader-auto');
  const loaderReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let realProgress = 0;
  let displayProgress = 0;
  let loaderDone = false;
  let loaderRaf = 0;

  const renderLoaderProgress = (p: number, velocity: number, nowMs: number) => {
    const clamped = clamp(p, 0, 1);
    const pct = Math.round(clamped * 100);
    loaderPct.textContent = `${pct}%`;

    if (loaderFill) {
      loaderFill.style.transform = `scaleX(${clamped.toFixed(4)})`;
    }
    if (loaderTrack && loaderAuto) {
      const trackW = loaderTrack.clientWidth || 260;
      const autoW = loaderAuto.clientWidth || 50;
      const maxTravel = Math.max(0, trackW - autoW);
      const xPx = clamped * maxTravel;
      // Realistic wheel rotation strictly proportional to actual pixel distance travelled
      const wheelRadiusPx = Math.max(3, autoW * 0.1);
      const wheelDeg = loaderReducedMotion ? 0 : (xPx / (2 * Math.PI * wheelRadiusPx)) * 360;
      // Extremely subtle suspension micro-movement ONLY while actively travelling
      const moving = !loaderReducedMotion && velocity > 0.0012 && clamped < 0.998;
      const bobY = moving ? Math.sin(nowMs * 0.032) * 0.65 : 0;

      loaderAuto.style.setProperty('--auto-x', `${xPx.toFixed(2)}px`);
      loaderAuto.style.setProperty('--auto-bob', `${bobY.toFixed(2)}px`);
      loaderAuto.style.setProperty('--wheel-deg', `${wheelDeg.toFixed(1)}deg`);
    }
  };

  const tickLoader = (nowMs: number) => {
    if (loaderDone) return;
    const prev = displayProgress;
    if (loaderReducedMotion) {
      displayProgress = realProgress;
    } else {
      const diff = realProgress - displayProgress;
      displayProgress += diff * (realProgress >= 1 ? 0.24 : 0.18);
      if (Math.abs(realProgress - displayProgress) < 0.002) {
        displayProgress = realProgress;
      }
    }
    const velocity = Math.max(0, displayProgress - prev);
    renderLoaderProgress(displayProgress, velocity, nowMs);
    loaderRaf = requestAnimationFrame(tickLoader);
  };
  loaderRaf = requestAnimationFrame(tickLoader);

  const assets = await preloadAssets((loaded, total) => {
    const next = total > 0 ? clamp((loaded / total) * 0.94, 0, 0.94) : 0;
    if (next > realProgress) realProgress = next;
  });

  // Ensure webfonts are ready for canvas speech bubbles
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  realProgress = 1;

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

  let rawT = clamp(window.scrollY / Math.max(1, vh), 0, 10.6);
  let smoothT = rawT;
  let activeChapter = -1;

  const onScroll = () => {
    rawT = clamp(window.scrollY / Math.max(1, window.innerHeight), 0, 10.6);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  const scrollToChapter = (idx: number) => {
    const clampedIdx = clamp(idx, 0, 7);
    const targetY =
      clampedIdx === 7 && ctaRunway
        ? ctaRunway.offsetTop
        : CHAPTER_TARGETS_T[clamp(clampedIdx, 0, 6)] * window.innerHeight;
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

  let lastArrivalState: ArrivalState = 'NONE';
  let lastPayTapped = false;
  let lastDoneTapped = false;
  let ratingEnteredAtMs = 0;
  let ratingSoundCompleted = false;

  const emitSoundEvent = (event: SoundEventName) => {
    document.body.dataset.lastSoundEvent = event;
    window.dispatchEvent(new CustomEvent('autosaathi:sound', { detail: { event } }));
  };

  const getArrivalState = (t: number): ArrivalState => {
    if (t < 7.35) return 'NONE';
    if (t < 7.68) return 'DESTINATION_REACHED';
    if (t < 8.02) return 'RIDE_COMPLETED';
    if (t < 8.46) return 'PAYMENT_PENDING';
    if (t < 8.80) return 'PAYMENT_PROCESSING';
    if (t < 9.45) return 'PAYMENT_SUCCESS';
    if (t < 9.95) return 'DRIVER_RATING';
    if (t < 10.28) return 'THANK_YOU';
    return 'FAREWELL';
  };

  const updatePhoneApp = (t: number, elapsedSec: number, nowMs: number) => {
    // 1. Determine app phase purely from t (100% forward/backward scroll reversible)
    const isRideora = t < 3.10;
    const isHomeScreen = t >= 3.10 && t < 3.22;
    const isSplash = t >= 3.22 && t < 3.42;
    const isCancelConfirm = t >= 2.36 && t < 2.52;
    const isCancelProcessing = t >= 2.52 && t < 2.65;
    const isCancelModalOpen = isCancelConfirm || isCancelProcessing;

    phoneScreen.classList.toggle('phone-screen--rideora', isRideora);
    phoneHomescreen.classList.toggle('is-visible', isHomeScreen);
    phoneHomescreen.setAttribute('aria-hidden', isHomeScreen ? 'false' : 'true');

    phoneSplash.classList.toggle('is-visible', isSplash);
    phoneSplash.setAttribute('aria-hidden', isSplash ? 'false' : 'true');

    phoneCancelModal.classList.toggle('is-visible', isCancelModalOpen);
    phoneCancelModal.classList.toggle('is-processing', isCancelProcessing);
    phoneCancelModal.setAttribute('aria-hidden', isCancelModalOpen ? 'false' : 'true');
    cancelConfirmBtn.classList.toggle('cancel-btn--tapped', t >= 2.45 && t < 2.52);

    // 2. Apply realistic Dark Navigation Map (RIDEORA) vs Bright Daylight Map (Auto Saathi)
    if (isRideora) {
      phoneAppName.textContent = 'RIDEORA';
      phoneMapBg.setAttribute('fill', '#14161A');
      phoneMapBlocks.setAttribute('fill', '#1D2129');
      phoneMapParks.setAttribute('fill', '#192920');
      phoneMapRoads.setAttribute('stroke', '#282E3A');
      phoneMapLbl1.setAttribute('fill', '#6F7889');
      phoneMapLbl2.setAttribute('fill', '#9AA3B5');
      phoneMarkerBody.setAttribute('fill', '#1C1C1E');
      phoneMarkerBody.setAttribute('stroke', '#F2C94C');
      phoneMarkerRoof.setAttribute('fill', '#F2C94C');
    } else {
      phoneAppName.textContent = 'Auto Saathi';
      phoneMapBg.setAttribute('fill', '#F5F3EE');
      phoneMapBlocks.setAttribute('fill', '#E9E4D8');
      phoneMapParks.setAttribute('fill', '#D7EED3');
      phoneMapRoads.setAttribute('stroke', '#FFFFFF');
      phoneMapLbl1.setAttribute('fill', '#7A6858');
      phoneMapLbl2.setAttribute('fill', '#3A1D12');
      phoneMarkerBody.setAttribute('fill', '#1FA766');
      phoneMarkerBody.setAttribute('stroke', '#3A1D12');
      phoneMarkerRoof.setAttribute('fill', '#F2A516');
    }

    // 3. Switch live map route between SHORT nearby pickup approach vs LONG destination route to Gandhi Chowk
    // Pickup route (short nearby approach from right-side waiting spot -> Deepa at (34, 106)):
    const PICKUP_ROUTE_D = 'M96 96 Q68 106 34 106';
    // Destination route (much longer multi-turn route in a different direction -> Gandhi Chowk at (188, 24)):
    const DEST_ROUTE_D = 'M34 106 L56 82 Q78 60 116 54 L156 40 Q174 33 188 24';

    const isPickupPhase = (t < 1.45) || (t >= 3.10 && t < 4.46);
    const activeRouteD = isPickupPhase ? PICKUP_ROUTE_D : DEST_ROUTE_D;
    if (phoneRoutePath.getAttribute('d') !== activeRouteD) {
      phoneRoutePath.setAttribute('d', activeRouteD);
      phoneRouteGlow.setAttribute('d', activeRouteD);
    }

    // Move & steer small auto-rickshaw icon along exact active SVG route
    let u = 0.02;
    let markerVisible = true;
    if (t < 0.65) {
      // Black auto waiting nearby at start of short pickup route
      u = reducedMotion ? 0.04 : 0.04 + 0.04 * Math.sin(elapsedSec * 2.2);
    } else if (t < 1.45) {
      // Black auto glides along short nearby pickup route -> Deepa (u: 0.04 -> 0.96)
      const p = clamp((t - 0.65) / 0.80, 0, 1);
      u = 0.04 + p * p * (3 - 2 * p) * 0.92;
    } else if (t < 2.65) {
      // Black auto stopped at Deepa's pickup pin; map now shows long destination route ahead
      u = 0.02;
    } else if (t < 3.10) {
      markerVisible = false;
    } else if (t < 3.90) {
      // Green auto waiting nearby at start of short pickup route
      u = reducedMotion ? 0.04 : 0.04 + 0.04 * Math.sin(elapsedSec * 2.2);
    } else if (t < 4.46) {
      // Green auto glides along short nearby pickup route -> Deepa (u: 0.04 -> 0.96)
      const p = clamp((t - 3.90) / 0.56, 0, 1);
      u = 0.04 + p * p * (3 - 2 * p) * 0.92;
    } else if (t < 5.20) {
      // Green auto arrived at Deepa; map now switches direction to long Gandhi Chowk destination route
      u = 0.02;
    } else {
      // Ongoing trip along the much longer destination route -> Gandhi Chowk (u: 0.02 -> 0.98)
      const p = clamp((t - 5.20) / 2.15, 0, 1);
      u = 0.02 + p * p * (3 - 2 * p) * 0.96;
    }

    const totalLen = phoneRoutePath.getTotalLength();
    const pt = phoneRoutePath.getPointAtLength(clamp(u, 0, 1) * totalLen);
    const ptAhead = phoneRoutePath.getPointAtLength(clamp(u + 0.04, 0, 1) * totalLen);
    const angleDeg = (Math.atan2(ptAhead.y - pt.y, ptAhead.x - pt.x) * 180) / Math.PI;
    phoneAutoMarker.setAttribute(
      'transform',
      `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${angleDeg.toFixed(1)})`
    );
    phoneAutoMarker.style.opacity = markerVisible ? '1' : '0';

    // 4. Product UI states (always greeting & referencing Deepa)
    phoneGreeting.textContent = 'Hi Deepa';
    phoneFare.textContent = '₹80';
    phoneFareStrip.className = 'phone-fare-strip';
    phoneRouteGlow.style.opacity = '1';
    phoneRoutePath.style.opacity = '1';

    if (t < 0.45) {
      phoneBadge.textContent = 'Searching';
      phoneBadge.className = 'phone-badge phone-badge--dark';
      phoneRoutePath.setAttribute('stroke', '#4C8DFF');
      phoneRoutePath.setAttribute('stroke-dasharray', '5 5');
      phoneRouteGlow.setAttribute('stroke', 'rgba(76, 141, 255, 0.28)');
      phoneEtaPill.textContent = 'Searching for driver…';
      phoneStripLeft.textContent = 'Current loc → Gandhi Chowk';
      phoneStripRight.textContent = 'Est. ₹80';
      phoneRideTitle.textContent = 'Auto-rickshaw';
      phoneRideSub.textContent = 'Ride for Deepa • ₹80';
      phoneActionBtn.textContent = 'Book Auto';
      phoneActionBtn.className = 'phone-action-btn';
    } else if (t < 1.45) {
      phoneBadge.textContent = 'Accepted';
      phoneBadge.className = 'phone-badge phone-badge--dark';
      phoneRoutePath.setAttribute('stroke', '#4C8DFF');
      phoneRoutePath.removeAttribute('stroke-dasharray');
      phoneRouteGlow.setAttribute('stroke', 'rgba(76, 141, 255, 0.34)');
      phoneEtaPill.textContent = t < 1.05 ? 'Driver accepted • 2 min' : 'Arriving in 1 min';
      phoneStripLeft.textContent = 'Deepa is waiting • Gandhi Chowk';
      phoneStripRight.textContent = '₹80';
      phoneRideTitle.textContent = 'Auto • DL 1R 4421';
      phoneRideSub.textContent = 'Driver on the way';
      phoneActionBtn.textContent = 'Live';
      phoneActionBtn.className = 'phone-action-btn';
    } else if (t < 2.65) {
      phoneBadge.textContent = 'Extra +₹40';
      phoneBadge.className = 'phone-badge phone-badge--red';
      phoneRoutePath.setAttribute('stroke', '#FF5A5F');
      phoneRoutePath.removeAttribute('stroke-dasharray');
      phoneRouteGlow.setAttribute('stroke', 'rgba(255, 90, 95, 0.25)');
      phoneEtaPill.textContent = 'Auto arrived • Extra asked';
      phoneFare.textContent = '₹120?';
      phoneFareStrip.className = 'phone-fare-strip phone-fare-strip--warning';
      phoneStripLeft.textContent = 'Booked ₹80 • Extra +₹40';
      phoneStripRight.textContent = 'Total ₹120';
      phoneRideTitle.textContent = 'Driver asked extra';
      phoneRideSub.textContent = 'App fare was ₹80';
      phoneActionBtn.textContent = 'Cancel Ride';
      phoneActionBtn.className = 'phone-action-btn phone-action-btn--cancel';
    } else if (t < 3.10) {
      phoneBadge.textContent = 'Cancelled';
      phoneBadge.className = 'phone-badge phone-badge--red';
      phoneRoutePath.setAttribute('stroke', '#FF5A5F');
      phoneRoutePath.setAttribute('stroke-dasharray', '4 4');
      phoneRoutePath.style.opacity = '0.25';
      phoneRouteGlow.style.opacity = '0.1';
      phoneEtaPill.textContent = 'Ride cancelled';
      phoneFare.textContent = '₹0';
      phoneFareStrip.className = 'phone-fare-strip phone-fare-strip--warning';
      phoneStripLeft.textContent = 'Ride cancelled by Deepa';
      phoneStripRight.textContent = '₹0 fee';
      phoneRideTitle.textContent = 'Booking closed';
      phoneRideSub.textContent = 'No cancellation charge';
      phoneActionBtn.textContent = 'Closed';
      phoneActionBtn.className = 'phone-action-btn';
    } else if (t < 3.68) {
      phoneBadge.textContent = 'Booking';
      phoneBadge.className = 'phone-badge phone-badge--marigold';
      phoneRoutePath.setAttribute('stroke', '#2D7FF9');
      phoneRoutePath.setAttribute('stroke-dasharray', '5 5');
      phoneRouteGlow.setAttribute('stroke', 'rgba(45, 127, 249, 0.24)');
      phoneEtaPill.textContent = 'Finding Auto Saathi…';
      phoneFareStrip.className = 'phone-fare-strip';
      phoneStripLeft.textContent = 'Current loc → Gandhi Chowk';
      phoneStripRight.textContent = '₹80';
      phoneRideTitle.textContent = 'Auto Saathi';
      phoneRideSub.textContent = 'Ride for Deepa • ₹80';
      phoneActionBtn.textContent = 'Book Auto';
      phoneActionBtn.className = 'phone-action-btn phone-action-btn--pulse';
    } else if (t < 4.46) {
      phoneBadge.textContent = 'Confirmed';
      phoneBadge.className = 'phone-badge phone-badge--green';
      phoneRoutePath.setAttribute('stroke', '#2D7FF9');
      phoneRoutePath.removeAttribute('stroke-dasharray');
      phoneRouteGlow.setAttribute('stroke', 'rgba(45, 127, 249, 0.30)');
      phoneEtaPill.textContent = t < 4.15 ? 'Arriving in 2 min' : 'Arriving in 1 min';
      phoneFareStrip.className = 'phone-fare-strip phone-fare-strip--confirmed';
      phoneStripLeft.textContent = 'Deepa, auto is on the way';
      phoneStripRight.textContent = '₹80';
      phoneRideTitle.textContent = 'Raju Bhaiya • AS 01';
      phoneRideSub.textContent = '★ 4.9 • Auto-rickshaw';
      phoneActionBtn.textContent = 'Live ✓';
      phoneActionBtn.className = 'phone-action-btn phone-action-btn--green';
    } else if (t < 5.20) {
      phoneBadge.textContent = 'Arrived ✓';
      phoneBadge.className = 'phone-badge phone-badge--green';
      phoneRoutePath.setAttribute('stroke', '#2D7FF9');
      phoneRoutePath.removeAttribute('stroke-dasharray');
      phoneRouteGlow.setAttribute('stroke', 'rgba(45, 127, 249, 0.30)');
      phoneEtaPill.textContent = 'Deepa, your auto is here';
      phoneFareStrip.className = 'phone-fare-strip phone-fare-strip--confirmed';
      phoneStripLeft.textContent = 'Trip fare • Gandhi Chowk';
      phoneStripRight.textContent = '₹80';
      phoneRideTitle.textContent = 'Raju Bhaiya • AS 01';
      phoneRideSub.textContent = 'OTP 4821 • Auto-rickshaw';
      phoneActionBtn.textContent = 'Baithiye ✓';
      phoneActionBtn.className = 'phone-action-btn phone-action-btn--green';
    } else if (t < 7.35) {
      phoneBadge.textContent = 'On Trip';
      phoneBadge.className = 'phone-badge phone-badge--green';
      phoneRoutePath.setAttribute('stroke', '#2D7FF9');
      phoneRoutePath.removeAttribute('stroke-dasharray');
      phoneRouteGlow.setAttribute('stroke', 'rgba(45, 127, 249, 0.32)');
      const minsLeft = Math.max(1, Math.ceil((1 - clamp((t - 5.20) / 2.15, 0, 1)) * 5));
      phoneEtaPill.textContent = `On Trip • ${minsLeft} min to Gandhi Chowk`;
      phoneFareStrip.className = 'phone-fare-strip phone-fare-strip--confirmed';
      phoneStripLeft.textContent = 'Heading to Gandhi Chowk';
      phoneStripRight.textContent = '₹80';
      phoneRideTitle.textContent = 'Raju Bhaiya • AS 01';
      phoneRideSub.textContent = 'Auto-rickshaw • Safe ride';
      phoneActionBtn.textContent = '₹80';
      phoneActionBtn.className = 'phone-action-btn phone-action-btn--green';
    } else {
      // Base completed map behind Screens 01–08 (always synced to Gandhi Chowk arrival)
      phoneBadge.textContent = t >= 8.80 ? 'Paid ✓' : 'Arrived';
      phoneBadge.className = 'phone-badge phone-badge--green';
      phoneRoutePath.setAttribute('stroke', '#1FA766');
      phoneRoutePath.removeAttribute('stroke-dasharray');
      phoneRouteGlow.setAttribute('stroke', 'rgba(31, 167, 102, 0.28)');
      phoneEtaPill.textContent = "You've arrived! • Gandhi Chowk";
      phoneFareStrip.className = 'phone-fare-strip phone-fare-strip--confirmed';
      phoneStripLeft.textContent = 'Gandhi Chowk • Trip fare';
      phoneStripRight.textContent = '₹80';
      phoneRideTitle.textContent = 'Raju Bhaiya';
      phoneRideSub.textContent = 'Auto-rickshaw • Trip fare ₹80';
      phoneActionBtn.textContent = t >= 8.80 ? 'Paid ₹80' : '₹80';
      phoneActionBtn.className = 'phone-action-btn phone-action-btn--green';
    }

    // 5. Scroll-driven 9-state Arrival, Payment, Receipt, Rating & Thank-You Flow (t >= 7.35)
    const arrivalState = getArrivalState(t);
    phoneDestRing.classList.toggle('is-active', arrivalState === 'DESTINATION_REACHED' || arrivalState === 'RIDE_COMPLETED');

    const overlayPhase =
      arrivalState === 'NONE' || arrivalState === 'DESTINATION_REACHED'
        ? 'none'
        : arrivalState === 'FAREWELL'
        ? 'THANK_YOU'
        : arrivalState;
    phoneArrivalFlow.dataset.phase = overlayPhase;
    phoneArrivalFlow.setAttribute('aria-hidden', overlayPhase === 'none' ? 'true' : 'false');

    // Emit named sound events strictly on state transitions (never repeats while stopped)
    if (arrivalState !== lastArrivalState) {
      lastArrivalState = arrivalState;
      if (arrivalState === 'DESTINATION_REACHED') emitSoundEvent('destination_reached');
      else if (arrivalState === 'RIDE_COMPLETED') emitSoundEvent('ride_completed');
      else if (arrivalState === 'PAYMENT_PENDING') emitSoundEvent('payment_sheet_opened');
      else if (arrivalState === 'PAYMENT_PROCESSING') emitSoundEvent('payment_processing_started');
      else if (arrivalState === 'PAYMENT_SUCCESS') emitSoundEvent('payment_success');
      else if (arrivalState === 'TRIP_RECEIPT') emitSoundEvent('receipt_revealed');
      else if (arrivalState === 'DRIVER_RATING') {
        ratingEnteredAtMs = nowMs;
        ratingSoundCompleted = false;
        emitSoundEvent('rating_selected');
      }
    }

    // Simulated Deepa tap on Pay ₹80 (t in [8.34, 8.46))
    const payTapped = arrivalState === 'PAYMENT_PENDING' && t >= 8.34;
    afPayBtn.classList.toggle('is-tapped', payTapped);
    if (payTapped && !lastPayTapped) emitSoundEvent('payment_button_tapped');
    lastPayTapped = payTapped;

    // Sequential 5-star fill during DRIVER_RATING (85ms stagger once entered, reset on exit)
    if (arrivalState === 'DRIVER_RATING') {
      const elapsedRatingMs = Math.max(0, nowMs - ratingEnteredAtMs);
      const filledCount = reducedMotion
        ? 5
        : Math.min(5, Math.floor((elapsedRatingMs - 100) / 85) + 1);
      afStars.forEach((star, idx) => {
        star.classList.toggle('is-filled', idx < filledCount);
      });
      const allFilled = filledCount >= 5;
      afRateConfirm.classList.toggle('is-visible', allFilled);
      if (allFilled && !ratingSoundCompleted) {
        ratingSoundCompleted = true;
        emitSoundEvent('rating_completed');
      }
    } else {
      afStars.forEach((star) => star.classList.remove('is-filled'));
      afRateConfirm.classList.remove('is-visible');
    }

    // Simulated Deepa tap on Done (t in [9.85, 9.95))
    const doneTapped = arrivalState === 'DRIVER_RATING' && t >= 9.85;
    afDoneBtn.classList.toggle('is-tapped', doneTapped);
    if (doneTapped && !lastDoneTapped) emitSoundEvent('done_tapped');
    lastDoneTapped = doneTapped;

    document.body.dataset.arrivalState = arrivalState;
    document.body.dataset.storyApp = isHomeScreen
      ? 'homescreen'
      : isSplash
      ? 'splash'
      : isCancelModalOpen
      ? 'cancel-modal'
      : isRideora
      ? 'rideora'
      : 'autosaathi';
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
    const ctaActive = window.scrollY >= ctaAnchorTop - vh * 0.75;
    document.body.classList.toggle('is-cta-active', ctaActive);

    // Scroll-driven 3D Foldable Apple iPhone Duo unfold (Stage 1 Closed -> Stage 2 V-Fold -> Stage 3 Wide Duo)
    if (duoFoldRig && ctaRunway && ctaSection) {
      let rawFold = 0;
      if (reducedMotion) {
        rawFold = 1;
      } else if (vw > 1080 && ctaRunway.offsetHeight > vh * 1.15) {
        const span = Math.max(1, ctaRunway.offsetHeight - vh);
        const p = clamp((window.scrollY - ctaRunway.offsetTop) / span, 0, 1);
        rawFold = smoothstep01((p + 0.06) / 0.64);
      } else {
        // Mobile / tablet (non-sticky CTA): unfold right as the iPhone Duo enters and centers in the viewport!
        const phoneRect = (ctaPhoneDuo ?? ctaSection).getBoundingClientRect();
        rawFold = smoothstep01((vh * 0.92 - phoneRect.top) / Math.max(1, vh * 0.54));
      }

      if (reducedMotion) {
        smoothFold = 1;
      } else {
        smoothFold += (rawFold - smoothFold) * 0.14;
        if (Math.abs(rawFold - smoothFold) < 0.0008) smoothFold = rawFold;
      }

      const halfW = duoFoldRig.offsetWidth * 0.5;
      const shiftX = -halfW * 0.5 * (1 - smoothFold);
      const flipDeg = -180 * smoothFold;
      const midArc = Math.sin(smoothFold * Math.PI);
      const tiltX = midArc * 6.5 + (1 - smoothFold) * 1.5;
      const tiltY = midArc * 4.2 - (1 - smoothFold) * 3.5;
      const creaseAlpha = midArc * 0.88 + 0.07;
      const glintAlpha = midArc * 0.78 + 0.08;
      const floorScale = 0.58 + smoothFold * 0.42;

      duoFoldRig.style.setProperty('--shift-x', `${shiftX.toFixed(1)}px`);
      duoFoldRig.style.setProperty('--flip-deg', `${flipDeg.toFixed(2)}deg`);
      duoFoldRig.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      duoFoldRig.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
      duoFoldRig.style.setProperty('--crease-alpha', creaseAlpha.toFixed(2));
      duoFoldRig.style.setProperty('--glint-alpha', glintAlpha.toFixed(2));
      ctaPhoneDuo?.style.setProperty('--floor-scale', floorScale.toFixed(3));
      document.body.dataset.duoFold = smoothFold.toFixed(2);
    }

    const chapter = ctaActive ? 7 : getTargetChapter(smoothT);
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
    const activeDialogues = ctaActive
      ? []
      : renderer.getActiveDialogues(vw, vh, smoothT, sim.simTime, reducedMotion);
    comicBubbles.update(activeDialogues, vw, vh, now, reducedMotion);
    updatePhoneApp(smoothT, sim.simTime, now);

    const blackState = computeBlackAutoCorridor(smoothT);
    const greenState = computeHeroCorridor(smoothT);
    audio.update(
      {
        t: smoothT,
        cameraZ: greenState.cameraZ,
        ctaActive,
        duoFold: smoothFold,
        blackAutoX: blackState.autoX,
        blackAutoZ: blackState.autoZ,
        blackAutoActive: blackState.active,
        blackAutoMoving: blackState.moving,
        blackAutoState: blackState.state,
        greenAutoX: greenState.autoX,
        greenAutoZ: greenState.autoZ,
        greenAutoActive: greenState.active,
        greenAutoMoving: greenState.moving,
        greenAutoState: greenState.state,
        activeDialogueIds: activeDialogues.map((d) => d.id),
        arrivalState: getArrivalState(smoothT),
        reducedMotion,
      },
      now
    );

    (window as unknown as Record<string, unknown>).__autoSaathiAudio = audio.getDebugSnapshot();

    const fps = Math.round(1000 / Math.max(1, avgFrameMs));
    document.body.dataset.fps = String(fps);
    document.body.dataset.frameMs = avgFrameMs.toFixed(1);
    document.body.dataset.violations = String(sim.violationCount);
    document.body.dataset.despawns = String(sim.visibleDespawnViolations);
    document.body.dataset.maxPen = sim.maxPenetration.toFixed(2);
    document.body.dataset.cowState = sim.cow.state;
    document.body.dataset.blackAutoState = blackState.state;
    document.body.dataset.greenAutoState = greenState.state;

    (window as unknown as Record<string, unknown>).__autoSaathiPerf = {
      avgFrameMs: Number(avgFrameMs.toFixed(2)),
      fps,
      chapter,
      t: Number(smoothT.toFixed(2)),
    };

    requestAnimationFrame(frame);
  };

  requestAnimationFrame(frame);

  // Smoothly finish progress bar at 100%, hold 200ms, fade bar/auto/pct, then fade & scale logo
  const finishLoader = async () => {
    const waitStart = performance.now();
    while (displayProgress < 0.996 && performance.now() - waitStart < 420) {
      await new Promise((r) => window.setTimeout(r, 16));
    }
    loaderDone = true;
    cancelAnimationFrame(loaderRaf);
    renderLoaderProgress(1, 0, performance.now());

    await new Promise((r) => window.setTimeout(r, loaderReducedMotion ? 40 : 200));
    loader.classList.add('is-completing');
    await new Promise((r) => window.setTimeout(r, loaderReducedMotion ? 40 : 220));
    loader.classList.add('is-hidden');
  };
  void finishLoader();
}

init().catch((err) => {
  console.error('Auto Saathi failed to initialize:', err);
});
