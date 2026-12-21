import React from 'react';

const Markers: React.FC = () => (
  <defs>
    <marker id="b1-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#5CE0A8" />
    </marker>
    <marker id="b1-uv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#7657FF" />
    </marker>
    <marker id="b1-pos" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#F0B865" />
    </marker>
    <marker id="b1-neg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#78B7FF" />
    </marker>
    <marker id="b1-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#F27C8F" />
    </marker>
  </defs>
);

export const Ch1Batch1_2Canvas: React.FC<{
  sceneId: string;
  stateId: string;
  replayNonce: number;
}> = ({ sceneId, stateId, replayNonce }) => {
  const key = `${sceneId}-${stateId}-${replayNonce}`;

  if (sceneId === 'scene-ch1-1-2') {
    return (
      <svg key={key} viewBox="0 0 680 400" width="100%" role="img" aria-label="Coulomb law force diagram" style={{ display: 'block', background: '#030307' }}>
        <Markers />
        {stateId === 'fig1-2-pair' && (
          <g>
            <text x="340" y="42" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 1.2: Coulomb Force Between Two Positive Point Charges</text>
            <line x1="180" y1="210" x2="500" y2="210" stroke="rgba(229,220,255,0.22)" strokeDasharray="5 4" />
            <circle cx="180" cy="210" r="18" fill="#1D1710" stroke="#F0B865" strokeWidth="1.8" />
            <text x="180" y="215" textAnchor="middle" fill="#F0B865" fontSize="15">+</text>
            <text x="180" y="248" textAnchor="middle" fill="#F0B865" fontSize="13">q₁</text>

            <circle cx="430" cy="210" r="18" fill="#1D1710" stroke="#F0B865" strokeWidth="1.8" />
            <text x="430" y="215" textAnchor="middle" fill="#F0B865" fontSize="15">+</text>
            <text x="430" y="248" textAnchor="middle" fill="#F0B865" fontSize="13">q₂</text>

            <line x1="206" y1="194" x2="274" y2="194" stroke="#7657FF" strokeWidth="2" markerEnd="url(#b1-uv)" />
            <text x="240" y="182" textAnchor="middle" fill="#E5DCFF" fontSize="12" fontFamily="IBM Plex Mono">r̂₁₂</text>

            <line x1="452" y1="210" x2="578" y2="210" stroke="#5CE0A8" strokeWidth="2.6" markerEnd="url(#b1-em)" />
            <text x="520" y="194" textAnchor="middle" fill="#5CE0A8" fontSize="13" fontFamily="IBM Plex Mono">F₂₁ = k q₁q₂/r² r̂₁₂</text>

            <line x1="180" y1="286" x2="430" y2="286" stroke="#7C7894" strokeWidth="1.2" />
            <text x="305" y="306" textAnchor="middle" fill="#B6B3C9" fontSize="12.5">distance r</text>
          </g>
        )}

        {stateId === 'newton-third-pair' && (
          <g>
            <text x="340" y="42" textAnchor="middle" fill="#E5DCFF" fontSize="14">Newton’s Third Law: Equal and Opposite Pair Forces (F₁₂ = −F₂₁)</text>
            <line x1="120" y1="210" x2="560" y2="210" stroke="rgba(229,220,255,0.2)" strokeDasharray="4 4" />
            <circle cx="240" cy="210" r="18" fill="#1D1710" stroke="#F0B865" strokeWidth="1.8" />
            <text x="240" y="215" textAnchor="middle" fill="#F0B865" fontSize="15">+</text>
            <text x="240" y="248" textAnchor="middle" fill="#F0B865" fontSize="13">q₁</text>

            <circle cx="440" cy="210" r="18" fill="#1D1710" stroke="#F0B865" strokeWidth="1.8" />
            <text x="440" y="215" textAnchor="middle" fill="#F0B865" fontSize="15">+</text>
            <text x="440" y="248" textAnchor="middle" fill="#F0B865" fontSize="13">q₂</text>

            <line x1="218" y1="210" x2="108" y2="210" stroke="#5CE0A8" strokeWidth="2.6" markerEnd="url(#b1-em)" />
            <text x="155" y="190" textAnchor="middle" fill="#5CE0A8" fontSize="13" fontFamily="IBM Plex Mono">F₁₂</text>

            <line x1="462" y1="210" x2="572" y2="210" stroke="#5CE0A8" strokeWidth="2.6" markerEnd="url(#b1-em)" />
            <text x="525" y="190" textAnchor="middle" fill="#5CE0A8" fontSize="13" fontFamily="IBM Plex Mono">F₂₁</text>

            <text x="340" y="310" textAnchor="middle" fill="#E5DCFF" fontSize="13" fontFamily="IBM Plex Mono">
              r̂₂₁ = −r̂₁₂   ⇒   F₁₂ = −F₂₁   (|F₁₂| = |F₂₁|)
            </text>
          </g>
        )}

        {stateId === 'unlike-and-medium' && (
          <g>
            <text x="340" y="40" textAnchor="middle" fill="#E5DCFF" fontSize="14">Example 1.2: Attraction in Vacuum vs Inside Water (ε_r = 80)</text>
            {/* Vacuum */}
            <rect x="44" y="74" width="592" height="120" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
            <text x="64" y="100" fill="#E5DCFF" fontSize="12.5">Case (b) Vacuum (ε_r = 1), r = 1 m</text>
            <circle cx="190" cy="146" r="14" fill="#1D1710" stroke="#F0B865" />
            <text x="190" y="151" textAnchor="middle" fill="#F0B865" fontSize="13">+2 μC</text>
            <circle cx="470" cy="146" r="14" fill="#101829" stroke="#78B7FF" />
            <text x="470" y="151" textAnchor="middle" fill="#78B7FF" fontSize="13">−3 μC</text>
            <line x1="210" y1="146" x2="310" y2="146" stroke="#5CE0A8" strokeWidth="2.6" markerEnd="url(#b1-em)" />
            <line x1="450" y1="146" x2="350" y2="146" stroke="#5CE0A8" strokeWidth="2.6" markerEnd="url(#b1-em)" />
            <text x="330" y="128" textAnchor="middle" fill="#5CE0A8" fontSize="12" fontFamily="IBM Plex Mono">54 × 10⁻³ N (54 mN)</text>

            {/* Water */}
            <rect x="44" y="214" width="592" height="132" rx="6" fill="#07101d" stroke="rgba(120,183,255,0.35)" />
            <text x="64" y="240" fill="#78B7FF" fontSize="12.5">Case (c) Water (ε_r = 80), r = 1 m — Force reduced 80 times</text>
            <circle cx="190" cy="292" r="14" fill="#1D1710" stroke="#F0B865" />
            <text x="190" y="297" textAnchor="middle" fill="#F0B865" fontSize="13">+2 μC</text>
            <circle cx="470" cy="292" r="14" fill="#101829" stroke="#78B7FF" />
            <text x="470" y="297" textAnchor="middle" fill="#78B7FF" fontSize="13">−3 μC</text>
            <line x1="210" y1="292" x2="238" y2="292" stroke="#5CE0A8" strokeWidth="2" markerEnd="url(#b1-em)" />
            <line x1="450" y1="292" x2="422" y2="292" stroke="#5CE0A8" strokeWidth="2" markerEnd="url(#b1-em)" />
            <text x="330" y="296" textAnchor="middle" fill="#5CE0A8" fontSize="12" fontFamily="IBM Plex Mono">0.675 × 10⁻³ N (0.675 mN)</text>
          </g>
        )}

        {stateId === 'ex1-3-pendulum' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Example 1.3: Charged Identical Spheres &amp; Free-Body Diagram</text>
            {/* Left: two-sphere geometry */}
            <line x1="120" y1="74" x2="260" y2="74" stroke="#4D4966" strokeWidth="3" />
            <line x1="190" y1="74" x2="190" y2="274" stroke="rgba(229,220,255,0.22)" strokeDasharray="3 3" />
            <line x1="190" y1="74" x2="122" y2="264" stroke="#B6B3C9" strokeWidth="1.6" />
            <line x1="190" y1="74" x2="258" y2="264" stroke="#B6B3C9" strokeWidth="1.6" />
            <circle cx="122" cy="264" r="11" fill="#1D1710" stroke="#F0B865" strokeWidth="1.6" />
            <circle cx="258" cy="264" r="11" fill="#1D1710" stroke="#F0B865" strokeWidth="1.6" />
            <text x="122" y="268" textAnchor="middle" fill="#F0B865" fontSize="11">+</text>
            <text x="258" y="268" textAnchor="middle" fill="#F0B865" fontSize="11">+</text>
            <text x="206" y="138" fill="#E5DCFF" fontSize="12">θ = 30°</text>
            <text x="142" y="176" fill="#B6B3C9" fontSize="11.5">L</text>
            <line x1="122" y1="296" x2="258" y2="296" stroke="#7C7894" />
            <text x="190" y="314" textAnchor="middle" fill="#B6B3C9" fontSize="12">r = 2a = 2L sinθ</text>

            {/* Right: FBD of right sphere */}
            <rect x="360" y="72" width="276" height="270" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
            <text x="498" y="96" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">Free-body diagram (right sphere)</text>
            <circle cx="486" cy="212" r="9" fill="#1D1710" stroke="#F0B865" />
            {/* T cosθ up */}
            <line x1="486" y1="202" x2="486" y2="124" stroke="#7657FF" strokeWidth="2" markerEnd="url(#b1-uv)" />
            <text x="496" y="134" fill="#E5DCFF" fontSize="11.5" fontFamily="IBM Plex Mono">T cosθ</text>
            {/* mg down */}
            <line x1="486" y1="222" x2="486" y2="302" stroke="#F0B865" strokeWidth="2" markerEnd="url(#b1-pos)" />
            <text x="496" y="294" fill="#F0B865" fontSize="11.5" fontFamily="IBM Plex Mono">mg</text>
            {/* T sinθ left */}
            <line x1="476" y1="212" x2="404" y2="212" stroke="#7657FF" strokeWidth="2" markerEnd="url(#b1-uv)" />
            <text x="412" y="200" fill="#E5DCFF" fontSize="11.5" fontFamily="IBM Plex Mono">T sinθ</text>
            {/* Fe right */}
            <line x1="496" y1="212" x2="574" y2="212" stroke="#5CE0A8" strokeWidth="2.2" markerEnd="url(#b1-em)" />
            <text x="562" y="200" fill="#5CE0A8" fontSize="11.5" fontFamily="IBM Plex Mono">F_e</text>
            <text x="498" y="330" textAnchor="middle" fill="#5CE0A8" fontSize="11.5" fontFamily="IBM Plex Mono">tanθ = F_e / (mg)</text>
          </g>
        )}
      </svg>
    );
  }

  if (sceneId === 'scene-ch1-1-2-1') {
    return (
      <svg key={key} viewBox="0 0 680 400" width="100%" role="img" aria-label="Superposition principle Example 1.5" style={{ display: 'block', background: '#030307' }}>
        <Markers />
        <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">
          {stateId === 'circle-setup'
            ? 'Example 1.5: Four +1 μC Charges on a Circle of Radius 1 m'
            : 'Symmetry: Vertical Components Cancel, Leaving Net Force Along +x'}
        </text>
        {/* Circle & axes */}
        <circle cx="240" cy="210" r="110" fill="none" stroke="rgba(229,220,255,0.2)" strokeDasharray="4 4" />
        <line x1="90" y1="210" x2="540" y2="210" stroke="rgba(229,220,255,0.25)" />
        <line x1="240" y1="70" x2="240" y2="350" stroke="rgba(229,220,255,0.25)" />

        {/* Charges q2 top, q3 left, q4 bottom, q1 right */}
        {[
          { x: 240, y: 100, label: 'q₂ (+1 μC)' },
          { x: 130, y: 210, label: 'q₃ (+1 μC)' },
          { x: 240, y: 320, label: 'q₄ (+1 μC)' },
          { x: 350, y: 210, label: 'q₁ (+1 μC)' },
        ].map((c) => (
          <g key={c.label}>
            <circle cx={c.x} cy={c.y} r="10" fill="#1D1710" stroke="#F0B865" strokeWidth="1.6" />
            <text x={c.x} y={c.y + 4} textAnchor="middle" fill="#F0B865" fontSize="11">+</text>
          </g>
        ))}
        <text x="240" y="84" textAnchor="middle" fill="#B6B3C9" fontSize="11.5">q₂</text>
        <text x="112" y="214" textAnchor="end" fill="#B6B3C9" fontSize="11.5">q₃</text>
        <text x="240" y="344" textAnchor="middle" fill="#B6B3C9" fontSize="11.5">q₄</text>
        <text x="342" y="194" fill="#F0B865" fontSize="12">q₁</text>

        {/* Force vectors at q1 */}
        <line x1="358" y1="210" x2="432" y2="210" stroke="#78B7FF" strokeWidth="2.2" markerEnd="url(#b1-neg)" />
        <text x="415" y="198" fill="#78B7FF" fontSize="11" fontFamily="IBM Plex Mono">F₁₃</text>
        <line x1="358" y1="202" x2="432" y2="128" stroke="#78B7FF" strokeWidth="2.2" markerEnd="url(#b1-neg)" />
        <text x="438" y="128" fill="#78B7FF" fontSize="11" fontFamily="IBM Plex Mono">F₁₄ (45°)</text>
        <line x1="358" y1="218" x2="432" y2="292" stroke="#78B7FF" strokeWidth="2.2" markerEnd="url(#b1-neg)" />
        <text x="438" y="298" fill="#78B7FF" fontSize="11" fontFamily="IBM Plex Mono">F₁₂ (−45°)</text>

        {stateId === 'component-cancellation' && (
          <g>
            <line x1="360" y1="210" x2="518" y2="210" stroke="#5CE0A8" strokeWidth="3" markerEnd="url(#b1-em)" />
            <text x="526" y="214" fill="#5CE0A8" fontSize="12" fontFamily="IBM Plex Mono">F₁ᵗᵒᵗ = 8.61 mN î</text>
            <text x="526" y="242" fill="#7C7894" fontSize="11">F₁₂ sin45° &amp; F₁₄ sin45° cancel</text>
          </g>
        )}
      </svg>
    );
  }

  if (sceneId === 'scene-ch1-1-3-1') {
    return (
      <svg key={key} viewBox="0 0 680 400" width="100%" role="img" aria-label="Electric field of point charges" style={{ display: 'block', background: '#030307' }}>
        <Markers />
        {stateId === 'fig1-4-polarity' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 1.4: Radially Outward (+q) vs Radially Inward (−q) Electric Field</text>
            {/* +q left */}
            <circle cx="190" cy="210" r="18" fill="#1D1710" stroke="#F0B865" strokeWidth="1.8" />
            <text x="190" y="216" textAnchor="middle" fill="#F0B865" fontSize="16">+q</text>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={`p-${deg}`}
                  x1={190 + 28 * Math.cos(rad)}
                  y1={210 + 28 * Math.sin(rad)}
                  x2={190 + 92 * Math.cos(rad)}
                  y2={210 + 92 * Math.sin(rad)}
                  stroke="#7657FF"
                  strokeWidth="2"
                  markerEnd="url(#b1-uv)"
                />
              );
            })}
            <text x="190" y="344" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">Radially outward from +q</text>

            {/* -q right */}
            <circle cx="490" cy="210" r="18" fill="#101829" stroke="#78B7FF" strokeWidth="1.8" />
            <text x="490" y="216" textAnchor="middle" fill="#78B7FF" fontSize="16">−q</text>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={`n-${deg}`}
                  x1={490 + 92 * Math.cos(rad)}
                  y1={210 + 92 * Math.sin(rad)}
                  x2={490 + 28 * Math.cos(rad)}
                  y2={210 + 28 * Math.sin(rad)}
                  stroke="#7657FF"
                  strokeWidth="2"
                  markerEnd="url(#b1-uv)"
                />
              );
            })}
            <text x="490" y="344" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">Radially inward toward −q</text>
          </g>
        )}

        {stateId === 'fig1-5-test-charge' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 1.5: Force F = q₀E on Positive vs Negative Test Charge</text>
            {/* Top: +q0 */}
            <rect x="60" y="76" width="560" height="122" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
            <circle cx="130" cy="138" r="14" fill="#1D1710" stroke="#F0B865" />
            <text x="130" y="143" textAnchor="middle" fill="#F0B865" fontSize="13">+q</text>
            <circle cx="340" cy="138" r="12" fill="#1D1710" stroke="#F0B865" />
            <text x="340" y="142" textAnchor="middle" fill="#F0B865" fontSize="11">+q₀</text>
            <line x1="362" y1="126" x2="462" y2="126" stroke="#7657FF" strokeWidth="2.2" markerEnd="url(#b1-uv)" />
            <text x="472" y="130" fill="#E5DCFF" fontSize="12" fontFamily="IBM Plex Mono">E</text>
            <line x1="362" y1="150" x2="482" y2="150" stroke="#5CE0A8" strokeWidth="2.4" markerEnd="url(#b1-em)" />
            <text x="492" y="154" fill="#5CE0A8" fontSize="12" fontFamily="IBM Plex Mono">F = +q₀E (same as E)</text>

            {/* Bottom: -q0 */}
            <rect x="60" y="220" width="560" height="122" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
            <circle cx="130" cy="282" r="14" fill="#1D1710" stroke="#F0B865" />
            <text x="130" y="287" textAnchor="middle" fill="#F0B865" fontSize="13">+q</text>
            <circle cx="340" cy="282" r="12" fill="#101829" stroke="#78B7FF" />
            <text x="340" y="286" textAnchor="middle" fill="#78B7FF" fontSize="11">−q₀</text>
            <line x1="362" y1="270" x2="462" y2="270" stroke="#7657FF" strokeWidth="2.2" markerEnd="url(#b1-uv)" />
            <text x="472" y="274" fill="#E5DCFF" fontSize="12" fontFamily="IBM Plex Mono">E</text>
            <line x1="322" y1="294" x2="208" y2="294" stroke="#5CE0A8" strokeWidth="2.4" markerEnd="url(#b1-em)" />
            <text x="200" y="284" textAnchor="end" fill="#5CE0A8" fontSize="12" fontFamily="IBM Plex Mono">F = q₀E (opposite E)</text>
          </g>
        )}

        {stateId === 'fig1-6-decay' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figures 1.6 &amp; 1.7: Inverse-Square Decay vs Uniform Field</text>
            {/* Non-uniform decay */}
            <rect x="44" y="76" width="320" height="260" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
            <text x="204" y="102" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">Non-uniform point-charge field (E ∝ 1/r²)</text>
            <circle cx="96" cy="210" r="14" fill="#1D1710" stroke="#F0B865" />
            <text x="96" y="215" textAnchor="middle" fill="#F0B865" fontSize="13">+q</text>

            <line x1="140" y1="210" x2="220" y2="210" stroke="#5CE0A8" strokeWidth="2.6" markerEnd="url(#b1-em)" />
            <text x="140" y="232" fill="#B6B3C9" fontSize="11">P (strong E_P)</text>

            <line x1="156" y1="162" x2="206" y2="140" stroke="#7657FF" strokeWidth="2" markerEnd="url(#b1-uv)" />
            <text x="214" y="144" fill="#B6B3C9" fontSize="11">Q (weaker)</text>

            <line x1="254" y1="266" x2="282" y2="278" stroke="#78B7FF" strokeWidth="1.8" markerEnd="url(#b1-neg)" />
            <text x="288" y="284" fill="#B6B3C9" fontSize="11">R (weakest)</text>

            {/* Uniform field */}
            <rect x="384" y="76" width="252" height="260" rx="6" fill="#080810" stroke="rgba(118,87,255,0.35)" />
            <text x="510" y="102" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">Uniform electric field</text>
            {[146, 186, 226, 266].map((y) => (
              <line key={y} x1="424" y1={y} x2="594" y2={y} stroke="#7657FF" strokeWidth="2" markerEnd="url(#b1-uv)" />
            ))}
            <text x="510" y="308" textAnchor="middle" fill="#B6B3C9" fontSize="11.5">Same magnitude &amp; direction everywhere</text>
          </g>
        )}
      </svg>
    );
  }

  if (sceneId === 'scene-ch1-1-3-2') {
    return (
      <svg key={key} viewBox="0 0 680 400" width="100%" role="img" aria-label="Electric field superposition" style={{ display: 'block', background: '#030307' }}>
        <Markers />
        {stateId === 'fig1-8-sum' ? (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 1.8: Resultant Electric Field E_tot = E₁P + E₂P + E₃P</text>
            <circle cx="140" cy="270" r="12" fill="#1D1710" stroke="#F0B865" />
            <text x="140" y="298" textAnchor="middle" fill="#F0B865" fontSize="12">q₁</text>
            <circle cx="190" cy="140" r="12" fill="#1D1710" stroke="#F0B865" />
            <text x="190" y="122" textAnchor="middle" fill="#F0B865" fontSize="12">q₂</text>
            <circle cx="310" cy="300" r="12" fill="#1D1710" stroke="#F0B865" />
            <text x="310" y="328" textAnchor="middle" fill="#F0B865" fontSize="12">q₃</text>

            <circle cx="360" cy="170" r="4.5" fill="#E5DCFF" />
            <text x="346" y="160" fill="#E5DCFF" fontSize="12.5">P</text>

            <line x1="360" y1="170" x2="452" y2="128" stroke="#78B7FF" strokeWidth="2" markerEnd="url(#b1-neg)" />
            <text x="460" y="126" fill="#78B7FF" fontSize="11.5">E₁P</text>
            <line x1="360" y1="170" x2="466" y2="188" stroke="#78B7FF" strokeWidth="2" markerEnd="url(#b1-neg)" />
            <text x="474" y="192" fill="#78B7FF" fontSize="11.5">E₂P</text>
            <line x1="360" y1="170" x2="394" y2="96" stroke="#78B7FF" strokeWidth="2" markerEnd="url(#b1-neg)" />
            <text x="398" y="88" fill="#78B7FF" fontSize="11.5">E₃P</text>

            <line x1="360" y1="170" x2="544" y2="104" stroke="#5CE0A8" strokeWidth="2.8" markerEnd="url(#b1-em)" />
            <text x="554" y="106" fill="#5CE0A8" fontSize="12.5" fontFamily="IBM Plex Mono">E_tot</text>
          </g>
        ) : (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Example 1.7: Net Field at A &amp; Opposite Acceleration on Electron</text>
            <line x1="180" y1="290" x2="460" y2="290" stroke="rgba(229,220,255,0.25)" />
            <line x1="210" y1="320" x2="210" y2="90" stroke="rgba(229,220,255,0.25)" />
            <circle cx="210" cy="290" r="10" fill="#1D1710" stroke="#F0B865" />
            <text x="202" y="310" textAnchor="end" fill="#F0B865" fontSize="11.5">q₁ (+1 μC)</text>
            <circle cx="210" cy="170" r="10" fill="#1D1710" stroke="#F0B865" />
            <text x="200" y="164" textAnchor="end" fill="#F0B865" fontSize="11.5">q₂ (+1 μC)</text>
            <circle cx="330" cy="170" r="5" fill="#E5DCFF" />
            <text x="342" y="186" fill="#E5DCFF" fontSize="12">A (2mm, 2mm)</text>

            <line x1="330" y1="170" x2="418" y2="82" stroke="#5CE0A8" strokeWidth="2.6" markerEnd="url(#b1-em)" />
            <text x="424" y="88" fill="#5CE0A8" fontSize="12" fontFamily="IBM Plex Mono">E_A (along î+ĵ)</text>
            <line x1="330" y1="170" x2="250" y2="250" stroke="#78B7FF" strokeWidth="2.6" markerEnd="url(#b1-neg)" />
            <text x="256" y="266" fill="#78B7FF" fontSize="12" fontFamily="IBM Plex Mono">a_electron (opposite E_A)</text>
          </g>
        )}
      </svg>
    );
  }

  if (sceneId === 'scene-ch1-1-3-3') {
    return (
      <svg key={key} viewBox="0 0 680 400" width="100%" role="img" aria-label="Continuous charge distribution and incline" style={{ display: 'block', background: '#030307' }}>
        <Markers />
        {stateId === 'appendix-a1-elements' ? (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Appendix A1.1 (Fig. A1.2): Continuous Charge Elements dq</text>
            {/* 1D line */}
            <rect x="36" y="76" width="192" height="250" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
            <text x="132" y="102" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">(a) Linear: λ = Q / L</text>
            <path d="M 68 250 Q 132 190 194 256" fill="none" stroke="#7657FF" strokeWidth="4" />
            <rect x="122" y="206" width="14" height="10" fill="#F0B865" />
            <line x1="129" y1="208" x2="176" y2="144" stroke="#5CE0A8" strokeWidth="1.8" markerEnd="url(#b1-em)" />
            <text x="180" y="142" fill="#E5DCFF" fontSize="11.5">P</text>
            <text x="132" y="294" textAnchor="middle" fill="#F0B865" fontSize="12" fontFamily="IBM Plex Mono">dq = λ dl</text>
            <text x="132" y="314" textAnchor="middle" fill="#7C7894" fontSize="11">Unit: C m⁻¹</text>

            {/* 2D surface */}
            <rect x="244" y="76" width="192" height="250" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
            <text x="340" y="102" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">(b) Surface: σ = Q / A</text>
            <path d="M 274 218 Q 340 192 406 226 L 386 268 Q 332 252 266 266 Z" fill="rgba(118,87,255,0.18)" stroke="#7657FF" strokeWidth="1.5" />
            <rect x="330" y="224" width="16" height="14" fill="#F0B865" />
            <line x1="338" y1="224" x2="386" y2="144" stroke="#5CE0A8" strokeWidth="1.8" markerEnd="url(#b1-em)" />
            <text x="392" y="142" fill="#E5DCFF" fontSize="11.5">P</text>
            <text x="340" y="294" textAnchor="middle" fill="#F0B865" fontSize="12" fontFamily="IBM Plex Mono">dq = σ dA</text>
            <text x="340" y="314" textAnchor="middle" fill="#7C7894" fontSize="11">Unit: C m⁻²</text>

            {/* 3D volume */}
            <rect x="452" y="76" width="192" height="250" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
            <text x="548" y="102" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">(c) Volume: ρ = Q / V</text>
            <ellipse cx="540" cy="234" rx="56" ry="36" fill="rgba(118,87,255,0.15)" stroke="#7657FF" strokeWidth="1.5" />
            <rect x="526" y="222" width="16" height="14" fill="#F0B865" />
            <line x1="534" y1="222" x2="588" y2="144" stroke="#5CE0A8" strokeWidth="1.8" markerEnd="url(#b1-em)" />
            <text x="594" y="142" fill="#E5DCFF" fontSize="11.5">P</text>
            <text x="548" y="294" textAnchor="middle" fill="#F0B865" fontSize="12" fontFamily="IBM Plex Mono">dq = ρ dV</text>
            <text x="548" y="314" textAnchor="middle" fill="#7C7894" fontSize="11">Unit: C m⁻³</text>
          </g>
        ) : (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Example 1.8: Charged Block Held Stationary on Frictionless Incline</text>
            {/* Wedge */}
            <polygon points="150,310 510,310 510,130" fill="#080810" stroke="#4D4966" strokeWidth="2" />
            <text x="234" y="298" fill="#B6B3C9" fontSize="12">θ</text>
            <text x="522" y="224" fill="#B6B3C9" fontSize="12">h</text>
            <text x="320" y="200" fill="#B6B3C9" fontSize="12">L</text>

            {/* Block */}
            <g transform="translate(340, 200) rotate(-26.5)">
              <rect x="-26" y="-28" width="52" height="28" rx="3" fill="#131022" stroke="#F0B865" strokeWidth="1.5" />
              <text x="0" y="-10" textAnchor="middle" fill="#F0B865" fontSize="11">m, +q</text>
              {/* qE up slope */}
              <line x1="26" y1="-14" x2="100" y2="-14" stroke="#5CE0A8" strokeWidth="2.4" markerEnd="url(#b1-em)" />
              <text x="96" y="-24" fill="#5CE0A8" fontSize="11.5" fontFamily="IBM Plex Mono">qE</text>
              {/* mg sinθ down slope */}
              <line x1="-26" y1="-14" x2="-100" y2="-14" stroke="#F0B865" strokeWidth="2.4" markerEnd="url(#b1-pos)" />
              <text x="-96" y="-24" textAnchor="end" fill="#F0B865" fontSize="11.5" fontFamily="IBM Plex Mono">mg sinθ</text>
              {/* N perpendicular */}
              <line x1="0" y1="-28" x2="0" y2="-92" stroke="#7657FF" strokeWidth="2" markerEnd="url(#b1-uv)" />
              <text x="8" y="-82" fill="#E5DCFF" fontSize="11.5" fontFamily="IBM Plex Mono">N</text>
            </g>
            <text x="340" y="346" textAnchor="middle" fill="#5CE0A8" fontSize="13" fontFamily="IBM Plex Mono">
              qE = mg sinθ   ⇒   E = (mg sinθ)/q = mgh/(qL)
            </text>
          </g>
        )}
      </svg>
    );
  }

  if (sceneId === 'scene-ch1-1-3-4') {
    return (
      <svg key={key} viewBox="0 0 680 400" width="100%" role="img" aria-label="Electric field line rules" style={{ display: 'block', background: '#030307' }}>
        <Markers />
        {stateId === 'fig1-9-10-radial' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figures 1.9 &amp; 1.10: Field Lines Start on +, End on −, Tangent Gives E</text>
            <circle cx="210" cy="215" r="14" fill="#1D1710" stroke="#F0B865" />
            <text x="210" y="220" textAnchor="middle" fill="#F0B865" fontSize="14">+</text>
            <circle cx="470" cy="215" r="14" fill="#101829" stroke="#78B7FF" />
            <text x="470" y="220" textAnchor="middle" fill="#78B7FF" fontSize="14">−</text>
            <path d="M 224 215 L 454 215" stroke="#7657FF" strokeWidth="2" markerEnd="url(#b1-uv)" />
            <path d="M 220 202 Q 340 100 460 202" fill="none" stroke="#7657FF" strokeWidth="2" markerEnd="url(#b1-uv)" />
            <path d="M 220 228 Q 340 330 460 228" fill="none" stroke="#7657FF" strokeWidth="2" markerEnd="url(#b1-uv)" />
            {/* Tangent at P */}
            <circle cx="340" cy="151" r="4" fill="#5CE0A8" />
            <line x1="340" y1="151" x2="416" y2="151" stroke="#5CE0A8" strokeWidth="2.4" markerEnd="url(#b1-em)" />
            <text x="340" y="138" textAnchor="middle" fill="#E5DCFF" fontSize="11.5">P</text>
            <text x="424" y="154" fill="#5CE0A8" fontSize="12" fontFamily="IBM Plex Mono">E_P (tangent)</text>
          </g>
        )}

        {stateId === 'fig1-11-12-density' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figures 1.11 &amp; 1.12: Line Density ∝ |E|, and Lines Never Intersect</text>
            {/* Fig 1.11 */}
            <rect x="40" y="76" width="320" height="262" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
            <text x="200" y="102" textAnchor="middle" fill="#E5DCFF" fontSize="12">Fig. 1.11: |E_A| &gt; |E_B|</text>
            <circle cx="84" cy="210" r="12" fill="#1D1710" stroke="#F0B865" />
            <text x="84" y="214" textAnchor="middle" fill="#F0B865" fontSize="13">+</text>
            {[-28, -14, 0, 14, 28].map((dy) => (
              <line key={dy} x1="98" y1={210 + dy * 0.4} x2="334" y2={210 + dy * 2.5} stroke="#7657FF" strokeWidth="1.6" markerEnd="url(#b1-uv)" />
            ))}
            <rect x="148" y="168" width="12" height="84" fill="none" stroke="#5CE0A8" strokeWidth="1.6" />
            <text x="154" y="158" textAnchor="middle" fill="#5CE0A8" fontSize="12">A</text>
            <rect x="274" y="168" width="12" height="84" fill="none" stroke="#F0B865" strokeWidth="1.6" />
            <text x="280" y="158" textAnchor="middle" fill="#F0B865" fontSize="12">B</text>

            {/* Fig 1.12 */}
            <rect x="380" y="76" width="260" height="262" rx="6" fill="#080810" stroke="rgba(242,124,143,0.4)" />
            <text x="510" y="102" textAnchor="middle" fill="#F27C8F" fontSize="12">Fig. 1.12: IMPOSSIBLE Crossing</text>
            <path d="M 416 250 Q 510 190 604 166" fill="none" stroke="#7657FF" strokeWidth="2" />
            <path d="M 416 166 Q 510 190 604 250" fill="none" stroke="#7657FF" strokeWidth="2" />
            <circle cx="510" cy="197" r="5" fill="#F27C8F" />
            <line x1="510" y1="197" x2="574" y2="178" stroke="#F27C8F" strokeWidth="2" markerEnd="url(#b1-warn)" />
            <line x1="510" y1="197" x2="574" y2="226" stroke="#F27C8F" strokeWidth="2" markerEnd="url(#b1-warn)" />
            <text x="510" y="294" textAnchor="middle" fill="#F27C8F" fontSize="11.5">Two E vectors at one point P</text>
            <text x="510" y="312" textAnchor="middle" fill="#7C7894" fontSize="11">is physically impossible</text>
          </g>
        )}

        {stateId === 'fig1-13-count' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 1.13: Number of Field Lines Is Proportional to |q|</text>
            <circle cx="190" cy="205" r="16" fill="#1D1710" stroke="#F0B865" />
            <text x="190" y="210" textAnchor="middle" fill="#F0B865" fontSize="13">+q</text>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const r = (deg * Math.PI) / 180;
              return <line key={`l8-${deg}`} x1={190 + 22 * Math.cos(r)} y1={205 + 22 * Math.sin(r)} x2={190 + 68 * Math.cos(r)} y2={205 + 68 * Math.sin(r)} stroke="#5CE0A8" strokeWidth="1.8" markerEnd="url(#b1-em)" />;
            })}
            <text x="190" y="312" textAnchor="middle" fill="#5CE0A8" fontSize="12.5">8 lines leaving +q</text>

            <circle cx="480" cy="205" r="18" fill="#101829" stroke="#78B7FF" />
            <text x="480" y="210" textAnchor="middle" fill="#78B7FF" fontSize="13">−2q</text>
            {Array.from({ length: 16 }, (_, i) => i * 22.5).map((deg) => {
              const r = (deg * Math.PI) / 180;
              return <line key={`l16-${deg}`} x1={480 + 78 * Math.cos(r)} y1={205 + 78 * Math.sin(r)} x2={480 + 24 * Math.cos(r)} y2={205 + 24 * Math.sin(r)} stroke="#78B7FF" strokeWidth="1.6" markerEnd="url(#b1-neg)" />;
            })}
            <text x="480" y="312" textAnchor="middle" fill="#78B7FF" fontSize="12.5">16 lines entering −2q (twice as many)</text>
          </g>
        )}
      </svg>
    );
  }

  return null;
};
