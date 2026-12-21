import React from 'react';

const Markers69: React.FC = () => (
  <defs>
    <marker id="b6-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#5CE0A8" />
    </marker>
    <marker id="b6-uv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#7657FF" />
    </marker>
    <marker id="b6-pos" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#F0B865" />
    </marker>
  </defs>
);

export const Ch1Batch6_9Canvas: React.FC<{
  sceneId: string;
  stateId: string;
  replayNonce: number;
}> = ({ sceneId, stateId, replayNonce }) => {
  const key = `${sceneId}-${stateId}-${replayNonce}`;

  if (sceneId === 'scene-ch1-1-7') {
    return (
      <svg key={key} viewBox="0 0 680 400" width="100%" role="img" aria-label="Conductors and dielectrics" style={{ display: 'block', background: '#030307' }}>
        <Markers69 />
        {stateId === 'fig1-42-conductor' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figures 1.42–1.45: Conductor Equilibrium (E_inside = 0, E_surface = σ/ε₀ n̂)</text>
            {[140, 210, 280].map((y) => (
              <line key={y} x1="70" y1={y} x2="220" y2={y} stroke="#7657FF" strokeWidth="2" markerEnd="url(#b6-uv)" />
            ))}
            <text x="120" y="122" fill="#E5DCFF" fontSize="12">E_ext</text>
            <rect x="230" y="110" width="220" height="200" rx="12" fill="#0c0b15" stroke="#E5DCFF" strokeOpacity="0.45" strokeWidth="1.8" />
            {[140, 185, 230, 275].map((y) => (
              <g key={y}>
                <text x="248" y={y} fill="#78B7FF" fontSize="14" fontFamily="IBM Plex Mono">−</text>
                <text x="424" y={y} fill="#F0B865" fontSize="14" fontFamily="IBM Plex Mono">+</text>
              </g>
            ))}
            <line x1="396" y1="210" x2="284" y2="210" stroke="#5CE0A8" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#b6-em)" />
            <text x="340" y="192" textAnchor="middle" fill="#5CE0A8" fontSize="12">E_int = −E_ext</text>
            <text x="340" y="240" textAnchor="middle" fill="#5CE0A8" fontSize="13" fontFamily="IBM Plex Mono">E_net inside = 0</text>
            {[140, 210, 280].map((y) => (
              <line key={`o-${y}`} x1="460" y1={y} x2="600" y2={y} stroke="#7657FF" strokeWidth="2" markerEnd="url(#b6-uv)" />
            ))}
            <text x="530" y="122" fill="#5CE0A8" fontSize="12" fontFamily="IBM Plex Mono">E_out = (σ/ε₀) n̂</text>
          </g>
        )}

        {stateId === 'fig1-46-shielding' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figures 1.46–1.47: Electrostatic Shielding &amp; Induction Grounding</text>
            {/* Faraday cage cavity */}
            <rect x="44" y="78" width="280" height="252" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
            <text x="184" y="102" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">Fig. 1.46: Shielded Cavity</text>
            <circle cx="184" cy="212" r="78" fill="#131022" stroke="#E5DCFF" strokeOpacity="0.6" strokeWidth="2" />
            <circle cx="184" cy="212" r="46" fill="#030307" stroke="#5CE0A8" strokeDasharray="4 3" />
            <text x="184" y="216" textAnchor="middle" fill="#5CE0A8" fontSize="13" fontFamily="IBM Plex Mono">E_cavity = 0</text>
            <text x="184" y="314" textAnchor="middle" fill="#B6B3C9" fontSize="11.5">Safe inside metal bus/Faraday cage</text>

            {/* Induction + Grounding */}
            <rect x="352" y="78" width="284" height="252" rx="6" fill="#080810" stroke="rgba(118,87,255,0.35)" />
            <text x="494" y="102" textAnchor="middle" fill="#E5DCFF" fontSize="12.5">Fig. 1.47: Charging by Induction</text>
            <rect x="368" y="186" width="54" height="18" rx="9" fill="#101829" stroke="#78B7FF" />
            <text x="395" y="199" textAnchor="middle" fill="#78B7FF" fontSize="11">− − −</text>
            <circle cx="496" cy="195" r="40" fill="#131022" stroke="#E5DCFF" strokeOpacity="0.55" />
            <text x="466" y="199" fill="#F0B865" fontSize="13">+</text>
            <text x="520" y="199" fill="#78B7FF" fontSize="13">−</text>
            {/* Grounding wire */}
            <polyline points="536,195 574,195 574,264" fill="none" stroke="#5CE0A8" strokeWidth="2" />
            <line x1="558" y1="264" x2="590" y2="264" stroke="#5CE0A8" strokeWidth="2" />
            <line x1="564" y1="270" x2="584" y2="270" stroke="#5CE0A8" strokeWidth="1.6" />
            <text x="574" y="290" textAnchor="middle" fill="#5CE0A8" fontSize="11">e⁻ to ground</text>
            <text x="494" y="314" textAnchor="middle" fill="#B6B3C9" fontSize="11.5">Cut ground, remove rod → sphere +</text>
          </g>
        )}

        {stateId === 'fig1-48-dielectric' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 1.50: Polarisation Creates Bound Charges ±σ_b &amp; Weakens Net Field</text>
            <rect x="86" y="104" width="16" height="200" fill="#1D1710" stroke="#F0B865" />
            <text x="94" y="92" textAnchor="middle" fill="#F0B865" fontSize="12">+ plate</text>
            <rect x="578" y="104" width="16" height="200" fill="#101829" stroke="#78B7FF" />
            <text x="586" y="92" textAnchor="middle" fill="#78B7FF" fontSize="12">− plate</text>

            {/* Dielectric slab */}
            <rect x="190" y="114" width="300" height="180" rx="6" fill="#0d0b1a" stroke="#7657FF" strokeWidth="1.6" />
            {[146, 204, 262].map((y) => (
              <g key={y}>
                <text x="206" y={y} fill="#78B7FF" fontSize="13">−</text>
                <text x="466" y={y} fill="#F0B865" fontSize="13">+</text>
                <rect x="260" y={y - 12} width="160" height="16" rx="8" fill="none" stroke="rgba(229,220,255,0.22)" />
                <text x="276" y={y} fill="#78B7FF" fontSize="11">−</text>
                <text x="404" y={y} fill="#F0B865" fontSize="11">+</text>
              </g>
            ))}
            <text x="206" y="316" fill="#78B7FF" fontSize="11.5">−σ_b</text>
            <text x="466" y="316" fill="#F0B865" fontSize="11.5">+σ_b</text>
            <line x1="250" y1="340" x2="430" y2="340" stroke="#5CE0A8" strokeWidth="2.4" markerEnd="url(#b6-em)" />
            <text x="340" y="362" textAnchor="middle" fill="#5CE0A8" fontSize="12" fontFamily="IBM Plex Mono">E_net = E_ext − E_int = E_ext / ε_r ≠ 0</text>
          </g>
        )}
      </svg>
    );
  }

  if (sceneId === 'scene-ch1-1-8') {
    return (
      <svg key={key} viewBox="0 0 680 400" width="100%" role="img" aria-label="Capacitors and dielectrics" style={{ display: 'block', background: '#030307' }}>
        <Markers69 />
        {stateId === 'fig1-54-plates' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 1.54: Parallel-Plate Capacitor C = ε₀A / d &amp; Energy Density u_E = ½ε₀E²</text>
            <rect x="200" y="96" width="18" height="200" fill="#1D1710" stroke="#F0B865" strokeWidth="1.6" />
            <rect x="462" y="96" width="18" height="200" fill="#101829" stroke="#78B7FF" strokeWidth="1.6" />
            <text x="209" y="84" textAnchor="middle" fill="#F0B865" fontSize="12.5">+Q (+σ)</text>
            <text x="471" y="84" textAnchor="middle" fill="#78B7FF" fontSize="12.5">−Q (−σ)</text>
            {[128, 168, 208, 248].map((y) => (
              <line key={y} x1="226" y1={y} x2="452" y2={y} stroke="#5CE0A8" strokeWidth="2" markerEnd="url(#b6-em)" />
            ))}
            <text x="340" y="320" textAnchor="middle" fill="#E5DCFF" fontSize="12">separation d · plate area A</text>
            <text x="340" y="352" textAnchor="middle" fill="#5CE0A8" fontSize="12.5" fontFamily="IBM Plex Mono">E = Q/(ε₀A) · V = Ed · C = ε₀A/d · U = ½CV²</text>
          </g>
        )}

        {stateId === 'fig1-56-57-dielectric' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Table 1.2: Inserting Dielectric (ε_r) — Disconnected vs Battery Connected</text>
            <rect x="44" y="76" width="286" height="264" rx="6" fill="#080810" stroke="rgba(120,183,255,0.35)" />
            <text x="187" y="106" textAnchor="middle" fill="#78B7FF" fontSize="13">(i) Battery Disconnected</text>
            <text x="187" y="144" textAnchor="middle" fill="#E5DCFF" fontSize="12.5" fontFamily="IBM Plex Mono">Q = Q₀ (CONSTANT)</text>
            <text x="187" y="180" textAnchor="middle" fill="#B6B3C9" fontSize="12.5" fontFamily="IBM Plex Mono">E = E₀ / ε_r (decreases)</text>
            <text x="187" y="212" textAnchor="middle" fill="#B6B3C9" fontSize="12.5" fontFamily="IBM Plex Mono">V = V₀ / ε_r (decreases)</text>
            <text x="187" y="244" textAnchor="middle" fill="#5CE0A8" fontSize="12.5" fontFamily="IBM Plex Mono">C = ε_r C₀ (increases)</text>
            <text x="187" y="276" textAnchor="middle" fill="#F0B865" fontSize="12.5" fontFamily="IBM Plex Mono">U = U₀ / ε_r (decreases)</text>
            <text x="187" y="314" textAnchor="middle" fill="#7C7894" fontSize="11">Capacitor pulls slab inward</text>

            <rect x="350" y="76" width="286" height="264" rx="6" fill="#080810" stroke="rgba(92,224,168,0.35)" />
            <text x="493" y="106" textAnchor="middle" fill="#5CE0A8" fontSize="13">(ii) Battery Connected</text>
            <text x="493" y="144" textAnchor="middle" fill="#E5DCFF" fontSize="12.5" fontFamily="IBM Plex Mono">V = V₀ (CONSTANT)</text>
            <text x="493" y="180" textAnchor="middle" fill="#B6B3C9" fontSize="12.5" fontFamily="IBM Plex Mono">E = E₀ (constant)</text>
            <text x="493" y="212" textAnchor="middle" fill="#5CE0A8" fontSize="12.5" fontFamily="IBM Plex Mono">Q = ε_r Q₀ (increases)</text>
            <text x="493" y="244" textAnchor="middle" fill="#5CE0A8" fontSize="12.5" fontFamily="IBM Plex Mono">C = ε_r C₀ (increases)</text>
            <text x="493" y="276" textAnchor="middle" fill="#5CE0A8" fontSize="12.5" fontFamily="IBM Plex Mono">U = ε_r U₀ (increases)</text>
            <text x="493" y="314" textAnchor="middle" fill="#7C7894" fontSize="11">Battery supplies extra charge</text>
          </g>
        )}

        {stateId === 'fig1-58-59-combo' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figures 1.58–1.59: Capacitors in Series vs Parallel</text>
            {/* Series */}
            <rect x="44" y="76" width="284" height="258" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
            <text x="186" y="104" textAnchor="middle" fill="#E5DCFF" fontSize="13">Series: Same Q, V = V₁+V₂+V₃</text>
            <line x1="74" y1="180" x2="122" y2="180" stroke="#7657FF" strokeWidth="2" />
            {[122, 178, 234].map((x, idx) => (
              <g key={x}>
                <line x1={x} y1="158" x2={x} y2="202" stroke="#F0B865" strokeWidth="2.5" />
                <line x1={x + 12} y1="158" x2={x + 12} y2="202" stroke="#78B7FF" strokeWidth="2.5" />
                <text x={x + 6} y="146" textAnchor="middle" fill="#B6B3C9" fontSize="11">C{idx + 1}</text>
                {idx < 2 && <line x1={x + 12} y1="180" x2={x + 56} y2="180" stroke="#7657FF" strokeWidth="2" />}
              </g>
            ))}
            <line x1="246" y1="180" x2="298" y2="180" stroke="#7657FF" strokeWidth="2" />
            <text x="186" y="256" textAnchor="middle" fill="#5CE0A8" fontSize="12" fontFamily="IBM Plex Mono">1/C_s = 1/C₁ + 1/C₂ + 1/C₃</text>
            <text x="186" y="284" textAnchor="middle" fill="#7C7894" fontSize="11">C_s &lt; smallest capacitance</text>

            {/* Parallel */}
            <rect x="352" y="76" width="284" height="258" rx="6" fill="#080810" stroke="rgba(118,87,255,0.35)" />
            <text x="494" y="104" textAnchor="middle" fill="#E5DCFF" fontSize="13">Parallel: Same V, Q = Q₁+Q₂+Q₃</text>
            <line x1="400" y1="140" x2="400" y2="220" stroke="#7657FF" strokeWidth="2" />
            <line x1="588" y1="140" x2="588" y2="220" stroke="#7657FF" strokeWidth="2" />
            {[140, 180, 220].map((y, idx) => (
              <g key={y}>
                <line x1="400" y1={y} x2="486" y2={y} stroke="#7657FF" strokeWidth="1.6" />
                <line x1="486" y1={y - 12} x2="486" y2={y + 12} stroke="#F0B865" strokeWidth="2.5" />
                <line x1="498" y1={y - 12} x2="498" y2={y + 12} stroke="#78B7FF" strokeWidth="2.5" />
                <line x1="498" y1={y} x2="588" y2={y} stroke="#7657FF" strokeWidth="1.6" />
                <text x="532" y={y - 5} fill="#B6B3C9" fontSize="10.5">C{idx + 1}</text>
              </g>
            ))}
            <text x="494" y="264" textAnchor="middle" fill="#5CE0A8" fontSize="12" fontFamily="IBM Plex Mono">C_p = C₁ + C₂ + C₃</text>
            <text x="494" y="288" textAnchor="middle" fill="#7C7894" fontSize="11">C_p &gt; largest capacitance</text>
          </g>
        )}
      </svg>
    );
  }

  if (sceneId === 'scene-ch1-1-9') {
    return (
      <svg key={key} viewBox="0 0 680 400" width="100%" role="img" aria-label="Surface charge curvature and Van de Graaff" style={{ display: 'block', background: '#030307' }}>
        <Markers69 />
        {stateId === 'fig1-60-61-curvature' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figures 1.60–1.61: Equal Potential Connected Spheres (σr = constant)</text>
            <circle cx="170" cy="200" r="64" fill="#131022" stroke="#F0B865" strokeWidth="1.8" />
            <text x="170" y="204" textAnchor="middle" fill="#E5DCFF" fontSize="12">Sphere A (r₁)</text>
            <line x1="234" y1="200" x2="430" y2="200" stroke="#7657FF" strokeWidth="2" />
            <circle cx="460" cy="200" r="30" fill="#131022" stroke="#5CE0A8" strokeWidth="2" />
            <text x="460" y="250" textAnchor="middle" fill="#5CE0A8" fontSize="12">Sphere B (r₂ &lt; r₁)</text>
            <text x="340" y="308" textAnchor="middle" fill="#5CE0A8" fontSize="12.5" fontFamily="IBM Plex Mono">V_A = V_B ⇒ σ₁ r₁ = σ₂ r₂ ⇒ smaller radius has larger σ</text>
            <text x="340" y="336" textAnchor="middle" fill="#B6B3C9" fontSize="11.5">At sharp tips, huge σ ionizes surrounding air (corona discharge)</text>
          </g>
        )}

        {stateId === 'fig1-62-arrester' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 1.62: Lightning Arrester Diverts Cloud Charge Safely to Earth</text>
            {/* Cloud */}
            <ellipse cx="340" cy="100" rx="140" ry="30" fill="#131022" stroke="#78B7FF" />
            <text x="340" y="105" textAnchor="middle" fill="#78B7FF" fontSize="13">Thundercloud (− − − − −)</text>
            {/* Building */}
            <rect x="270" y="210" width="140" height="120" fill="#080810" stroke="rgba(229,220,255,0.22)" />
            <text x="340" y="274" textAnchor="middle" fill="#B6B3C9" fontSize="12">Building</text>
            {/* Spike & copper rod */}
            <polygon points="334,210 340,164 346,210" fill="#F0B865" />
            <line x1="340" y1="210" x2="236" y2="330" stroke="#F0B865" strokeWidth="3" />
            <rect x="214" y="330" width="44" height="14" fill="#F0B865" />
            <text x="364" y="176" fill="#5CE0A8" fontSize="11.5">+ Corona ions</text>
            <text x="236" y="364" textAnchor="middle" fill="#F0B865" fontSize="11.5">Buried copper plate (Earth)</text>
          </g>
        )}

        {stateId === 'fig1-63-vdg' && (
          <g>
            <text x="340" y="38" textAnchor="middle" fill="#E5DCFF" fontSize="14">Figure 1.63: Van de Graaff Generator (~10⁷ V)</text>
            {/* Dome A */}
            <circle cx="340" cy="142" r="76" fill="#131022" stroke="#F0B865" strokeWidth="2.5" />
            <text x="444" y="116" fill="#F0B865" fontSize="12">Hollow dome A (+ + +)</text>
            {/* Belt & pulleys */}
            <rect x="316" y="142" width="48" height="168" fill="none" stroke="#7657FF" strokeWidth="2.5" />
            <circle cx="340" cy="142" r="14" fill="#080810" stroke="#E5DCFF" />
            <circle cx="340" cy="310" r="14" fill="#080810" stroke="#E5DCFF" />
            <text x="372" y="146" fill="#B6B3C9" fontSize="11">Pulley B</text>
            <text x="372" y="314" fill="#B6B3C9" fontSize="11">Pulley C (motor)</text>
            {/* Combs E and D */}
            <line x1="286" y1="154" x2="314" y2="154" stroke="#5CE0A8" strokeWidth="2.5" />
            <text x="278" y="158" textAnchor="end" fill="#5CE0A8" fontSize="11.5">Upper comb E</text>
            <line x1="286" y1="286" x2="314" y2="286" stroke="#5CE0A8" strokeWidth="2.5" />
            <text x="278" y="290" textAnchor="end" fill="#5CE0A8" fontSize="11.5">Lower comb D (+10⁴ V)</text>
            <line x1="306" y1="244" x2="306" y2="196" stroke="#F0B865" strokeWidth="2" markerEnd="url(#b6-pos)" />
            <text x="292" y="224" textAnchor="end" fill="#F0B865" fontSize="11">+ belt ↑</text>
          </g>
        )}
      </svg>
    );
  }

  return null;
};
