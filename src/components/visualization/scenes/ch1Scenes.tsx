import React from 'react';
import { Ch1Batch1_2Canvas } from './ch1Batch1_2';
import { Ch1Batch3_5Canvas } from './ch1Batch3_5';
import { Ch1Batch6_9Canvas } from './ch1Batch6_9';

interface SceneCanvasProps {
  sceneId: string;
  stateId: string;
  replayNonce: number;
  reducedMotion: boolean;
}

const ArrowMarkerDefs: React.FC = () => (
  <defs>
    <marker id="arrow-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#5CE0A8" />
    </marker>
    <marker id="arrow-grav" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#F0B865" />
    </marker>
    <marker id="arrow-uv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#7657FF" />
    </marker>
    <marker id="arrow-neg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#78B7FF" />
    </marker>
  </defs>
);

const Scene1_1: React.FC<{ stateId: string; replayNonce: number; reducedMotion: boolean }> = ({
  stateId,
  replayNonce,
  reducedMotion,
}) => {
  return (
    <svg
      key={`${stateId}-${replayNonce}`}
      viewBox="0 0 680 400"
      width="100%"
      role="img"
      aria-label="Atomic origin of everyday contact forces"
      style={{ display: 'block', background: '#030307' }}
    >
      <ArrowMarkerDefs />
      {/* Subtle coordinate convention indicator */}
      <g transform="translate(24, 24)">
        <line x1="0" y1="24" x2="0" y2="2" stroke="#7C7894" strokeWidth="1.2" markerEnd="url(#arrow-uv)" />
        <line x1="0" y1="24" x2="22" y2="24" stroke="#7C7894" strokeWidth="1.2" />
        <text x="6" y="10" fill="#7C7894" fontSize="10" fontFamily="IBM Plex Mono">
          +y
        </text>
        <text x="25" y="27" fill="#7C7894" fontSize="10" fontFamily="IBM Plex Mono">
          +x
        </text>
      </g>

      {stateId === 'overview-unlabelled' && (
        <g>
          {/* Panel 1: Push */}
          <rect x="44" y="88" width="176" height="224" rx="6" fill="#080810" stroke="rgba(229,220,255,0.12)" />
          <line x1="64" y1="258" x2="200" y2="258" stroke="#4D4966" strokeWidth="2" />
          <rect x="132" y="198" width="52" height="58" rx="3" fill="#18152C" stroke="#7657FF" strokeWidth="1.4" />
          <path d="M 74 228 L 122 228" stroke="#E5DCFF" strokeWidth="6" strokeLinecap="round" />
          <circle cx="122" cy="228" r="8" fill="#B6B3C9" />
          <text x="132" y="290" textAnchor="middle" fill="#B6B3C9" fontSize="12" fontFamily="Inter">
            Push
          </text>

          {/* Panel 2: Standing */}
          <rect x="252" y="88" width="176" height="224" rx="6" fill="#080810" stroke="rgba(229,220,255,0.12)" />
          <line x1="272" y1="258" x2="408" y2="258" stroke="#4D4966" strokeWidth="2" />
          <circle cx="340" cy="154" r="14" fill="none" stroke="#E5DCFF" strokeWidth="1.8" />
          <line x1="340" y1="168" x2="340" y2="218" stroke="#E5DCFF" strokeWidth="2" />
          <line x1="340" y1="184" x2="322" y2="206" stroke="#E5DCFF" strokeWidth="1.8" />
          <line x1="340" y1="184" x2="358" y2="206" stroke="#E5DCFF" strokeWidth="1.8" />
          <line x1="340" y1="218" x2="328" y2="256" stroke="#E5DCFF" strokeWidth="2" />
          <line x1="340" y1="218" x2="352" y2="256" stroke="#E5DCFF" strokeWidth="2" />
          <text x="340" y="290" textAnchor="middle" fill="#B6B3C9" fontSize="12" fontFamily="Inter">
            Standing on Earth
          </text>

          {/* Panel 3: Sliding friction */}
          <rect x="460" y="88" width="176" height="224" rx="6" fill="#080810" stroke="rgba(229,220,255,0.12)" />
          <line x1="480" y1="258" x2="616" y2="258" stroke="#4D4966" strokeWidth="2" />
          <rect x="518" y="198" width="60" height="58" rx="3" fill="#18152C" stroke="#7657FF" strokeWidth="1.4" />
          <text x="548" y="290" textAnchor="middle" fill="#B6B3C9" fontSize="12" fontFamily="Inter">
            Friction on surface
          </text>

          <text x="340" y="54" textAnchor="middle" fill="#E5DCFF" fontSize="13.5" fontFamily="Inter">
            Everyday contact forces appear separate — until we zoom to atomic scale
          </text>
        </g>
      )}

      {stateId === 'atom-primer' && (
        <g>
          <text x="340" y="48" textAnchor="middle" fill="#E5DCFF" fontSize="14" fontFamily="Inter">
            Neutral Atom: Outer Electron Cloud (−) Surrounds Positive Nucleus (+)
          </text>
          {/* Outer electron cloud */}
          <circle
            cx="340"
            cy="205"
            r="96"
            fill="rgba(229, 220, 255, 0.06)"
            stroke="#E5DCFF"
            strokeDasharray="6 4"
            strokeWidth="1.5"
          />
          <circle cx="340" cy="205" r="56" fill="rgba(118, 87, 255, 0.08)" stroke="#7657FF" strokeOpacity="0.4" />
          {/* Orbiting electrons markers */}
          {[0, 90, 180, 270].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const ex = 340 + 82 * Math.cos(rad);
            const ey = 205 + 82 * Math.sin(rad);
            return (
              <g key={deg}>
                <circle cx={ex} cy={ey} r="9" fill="#131022" stroke="#78B7FF" strokeWidth="1.4" />
                <text x={ex} y={ey + 4} textAnchor="middle" fill="#78B7FF" fontSize="12" fontFamily="IBM Plex Mono">
                  −
                </text>
              </g>
            );
          })}
          {/* Nucleus */}
          <circle cx="340" cy="205" r="20" fill="#35217B" stroke="#7657FF" strokeWidth="1.8" />
          <text x="340" y="210" textAnchor="middle" fill="#F2F1F7" fontSize="16" fontFamily="IBM Plex Mono">
            +
          </text>

          {/* Direct labels */}
          <line x1="360" y1="196" x2="478" y2="144" stroke="#7657FF" strokeWidth="1.2" />
          <text x="486" y="148" fill="#E5DCFF" fontSize="12.5" fontFamily="Inter">
            Positive nucleus (+)
          </text>

          <line x1="422" y1="252" x2="480" y2="276" stroke="#78B7FF" strokeWidth="1.2" />
          <text x="486" y="280" fill="#78B7FF" fontSize="12.5" fontFamily="Inter">
            Outer electron cloud (−)
          </text>
          <text x="486" y="298" fill="#7C7894" fontSize="11" fontFamily="Inter">
            Meets external atoms first
          </text>
        </g>
      )}

      {stateId === 'push-interaction' && (
        <g>
          <text x="340" y="48" textAnchor="middle" fill="#E5DCFF" fontSize="14" fontFamily="Inter">
            Pushing an Object: Outer Electron Clouds Repel Across a Tiny Atomic Gap
          </text>
          {/* Hand boundary atoms (left) */}
          {[140, 205, 270].map((cy) => (
            <g key={`h-${cy}`}>
              <circle cx="235" cy={cy} r="28" fill="rgba(120, 183, 255, 0.08)" stroke="#78B7FF" strokeWidth="1.3" />
              <circle cx="235" cy={cy} r="8" fill="#35217B" stroke="#7657FF" />
              <text x="235" y={cy + 4} textAnchor="middle" fill="#F2F1F7" fontSize="11">
                +
              </text>
              <text x="255" y={cy - 14} fill="#78B7FF" fontSize="11" fontFamily="IBM Plex Mono">
                −
              </text>
            </g>
          ))}
          <text x="152" y="210" textAnchor="end" fill="#E5DCFF" fontSize="13" fontFamily="Inter">
            Hand atoms
          </text>

          {/* Object boundary atoms (right) */}
          {[140, 205, 270].map((cy) => (
            <g key={`o-${cy}`}>
              <circle cx="445" cy={cy} r="28" fill="rgba(120, 183, 255, 0.08)" stroke="#78B7FF" strokeWidth="1.3" />
              <circle cx="445" cy={cy} r="8" fill="#35217B" stroke="#7657FF" />
              <text x="445" y={cy + 4} textAnchor="middle" fill="#F2F1F7" fontSize="11">
                +
              </text>
              <text x="421" y={cy - 14} fill="#78B7FF" fontSize="11" fontFamily="IBM Plex Mono">
                −
              </text>
            </g>
          ))}
          <text x="524" y="210" textAnchor="start" fill="#E5DCFF" fontSize="13" fontFamily="Inter">
            Object atoms
          </text>

          {/* Repulsion arrows */}
          <line
            x1="334"
            y1="205"
            x2="274"
            y2="205"
            stroke="#5CE0A8"
            strokeWidth="2.4"
            markerEnd="url(#arrow-em)"
          />
          <line
            x1="346"
            y1="205"
            x2="406"
            y2="205"
            stroke="#5CE0A8"
            strokeWidth="2.4"
            markerEnd="url(#arrow-em)"
          />
          <rect x="278" y="318" width="124" height="24" rx="4" fill="#080810" stroke="rgba(92,224,168,0.4)" />
          <text x="340" y="334" textAnchor="middle" fill="#5CE0A8" fontSize="11.5" fontFamily="IBM Plex Mono">
            EM Repulsion
          </text>
          {!reducedMotion && (
            <line x1="340" y1="112" x2="340" y2="298" stroke="#5CE0A8" strokeOpacity="0.25" strokeDasharray="4 4" />
          )}
        </g>
      )}

      {stateId === 'normal-vs-gravity' && (
        <g>
          <text x="340" y="48" textAnchor="middle" fill="#E5DCFF" fontSize="14" fontFamily="Inter">
            Standing on Earth: Gravity Downward Balanced by Atomic Normal Force Upward
          </text>
          {/* Ground atoms */}
          <rect x="140" y="282" width="400" height="68" rx="4" fill="#080810" stroke="rgba(229,220,255,0.14)" />
          {[220, 280, 340, 400, 460].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="306" r="16" fill="rgba(120,183,255,0.08)" stroke="#78B7FF" strokeWidth="1.2" />
              <text x={cx} y="310" textAnchor="middle" fill="#E5DCFF" fontSize="11" fontFamily="IBM Plex Mono">
                − + −
              </text>
            </g>
          ))}
          <text x="340" y="340" textAnchor="middle" fill="#B6B3C9" fontSize="11.5" fontFamily="Inter">
            Atoms on Earth’s surface
          </text>

          {/* Person / foot block */}
          <rect x="276" y="168" width="88" height="98" rx="6" fill="#131022" stroke="#E5DCFF" strokeOpacity="0.5" />
          <text x="320" y="212" textAnchor="middle" fill="#F2F1F7" fontSize="12.5" fontFamily="Inter">
            Feet / Body
          </text>

          {/* Gravity downward */}
          <line x1="254" y1="184" x2="254" y2="272" stroke="#F0B865" strokeWidth="2.5" markerEnd="url(#arrow-grav)" />
          <text x="240" y="228" textAnchor="end" fill="#F0B865" fontSize="12.5" fontFamily="Inter">
            Gravitational force (down)
          </text>

          {/* Normal upward from surface contact */}
          <line x1="384" y1="278" x2="384" y2="112" stroke="#5CE0A8" strokeWidth="2.5" markerEnd="url(#arrow-em)" />
          <text x="398" y="138" textAnchor="start" fill="#5CE0A8" fontSize="12.5" fontFamily="Inter">
            Normal force N (up)
          </text>
          <text x="398" y="156" textAnchor="start" fill="#7C7894" fontSize="11.5" fontFamily="Inter">
            Origin: EM repulsion of surface
          </text>
          <text x="398" y="171" textAnchor="start" fill="#7C7894" fontSize="11.5" fontFamily="Inter">
            &amp; foot atoms
          </text>
        </g>
      )}

      {stateId === 'friction-interaction' && (
        <g>
          <text x="340" y="48" textAnchor="middle" fill="#E5DCFF" fontSize="14" fontFamily="Inter">
            Friction: Electromagnetic Interaction Between Surface &amp; Object Atoms
          </text>
          {/* Rough atomic surface */}
          <path
            d="M 120 280 L 160 264 L 200 280 L 240 264 L 280 280 L 320 264 L 360 280 L 400 264 L 440 280 L 480 264 L 520 280 L 560 280"
            fill="none"
            stroke="#78B7FF"
            strokeWidth="2"
          />
          <text x="340" y="314" textAnchor="middle" fill="#B6B3C9" fontSize="12" fontFamily="Inter">
            Microscopic atomic peaks on the surface
          </text>

          {/* Object block */}
          <rect x="240" y="176" width="180" height="84" rx="4" fill="#131022" stroke="#7657FF" strokeWidth="1.5" />
          <text x="330" y="218" textAnchor="middle" fill="#F2F1F7" fontSize="13" fontFamily="Inter">
            Moving / Pushed Object
          </text>

          {/* Intended motion right */}
          <line x1="428" y1="210" x2="518" y2="210" stroke="#7657FF" strokeWidth="2.4" markerEnd="url(#arrow-uv)" />
          <text x="474" y="196" textAnchor="middle" fill="#E5DCFF" fontSize="12" fontFamily="Inter">
            Attempted motion
          </text>

          {/* Opposing friction left at contact */}
          <line x1="300" y1="264" x2="188" y2="264" stroke="#5CE0A8" strokeWidth="2.6" markerEnd="url(#arrow-em)" />
          <text x="200" y="246" textAnchor="middle" fill="#5CE0A8" fontSize="12" fontFamily="Inter">
            Friction (EM origin)
          </text>
        </g>
      )}
    </svg>
  );
};

const Scene1_1_1: React.FC<{ stateId: string; replayNonce: number }> = ({ stateId, replayNonce }) => {
  const showLabels = stateId !== 'apparatus-unlabelled';
  return (
    <svg
      key={`${stateId}-${replayNonce}`}
      viewBox="0 0 680 400"
      width="100%"
      role="img"
      aria-label="Figure 1.1 Attraction and repulsion between charged glass and rubber rods"
      style={{ display: 'block', background: '#030307' }}
    >
      <ArrowMarkerDefs />

      {(stateId === 'apparatus-unlabelled' || stateId === 'components-revealed') && (
        <g>
          <text x="340" y="42" textAnchor="middle" fill="#E5DCFF" fontSize="14" fontFamily="Inter">
            {showLabels
              ? 'Labelled Apparatus: Insulating Thread Allows Free Swing Without Charge Loss'
              : 'Unlabelled Arrangement: Suspended Rod and Approaching Test Rod'}
          </text>
          {/* Ceiling support */}
          <line x1="220" y1="74" x2="360" y2="74" stroke="#4D4966" strokeWidth="3" />
          {/* Thread */}
          <line x1="290" y1="74" x2="290" y2="196" stroke="#B6B3C9" strokeWidth="1.6" strokeDasharray="3 3" />
          {/* Hanging rubber rod */}
          <rect x="200" y="196" width="180" height="24" rx="12" fill="#1B1829" stroke="#78B7FF" strokeWidth="1.5" />
          {/* Second rod */}
          <rect x="430" y="196" width="150" height="24" rx="12" fill="#141420" stroke="#7C7894" strokeWidth="1.5" />

          {showLabels && (
            <g>
              <text x="290" y="212" textAnchor="middle" fill="#78B7FF" fontSize="12" fontFamily="IBM Plex Mono">
                −  −  −  −  −
              </text>
              <line x1="290" y1="126" x2="176" y2="112" stroke="#E5DCFF" strokeOpacity="0.5" />
              <text x="170" y="114" textAnchor="end" fill="#E5DCFF" fontSize="12" fontFamily="Inter">
                Insulating thread
              </text>
              <text x="290" y="246" textAnchor="middle" fill="#78B7FF" fontSize="12" fontFamily="Inter">
                Suspended rubber rod (−)
              </text>
              <text x="505" y="246" textAnchor="middle" fill="#B6B3C9" fontSize="12" fontFamily="Inter">
                Approaching test rod
              </text>
            </g>
          )}
        </g>
      )}

      {stateId === 'unlike-attract' && (
        <g>
          <text x="340" y="42" textAnchor="middle" fill="#E5DCFF" fontSize="14" fontFamily="Inter">
            Figure 1.1(a): Unlike Charges Attract Each Other
          </text>
          <line x1="170" y1="72" x2="310" y2="72" stroke="#4D4966" strokeWidth="3" />
          {/* Deflected thread toward glass rod */}
          <line x1="240" y1="72" x2="262" y2="188" stroke="#B6B3C9" strokeWidth="1.6" strokeDasharray="3 3" />

          {/* Hanging negative rubber rod */}
          <rect x="150" y="188" width="188" height="26" rx="13" fill="#181629" stroke="#78B7FF" strokeWidth="1.6" />
          <text x="244" y="205" textAnchor="middle" fill="#78B7FF" fontSize="13" fontFamily="IBM Plex Mono">
            −   −   −   −   −
          </text>
          <text x="244" y="236" textAnchor="middle" fill="#78B7FF" fontSize="12.5" fontFamily="Inter">
            Rubber rod (−)
          </text>

          {/* Approaching positive glass rod */}
          <rect x="396" y="188" width="176" height="26" rx="13" fill="#1D1710" stroke="#F0B865" strokeWidth="1.6" />
          <text x="484" y="206" textAnchor="middle" fill="#F0B865" fontSize="13" fontFamily="IBM Plex Mono">
            +   +   +   +
          </text>
          <text x="484" y="236" textAnchor="middle" fill="#F0B865" fontSize="12.5" fontFamily="Inter">
            Glass rod (+)
          </text>

          {/* Inward attraction arrows */}
          <line x1="336" y1="162" x2="386" y2="162" stroke="#5CE0A8" strokeWidth="2.5" markerEnd="url(#arrow-em)" />
          <line x1="398" y1="162" x2="348" y2="162" stroke="#5CE0A8" strokeWidth="2.5" markerEnd="url(#arrow-em)" />
          <text x="367" y="148" textAnchor="middle" fill="#5CE0A8" fontSize="12.5" fontFamily="IBM Plex Mono">
            F (attract)
          </text>
        </g>
      )}

      {stateId === 'like-repel' && (
        <g>
          <text x="340" y="42" textAnchor="middle" fill="#E5DCFF" fontSize="14" fontFamily="Inter">
            Figure 1.1(b): Like Charges Repel Each Other
          </text>
          <line x1="170" y1="72" x2="310" y2="72" stroke="#4D4966" strokeWidth="3" />
          {/* Deflected thread away from approaching rubber rod */}
          <line x1="240" y1="72" x2="212" y2="188" stroke="#B6B3C9" strokeWidth="1.6" strokeDasharray="3 3" />

          {/* Hanging negative rubber rod */}
          <rect x="116" y="188" width="188" height="26" rx="13" fill="#181629" stroke="#78B7FF" strokeWidth="1.6" />
          <text x="210" y="205" textAnchor="middle" fill="#78B7FF" fontSize="13" fontFamily="IBM Plex Mono">
            −   −   −   −   −
          </text>
          <text x="210" y="236" textAnchor="middle" fill="#78B7FF" fontSize="12.5" fontFamily="Inter">
            Rubber rod (−)
          </text>

          {/* Approaching negative rubber rod */}
          <rect x="396" y="188" width="176" height="26" rx="13" fill="#181629" stroke="#78B7FF" strokeWidth="1.6" />
          <text x="484" y="205" textAnchor="middle" fill="#78B7FF" fontSize="13" fontFamily="IBM Plex Mono">
            −   −   −   −
          </text>
          <text x="484" y="236" textAnchor="middle" fill="#78B7FF" fontSize="12.5" fontFamily="Inter">
            Second rubber rod (−)
          </text>

          {/* Outward repulsion arrows */}
          <line x1="312" y1="162" x2="256" y2="162" stroke="#5CE0A8" strokeWidth="2.5" markerEnd="url(#arrow-em)" />
          <line x1="388" y1="162" x2="444" y2="162" stroke="#5CE0A8" strokeWidth="2.5" markerEnd="url(#arrow-em)" />
          <text x="350" y="148" textAnchor="middle" fill="#5CE0A8" fontSize="12.5" fontFamily="IBM Plex Mono">
            F (repel)
          </text>
        </g>
      )}

      {stateId === 'triboelectric-transfer' && (
        <g>
          <text x="340" y="42" textAnchor="middle" fill="#E5DCFF" fontSize="14" fontFamily="Inter">
            Triboelectric Charging: Friction Transfers Negative Electrons from Glass to Silk
          </text>

          {/* Glass rod */}
          <rect x="100" y="130" width="210" height="72" rx="10" fill="#18130B" stroke="#F0B865" strokeWidth="1.5" />
          <text x="205" y="114" textAnchor="middle" fill="#F0B865" fontSize="13" fontFamily="Inter">
            Glass rod (net +)
          </text>
          <text x="205" y="172" textAnchor="middle" fill="#F0B865" fontSize="15" fontFamily="IBM Plex Mono">
            +   +   +   +
          </text>

          {/* Silk cloth */}
          <rect x="370" y="130" width="210" height="72" rx="10" fill="#0F1422" stroke="#78B7FF" strokeWidth="1.5" />
          <text x="475" y="114" textAnchor="middle" fill="#78B7FF" fontSize="13" fontFamily="Inter">
            Silk cloth (net −)
          </text>
          <text x="475" y="172" textAnchor="middle" fill="#78B7FF" fontSize="15" fontFamily="IBM Plex Mono">
            −   −   −   −
          </text>

          {/* Electron transfer arrow */}
          <line x1="295" y1="242" x2="385" y2="242" stroke="#78B7FF" strokeWidth="2.4" markerEnd="url(#arrow-neg)" />
          <text x="340" y="270" textAnchor="middle" fill="#78B7FF" fontSize="12.5" fontFamily="Inter">
            Negative electrons transferred by rubbing
          </text>
          <text x="340" y="302" textAnchor="middle" fill="#7C7894" fontSize="11.5" fontFamily="Inter">
            Positive protons stay fixed inside the solid glass atoms
          </text>
        </g>
      )}
    </svg>
  );
};

const Scene1_1_2: React.FC<{ stateId: string; replayNonce: number }> = ({ stateId, replayNonce }) => {
  return (
    <svg
      key={`${stateId}-${replayNonce}`}
      viewBox="0 0 680 400"
      width="100%"
      role="img"
      aria-label="Conservation and quantisation of electric charge"
      style={{ display: 'block', background: '#030307' }}
    >
      <ArrowMarkerDefs />

      {stateId === 'conservation-before-after' && (
        <g>
          <text x="340" y="42" textAnchor="middle" fill="#E5DCFF" fontSize="14" fontFamily="Inter">
            Conservation of Charge: Total Charge Before and After Rubbing Is Identical
          </text>

          {/* Before box */}
          <rect x="52" y="88" width="260" height="220" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
          <text x="182" y="116" textAnchor="middle" fill="#E5DCFF" fontSize="13" fontFamily="Inter">
            Before rubbing
          </text>
          <text x="182" y="156" textAnchor="middle" fill="#B6B3C9" fontSize="12.5" fontFamily="IBM Plex Mono">
            Glass: +3e  −3e  =  0
          </text>
          <text x="182" y="190" textAnchor="middle" fill="#B6B3C9" fontSize="12.5" fontFamily="IBM Plex Mono">
            Silk:  +3e  −3e  =  0
          </text>
          <line x1="90" y1="226" x2="274" y2="226" stroke="rgba(229,220,255,0.14)" />
          <text x="182" y="264" textAnchor="middle" fill="#5CE0A8" fontSize="13.5" fontFamily="IBM Plex Mono">
            Total = 0
          </text>

          {/* After box */}
          <rect x="368" y="88" width="260" height="220" rx="6" fill="#080810" stroke="rgba(118,87,255,0.4)" />
          <text x="498" y="116" textAnchor="middle" fill="#E5DCFF" fontSize="13" fontFamily="Inter">
            After transferring 3 electrons
          </text>
          <text x="498" y="156" textAnchor="middle" fill="#F0B865" fontSize="12.5" fontFamily="IBM Plex Mono">
            Glass: +3e (deficit)
          </text>
          <text x="498" y="190" textAnchor="middle" fill="#78B7FF" fontSize="12.5" fontFamily="IBM Plex Mono">
            Silk:  −3e (excess)
          </text>
          <line x1="406" y1="226" x2="590" y2="226" stroke="rgba(229,220,255,0.14)" />
          <text x="498" y="264" textAnchor="middle" fill="#5CE0A8" fontSize="13.5" fontFamily="IBM Plex Mono">
            (+3e) + (−3e) = 0
          </text>
        </g>
      )}

      {stateId === 'quantisation-ladder' && (
        <g>
          <text x="340" y="42" textAnchor="middle" fill="#E5DCFF" fontSize="14" fontFamily="Inter">
            Quantisation Ladder: Only Integer Multiples q = ne Exist on Isolated Objects
          </text>
          {/* Vertical axis */}
          <line x1="210" y1="330" x2="210" y2="76" stroke="#7C7894" strokeWidth="1.5" markerEnd="url(#arrow-uv)" />
          <text x="196" y="86" textAnchor="end" fill="#7C7894" fontSize="11" fontFamily="IBM Plex Mono">
            Charge q
          </text>

          {[
            { y: 108, label: '+3e = +4.8 × 10⁻¹⁹ C', allowed: true },
            { y: 158, label: '+2e = +3.2 × 10⁻¹⁹ C', allowed: true },
            { y: 183, label: '+1.5e (IMPOSSIBLE: n = 1.5)', allowed: false },
            { y: 208, label: '+1e = +1.6 × 10⁻¹⁹ C', allowed: true },
            { y: 258, label: '0 (neutral, n = 0)', allowed: true },
            { y: 308, label: '−1e = −1.6 × 10⁻¹⁹ C', allowed: true },
          ].map((rung) => (
            <g key={rung.label}>
              <line
                x1="210"
                y1={rung.y}
                x2="310"
                y2={rung.y}
                stroke={rung.allowed ? '#5CE0A8' : '#F27C8F'}
                strokeWidth={rung.allowed ? 2 : 1.5}
                strokeDasharray={rung.allowed ? undefined : '4 4'}
              />
              <circle
                cx="260"
                cy={rung.y}
                r="4.5"
                fill={rung.allowed ? '#5CE0A8' : 'none'}
                stroke={rung.allowed ? '#5CE0A8' : '#F27C8F'}
              />
              <text
                x="326"
                y={rung.y + 4}
                fill={rung.allowed ? '#F2F1F7' : '#F27C8F'}
                fontSize="12.5"
                fontFamily="IBM Plex Mono"
              >
                {rung.label}
              </text>
            </g>
          ))}
        </g>
      )}

      {stateId === 'micro-vs-macro' && (
        <g>
          <text x="340" y="42" textAnchor="middle" fill="#E5DCFF" fontSize="14" fontFamily="Inter">
            Microscopic Steps vs Macroscopic Continuity (~10¹⁰ Transferred Charges)
          </text>
          {/* Left: discrete steps */}
          <rect x="52" y="88" width="265" height="232" rx="6" fill="#080810" stroke="rgba(229,220,255,0.14)" />
          <text x="184" y="116" textAnchor="middle" fill="#E5DCFF" fontSize="13" fontFamily="Inter">
            Microscopic scale (few e)
          </text>
          <polyline
            points="82,270 124,270 124,235 166,235 166,200 208,200 208,165 250,165 250,135 288,135"
            fill="none"
            stroke="#5CE0A8"
            strokeWidth="2.4"
          />
          <text x="184" y="300" textAnchor="middle" fill="#5CE0A8" fontSize="11.5" fontFamily="Inter">
            Discrete jumps of e are prominent
          </text>

          {/* Right: macroscopic smooth */}
          <rect x="362" y="88" width="265" height="232" rx="6" fill="#080810" stroke="rgba(118,87,255,0.35)" />
          <text x="494" y="116" textAnchor="middle" fill="#E5DCFF" fontSize="13" fontFamily="Inter">
            Macroscopic scale (~10¹⁰ e)
          </text>
          <line x1="392" y1="270" x2="598" y2="135" stroke="#7657FF" strokeWidth="3" />
          <text x="494" y="300" textAnchor="middle" fill="#B6B3C9" fontSize="11.5" fontFamily="Inter">
            Steps are 1 in 10¹⁰ — appears continuous
          </text>
        </g>
      )}

      {stateId === 'example-1-1-visual' && (
        <g>
          <text x="340" y="42" textAnchor="middle" fill="#E5DCFF" fontSize="14" fontFamily="Inter">
            Example 1.1: Why 1 Coulomb Equals 6.25 × 10¹⁸ Electrons
          </text>
          <rect x="64" y="96" width="552" height="224" rx="6" fill="#080810" stroke="rgba(118,87,255,0.35)" />
          <text x="340" y="136" textAnchor="middle" fill="#B6B3C9" fontSize="13" fontFamily="Inter">
            Total magnitude |q| = 1 C divided into packets of e = 1.6 × 10⁻¹⁹ C each
          </text>

          {/* Bar representation */}
          <rect x="104" y="162" width="472" height="36" rx="4" fill="#131022" stroke="#7657FF" strokeWidth="1.5" />
          <text x="340" y="185" textAnchor="middle" fill="#E5DCFF" fontSize="13" fontFamily="IBM Plex Mono">
            1 C  =  6,250,000,000,000,000,000 electrons
          </text>

          <text x="340" y="238" textAnchor="middle" fill="#5CE0A8" fontSize="14" fontFamily="IBM Plex Mono">
            n = (1 C) / (1.6 × 10⁻¹⁹ C) = 6.25 × 10¹⁸ electrons
          </text>
          <text x="340" y="274" textAnchor="middle" fill="#7C7894" fontSize="12" fontFamily="Inter">
            Units cancel (C / C = dimensionless integer count)
          </text>
        </g>
      )}
    </svg>
  );
};

export const Ch1SceneCanvas: React.FC<SceneCanvasProps> = ({
  sceneId,
  stateId,
  replayNonce,
  reducedMotion,
}) => {
  if (sceneId === 'scene-ch1-1-1') {
    return <Scene1_1 stateId={stateId} replayNonce={replayNonce} reducedMotion={reducedMotion} />;
  }
  if (sceneId === 'scene-ch1-1-1-1') {
    return <Scene1_1_1 stateId={stateId} replayNonce={replayNonce} />;
  }
  if (sceneId === 'scene-ch1-1-1-2') {
    return <Scene1_1_2 stateId={stateId} replayNonce={replayNonce} />;
  }
  return (
    <>
      <Ch1Batch1_2Canvas sceneId={sceneId} stateId={stateId} replayNonce={replayNonce} />
      <Ch1Batch3_5Canvas sceneId={sceneId} stateId={stateId} replayNonce={replayNonce} />
      <Ch1Batch6_9Canvas sceneId={sceneId} stateId={stateId} replayNonce={replayNonce} />
    </>
  );
};
