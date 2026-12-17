import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Maximize2, Minimize2, X } from 'lucide-react';

import logoFull from '../assets/logo_full.png';
import heroMystrioImg from '../assets/hero_mystrio.jpg';
import heroGroomerImg from '../assets/hero_groomer.jpg';
import heroBrokerhubImg from '../assets/hero_brokerhub.jpg';
import foodshareImg from '../assets/foodshare_preview.jpg';
import missionImg from '../assets/mission_team.jpg';

const SCENE_DURATION = 4.5;

const VIDEOS = {
  tech: 'https://videos.pexels.com/video-files/34160292/14482687_2560_1440_25fps.mp4',
  groomer: 'https://videos.pexels.com/video-files/7697073/7697073-hd_1920_1080_30fps.mp4',
  brokerhub: 'https://videos.pexels.com/video-files/7855155/7855155-uhd_2560_1440_25fps.mp4',
  foodshare: 'https://videos.pexels.com/video-files/6950128/6950128-uhd_2560_1440_25fps.mp4',
  office: 'https://videos.pexels.com/video-files/6805173/6805173-uhd_2732_1440_25fps.mp4',
};

const SCENES = [
  {
    id: 'company',
    eyebrow: 'INTRODUCING',
    title: 'MYSTRIO TECHNOLOGIES',
    line: 'Building modern digital solutions with AI, software, and purposeful design.',
    video: VIDEOS.office,
    poster: missionImg,
    showLogo: true,
  },
  {
    id: 'groomer',
    eyebrow: 'PRODUCT · 01',
    title: 'GROOMER',
    line: 'AI-powered grooming discovery and smart salon booking.',
    video: VIDEOS.groomer,
    poster: heroGroomerImg,
    showLogo: false,
  },
  {
    id: 'brokerhub',
    eyebrow: 'PRODUCT · 02',
    title: 'BROKER HUB',
    line: 'Multi-seller e-commerce connecting sellers, customers, and delivery partners.',
    video: VIDEOS.brokerhub,
    poster: heroBrokerhubImg,
    showLogo: false,
  },
  {
    id: 'foodshare-remix',
    eyebrow: 'PRODUCT · 03 & 04',
    title: 'FOODSHARE & REMIX',
    line: 'Reducing food waste through community sharing and modern media streaming.',
    video: VIDEOS.foodshare,
    poster: foodshareImg,
    showLogo: false,
  },
  {
    id: 'outro',
    eyebrow: 'TRIVANDRUM · CHENNAI · NAGERCOIL',
    title: 'MYSTRIO',
    line: 'Simple. Scalable. Engineered for real-world impact.',
    video: VIDEOS.tech,
    poster: heroMystrioImg,
    showLogo: true,
  },
];

const TOTAL_DURATION = SCENES.length * SCENE_DURATION;

const SceneVideoLayer = ({ videoSrc, poster, playing }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (playing) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [playing, videoSrc]);

  return (
    <video
      ref={videoRef}
      key={videoSrc}
      src={videoSrc}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
      }}
    />
  );
};

const MinimalSceneOverlay = ({ scene, large = false }) => (
  <div
    style={{
      position: 'relative',
      zIndex: 3,
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: large ? '48px 56px' : '40px 32px',
      color: '#ffffff',
    }}
  >
    {scene.showLogo && (
      <motion.img
        src={logoFull}
        alt="MYSTRIO"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        style={{
          height: large ? '46px' : '36px',
          width: 'auto',
          marginBottom: '18px',
          objectFit: 'contain',
        }}
      />
    )}

    <motion.span
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      style={{
        fontSize: large ? '12px' : '11px',
        fontWeight: 600,
        letterSpacing: '3px',
        textTransform: 'uppercase',
        color: 'rgba(255, 255, 255, 0.78)',
        marginBottom: '10px',
      }}
    >
      {scene.eyebrow}
    </motion.span>

    <motion.h3
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.18 }}
      style={{
        fontFamily: 'var(--font-serif)',
        fontSize: large ? 'clamp(32px, 4.5vw, 54px)' : 'clamp(26px, 3vw, 40px)',
        fontWeight: 700,
        color: '#ffffff',
        lineHeight: 1.15,
        marginBottom: '14px',
      }}
    >
      {scene.title}
    </motion.h3>

    <motion.div
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.45, delay: 0.25 }}
      style={{
        width: '44px',
        height: '2px',
        backgroundColor: 'var(--uon-coral)',
        marginBottom: '14px',
      }}
    />

    <motion.p
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      style={{
        maxWidth: large ? '560px' : '420px',
        fontSize: large ? '16px' : '14px',
        fontWeight: 300,
        lineHeight: '25px',
        color: 'rgba(255, 255, 255, 0.88)',
        margin: 0,
      }}
    >
      {scene.line}
    </motion.p>
  </div>
);

export const InlineMystrioReel = ({ onExpand }) => {
  const [playing, setPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let rafId;

    const tick = (now) => {
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.2));
      last = now;
      setCurrentTime((prev) => (prev + dt) % TOTAL_DURATION);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

  const safeTime = Math.max(0, currentTime % TOTAL_DURATION);
  const sceneIdx = Math.max(0, Math.min(Math.floor(safeTime / SCENE_DURATION), SCENES.length - 1));
  const activeScene = SCENES[sceneIdx] || SCENES[0];
  const progressPct = (safeTime / TOTAL_DURATION) * 100;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '520px',
        overflow: 'hidden',
        backgroundColor: '#0f172a',
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeScene.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeInOut' }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <SceneVideoLayer
            videoSrc={activeScene.video}
            poster={activeScene.poster}
            playing={playing}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(15,23,42,0.58) 0%, rgba(15,23,42,0.7) 50%, rgba(15,23,42,0.82) 100%)',
            }}
          />
          <MinimalSceneOverlay scene={activeScene} />
        </motion.div>
      </AnimatePresence>

      {/* Subtle Minimal Controls (Bottom Right) */}
      <div
        style={{
          position: 'absolute',
          right: '18px',
          bottom: '18px',
          zIndex: 8,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause video' : 'Play video'}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: 'rgba(15, 23, 42, 0.58)',
            border: '1px solid rgba(255,255,255,0.22)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          {playing ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}
        </button>

        {onExpand && (
          <button
            type="button"
            onClick={onExpand}
            aria-label="Watch fullscreen"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'rgba(15, 23, 42, 0.58)',
              border: '1px solid rgba(255,255,255,0.22)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <Maximize2 size={14} />
          </button>
        )}
      </div>

      {/* Hairline Progress Bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '3px',
          backgroundColor: 'rgba(255,255,255,0.16)',
          zIndex: 8,
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: '100%',
            backgroundColor: 'var(--uon-coral)',
          }}
        />
      </div>
    </div>
  );
};

export const MystrioReelPlayer = ({ onClose }) => {
  const [playing, setPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let rafId;

    const tick = (now) => {
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.2));
      last = now;
      setCurrentTime((prev) => (prev + dt) % TOTAL_DURATION);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // ignore fullscreen errors
    }
  };

  const safeTime = Math.max(0, currentTime % TOTAL_DURATION);
  const sceneIdx = Math.max(0, Math.min(Math.floor(safeTime / SCENE_DURATION), SCENES.length - 1));
  const activeScene = SCENES[sceneIdx] || SCENES[0];
  const progressPct = (safeTime / TOTAL_DURATION) * 100;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2600,
        backgroundColor: 'rgba(15, 23, 42, 0.92)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
      onClick={onClose}
    >
      <div
        ref={containerRef}
        style={{
          width: '100%',
          maxWidth: '940px',
          backgroundColor: '#0f172a',
          boxShadow: '0 28px 80px rgba(0, 0, 0, 0.65)',
          overflow: 'hidden',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            zIndex: 10,
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        <div
          onClick={() => setPlaying((p) => !p)}
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 9',
            overflow: 'hidden',
            cursor: 'pointer',
            backgroundColor: '#0f172a',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScene.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: 'easeInOut' }}
              style={{ position: 'absolute', inset: 0 }}
            >
              <SceneVideoLayer
                videoSrc={activeScene.video}
                poster={activeScene.poster}
                playing={playing}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(15,23,42,0.58) 0%, rgba(15,23,42,0.7) 50%, rgba(15,23,42,0.82) 100%)',
                }}
              />
              <MinimalSceneOverlay scene={activeScene} large />
            </motion.div>
          </AnimatePresence>

          {/* Subtle Bottom-Right Controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'absolute',
              right: '20px',
              bottom: '20px',
              zIndex: 8,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause' : 'Play'}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: 'rgba(15, 23, 42, 0.65)',
                border: '1px solid rgba(255,255,255,0.22)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {playing ? <Pause size={15} /> : <Play size={15} fill="currentColor" />}
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Toggle fullscreen"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: 'rgba(15, 23, 42, 0.65)',
                border: '1px solid rgba(255,255,255,0.22)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          </div>

          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: '3px',
              backgroundColor: 'rgba(255,255,255,0.16)',
              zIndex: 8,
            }}
          >
            <div
              style={{
                width: `${progressPct}%`,
                height: '100%',
                backgroundColor: 'var(--uon-coral)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
