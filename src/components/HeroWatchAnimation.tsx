const ticks = Array.from({ length: 60 }, (_, index) => index);

export default function HeroWatchAnimation() {
  return (
    <div className="hero-watch" aria-label="時ノ匠の機械式時計ダイヤルアニメーション">
      <div className="watch-glow" />
      <svg viewBox="0 0 420 420" role="img" aria-labelledby="watch-title" className="watch-svg">
        <title id="watch-title">Rotating second hand on a Japanese luxury watch dial</title>
        <defs>
          <radialGradient id="dialGradient" cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#1d2430" />
            <stop offset="52%" stopColor="#0b0d12" />
            <stop offset="100%" stopColor="#050609" />
          </radialGradient>
          <linearGradient id="goldStroke" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#f2df9f" />
            <stop offset="48%" stopColor="#c8a95a" />
            <stop offset="100%" stopColor="#7d642d" />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#000000" floodOpacity="0.55" />
          </filter>
        </defs>

        <circle cx="210" cy="210" r="178" fill="#0b0d12" stroke="url(#goldStroke)" strokeWidth="5" filter="url(#softShadow)" />
        <circle cx="210" cy="210" r="162" fill="url(#dialGradient)" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
        <circle cx="210" cy="210" r="128" fill="none" stroke="rgba(200,169,90,0.18)" strokeWidth="1" />
        <circle cx="210" cy="210" r="76" fill="none" stroke="rgba(216,168,173,0.18)" strokeWidth="1" />

        {ticks.map((tick) => {
          const isHour = tick % 5 === 0;
          return (
            <line
              key={tick}
              x1="210"
              y1={isHour ? "48" : "56"}
              x2="210"
              y2={isHour ? "72" : "67"}
              stroke={isHour ? "#c8a95a" : "rgba(245,239,227,0.38)"}
              strokeWidth={isHour ? "2.4" : "1"}
              strokeLinecap="round"
              transform={`rotate(${tick * 6} 210 210)`}
            />
          );
        })}

        <text x="210" y="126" textAnchor="middle" className="watch-kanji">
          時ノ匠
        </text>
        <text x="210" y="310" textAnchor="middle" className="watch-label">
          TOKI NO TAKUMI
        </text>
        <text x="210" y="332" textAnchor="middle" className="watch-label-small">
          GINZA · JAPAN
        </text>

        <g className="hour-hand">
          <line x1="210" y1="210" x2="210" y2="143" stroke="#f5efe3" strokeWidth="7" strokeLinecap="round" />
          <line x1="210" y1="210" x2="210" y2="162" stroke="#c8a95a" strokeWidth="2" strokeLinecap="round" />
        </g>
        <g className="minute-hand">
          <line x1="210" y1="210" x2="210" y2="92" stroke="#f5efe3" strokeWidth="4" strokeLinecap="round" />
          <line x1="210" y1="210" x2="210" y2="102" stroke="#8f969a" strokeWidth="1.3" strokeLinecap="round" />
        </g>
        <g className="second-hand">
          <line x1="210" y1="226" x2="210" y2="74" stroke="#d8a8ad" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="210" cy="85" r="4" fill="#d8a8ad" />
        </g>
        <circle cx="210" cy="210" r="12" fill="#0b0d12" stroke="#c8a95a" strokeWidth="3" />
        <circle cx="210" cy="210" r="4" fill="#f5efe3" />

        <g className="balance-wheel">
          <circle cx="292" cy="253" r="33" fill="rgba(255,255,255,0.02)" stroke="#8f969a" strokeWidth="2" />
          <circle cx="292" cy="253" r="7" fill="#c8a95a" />
          <line x1="259" y1="253" x2="325" y2="253" stroke="#8f969a" strokeWidth="1.5" />
          <line x1="292" y1="220" x2="292" y2="286" stroke="#8f969a" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}
