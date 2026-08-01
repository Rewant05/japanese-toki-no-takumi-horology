const gearTeeth = Array.from({ length: 16 }, (_, index) => index);

export default function MovementBreakdown() {
  return (
    <section className="section-shell" aria-labelledby="movement-title">
      <div className="section-heading">
        <p className="micro-label">ムーブメント構造</p>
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

            <g className="gear gear-clockwise" style={{ transformOrigin: "380px 230px" }}>
              <circle cx="380" cy="230" r="55" fill="url(#steelCore)" opacity="0.25" />
              <circle cx="380" cy="230" r="45" fill="rgba(8,9,13,0.82)" stroke="#8f969a" strokeWidth="2" />
              <circle cx="380" cy="230" r="11" fill="#c8a95a" />
              {gearTeeth.map((tooth) => (
                <line
                  key={tooth}
                  x1="380"
                  y1="164"
                  x2="380"
                  y2="182"
                  stroke="#8f969a"
                  strokeWidth="5"
                  strokeLinecap="round"
                  transform={`rotate(${tooth * 22.5} 380 230)`}
                />
              ))}
            </g>

            <g className="gear gear-counter" style={{ transformOrigin: "490px 215px" }}>
              <circle cx="490" cy="215" r="38" fill="rgba(143,150,154,0.13)" stroke="#8f969a" strokeWidth="2" />
              <circle cx="490" cy="215" r="9" fill="#f5efe3" />
              {gearTeeth.slice(0, 12).map((tooth) => (
                <line
                  key={tooth}
                  x1="490"
                  y1="169"
                  x2="490"
                  y2="183"
                  stroke="#8f969a"
                  strokeWidth="4"
                  strokeLinecap="round"
                  transform={`rotate(${tooth * 30} 490 215)`}
                />
              ))}
            </g>

            <g className="balance-assembly">
              <circle cx="585" cy="190" r="52" fill="rgba(216,168,173,0.06)" stroke="#d8a8ad" strokeWidth="2" />
              <circle cx="585" cy="190" r="36" fill="none" stroke="#8f969a" strokeWidth="2" />
              <line x1="547" y1="190" x2="623" y2="190" stroke="#d8a8ad" strokeWidth="2" />
              <line x1="585" y1="152" x2="585" y2="228" stroke="#d8a8ad" strokeWidth="2" />
              <circle cx="585" cy="190" r="8" fill="#c8a95a" />
            </g>

            <path d="M291 230h44M435 230l35-7M530 205l25-8" stroke="rgba(245,239,227,0.25)" strokeWidth="2" strokeDasharray="6 7" />
          </svg>

          <div className="movement-label label-case">
            <span>構造</span>
            外装ケース
          </div>
          <div className="movement-label label-main">
            <span>動力</span>
            香箱・ゼンマイ
          </div>
          <div className="movement-label label-gear">
            <span>伝達</span>
            精密輪列
          </div>
          <div className="movement-label label-balance">
            <span>調速</span>
            高慣性テンプ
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
