/* global React, ReactDOM, Motion */
const { useEffect, useRef, useState } = React;
const { motion, AnimatePresence } = window.Motion;

const EASE = [0.4, 0, 0.2, 1];

function LoadingScreen({ onComplete }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const completeRef = useRef(onComplete);
  useEffect(() => { completeRef.current = onComplete; }, [onComplete]);

  const words = ["Design", "Create", "Inspire"];

  // Rotate words every 900ms, stop at last
  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((i) => {
        if (i >= words.length - 1) { clearInterval(id); return i; }
        return i + 1;
      });
    }, 900);
    return () => clearInterval(id);
  }, []);

  // 000 -> 100 over 2700ms via rAF
  useEffect(() => {
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const elapsed = now - start;
      const p = Math.min(100, (elapsed / 2700) * 100);
      setProgress(p);
      if (p < 100) raf = requestAnimationFrame(tick);
      else setTimeout(() => completeRef.current && completeRef.current(), 400);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] overflow-hidden"
      style={{ background: "#0a0a0a" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {/* Video background */}
      <video
        autoPlay muted loop playsInline preload="auto"
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_074327_a4d6275d-82d9-4c83-bfbe-f1fb2213c17c.mp4" type="video/mp4" />
      </video>
      {/* Legibility scrim */}
      <div className="absolute inset-0 z-[1]" style={{ background: "rgba(10,10,10,0.55)" }} />

      {/* Portfolio label */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        className="absolute top-8 left-8 md:top-12 md:left-12 z-10 text-xs md:text-sm uppercase"
        style={{ color: "#888", letterSpacing: "0.3em" }}
      >
        Portfolio
      </motion.div>

      {/* Skip button */}
      <motion.button
        type="button"
        onClick={() => completeRef.current && completeRef.current()}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        whileHover={{ opacity: 1 }}
        className="absolute top-8 right-8 md:top-12 md:right-12 z-10 text-xs md:text-sm uppercase flex items-center gap-2 group"
        style={{ color: "#f5f5f5", letterSpacing: "0.3em", background: "transparent", border: "none", cursor: "pointer", opacity: 0.7 }}
      >
        <span>Skip</span>
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-white/25 group-hover:border-white/60 transition-colors">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 5l7 7-7 7"/>
          </svg>
        </span>
      </motion.button>

      {/* Rotating words */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.span
            key={wordIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="text-4xl md:text-6xl lg:text-7xl italic tabular-nums"
            style={{ fontFamily: "'Instrument Serif', serif", color: "rgba(245,245,245,0.8)" }}
          >
            {words[wordIndex]}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Counter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        className="absolute bottom-8 right-8 md:bottom-12 md:right-12 z-10 text-6xl md:text-8xl lg:text-9xl tabular-nums"
        style={{ fontFamily: "'Instrument Serif', serif", color: "#f5f5f5" }}
      >
        {Math.round(progress).toString().padStart(3, "0")}
      </motion.div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10" style={{ height: "3px", background: "rgba(31,31,31,0.5)" }}>
        <motion.div
          className="h-full origin-left"
          style={{
            background: "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)",
            boxShadow: "0 0 8px rgba(137, 170, 204, 0.35)",
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: progress / 100 }}
          transition={{ duration: 0.1, ease: "linear" }}
        />
      </div>
    </motion.div>
  );
}

function AppWrapper() {
  const [isLoading, setIsLoading] = useState(true);
  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      <div
        style={{ opacity: isLoading ? 0 : 1, transition: "opacity 0.5s ease-out" }}
      >
        {/* marker — real page content lives in Hero.html */}
      </div>
    </>
  );
}

const mount = document.getElementById("loader-root");
if (mount) ReactDOM.createRoot(mount).render(<AppWrapper />);
