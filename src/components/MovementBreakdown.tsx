const gearTeeth = Array.from({ length: 14 }, (_, index) => index);

export default function MovementBreakdown() {
  return (
    <section className="section-shell" aria-labelledby="movement-title">
      <div className="section-heading">
        <p className="micro-label">Movement Breakdown</p>
        <h2 id="movement-title">分解図で見る、静かな力学。</h2>
        <p>
          テンプの往復、香箱のほどける力、輪列の伝達。時ノ匠のムーブメントは、見えない摩擦を減らすための手調整から始まります。
        </p>
      </div>

      <div className="movement-panel reveal-panel">
        <div className="movement-visual" aria-label="機械式時計ムーブメントの構成図">
          <svg viewBox="0 0 760 460" role="img" aria-labelledby="movement-svg-title" className="movement-svg">
            <title id="movement-svg-title">Balance wheel, gears, mainspring, and case breakdown</title>
            <defs>
              <radialGradient id="steelCore" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#cdd2d2" />
                <stop offset="58%" stopColor="#8f969a" />
                <stop offset="100%" stopColor="#2e3439" />
              </radialGradient>
              <linearGradient id="caseGold" x1="0%" x2="100%" y1="0%" y2="100%">
                <stop offset="0%" stopColor="#f0d98e" />
                <stop offset="55%" stopColor="#c8a95a" />
                <stop offset="100%" stopColor="#6e5625" />
              </linearGradient>
            </defs>

            <ellipse cx="380" cy="230" rx="315" ry="174" fill="rgba(255,255,255,0.02)" stroke="url(#caseGold)" strokeWidth="3" />
            <ellipse cx="380" cy="230" rx="265" ry="138" fill="rgba(9,11,16,0.74)" stroke="rgba(245,239,227,0.12)" />

            <g className="mainspring">
              <circle cx="240" cy="230" r="74" fill="rgba(200,169,90,0.08)" stroke="#c8a95a" strokeWidth="2" />
              <path
                d="M240 180c38 0 58 25 58 52 0 38-31 63-68 55-27-6-43-27-39-51 4-27 30-42 54-34 17 6 27 20 24 35-3 18-21 27-36 21"
                fill="none"
                stroke="#c8a95a"
                strokeLinecap="round"
                strokeWidth="5"
              />
            </g>

            <g className="gear gear-clockwise" style={{ transformOrigin: "392px 224px" }}>
              <circle cx="392" cy="224" r="58" fill="url(#steelCore)" opacity="0.25" />
              <circle cx="392" cy="224" r="41" fill="rgba(8,9,13,0.82)" stroke="#8f969a" strokeWidth="2" />
              <circle cx="392" cy="224" r="11" fill="#c8a95a" />
              {gearTeeth.map((tooth) => (
                <line
                  key={tooth}
                  x1="392"
                  y1="154"
                  x2="392"
                  y2="174"
                  stroke="#8f969a"
                  strokeWidth="5"
                  strokeLinecap="round"
                  transform={`rotate(${tooth * 25.72} 392 224)`}
                />
              ))}
            </g>

            <g className="gear gear-counter" style={{ transformOrigin: "500px 258px" }}>
              <circle cx="500" cy="258" r="44" fill="rgba(143,150,154,0.13)" stroke="#8f969a" strokeWidth="2" />
              <circle cx="500" cy="258" r="9" fill="#f5efe3" />
              {gearTeeth.slice(0, 10).map((tooth) => (
                <line
                  key={tooth}
                  x1="500"
                  y1="204"
                  x2="500"
                  y2="218"
                  stroke="#8f969a"
                  strokeWidth="4"
                  strokeLinecap="round"
                  transform={`rotate(${tooth * 36} 500 258)`}
                />
              ))}
            </g>

            <g className="balance-assembly">
              <circle cx="545" cy="167" r="55" fill="rgba(216,168,173,0.06)" stroke="#d8a8ad" strokeWidth="2" />
              <circle cx="545" cy="167" r="38" fill="none" stroke="#8f969a" strokeWidth="2" />
              <line x1="507" y1="167" x2="583" y2="167" stroke="#d8a8ad" strokeWidth="2" />
              <line x1="545" y1="129" x2="545" y2="205" stroke="#d8a8ad" strokeWidth="2" />
              <circle cx="545" cy="167" r="8" fill="#c8a95a" />
            </g>

            <path d="M291 230h44M449 238l25 9M516 222l16-26" stroke="rgba(245,239,227,0.25)" strokeWidth="2" strokeDasharray="6 7" />
          </svg>

          <div className="movement-label label-case">
            <span>Case</span>
            外装
          </div>
          <div className="movement-label label-main">
            <span>Mainspring</span>
            香箱
          </div>
          <div className="movement-label label-gear">
            <span>Gear Train</span>
            輪列
          </div>
          <div className="movement-label label-balance">
            <span>Balance</span>
            テンプ
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-4">
          {[
            ["01", "高慣性テンプ", "姿勢差を測定し、ひげぜんまいの中心出しを手作業で追い込みます。"],
            ["02", "低摩擦輪列", "歯先の仕上げと注油量を記録し、巻き上げた力を無駄なく針へ伝えます。"],
            ["03", "長時間香箱", "薄く長いゼンマイを採用し、巻き終わりまで安定したトルクを保ちます。"],
            ["04", "整備性の設計", "部品交換に頼り過ぎず、分解掃除で性能を戻せる構造を重視します。"],
          ].map(([number, title, text]) => (
            <div key={number} className="movement-copy-card">
              <p>{number}</p>
              <h3>{title}</h3>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
