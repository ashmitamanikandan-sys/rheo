import React, { useState } from 'react';

const Ch2Markers: React.FC = () => (
  <defs>
    <marker id="c2-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#5CE0A8" />
    </marker>
    <marker id="c2-uv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#7657FF" />
    </marker>
    <marker id="c2-pos" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#F0B865" />
    </marker>
    <marker id="c2-neg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#78B7FF" />
    </marker>
  </defs>
);

const DIGIT_BANDS = [
  { name: 'Black', digit: 0, hex: '#1a1a22', text: '#E5DCFF' },
  { name: 'Brown', digit: 1, hex: '#7a4928', text: '#ffffff' },
  { name: 'Red', digit: 2, hex: '#d94848', text: '#ffffff' },
  { name: 'Orange', digit: 3, hex: '#e67e22', text: '#000000' },
  { name: 'Yellow', digit: 4, hex: '#f1c40f', text: '#000000' },
  { name: 'Green', digit: 5, hex: '#2ecc71', text: '#000000' },
  { name: 'Blue', digit: 6, hex: '#3b82f6', text: '#ffffff' },
  { name: 'Violet', digit: 7, hex: '#8b5cf6', text: '#ffffff' },
  { name: 'Gray', digit: 8, hex: '#7f8c8d', text: '#000000' },
  { name: 'White', digit: 9, hex: '#ecf0f1', text: '#000000' },
];

const TOLERANCE_BANDS = [
  { name: 'Gold', tol: '±5%', hex: '#d4af37' },
  { name: 'Silver', tol: '±10%', hex: '#bfc7d5' },
  { name: 'None', tol: '±20%', hex: '#2a2740' },
];

function formatOhms(ohms: number): string {
  if (ohms >= 1e6) return `${(ohms / 1e6).toFixed(ohms % 1e6 === 0 ? 0 : 1)} MΩ`;
  if (ohms >= 1e3) return `${(ohms / 1e3).toFixed(ohms % 1e3 === 0 ? 0 : 1)} kΩ`;
  return `${ohms} Ω`;
}

const CarbonResistorInteractive: React.FC = () => {
  // Textbook Fig 2.12 default: Green (5) - Blue (6) - Orange (10^3) - Gold (5%) = 56 kΩ ± 5%
  const [b1, setB1] = useState(5);
  const [b2, setB2] = useState(6);
  const [b3, setB3] = useState(3);
  const [tolIdx, setTolIdx] = useState(0);

  const c1 = DIGIT_BANDS[b1];
  const c2 = DIGIT_BANDS[b2];
  const c3 = DIGIT_BANDS[b3];
  const tol = TOLERANCE_BANDS[tolIdx];
  const resistance = (b1 * 10 + b2) * Math.pow(10, b3);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '14px', background: '#030307' }}>
      <svg viewBox="0 0 680 190" width="100%" role="img" aria-label="Interactive Carbon Resistor Colour Decoder" style={{ display: 'block' }}>
        <text x="340" y="24" textAnchor="middle" fill="#E5DCFF" fontSize="13.5">
          Figure 2.12 & Table 2.2: Carbon Resistor Colour Code Decoder
        </text>
        <line x1="70" y1="95" x2="610" y2="95" stroke="#9A96B0" strokeWidth="6" />
        <rect x="170" y="55" width="340" height="80" rx="22" fill="#2b231d" stroke="#857463" strokeWidth="2" />
        {/* 4 colour bands */}
        <rect x="215" y="56" width="24" height="78" fill={c1.hex} />
        <rect x="265" y="56" width="24" height="78" fill={c2.hex} />
        <rect x="315" y="56" width="24" height="78" fill={c3.hex} />
        {tol.name !== 'None' && <rect x="425" y="56" width="24" height="78" fill={tol.hex} />}
        <text x="227" y="156" textAnchor="middle" fill="#E5DCFF" fontSize="11">1st: {c1.digit}</text>
        <text x="277" y="156" textAnchor="middle" fill="#E5DCFF" fontSize="11">2nd: {c2.digit}</text>
        <text x="327" y="156" textAnchor="middle" fill="#5CE0A8" fontSize="11">×10^{c3.digit}</text>
        <text x="437" y="156" textAnchor="middle" fill="#F0B865" fontSize="11">{tol.tol}</text>
        <text x="340" y="182" textAnchor="middle" fill="#5CE0A8" fontSize="15" fontWeight="bold">
          R = {b1}{b2} × 10^{b3} Ω = {formatOhms(resistance)} {tol.tol}
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'center', fontSize: '11.5px' }}>
        <button type="button" onClick={() => { setB1(5); setB2(6); setB3(3); setTolIdx(0); }} style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid #35217B', background: '#131022', color: '#E5DCFF', cursor: 'pointer' }}>Fig 2.12 (56 kΩ)</button>
        <button type="button" onClick={() => { setB1(4); setB2(7); setB3(3); setTolIdx(1); }} style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid #35217B', background: '#131022', color: '#E5DCFF', cursor: 'pointer' }}>MCQ 4 (47 kΩ ±10%)</button>
        <button type="button" onClick={() => { setB1(1); setB2(0); setB3(4); setTolIdx(0); }} style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid #35217B', background: '#131022', color: '#E5DCFF', cursor: 'pointer' }}>MCQ 5 (100 kΩ)</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(110px, 1fr))', gap: '8px', fontSize: '11px' }}>
        {[
          { label: 'Band 1 (1st digit)', val: b1, set: setB1, allowZero: true },
          { label: 'Band 2 (2nd digit)', val: b2, set: setB2, allowZero: true },
          { label: 'Band 3 (Multiplier)', val: b3, set: setB3, allowZero: true },
        ].map((col) => (
          <label key={col.label} style={{ display: 'flex', flexDirection: 'column', gap: '4px', color: '#B8B4CC' }}>
            {col.label}
            <select
              aria-label={col.label}
              value={col.val}
              onChange={(e) => col.set(Number(e.target.value))}
              style={{ background: '#0E0C1A', color: '#E5DCFF', border: '1px solid #35217B', borderRadius: '4px', padding: '4px 6px' }}
            >
              {DIGIT_BANDS.map((d) => (
                <option key={d.name} value={d.digit}>
                  {d.name} ({d.digit})
                </option>
              ))}
            </select>
          </label>
        ))}
        <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', color: '#B8B4CC' }}>
          Band 4 (Tolerance)
          <select
            aria-label="Band 4 Tolerance"
            value={tolIdx}
            onChange={(e) => setTolIdx(Number(e.target.value))}
            style={{ background: '#0E0C1A', color: '#E5DCFF', border: '1px solid #35217B', borderRadius: '4px', padding: '4px 6px' }}
          >
            {TOLERANCE_BANDS.map((t, idx) => (
              <option key={t.name} value={idx}>
                {t.name} ({t.tol})
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
};

export const Ch2SceneCanvas: React.FC<{
  sceneId: string;
  stateId: string;
  replayNonce: number;
}> = ({ sceneId, stateId, replayNonce }) => {
  const key = `${sceneId}-${stateId}-${replayNonce}`;

  if (sceneId === 'scene-ch2-2-2' && stateId === 'fig2-12-colour-code') {
    return <CarbonResistorInteractive key={key} />;
  }

  return (
    <svg key={key} viewBox="0 0 680 400" width="100%" role="img" aria-label={`Physics visualization for ${sceneId} (${stateId})`} style={{ display: 'block', background: '#030307' }}>
      <Ch2Markers />

      {sceneId === 'scene-ch2-2-1' && stateId === 'fig2-1-potential-flow' && (
        <g>
          <text x="340" y="36" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figures 2.1–2.3: Potential Difference & Conventional Current vs Electron Flow</text>
          <rect x="65" y="75" width="250" height="230" rx="12" fill="#0B0A16" stroke="#35217B" />
          <text x="190" y="102" textAnchor="middle" fill="#F0B865" fontSize="12.5">Gravitational / Water Analogy</text>
          <rect x="95" y="125" width="60" height="120" fill="#131022" stroke="#78B7FF" />
          <rect x="97" y="155" width="56" height="88" fill="#1d4ed8" opacity="0.45" />
          <rect x="225" y="165" width="60" height="80" fill="#131022" stroke="#78B7FF" />
          <rect x="227" y="195" width="56" height="48" fill="#1d4ed8" opacity="0.45" />
          <line x1="155" y1="222" x2="225" y2="222" stroke="#5CE0A8" strokeWidth="6" />
          <line x1="168" y1="210" x2="212" y2="210" stroke="#5CE0A8" strokeWidth="2.5" markerEnd="url(#c2-em)" />
          <text x="190" y="275" textAnchor="middle" fill="#9A96B0" fontSize="11.5">Water flows high → low potential</text>

          <rect x="355" y="75" width="265" height="230" rx="12" fill="#0B0A16" stroke="#7657FF" />
          <text x="488" y="102" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">Closed Circuit (Fig 2.3)</text>
          <rect x="415" y="135" width="145" height="32" rx="8" fill="#1A1530" stroke="#7657FF" />
          <line x1="445" y1="151" x2="530" y2="151" stroke="#F0B865" strokeWidth="2.5" markerEnd="url(#c2-pos)" />
          <text x="488" y="127" textAnchor="middle" fill="#F0B865" fontSize="11.5">Conventional I (+ → −)</text>
          <line x1="530" y1="190" x2="445" y2="190" stroke="#78B7FF" strokeWidth="2.5" markerEnd="url(#c2-neg)" />
          <text x="488" y="210" textAnchor="middle" fill="#78B7FF" fontSize="11.5">Free electrons e⁻ (− → +)</text>
          <line x1="415" y1="151" x2="385" y2="151" stroke="#7657FF" strokeWidth="2" />
          <line x1="385" y1="151" x2="385" y2="255" stroke="#7657FF" strokeWidth="2" />
          <line x1="385" y1="255" x2="472" y2="255" stroke="#7657FF" strokeWidth="2" />
          <line x1="560" y1="151" x2="590" y2="151" stroke="#7657FF" strokeWidth="2" />
          <line x1="590" y1="151" x2="590" y2="255" stroke="#7657FF" strokeWidth="2" />
          <line x1="504" y1="255" x2="590" y2="255" stroke="#7657FF" strokeWidth="2" />
          <line x1="478" y1="238" x2="478" y2="272" stroke="#F0B865" strokeWidth="3.5" />
          <line x1="498" y1="246" x2="498" y2="264" stroke="#78B7FF" strokeWidth="2.5" />
          <text x="488" y="292" textAnchor="middle" fill="#5CE0A8" fontSize="12">I = dQ / dt (SI: 1 A = 1 C s⁻¹)</text>
        </g>
      )}

      {sceneId === 'scene-ch2-2-1' && stateId === 'fig2-4-drift' && (
        <g>
          <text x="340" y="36" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 2.4: Lattice Ion Collisions & Drift Velocity v⃗_d = −(eτ/m)E⃗</text>
          <rect x="70" y="80" width="540" height="220" rx="14" fill="#0B0A16" stroke="#7657FF" />
          {[140, 220, 300, 380, 460, 540].map((x) =>
            [135, 190, 245].map((y) => (
              <g key={`${x}-${y}`}>
                <circle cx={x} cy={y} r="10" fill="#2A1E10" stroke="#F0B865" />
                <text x={x} y={y + 4} textAnchor="middle" fill="#F0B865" fontSize="11">+</text>
              </g>
            )),
          )}
          <polyline points="540,220 480,155 430,225 360,165 305,215 245,155 180,210 120,175" fill="none" stroke="#78B7FF" strokeWidth="2.5" strokeDasharray="5 4" markerEnd="url(#c2-neg)" />
          <line x1="160" y1="330" x2="520" y2="330" stroke="#5CE0A8" strokeWidth="3" markerEnd="url(#c2-em)" />
          <text x="340" y="320" textAnchor="middle" fill="#5CE0A8" fontSize="12.5">Applied Field E⃗ (left → right) ⇒ Electrons drift right → left</text>
          <text x="340" y="366" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">v_d ~ 10⁻⁴ m s⁻¹; mobility μ = |v_d| / E = eτ/m (m² V⁻¹ s⁻¹)</text>
        </g>
      )}

      {sceneId === 'scene-ch2-2-1' && stateId === 'fig2-5-micro-model' && (
        <g>
          <text x="340" y="36" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 2.5: Microscopic Tube Model — I = n e A v_d & J⃗ = σ E⃗</text>
          <rect x="110" y="120" width="460" height="140" rx="22" fill="#0B0A16" stroke="#7657FF" strokeWidth="2" />
          <ellipse cx="260" cy="190" rx="24" ry="70" fill="#181236" stroke="#5CE0A8" strokeWidth="2" />
          <ellipse cx="420" cy="190" rx="24" ry="70" fill="#181236" stroke="#5CE0A8" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="260" y1="120" x2="420" y2="120" stroke="#5CE0A8" strokeWidth="2" />
          <line x1="260" y1="260" x2="420" y2="260" stroke="#5CE0A8" strokeWidth="2" />
          <text x="340" y="106" textAnchor="middle" fill="#5CE0A8" fontSize="12.5">dx = v_d dt (cross-section A)</text>
          {[295, 340, 385].map((x) => (
            <g key={x}>
              <circle cx={x} cy="175" r="7" fill="#78B7FF" />
              <line x1={x - 10} y1="205" x2={x - 36} y2="205" stroke="#78B7FF" strokeWidth="2" markerEnd="url(#c2-neg)" />
            </g>
          ))}
          <text x="340" y="305" textAnchor="middle" fill="#E5DCFF" fontSize="13">dQ = e (n A v_d dt) ⇒ I = neAv_d, J = I/A = nev_d</text>
          <text x="340" y="335" textAnchor="middle" fill="#F0B865" fontSize="13">Substituting v_d = (eτ/m)E gives J⃗ = σE⃗ where σ = ne²τ/m</text>
        </g>
      )}

      {sceneId === 'scene-ch2-2-2' && stateId === 'fig2-8-ohms-law' && (
        <g>
          <text x="340" y="36" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 2.8: Macroscopic Ohm’s Law (V = IR) — Ohmic vs Non-Ohmic</text>
          <rect x="65" y="75" width="265" height="240" rx="10" fill="#0B0A16" stroke="#7657FF" />
          <line x1="105" y1="280" x2="300" y2="280" stroke="#9A96B0" strokeWidth="2" />
          <line x1="105" y1="280" x2="105" y2="105" stroke="#9A96B0" strokeWidth="2" />
          <line x1="105" y1="280" x2="285" y2="120" stroke="#5CE0A8" strokeWidth="3" />
          <text x="197" y="96" textAnchor="middle" fill="#5CE0A8" fontSize="12.5">(a) Ohmic (Slope = 1/R)</text>
          <text x="305" y="284" fill="#E5DCFF" fontSize="11">V</text>
          <text x="95" y="108" fill="#E5DCFF" fontSize="11">I</text>
          <text x="197" y="302" textAnchor="middle" fill="#9A96B0" fontSize="11">Straight line through origin</text>

          <rect x="355" y="75" width="265" height="240" rx="10" fill="#0B0A16" stroke="#F0B865" />
          <line x1="395" y1="280" x2="590" y2="280" stroke="#9A96B0" strokeWidth="2" />
          <line x1="395" y1="280" x2="395" y2="105" stroke="#9A96B0" strokeWidth="2" />
          <path d="M 395 280 Q 490 278 525 225 Q 555 170 570 115" fill="none" stroke="#F0B865" strokeWidth="3" />
          <text x="488" y="96" textAnchor="middle" fill="#F0B865" fontSize="12.5">(b) Non-Ohmic (e.g., Diode)</text>
          <text x="488" y="302" textAnchor="middle" fill="#9A96B0" fontSize="11">Non-linear I–V; R not constant</text>
          <text x="340" y="355" textAnchor="middle" fill="#E5DCFF" fontSize="13">R = V / I = ρ l / A (SI Unit: ohm Ω)</text>
        </g>
      )}

      {sceneId === 'scene-ch2-2-2' && stateId === 'fig2-9-10-series-parallel' && (
        <g>
          <text x="340" y="36" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figures 2.9–2.10: Resistors in Series vs Resistors in Parallel</text>
          <rect x="55" y="70" width="275" height="250" rx="12" fill="#0B0A16" stroke="#7657FF" />
          <text x="192" y="96" textAnchor="middle" fill="#7657FF" fontSize="13">Series Connection (Same I)</text>
          <line x1="75" y1="150" x2="310" y2="150" stroke="#E5DCFF" strokeWidth="2" />
          {[100, 170, 240].map((x, i) => (
            <g key={x}>
              <rect x={x} y="136" width="44" height="28" rx="4" fill="#181236" stroke="#7657FF" strokeWidth="2" />
              <text x={x + 22} y="154" textAnchor="middle" fill="#E5DCFF" fontSize="11">R_{i + 1}</text>
            </g>
          ))}
          <text x="192" y="210" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">V = V₁ + V₂ + V₃</text>
          <text x="192" y="245" textAnchor="middle" fill="#5CE0A8" fontSize="14">R_S = R₁ + R₂ + R₃</text>
          <text x="192" y="285" textAnchor="middle" fill="#9A96B0" fontSize="11.5">R_S &gt; every individual R</text>

          <rect x="350" y="70" width="275" height="250" rx="12" fill="#0B0A16" stroke="#5CE0A8" />
          <text x="488" y="96" textAnchor="middle" fill="#5CE0A8" fontSize="13">Parallel Connection (Same V)</text>
          <line x1="390" y1="125" x2="390" y2="205" stroke="#E5DCFF" strokeWidth="2" />
          <line x1="585" y1="125" x2="585" y2="205" stroke="#E5DCFF" strokeWidth="2" />
          {[125, 165, 205].map((y, i) => (
            <g key={y}>
              <line x1="390" y1={y} x2="585" y2={y} stroke="#E5DCFF" strokeWidth="2" />
              <rect x="462" y={y - 11} width="50" height="22" rx="4" fill="#102520" stroke="#5CE0A8" strokeWidth="2" />
              <text x="487" y={y + 4} textAnchor="middle" fill="#E5DCFF" fontSize="11">R_{i + 1}</text>
            </g>
          ))}
          <text x="488" y="245" textAnchor="middle" fill="#E5DCFF" fontSize="12">I = I₁ + I₂ + I₃</text>
          <text x="488" y="275" textAnchor="middle" fill="#5CE0A8" fontSize="13.5">1/R_P = 1/R₁ + 1/R₂ + 1/R₃</text>
          <text x="488" y="302" textAnchor="middle" fill="#9A96B0" fontSize="11.5">R_P &lt; smallest individual R</text>
        </g>
      )}

      {sceneId === 'scene-ch2-2-2' && stateId === 'fig2-13-14-temp-rho' && (
        <g>
          <text x="340" y="36" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figures 2.13–2.14: Temperature Dependence ρ(T) & Superconductivity</text>
          <rect x="65" y="75" width="265" height="235" rx="10" fill="#0B0A16" stroke="#F0B865" />
          <line x1="100" y1="270" x2="295" y2="270" stroke="#9A96B0" strokeWidth="2" />
          <line x1="100" y1="270" x2="100" y2="105" stroke="#9A96B0" strokeWidth="2" />
          <path d="M 105 245 Q 125 245 145 225 L 285 120" fill="none" stroke="#F0B865" strokeWidth="3" />
          <text x="197" y="96" textAnchor="middle" fill="#F0B865" fontSize="12.5">Metals (α &gt; 0): ρ ↑ with T</text>
          <text x="197" y="294" textAnchor="middle" fill="#9A96B0" fontSize="11">ρ_T = ρ₀[1 + α(T − T₀)] (Hg at 4.2 K: R=0)</text>

          <rect x="355" y="75" width="265" height="235" rx="10" fill="#0B0A16" stroke="#5CE0A8" />
          <line x1="395" y1="270" x2="585" y2="270" stroke="#9A96B0" strokeWidth="2" />
          <line x1="395" y1="270" x2="395" y2="105" stroke="#9A96B0" strokeWidth="2" />
          <path d="M 410 120 Q 435 230 575 258" fill="none" stroke="#5CE0A8" strokeWidth="3" />
          <text x="488" y="96" textAnchor="middle" fill="#5CE0A8" fontSize="12.5">Semiconductors (α &lt; 0): ρ ↓ with T</text>
          <text x="488" y="294" textAnchor="middle" fill="#9A96B0" fontSize="11">More carriers n liberated as T rises (Thermistor)</text>
          <text x="340" y="346" textAnchor="middle" fill="#E5DCFF" fontSize="13">ρ = m / (n e² τ) — Metals: τ↓ dominates; Semiconductors: n↑ dominates</text>
        </g>
      )}

      {sceneId === 'scene-ch2-2-3' && (
        <g>
          <text x="340" y="36" textAnchor="middle" fill="#E5DCFF" fontSize="14">
            {stateId === 'fig2-15-power'
              ? 'Figures 2.15–2.16: Electrical Power Transfer P = VI = I²R = V²/R'
              : 'Examples 2.15–2.16: Rated Bulbs in Parallel vs Series Brightness'}
          </text>
          <rect x="85" y="80" width="510" height="230" rx="14" fill="#0B0A16" stroke="#7657FF" />
          {stateId === 'fig2-15-power' ? (
            <g>
              <rect x="135" y="135" width="170" height="90" rx="10" fill="#181236" stroke="#7657FF" />
              <text x="220" y="168" textAnchor="middle" fill="#E5DCFF" fontSize="13">Battery (+ V −)</text>
              <text x="220" y="192" textAnchor="middle" fill="#5CE0A8" fontSize="12">Supplies dU = V dQ</text>
              <line x1="305" y1="180" x2="375" y2="180" stroke="#F0B865" strokeWidth="3" markerEnd="url(#c2-pos)" />
              <rect x="375" y="135" width="170" height="90" rx="10" fill="#2A1E10" stroke="#F0B865" />
              <text x="460" y="168" textAnchor="middle" fill="#F0B865" fontSize="13">Resistor R</text>
              <text x="460" y="192" textAnchor="middle" fill="#E5DCFF" fontSize="12">P = VI = I²R = V²/R</text>
              <text x="340" y="278" textAnchor="middle" fill="#5CE0A8" fontSize="13.5">Commercial Energy Unit: 1 kWh = 3.6 × 10⁶ J</text>
            </g>
          ) : (
            <g>
              <circle cx="215" cy="175" r="46" fill="#242012" stroke="#F0B865" strokeWidth="3" />
              <text x="215" y="172" textAnchor="middle" fill="#F0B865" fontSize="13">30 W Bulb</text>
              <text x="215" y="192" textAnchor="middle" fill="#E5DCFF" fontSize="11">Higher R (= 2R₆₀)</text>
              <circle cx="465" cy="175" r="46" fill="#102520" stroke="#5CE0A8" strokeWidth="3" />
              <text x="465" y="172" textAnchor="middle" fill="#5CE0A8" fontSize="13">60 W Bulb</text>
              <text x="465" y="192" textAnchor="middle" fill="#E5DCFF" fontSize="11">Lower R</text>
              <text x="340" y="260" textAnchor="middle" fill="#5CE0A8" fontSize="12.5">Parallel (same V, P = V²/R): 60 W brighter</text>
              <text x="340" y="286" textAnchor="middle" fill="#F0B865" fontSize="12.5">Series (same I, P = I²R): 30 W brighter! (20 W fuses across 440 V)</text>
            </g>
          )}
        </g>
      )}

      {sceneId === 'scene-ch2-2-4' && (
        <g>
          <text x="340" y="36" textAnchor="middle" fill="#E5DCFF" fontSize="14">
            {stateId === 'fig2-17-20-cell-ir'
              ? 'Figures 2.17–2.20: Cell EMF ε vs Terminal Voltage V = ε − Ir'
              : 'Figures 2.21–2.22: Cells in Series (nε, nr) vs Parallel (ε, r/n)'}
          </text>
          <rect x="85" y="75" width="510" height="245" rx="14" fill="#0B0A16" stroke="#7657FF" />
          {stateId === 'fig2-17-20-cell-ir' ? (
            <g>
              <rect x="145" y="120" width="390" height="80" rx="8" fill="none" stroke="#7657FF" strokeDasharray="6 4" strokeWidth="2" />
              <line x1="250" y1="138" x2="250" y2="182" stroke="#5CE0A8" strokeWidth="4" />
              <line x1="270" y1="148" x2="270" y2="172" stroke="#78B7FF" strokeWidth="3" />
              <text x="260" y="112" textAnchor="middle" fill="#5CE0A8" fontSize="12">Ideal ε</text>
              <rect x="350" y="145" width="75" height="30" rx="5" fill="#2A1E10" stroke="#F0B865" />
              <text x="387" y="165" textAnchor="middle" fill="#F0B865" fontSize="12">r (internal)</text>
              <rect x="275" y="245" width="130" height="34" rx="6" fill="#102520" stroke="#5CE0A8" />
              <text x="340" y="267" textAnchor="middle" fill="#5CE0A8" fontSize="12">External Load R</text>
              <text x="340" y="306" textAnchor="middle" fill="#E5DCFF" fontSize="13">V = ε − Ir = IR ⇒ r = [(ε − V) / V] R</text>
            </g>
          ) : (
            <g>
              <text x="215" y="135" textAnchor="middle" fill="#7657FF" fontSize="13">Series (n cells)</text>
              <text x="215" y="165" textAnchor="middle" fill="#E5DCFF" fontSize="12">ε_eq = nε, r_eq = nr</text>
              <text x="215" y="195" textAnchor="middle" fill="#5CE0A8" fontSize="13">I = nε / (R + nr)</text>
              <text x="215" y="225" textAnchor="middle" fill="#9A96B0" fontSize="11.5">Best when r &lt;&lt; R (I ≈ n I₁)</text>

              <line x1="340" y1="100" x2="340" y2="285" stroke="#35217B" strokeWidth="1.5" />
              <text x="465" y="135" textAnchor="middle" fill="#F0B865" fontSize="13">Parallel (n cells)</text>
              <text x="465" y="165" textAnchor="middle" fill="#E5DCFF" fontSize="12">ε_eq = ε, r_eq = r/n</text>
              <text x="465" y="195" textAnchor="middle" fill="#5CE0A8" fontSize="13">I = nε / (nR + r)</text>
              <text x="465" y="225" textAnchor="middle" fill="#9A96B0" fontSize="11.5">Best when r &gt;&gt; R (I ≈ n I₁)</text>
            </g>
          )}
        </g>
      )}

      {sceneId === 'scene-ch2-2-5' && (
        <g>
          <text x="340" y="36" textAnchor="middle" fill="#E5DCFF" fontSize="14">
            {stateId === 'fig2-23-24-kirchhoff'
              ? "Figures 2.23–2.24: Kirchhoff's Junction (KCR) & Loop (KVR) Rules"
              : stateId === 'fig2-25-wheatstone'
                ? 'Figure 2.25: Balanced Wheatstone Bridge (P/Q = R/S when I_G = 0)'
                : stateId === 'fig2-26-meter-bridge'
                  ? 'Figure 2.26: Meter Bridge — P/Q = l₁ / l₂ (1 m Uniform Manganin Wire)'
                  : 'Figures 2.27–2.29: Potentiometer Null Balance (ε₁/ε₂ = l₁/l₂ & r)'}
          </text>
          <rect x="65" y="70" width="550" height="260" rx="14" fill="#0B0A16" stroke="#7657FF" />
          {stateId === 'fig2-23-24-kirchhoff' && (
            <g>
              <circle cx="195" cy="185" r="8" fill="#5CE0A8" />
              <line x1="110" y1="130" x2="188" y2="178" stroke="#5CE0A8" strokeWidth="2.5" markerEnd="url(#c2-em)" />
              <line x1="110" y1="240" x2="188" y2="192" stroke="#5CE0A8" strokeWidth="2.5" markerEnd="url(#c2-em)" />
              <line x1="204" y1="185" x2="290" y2="135" stroke="#F0B865" strokeWidth="2.5" markerEnd="url(#c2-pos)" />
              <line x1="204" y1="185" x2="290" y2="235" stroke="#F0B865" strokeWidth="2.5" markerEnd="url(#c2-pos)" />
              <text x="195" y="290" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">KCR: I₁ + I₂ = I₃ + I₄ (Charge Conservation)</text>
              <rect x="370" y="120" width="195" height="115" rx="8" fill="none" stroke="#7657FF" strokeWidth="2" />
              <text x="468" y="175" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">Closed Loop ΣIR = Σ ε</text>
              <text x="468" y="290" textAnchor="middle" fill="#5CE0A8" fontSize="12.5">KVR: Energy Conservation</text>
            </g>
          )}
          {stateId === 'fig2-25-wheatstone' && (
            <g>
              <polygon points="340,95 495,190 340,285 185,190" fill="none" stroke="#7657FF" strokeWidth="2.5" />
              <line x1="340" y1="95" x2="340" y2="285" stroke="#5CE0A8" strokeWidth="2" />
              <circle cx="340" cy="190" r="18" fill="#102520" stroke="#5CE0A8" strokeWidth="2" />
              <text x="340" y="195" textAnchor="middle" fill="#5CE0A8" fontSize="13">G (I=0)</text>
              <text x="245" y="135" fill="#F0B865" fontSize="13">P</text>
              <text x="430" y="135" fill="#F0B865" fontSize="13">Q</text>
              <text x="245" y="255" fill="#F0B865" fontSize="13">R</text>
              <text x="430" y="255" fill="#F0B865" fontSize="13">S</text>
              <text x="340" y="316" textAnchor="middle" fill="#5CE0A8" fontSize="13.5">Balanced Bridge (V_B = V_D): P / Q = R / S</text>
            </g>
          )}
          {stateId === 'fig2-26-meter-bridge' && (
            <g>
              <rect x="135" y="110" width="410" height="16" fill="#2A1E10" stroke="#F0B865" />
              <rect x="175" y="96" width="90" height="32" rx="4" fill="#181236" stroke="#7657FF" />
              <text x="220" y="116" textAnchor="middle" fill="#E5DCFF" fontSize="12">Gap G₁: P</text>
              <rect x="415" y="96" width="90" height="32" rx="4" fill="#181236" stroke="#7657FF" />
              <text x="460" y="116" textAnchor="middle" fill="#E5DCFF" fontSize="12">Gap G₂: Q</text>
              <line x1="135" y1="245" x2="545" y2="245" stroke="#5CE0A8" strokeWidth="4" />
              <polygon points="365,243 355,222 375,222" fill="#F0B865" />
              <line x1="340" y1="126" x2="365" y2="222" stroke="#5CE0A8" strokeWidth="2" />
              <text x="250" y="270" textAnchor="middle" fill="#E5DCFF" fontSize="12">AJ = l₁</text>
              <text x="455" y="270" textAnchor="middle" fill="#E5DCFF" fontSize="12">JB = l₂ = 100 − l₁</text>
              <text x="340" y="308" textAnchor="middle" fill="#5CE0A8" fontSize="13.5">P = Q (l₁ / l₂); ρ = P (π a² / l)</text>
            </g>
          )}
          {stateId === 'fig2-27-29-potentiometer' && (
            <g>
              <rect x="120" y="100" width="440" height="42" rx="6" fill="#181236" stroke="#7657FF" />
              <text x="340" y="126" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">Primary Driver Battery (Bt) + Key K + Rheostat Rh → steady I</text>
              <line x1="120" y1="195" x2="560" y2="195" stroke="#5CE0A8" strokeWidth="4" />
              <text x="115" y="216" fill="#5CE0A8" fontSize="12">C</text>
              <text x="558" y="216" fill="#5CE0A8" fontSize="12">D</text>
              <polygon points="375,195 365,216 385,216" fill="#F0B865" />
              <text x="245" y="220" textAnchor="middle" fill="#F0B865" fontSize="12">Balancing length l (G = 0)</text>
              <text x="340" y="268" textAnchor="middle" fill="#E5DCFF" fontSize="13">Principle: ε = I r l ∝ l (draws zero current at null point)</text>
              <text x="340" y="298" textAnchor="middle" fill="#5CE0A8" fontSize="13">ε₁ / ε₂ = l₁ / l₂    |    r = R (l₁ − l₂) / l₂</text>
            </g>
          )}
        </g>
      )}

      {sceneId === 'scene-ch2-2-6' && (
        <g>
          <text x="340" y="36" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figures 2.30–2.34: Joule’s Heating Law (H = I²Rt) & Fuse Safety</text>
          <rect x="75" y="75" width="250" height="235" rx="12" fill="#0B0A16" stroke="#F0B865" />
          <text x="200" y="106" textAnchor="middle" fill="#F0B865" fontSize="13">Nichrome Heating Coil</text>
          <path d="M 115 160 Q 130 130 145 160 Q 160 190 175 160 Q 190 130 205 160 Q 220 190 235 160 Q 250 130 265 160 Q 280 190 290 160" fill="none" stroke="#F0B865" strokeWidth="4" />
          <text x="200" y="225" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">H = V I t = I² R t</text>
          <text x="200" y="255" textAnchor="middle" fill="#9A96B0" fontSize="11.5">High ρ + resists oxidation at red heat</text>

          <rect x="355" y="75" width="250" height="235" rx="12" fill="#0B0A16" stroke="#5CE0A8" />
          <text x="480" y="106" textAnchor="middle" fill="#5CE0A8" fontSize="13">Electric Fuse / Breaker</text>
          <rect x="405" y="148" width="150" height="40" rx="6" fill="#102520" stroke="#5CE0A8" />
          <line x1="420" y1="168" x2="540" y2="168" stroke="#F0B865" strokeWidth="3" strokeDasharray="4 2" />
          <text x="480" y="225" textAnchor="middle" fill="#E5DCFF" fontSize="12">Pb–Sn (&lt;15 A) | Cu (&gt;15 A)</text>
          <text x="480" y="255" textAnchor="middle" fill="#9A96B0" fontSize="11.5">Low melting point; melts in series on overload</text>
        </g>
      )}

      {sceneId === 'scene-ch2-2-7' && (
        <g>
          <text x="340" y="36" textAnchor="middle" fill="#E5DCFF" fontSize="14">
            {stateId === 'fig2-35-seebeck'
              ? 'Figure 2.35: Seebeck Effect — ΔT Across Dissimilar Junctions Drives EMF'
              : stateId === 'fig2-36-peltier'
                ? 'Figure 2.36: Peltier Effect — Reversible Heating & Cooling at Cu–Fe Junctions'
                : 'Figure 2.37: Positive (Cu) vs Negative (Fe) Thomson Effect'}
          </text>
          <rect x="75" y="75" width="530" height="240" rx="14" fill="#0B0A16" stroke="#7657FF" />
          {stateId === 'fig2-35-seebeck' && (
            <g>
              <circle cx="165" cy="190" r="34" fill="#101b36" stroke="#78B7FF" strokeWidth="2.5" />
              <text x="165" y="194" textAnchor="middle" fill="#78B7FF" fontSize="12">COLD (Ice)</text>
              <circle cx="515" cy="190" r="34" fill="#2A1810" stroke="#F0B865" strokeWidth="2.5" />
              <text x="515" y="194" textAnchor="middle" fill="#F0B865" fontSize="12">HOT</text>
              <line x1="199" y1="175" x2="481" y2="175" stroke="#F0B865" strokeWidth="3" />
              <text x="340" y="164" textAnchor="middle" fill="#F0B865" fontSize="12">Metal A (Cu)</text>
              <line x1="199" y1="205" x2="481" y2="205" stroke="#78B7FF" strokeWidth="3" />
              <text x="340" y="226" textAnchor="middle" fill="#78B7FF" fontSize="12">Metal B (Fe)</text>
              <text x="340" y="285" textAnchor="middle" fill="#5CE0A8" fontSize="13">Reversible EMF depends on metal pair & ΔT (Thermocouples / Waste heat power)</text>
            </g>
          )}
          {stateId === 'fig2-36-peltier' && (
            <g>
              <circle cx="185" cy="185" r="36" fill="#101b36" stroke="#78B7FF" strokeWidth="2.5" />
              <text x="185" y="180" textAnchor="middle" fill="#78B7FF" fontSize="11.5">Junction A</text>
              <text x="185" y="198" textAnchor="middle" fill="#5CE0A8" fontSize="11">COLD (Cu→Fe)</text>
              <circle cx="495" cy="185" r="36" fill="#2A1810" stroke="#F0B865" strokeWidth="2.5" />
              <text x="495" y="180" textAnchor="middle" fill="#F0B865" fontSize="11.5">Junction B</text>
              <text x="495" y="198" textAnchor="middle" fill="#F0B865" fontSize="11">HOT (Fe→Cu)</text>
              <line x1="221" y1="185" x2="459" y2="185" stroke="#7657FF" strokeWidth="3" markerEnd="url(#c2-uv)" />
              <text x="340" y="285" textAnchor="middle" fill="#E5DCFF" fontSize="13">Reversing battery current swaps Cold and Hot junctions</text>
            </g>
          )}
          {stateId === 'fig2-37-thomson' && (
            <g>
              <rect x="130" y="130" width="420" height="24" rx="4" fill="#2A1810" stroke="#F0B865" />
              <circle cx="340" cy="142" r="14" fill="#F0B865" />
              <text x="340" y="146" textAnchor="middle" fill="#000" fontSize="11" fontWeight="bold">C</text>
              <text x="235" y="116" textAnchor="middle" fill="#78B7FF" fontSize="12">AC: Heat absorbed (Cu +)</text>
              <text x="445" y="116" textAnchor="middle" fill="#F0B865" fontSize="12">CB: Heat evolved (Cu +)</text>
              <rect x="130" y="215" width="420" height="24" rx="4" fill="#181236" stroke="#78B7FF" />
              <circle cx="340" cy="227" r="14" fill="#F0B865" />
              <text x="340" y="231" textAnchor="middle" fill="#000" fontSize="11" fontWeight="bold">C</text>
              <text x="235" y="202" textAnchor="middle" fill="#F0B865" fontSize="12">CA: Heat evolved (Fe −)</text>
              <text x="445" y="202" textAnchor="middle" fill="#78B7FF" fontSize="12">BC: Heat absorbed (Fe −)</text>
              <text x="340" y="286" textAnchor="middle" fill="#5CE0A8" fontSize="13">Positive: Cu, Ag, Zn, Cd | Negative: Fe, Pt, Ni, Co, Hg | Reversible</text>
            </g>
          )}
        </g>
      )}
    </svg>
  );
};
