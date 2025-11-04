import React, { useEffect, useRef, useState } from "react";
import styles from "../styles/TypewriterBanner.module.css";

/**
 * TypewriterBanner (atualizado)
 * - Lê primeiro --tx / --ty do wrapper (pai) se existir (ex.: .typewriter-slot).
 * - Se não encontrar, faz fallback para .max-w-6xl.
 * - Observa mudanças (MutationObserver) em ambos para reposicionar dinamicamente.
 */
export default function TypewriterBanner({
  initialX = 20,
  initialY = 8,
  staticText = "Soluções digitais com foco em performance.",
  typePhrases = [
    "Aplicações pensadas para crescer com você.",
    "Design que atrai, envolve e converte.",
    "Entrega contínua, com resultados reais.",
  ],
  showControls = false,
}) {
  const wrapRef = useRef(null);

  const [x, setX] = useState(initialX);
  const [y, setY] = useState(initialY);

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [typing, setTyping] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(60);
  const timeoutRef = useRef(null);

  const [showCaret, setShowCaret] = useState(true);
  useEffect(() => {
    const id = setInterval(() => setShowCaret((s) => !s), 500);
    return () => clearInterval(id);
  }, []);

  const parsePx = (v) => {
    if (!v) return null;
    const s = v.toString().trim();
    if (!s) return null;
    const n = parseFloat(s.replace("px", "").trim());
    return Number.isNaN(n) ? null : n;
  };

  const computePosition = () => {
    const wrapperEl = wrapRef.current ? wrapRef.current.parentElement : null;
    const container = document.querySelector(".max-w-6xl");
    // prefer wrapper vars (independência), then container vars, then fallback props
    const computedWrapper = wrapperEl ? getComputedStyle(wrapperEl) : null;
    const rawLeftWrapper = computedWrapper ? computedWrapper.getPropertyValue("--tx") : "";
    const rawTopWrapper = computedWrapper ? computedWrapper.getPropertyValue("--ty") : "";
    const leftWrapper = parsePx(rawLeftWrapper);
    const topWrapper = parsePx(rawTopWrapper);

    if (leftWrapper !== null || topWrapper !== null) {
      if (leftWrapper !== null) setX(leftWrapper);
      else setX(initialX);
      if (topWrapper !== null) setY(topWrapper);
      else setY(initialY);
      return;
    }

    // fallback: read container vars
    const computedContainer = container ? getComputedStyle(container) : null;
    const rawLeftCont = computedContainer ? computedContainer.getPropertyValue("--tx") : "";
    const rawTopCont = computedContainer ? computedContainer.getPropertyValue("--ty") : "";
    const leftCont = parsePx(rawLeftCont);
    const topCont = parsePx(rawTopCont);

    if (leftCont !== null) setX(leftCont);
    else setX(initialX);

    if (topCont !== null) setY(topCont);
    else setY(initialY);
  };

  useEffect(() => {
    // compute initially
    computePosition();

    // recompute on resize
    const onResize = () => computePosition();
    window.addEventListener("resize", onResize);

    // observe both wrapper (if present) and container
    const wrapperEl = wrapRef.current ? wrapRef.current.parentElement : null;
    const container = document.querySelector(".max-w-6xl") || null;

    const observers = [];

    if (wrapperEl) {
      const obsW = new MutationObserver((mutations) => {
        for (const m of mutations) {
          if (m.type === "attributes" && (m.attributeName === "style" || m.attributeName === "class")) {
            computePosition();
            break;
          }
        }
      });
      obsW.observe(wrapperEl, { attributes: true, attributeFilter: ["style", "class"] });
      observers.push(obsW);
    }

    if (container) {
      const obsC = new MutationObserver((mutations) => {
        for (const m of mutations) {
          if (m.type === "attributes" && (m.attributeName === "style" || m.attributeName === "class")) {
            computePosition();
            break;
          }
        }
      });
      obsC.observe(container, { attributes: true, attributeFilter: ["style", "class"] });
      observers.push(obsC);
    }

    return () => {
      window.removeEventListener("resize", onResize);
      observers.forEach((o) => o.disconnect());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Typewriter effect
  useEffect(() => {
    if (isPaused) return;
    const currentPhrase = typePhrases[phraseIndex % typePhrases.length];
    if (typing) {
      if (display.length < currentPhrase.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplay((d) => d + currentPhrase[d.length]);
        }, speed);
      } else {
        timeoutRef.current = setTimeout(() => setTyping(false), 900);
      }
    } else {
      if (display.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplay((d) => d.slice(0, -1));
        }, Math.max(30, speed / 2));
      } else {
        setTyping(true);
        setPhraseIndex((i) => (i + 1) % typePhrases.length);
      }
    }
    return () => clearTimeout(timeoutRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [display, typing, isPaused, phraseIndex, speed]);

  const nudge = (dx, dy) => {
    setX((v) => v + dx);
    setY((v) => v + dy);
  };

  return (
    <>
      <div
        ref={wrapRef}
        className={styles.absoluteWrap}
        style={{
          left: `${Math.round(x)}px`,
          top: `${Math.round(y)}px`,
        }}
        aria-live="polite"
      >
        <div className={`${styles.staticText}`}>{staticText}</div>
        <div className={styles.typeRow}>
          <span className={`${styles.typeText} glowtitle`}>{display}</span>
          <span className={styles.caret} aria-hidden>
            {showCaret ? "▌" : " "}
          </span>
        </div>
      </div>

      {showControls && (
        <div className={styles.quickControls} aria-hidden>
          <div className={styles.ctrlRow}>
            <button onClick={() => nudge(0, -8)} title="Up">▲</button>
            <button onClick={() => nudge(0, 8)} title="Down">▼</button>
            <button onClick={() => nudge(-8, 0)} title="Left">◀</button>
            <button onClick={() => nudge(8, 0)} title="Right">▶</button>
            <button onClick={() => { setX(initialX); setY(initialY); }} title="Reset">Reset</button>
          </div>
          <div className={styles.ctrlRow}>
            <label>Speed
              <input
                type="range"
                min="20"
                max="200"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
              />
            </label>
          </div>
        </div>
      )}
    </>
  );
}