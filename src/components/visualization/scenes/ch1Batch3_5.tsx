import React from 'react';

const Markers35: React.FC = () => (
  <defs>
    <marker id="b3-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#5CE0A8" />
    </marker>
    <marker id="b3-uv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#7657FF" />
    </marker>
    <marker id="b3-pos" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#F0B865" />
    </marker>
    <marker id="b3-neg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#78B7FF" />
    </marker>
  </defs>
);

export const Ch1Batch3_5Canvas: React.FC<{
  sceneId: string;
  stateId: string;
  replayNonce: number;
}> = ({ sceneId, stateId, replayNonce }) => {
  const key = `${sceneId}-${stateId}-${replayNonce}`;

  if (sceneId === 'scene-ch1-1-4') {
    return (
      <svg key={key} viewBox="0 0 680 400" width="100%" role="img" aria-label="Electric dipole fields and torque" style={{ display: 'block', background: '#030307' }}>
        <Markers35 />
        {stateId === 'fig1-14-dipole' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 1.14: Electric Dipole Moment p Always Points From −q to +q</text>
            <line x1="120" y1="210" x2="560" y2="210" stroke="rgba(229,220,255,0.22)" />
            <circle cx="240" cy="210" r="16" fill="#101829" stroke="#78B7FF" strokeWidth="1.8" />
            <text x="240" y="215" textAnchor="middle" fill="#78B7FF" fontSize="14">−q</text>
            <circle cx="440" cy="210" r="16" fill="#1D1710" stroke="#F0B865" strokeWidth="1.8" />
            <text x="440" y="215" textAnchor="middle" fill="#F0B865" fontSize="14">+q</text>
            <circle cx="340" cy="210" r="3.5" fill="#E5DCFF" />
            <text x="340" y="228" textAnchor="middle" fill="#B6B3C9" fontSize="11.5">O (a | a)</text>
            {/* p arrow */}
            <line x1="274" y1="172" x2="406" y2="172" stroke="#7657FF" strokeWidth="3" markerEnd="url(#b3-uv)" />
            <text x="340" y="158" textAnchor="middle" fill="#E5DCFF" fontSize="13" fontFamily="IBM Plex Mono">p = 2qa î</text>
            {/* Field lines +q to -q */}
            <path d="M 432 194 Q 340 88 248 194" fill="none" stroke="rgba(92,224,168,0.6)" strokeWidth="1.6" markerEnd="url(#b3-em)" />
            <path d="M 432 226 Q 340 332 248 226" fill="none" stroke="rgba(92,224,168,0.6)" strokeWidth="1.6" markerEnd="url(#b3-em)" />
          </g>
        )}

        {stateId === 'fig1-15-axial' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figures 1.15–1.16: Axial Dipole Field E_tot Lies Along +p</text>
            <line x1="90" y1="215" x2="610" y2="215" stroke="rgba(229,220,255,0.22)" />
            <circle cx="170" cy="215" r="14" fill="#101829" stroke="#78B7FF" />
            <text x="170" y="220" textAnchor="middle" fill="#78B7FF" fontSize="12">−q</text>
            <circle cx="290" cy="215" r="14" fill="#1D1710" stroke="#F0B865" />
            <text x="290" y="220" textAnchor="middle" fill="#F0B865" fontSize="12">+q</text>
            <line x1="194" y1="184" x2="266" y2="184" stroke="#7657FF" strokeWidth="2.4" markerEnd="url(#b3-uv)" />
            <text x="230" y="172" textAnchor="middle" fill="#E5DCFF" fontSize="12">p</text>

            {/* Axial point C */}
            <circle cx="445" cy="215" r="5" fill="#E5DCFF" />
            <text x="445" y="238" textAnchor="middle" fill="#E5DCFF" fontSize="12">C (r from O)</text>
            <line x1="445" y1="202" x2="574" y2="202" stroke="#F0B865" strokeWidth="2.4" markerEnd="url(#b3-pos)" />
            <text x="562" y="190" fill="#F0B865" fontSize="11.5">E₊ (stronger)</text>
            <line x1="445" y1="226" x2="385" y2="226" stroke="#78B7FF" strokeWidth="2" markerEnd="url(#b3-neg)" />
            <text x="380" y="246" textAnchor="end" fill="#78B7FF" fontSize="11.5">E₋</text>
            <line x1="445" y1="274" x2="540" y2="274" stroke="#5CE0A8" strokeWidth="2.8" markerEnd="url(#b3-em)" />
            <text x="495" y="298" textAnchor="middle" fill="#5CE0A8" fontSize="12.5" fontFamily="IBM Plex Mono">E_tot ≈ 2p / (4πε₀r³)</text>
          </g>
        )}

        {stateId === 'fig1-17-equatorial' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 1.17: Equatorial Field — Perpendicular Parts Cancel, Net Is Along −p</text>
            <line x1="120" y1="290" x2="560" y2="290" stroke="rgba(229,220,255,0.22)" />
            <line x1="340" y1="90" x2="340" y2="330" stroke="rgba(229,220,255,0.18)" strokeDasharray="4 4" />
            <circle cx="240" cy="290" r="14" fill="#101829" stroke="#78B7FF" />
            <text x="240" y="295" textAnchor="middle" fill="#78B7FF" fontSize="12">−q</text>
            <circle cx="440" cy="290" r="14" fill="#1D1710" stroke="#F0B865" />
            <text x="440" y="295" textAnchor="middle" fill="#F0B865" fontSize="12">+q</text>
            <line x1="264" y1="316" x2="416" y2="316" stroke="#7657FF" strokeWidth="2.2" markerEnd="url(#b3-uv)" />
            <text x="340" y="334" textAnchor="middle" fill="#E5DCFF" fontSize="12">+p</text>

            {/* Point C */}
            <line x1="240" y1="290" x2="340" y2="160" stroke="rgba(229,220,255,0.28)" />
            <line x1="440" y1="290" x2="340" y2="160" stroke="rgba(229,220,255,0.28)" />
            <circle cx="340" cy="160" r="5" fill="#E5DCFF" />
            <text x="352" y="158" fill="#E5DCFF" fontSize="12">C</text>

            {/* E+ up-left, E- down-left */}
            <line x1="340" y1="160" x2="274" y2="96" stroke="#F0B865" strokeWidth="2" markerEnd="url(#b3-pos)" />
            <text x="266" y="96" textAnchor="end" fill="#F0B865" fontSize="11.5">E₊</text>
            <line x1="340" y1="160" x2="274" y2="224" stroke="#78B7FF" strokeWidth="2" markerEnd="url(#b3-neg)" />
            <text x="266" y="232" textAnchor="end" fill="#78B7FF" fontSize="11.5">E₋</text>
            {/* Net along -p */}
            <line x1="340" y1="160" x2="210" y2="160" stroke="#5CE0A8" strokeWidth="2.8" markerEnd="url(#b3-em)" />
            <text x="196" y="164" textAnchor="end" fill="#5CE0A8" fontSize="12" fontFamily="IBM Plex Mono">E_tot ≈ −p/(4πε₀r³)</text>
          </g>
        )}

        {stateId === 'fig1-18-torque' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 1.18: Couple Torque τ = p × E Rotates Dipole Toward Uniform E</text>
            {[120, 175, 230, 285].map((y) => (
              <line key={y} x1="80" y1={y} x2="580" y2={y} stroke="rgba(118,87,255,0.35)" strokeWidth="1.5" markerEnd="url(#b3-uv)" />
            ))}
            <text x="592" y="124" fill="#E5DCFF" fontSize="12">E</text>
            <line x1="275" y1="265" x2="405" y2="145" stroke="#E5DCFF" strokeWidth="3" />
            <circle cx="275" cy="265" r="12" fill="#101829" stroke="#78B7FF" />
            <text x="275" y="269" textAnchor="middle" fill="#78B7FF" fontSize="11">−q</text>
            <circle cx="405" cy="145" r="12" fill="#1D1710" stroke="#F0B865" />
            <text x="405" y="149" textAnchor="middle" fill="#F0B865" fontSize="11">+q</text>
            <line x1="418" y1="145" x2="504" y2="145" stroke="#5CE0A8" strokeWidth="2.5" markerEnd="url(#b3-em)" />
            <text x="510" y="149" fill="#5CE0A8" fontSize="12">+qE</text>
            <line x1="262" y1="265" x2="176" y2="265" stroke="#5CE0A8" strokeWidth="2.5" markerEnd="url(#b3-em)" />
            <text x="168" y="269" textAnchor="end" fill="#5CE0A8" fontSize="12">−qE</text>
            <text x="340" y="340" textAnchor="middle" fill="#E5DCFF" fontSize="12.5" fontFamily="IBM Plex Mono">τ = pE sinθ (into page ⊗) · Net force = 0</text>
          </g>
        )}
      </svg>
    );
  }

  if (sceneId === 'scene-ch1-1-5') {
    return (
      <svg key={key} viewBox="0 0 680 400" width="100%" role="img" aria-label="Electrostatic potential and equipotentials" style={{ display: 'block', background: '#030307' }}>
        <Markers35 />
        {stateId === 'fig1-23-motion' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 1.23: Positive Charge Moves High V → Low V; Negative Moves Low V → High V</text>
            <rect x="52" y="78" width="576" height="122" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
            <circle cx="114" cy="140" r="14" fill="#1D1710" stroke="#F0B865" />
            <text x="114" y="144" textAnchor="middle" fill="#F0B865" fontSize="12">+q</text>
            <text x="230" y="114" fill="#E5DCFF" fontSize="12">V_P &gt; V_Q &gt; V_R</text>
            <circle cx="240" cy="144" r="10" fill="#1D1710" stroke="#F0B865" />
            <text x="240" y="148" textAnchor="middle" fill="#F0B865" fontSize="10">+q′</text>
            <line x1="256" y1="144" x2="466" y2="144" stroke="#5CE0A8" strokeWidth="2.4" markerEnd="url(#b3-em)" />
            <text x="360" y="168" textAnchor="middle" fill="#5CE0A8" fontSize="12">+q′ moves P → Q → R (High V to Low V)</text>

            <rect x="52" y="220" width="576" height="122" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
            <circle cx="114" cy="282" r="14" fill="#1D1710" stroke="#F0B865" />
            <text x="114" y="286" textAnchor="middle" fill="#F0B865" fontSize="12">+q</text>
            <circle cx="470" cy="282" r="10" fill="#101829" stroke="#78B7FF" />
            <text x="470" y="286" textAnchor="middle" fill="#78B7FF" fontSize="10">−q′</text>
            <line x1="454" y1="282" x2="244" y2="282" stroke="#78B7FF" strokeWidth="2.4" markerEnd="url(#b3-neg)" />
            <text x="350" y="308" textAnchor="middle" fill="#78B7FF" fontSize="12">−q′ moves R → Q → P (Low V to High V)</text>
          </g>
        )}

        {stateId === 'fig1-25-dipole-v' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 1.25: Potential Due to Electric Dipole V = (p cosθ) / (4πε₀r²)</text>
            <circle cx="240" cy="290" r="12" fill="#101829" stroke="#78B7FF" />
            <text x="240" y="294" textAnchor="middle" fill="#78B7FF" fontSize="11">−q</text>
            <circle cx="380" cy="290" r="12" fill="#1D1710" stroke="#F0B865" />
            <text x="380" y="294" textAnchor="middle" fill="#F0B865" fontSize="11">+q</text>
            <circle cx="310" cy="290" r="3.5" fill="#E5DCFF" />
            <text x="310" y="310" textAnchor="middle" fill="#B6B3C9" fontSize="11">O</text>
            <circle cx="468" cy="116" r="5" fill="#5CE0A8" />
            <text x="480" y="120" fill="#5CE0A8" fontSize="12">P</text>
            <line x1="310" y1="290" x2="468" y2="116" stroke="#7657FF" strokeWidth="2" />
            <line x1="240" y1="290" x2="468" y2="116" stroke="rgba(120,183,255,0.5)" strokeDasharray="4 3" />
            <line x1="380" y1="290" x2="468" y2="116" stroke="rgba(240,184,101,0.5)" strokeDasharray="4 3" />
            <text x="380" y="220" fill="#B6B3C9" fontSize="11.5">r₁</text>
            <text x="366" y="176" fill="#E5DCFF" fontSize="11.5">r</text>
            <text x="306" y="196" fill="#78B7FF" fontSize="11.5">r₂</text>
            <text x="348" y="280" fill="#E5DCFF" fontSize="12">θ</text>
            <text x="340" y="356" textAnchor="middle" fill="#5CE0A8" fontSize="12.5" fontFamily="IBM Plex Mono">On equatorial plane (θ = 90°): cos90° = 0 ⇒ V = 0</text>
          </g>
        )}

        {stateId === 'fig1-26-equipotential' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figures 1.26–1.27: Equipotential Surfaces Are Everywhere Normal to E</text>
            {/* Point charge concentric spheres */}
            <circle cx="195" cy="215" r="105" fill="none" stroke="#7657FF" strokeDasharray="5 4" />
            <circle cx="195" cy="215" r="72" fill="none" stroke="#7657FF" strokeDasharray="5 4" />
            <circle cx="195" cy="215" r="40" fill="none" stroke="#7657FF" strokeDasharray="5 4" />
            <circle cx="195" cy="215" r="11" fill="#1D1710" stroke="#F0B865" />
            <text x="195" y="219" textAnchor="middle" fill="#F0B865" fontSize="11">+</text>
            {[0, 90, 180, 270].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return <line key={deg} x1={195 + 16 * Math.cos(rad)} y1={215 + 16 * Math.sin(rad)} x2={195 + 122 * Math.cos(rad)} y2={215 + 122 * Math.sin(rad)} stroke="#5CE0A8" strokeWidth="1.6" markerEnd="url(#b3-em)" />;
            })}
            <text x="195" y="354" textAnchor="middle" fill="#B6B3C9" fontSize="12">Spherical equipotentials</text>

            {/* Uniform field planes */}
            {[440, 495, 550].map((x) => (
              <line key={x} x1={x} y1="120" x2={x} y2="300" stroke="#7657FF" strokeWidth="2" strokeDasharray="5 4" />
            ))}
            {[150, 210, 270].map((y) => (
              <line key={y} x1="406" y1={y} x2="594" y2={y} stroke="#5CE0A8" strokeWidth="2" markerEnd="url(#b3-em)" />
            ))}
            <text x="500" y="354" textAnchor="middle" fill="#B6B3C9" fontSize="12">Planar equipotentials (E ⊥ planes)</text>
          </g>
        )}

        {stateId === 'ex1-14-graph' && (
          <g>
            <text x="340" y="34" textAnchor="middle" fill="#E5DCFF" fontSize="13.5">Example 1.14: Obtaining E(x) = −dV/dx From V(x) Graph</text>
            {/* Top V(x) */}
            <line x1="96" y1="168" x2="600" y2="168" stroke="#7C7894" />
            <line x1="96" y1="62" x2="96" y2="174" stroke="#7C7894" />
            <text x="86" y="74" textAnchor="end" fill="#7657FF" fontSize="11">V (V)</text>
            <text x="86" y="90" textAnchor="end" fill="#B6B3C9" fontSize="10.5">25</text>
            <polyline points="96,168 186,86 456,86 546,168" fill="none" stroke="#7657FF" strokeWidth="2.6" />
            {[1, 2, 3, 4, 5].map((n) => (
              <text key={n} x={96 + n * 90} y="184" textAnchor="middle" fill="#7C7894" fontSize="10.5">{n}</text>
            ))}

            {/* Bottom E(x) */}
            <line x1="96" y1="290" x2="600" y2="290" stroke="#7C7894" />
            <line x1="96" y1="214" x2="96" y2="358" stroke="#7C7894" />
            <text x="86" y="226" textAnchor="end" fill="#5CE0A8" fontSize="11">E (V/cm)</text>
            <text x="86" y="244" textAnchor="end" fill="#B6B3C9" fontSize="10.5">+25</text>
            <text x="86" y="344" textAnchor="end" fill="#B6B3C9" fontSize="10.5">−25</text>
            <line x1="96" y1="340" x2="186" y2="340" stroke="#5CE0A8" strokeWidth="2.8" />
            <line x1="186" y1="290" x2="456" y2="290" stroke="#5CE0A8" strokeWidth="2.8" />
            <line x1="456" y1="240" x2="546" y2="240" stroke="#5CE0A8" strokeWidth="2.8" />
            <text x="580" y="306" fill="#7C7894" fontSize="11">x (cm)</text>
          </g>
        )}

        {stateId === 'fig1-29-dipole-u' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 1.29: Dipole Potential Energy U = −pE cosθ</text>
            {[
              { x: 130, title: 'θ = 0° (Parallel)', u: 'U = −pE (Min · Stable)', col: '#5CE0A8' },
              { x: 340, title: 'θ = 90° (Perpendicular)', u: 'U = 0 (Reference)', col: '#E5DCFF' },
              { x: 550, title: 'θ = 180° (Anti-parallel)', u: 'U = +pE (Max · Unstable)', col: '#F0B865' },
            ].map((c, idx) => (
              <g key={c.title}>
                <rect x={c.x - 90} y="82" width="180" height="240" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
                <text x={c.x} y="110" textAnchor="middle" fill="#E5DCFF" fontSize="12">{c.title}</text>
                <line x1={c.x - 58} y1="180" x2={c.x + 58} y2="180" stroke="rgba(118,87,255,0.4)" strokeWidth="2" markerEnd="url(#b3-uv)" />
                {idx === 0 && (
                  <line x1={c.x - 36} y1="205" x2={c.x + 36} y2="205" stroke="#5CE0A8" strokeWidth="3" markerEnd="url(#b3-em)" />
                )}
                {idx === 1 && (
                  <line x1={c.x} y1="242" x2={c.x} y2="170" stroke="#E5DCFF" strokeWidth="3" markerEnd="url(#b3-uv)" />
                )}
                {idx === 2 && (
                  <line x1={c.x + 36} y1="205" x2={c.x - 36} y2="205" stroke="#F0B865" strokeWidth="3" markerEnd="url(#b3-pos)" />
                )}
                <text x={c.x} y="290" textAnchor="middle" fill={c.col} fontSize="11.5" fontFamily="IBM Plex Mono">{c.u}</text>
              </g>
            ))}
          </g>
        )}
      </svg>
    );
  }

  if (sceneId === 'scene-ch1-1-6') {
    return (
      <svg key={key} viewBox="0 0 680 400" width="100%" role="img" aria-label="Electric flux and Gauss law applications" style={{ display: 'block', background: '#030307' }}>
        <Markers35 />
        {stateId === 'fig1-31-flux' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 1.31: Electric Flux Φ_E = E·A = EA cosθ</text>
            {[
              { x: 130, label: '(a) θ = 0°: Φ = EA', tilt: 0 },
              { x: 340, label: '(b) θ = 90°: Φ = 0', tilt: 90 },
              { x: 550, label: '(c) General θ: EA cosθ', tilt: 35 },
            ].map((item) => (
              <g key={item.label}>
                <rect x={item.x - 92} y="78" width="184" height="248" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
                {[150, 195, 240].map((y) => (
                  <line key={y} x1={item.x - 66} y1={y} x2={item.x + 66} y2={y} stroke="#7657FF" strokeWidth="1.6" markerEnd="url(#b3-uv)" />
                ))}
                {item.tilt === 0 && <rect x={item.x - 6} y="140" width="12" height="110" fill="rgba(240,184,101,0.22)" stroke="#F0B865" />}
                {item.tilt === 90 && <rect x={item.x - 50} y="190" width="100" height="10" fill="rgba(240,184,101,0.22)" stroke="#F0B865" />}
                {item.tilt === 35 && <polygon points={`${item.x - 16},145 ${item.x + 18},245 ${item.x + 8},250 ${item.x - 26},150`} fill="rgba(240,184,101,0.22)" stroke="#F0B865" />}
                <text x={item.x} y="302" textAnchor="middle" fill="#5CE0A8" fontSize="11.5">{item.label}</text>
              </g>
            ))}
          </g>
        )}

        {stateId === 'fig1-34-gauss' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figures 1.34–1.35: Flux Depends Only on Q_encl (Φ = Q_encl / ε₀)</text>
            <path d="M 160 215 Q 200 105 345 100 Q 495 105 520 220 Q 485 325 335 322 Q 190 315 160 215 Z" fill="none" stroke="#5CE0A8" strokeWidth="1.8" strokeDasharray="6 4" />
            <circle cx="340" cy="210" r="76" fill="none" stroke="#7657FF" strokeWidth="1.8" strokeDasharray="4 3" />
            <circle cx="340" cy="210" r="14" fill="#1D1710" stroke="#F0B865" />
            <text x="340" y="215" textAnchor="middle" fill="#F0B865" fontSize="13">+Q</text>
            <circle cx="570" cy="146" r="11" fill="#101829" stroke="#78B7FF" />
            <text x="570" y="176" textAnchor="middle" fill="#78B7FF" fontSize="11.5">Outside (−10q): 0 net flux</text>
            <text x="340" y="362" textAnchor="middle" fill="#5CE0A8" fontSize="12.5" fontFamily="IBM Plex Mono">Φ(A₁) = Φ(A₂) = Q_encl / ε₀</text>
          </g>
        )}

        {stateId === 'fig1-37-wire-sheet' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Gauss Law Applications: Infinite Wire, Plane Sheet &amp; Parallel Sheets</text>
            <rect x="40" y="76" width="188" height="252" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
            <text x="134" y="100" textAnchor="middle" fill="#E5DCFF" fontSize="12">Infinite Wire (λ)</text>
            <line x1="134" y1="120" x2="134" y2="275" stroke="#F0B865" strokeWidth="3" />
            <rect x="94" y="144" width="80" height="106" fill="none" stroke="#5CE0A8" strokeDasharray="4 3" />
            <line x1="174" y1="196" x2="212" y2="196" stroke="#7657FF" strokeWidth="2" markerEnd="url(#b3-uv)" />
            <text x="134" y="308" textAnchor="middle" fill="#5CE0A8" fontSize="11.5" fontFamily="IBM Plex Mono">E = λ/(2πε₀r)</text>

            <rect x="246" y="76" width="188" height="252" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
            <text x="340" y="100" textAnchor="middle" fill="#E5DCFF" fontSize="12">Single Sheet (σ)</text>
            <rect x="334" y="122" width="12" height="150" fill="rgba(240,184,101,0.28)" stroke="#F0B865" />
            <line x1="346" y1="196" x2="404" y2="196" stroke="#7657FF" strokeWidth="2" markerEnd="url(#b3-uv)" />
            <line x1="334" y1="196" x2="276" y2="196" stroke="#7657FF" strokeWidth="2" markerEnd="url(#b3-uv)" />
            <text x="340" y="308" textAnchor="middle" fill="#5CE0A8" fontSize="11.5" fontFamily="IBM Plex Mono">E = σ/(2ε₀)</text>

            <rect x="452" y="76" width="188" height="252" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
            <text x="546" y="100" textAnchor="middle" fill="#E5DCFF" fontSize="12">Parallel ±σ Sheets</text>
            <rect x="506" y="126" width="10" height="140" fill="rgba(240,184,101,0.28)" stroke="#F0B865" />
            <rect x="576" y="126" width="10" height="140" fill="rgba(120,183,255,0.28)" stroke="#78B7FF" />
            {[160, 196, 232].map((y) => (
              <line key={y} x1="520" y1={y} x2="570" y2={y} stroke="#5CE0A8" strokeWidth="2" markerEnd="url(#b3-em)" />
            ))}
            <text x="546" y="308" textAnchor="middle" fill="#5CE0A8" fontSize="11.5" fontFamily="IBM Plex Mono">Inside: σ/ε₀ · Out: 0</text>
          </g>
        )}

        {stateId === 'fig1-40-shell' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figures 1.40–1.41: Uniformly Charged Spherical Shell (E = 0 Inside)</text>
            {/* Shell */}
            <circle cx="170" cy="210" r="76" fill="none" stroke="#F0B865" strokeWidth="3" />
            <circle cx="170" cy="210" r="46" fill="none" stroke="#5CE0A8" strokeDasharray="4 3" />
            <circle cx="170" cy="210" r="108" fill="none" stroke="#7657FF" strokeDasharray="4 3" />
            <text x="170" y="214" textAnchor="middle" fill="#5CE0A8" fontSize="12">r &lt; R: E = 0</text>
            <text x="170" y="346" textAnchor="middle" fill="#B6B3C9" fontSize="12">Shell radius R, charge +Q</text>

            {/* E vs r graph */}
            <line x1="360" y1="295" x2="620" y2="295" stroke="#7C7894" />
            <line x1="360" y1="100" x2="360" y2="295" stroke="#7C7894" />
            <text x="350" y="112" textAnchor="end" fill="#5CE0A8" fontSize="12">E</text>
            <text x="616" y="314" fill="#7C7894" fontSize="12">r</text>
            <line x1="360" y1="295" x2="435" y2="295" stroke="#5CE0A8" strokeWidth="3" />
            <text x="435" y="314" textAnchor="middle" fill="#F0B865" fontSize="12">R</text>
            <line x1="435" y1="295" x2="435" y2="128" stroke="rgba(240,184,101,0.45)" strokeDasharray="3 3" />
            <path d="M 435 128 Q 480 232 604 276" fill="none" stroke="#5CE0A8" strokeWidth="2.8" />
            <text x="520" y="176" fill="#5CE0A8" fontSize="11.5" fontFamily="IBM Plex Mono">E = kQ / r² (r ≥ R)</text>
          </g>
        )}
      </svg>
    );
  }

  return null;
};
