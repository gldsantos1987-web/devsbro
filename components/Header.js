import React from "react";
import TypewriterBanner from "./TypewriterBanner.jsx";

export default function Header() {
  return (
    <header className="bg-white shadow-sm mt-[400px] relative overflow-visible">
      {/* BACKGROUND ICONS LAYER (agora mais alto, com z-index entre header e o resto) */}
      <div
        className="header-bg-icons"
        aria-hidden="true"
        style={{
          ["--hb-top"]: "2vh",    // subir a faixa
          ["--hb-height"]: "36vh", // faixa menor e mais acima
        }}
      >
        {/* React (colored SVG, opacity controlled per-icon) */}
        <div
          className="hb-icon hb-large hb-icon--react"
          style={{ left: "4%", top: "2%", ["--hb-dur"]: "18s", ["--hb-delay"]: "0s", ["--hb-opacity"]: 0.18 }}
        >
          <svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <g fill="none" stroke="#61dafb" strokeWidth="12" opacity="1">
              <circle cx="128" cy="128" r="28" fill="#61dafb" />
              <g strokeWidth="10" strokeLinecap="round">
                <ellipse rx="88" ry="28" transform="rotate(0 128 128)" />
                <ellipse rx="88" ry="28" transform="rotate(60 128 128)" />
                <ellipse rx="88" ry="28" transform="rotate(120 128 128)" />
              </g>
            </g>
          </svg>
        </div>

        {/* JS (yellow) */}
        <div className="hb-icon hb-mid hb-icon--js" style={{ left: "18%", top: "6%", ["--hb-dur"]: "14s", ["--hb-delay"]: "1s", ["--hb-opacity"]: 0.18 }}>
          <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect width="128" height="128" rx="18" fill="#f7df1e" />
            <text x="50%" y="62%" textAnchor="middle" fill="#111827" fontWeight="700" fontSize="56" fontFamily="monospace">JS</text>
          </svg>
        </div>

        {/* TS (blue) */}
        <div className="hb-icon hb-mid hb-icon--ts" style={{ left: "30%", top: "4%", ["--hb-dur"]: "20s", ["--hb-delay"]: "0.6s", ["--hb-opacity"]: 0.18 }}>
          <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect width="120" height="120" rx="16" fill="#3178c6" />
            <text x="50%" y="64%" textAnchor="middle" fill="#fff" fontWeight="800" fontSize="44" fontFamily="monospace">TS</text>
          </svg>
        </div>

        {/* PHP */}
        <div className="hb-icon hb-mid hb-icon--php" style={{ left: "42%", top: "6%", ["--hb-dur"]: "17s", ["--hb-delay"]: "1.2s", ["--hb-opacity"]: 0.15 }}>
          <svg viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <ellipse cx="60" cy="30" rx="56" ry="22" fill="#8993bd" />
            <text x="50%" y="54%" textAnchor="middle" fill="#fff" fontWeight="700" fontSize="18" fontFamily="sans-serif">php</text>
          </svg>
        </div>

        {/* Python */}
        <div className="hb-icon hb-large hb-icon--python" style={{ left: "54%", top: "3%", ["--hb-dur"]: "16s", ["--hb-delay"]: "2s", ["--hb-opacity"]: 0.16 }}>
          <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <g>
              <path d="M12 2h12v6H12z" fill="#3776AB" opacity="1" />
              <path d="M36 46H24v-6h12z" fill="#FFD43B" opacity="1" transform="rotate(180 30 30)"/>
            </g>
          </svg>
        </div>

        {/* MySQL (teal) */}
        <div className="hb-icon hb-mid hb-icon--mysql" style={{ left: "70%", top: "8%", ["--hb-dur"]: "21s", ["--hb-delay"]: "0.4s", ["--hb-opacity"]: 0.14 }}>
          <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <ellipse cx="32" cy="12" rx="20" ry="8" fill="#00758F" />
            <rect x="12" y="12" width="40" height="36" rx="6" fill="#00758F" />
            <ellipse cx="32" cy="48" rx="20" ry="8" fill="#00758F" opacity="0.95"/>
          </svg>
        </div>

        {/* HTML */}
        <div className="hb-icon hb-mid hb-icon--html" style={{ left: "8%", top: "18%", ["--hb-dur"]: "14s", ["--hb-delay"]: "1.4s", ["--hb-opacity"]: 0.16 }}>
          <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect width="128" height="128" rx="18" fill="#E34F26"/>
            <text x="50%" y="62%" textAnchor="middle" fill="#fff" fontWeight="700" fontSize="46" fontFamily="monospace">HTML</text>
          </svg>
        </div>

        {/* CSS */}
        <div className="hb-icon hb-mid hb-icon--css" style={{ left: "34%", top: "18%", ["--hb-dur"]: "13s", ["--hb-delay"]: "0.8s", ["--hb-opacity"]: 0.16 }}>
          <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect width="128" height="128" rx="18" fill="#1572B6"/>
            <text x="50%" y="62%" textAnchor="middle" fill="#fff" fontWeight="700" fontSize="44" fontFamily="monospace">CSS</text>
          </svg>
        </div>

        {/* Next (monochrome) */}
        <div className="hb-icon hb-large hb-icon--next" style={{ left: "80%", top: "14%", ["--hb-dur"]: "24s", ["--hb-delay"]: "0.3s", ["--hb-opacity"]: 0.14 }}>
          <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <text x="50%" y="60%" textAnchor="middle" fill="#111827" fontWeight="800" fontSize="36" fontFamily="sans-serif">Next</text>
          </svg>
        </div>

        {/* Java, Ruby, Go, Rust, Kotlin, Docker, Firebase, GraphQL — espalhados com tops mais baixos (mais acima na tela) */}
        <div className="hb-icon hb-mid hb-icon--java" style={{ left: "60%", top: "20%", ["--hb-dur"]: "23s", ["--hb-delay"]: "1.1s", ["--hb-opacity"]: 0.14 }}>
          <svg viewBox="0 0 64 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><text x="50%" y="60%" textAnchor="middle" fill="#b07219" fontSize="20" fontFamily="sans-serif">Java</text></svg>
        </div>

        <div className="hb-icon hb-mid hb-icon--ruby" style={{ left: "22%", top: "24%", ["--hb-dur"]: "17s", ["--hb-delay"]: "2.4s", ["--hb-opacity"]: 0.14 }}>
          <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="#cc342d"/><text x="50%" y="58%" textAnchor="middle" fill="#fff" fontSize="16">Rb</text></svg>
        </div>

        <div className="hb-icon hb-mid hb-icon--go" style={{ left: "86%", top: "6%", ["--hb-dur"]: "19s", ["--hb-delay"]: "1.5s", ["--hb-opacity"]: 0.12 }}>
          <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><text x="50%" y="60%" textAnchor="middle" fill="#00ADD8" fontSize="18">Go</text></svg>
        </div>

        <div className="hb-icon hb-mid hb-icon--rust" style={{ left: "6%", top: "28%", ["--hb-dur"]: "22s", ["--hb-delay"]: "0.9s", ["--hb-opacity"]: 0.12 }}>
          <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><text x="50%" y="60%" textAnchor="middle" fill="#DEA584" fontSize="16">Rust</text></svg>
        </div>

        <div className="hb-icon hb-mid hb-icon--kotlin" style={{ left: "46%", top: "22%", ["--hb-dur"]: "21s", ["--hb-delay"]: "0.6s", ["--hb-opacity"]: 0.14 }}>
          <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><text x="50%" y="60%" textAnchor="middle" fill="#7f52ff" fontSize="16">Kt</text></svg>
        </div>

        <div className="hb-icon hb-mid hb-icon--docker" style={{ left: "72%", top: "22%", ["--hb-dur"]: "25s", ["--hb-delay"]: "1.8s", ["--hb-opacity"]: 0.12 }}>
          <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><text x="50%" y="60%" textAnchor="middle" fill="#2496ED" fontSize="14">Docker</text></svg>
        </div>

        <div className="hb-icon hb-mid hb-icon--firebase" style={{ left: "88%", top: "26%", ["--hb-dur"]: "18s", ["--hb-delay"]: "2.6s", ["--hb-opacity"]: 0.12 }}>
          <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><text x="50%" y="60%" textAnchor="middle" fill="#FFCA28" fontSize="14">Firebase</text></svg>
        </div>

        <div className="hb-icon hb-small hb-icon--graphql" style={{ left: "60%", top: "26%", ["--hb-dur"]: "16s", ["--hb-delay"]: "2.0s", ["--hb-opacity"]: 0.12 }}>
          <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><text x="50%" y="60%" textAnchor="middle" fill="#E535AB" fontSize="12">GQ</text></svg>
        </div>

        <div className="hb-icon hb-small hb-icon--dot" style={{ left: "72%", top: "34%", ["--hb-dur"]: "11s", ["--hb-delay"]: "3s", ["--hb-opacity"]: 0.10 }}>
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="6" fill="#4F46E5"/></svg>
        </div>
      </div>

      {/* Conteúdo do header (container) permanece dentro do .max-w-6xl */}
      <div className="max-w-6xl mx-auto px-6 h-28 flex items-center justify-between relative z-40">
        <div className="flex items-center space-x-3 header-left movable" style={{ ["--tx"]: "0px", ["--ty"]: "-280px" }}>
          <img src="/logo.svg" alt="DevsBro logo" className="w-[100px] h-[100px] rounded-lg object-cover site-name glow" />
          <span className="font-semibold text-[50px] text-brand site-name glow" style={{ fontFamily: "'Josefin Sans', sans-serif" }}>DevsBro</span>
        </div>

        <nav className="hidden md:flex space-x-6 text-gray-700 header-right movable" style={{ ["--tx"]: "180px", ["--ty"]: "-280px" }}>
          <a className="glowmenu text-base md:text-lg" href="#services">Serviços</a>
          <a className="glowmenu text-base md:text-lg" href="#about">Sobre</a>
          <a className="glowmenu text-base md:text-lg" href="#contact">Contato</a>
        </nav>

        <button className="md:hidden px-3 py-2 bg-gray-100 rounded">Menu</button>

        <div className="typewriter-slot" style={{ ["--tx"]: "230px", ["--ty"]: "-150px" }}>
          <TypewriterBanner showControls={false} />
        </div>
      </div>
    </header>
  );
}