import React, { useEffect, useState } from 'react';
import { Layers, Maximize2, Minimize2, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import type { SceneDefinition } from '../../types/curriculum';
import { Ch1SceneCanvas } from './scenes/ch1Scenes';
import { Ch2SceneCanvas } from './scenes/ch2Scenes';

interface SceneRendererProps {
  scene: SceneDefinition;
  stateId?: string;
  altText: string;
  reducedMotion: boolean;
}

export const SceneRenderer: React.FC<SceneRendererProps> = ({
  scene,
  stateId,
  altText,
  reducedMotion,
}) => {
  const [fullscreen, setFullscreen] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState<0.5 | 1 | 1.5>(1);
  const [staticOverride, setStaticOverride] = useState(false);
  const [presetsExpanded, setPresetsExpanded] = useState(true);
  const [overrideStateId, setOverrideStateId] = useState<string | null>(null);

  useEffect(() => {
    setOverrideStateId(null);
    setPaused(false);
    setStaticOverride(false);
  }, [scene.id, stateId]);

  const effectiveStateId = overrideStateId ?? stateId;
  const activeState = scene.states.find((s) => s.id === effectiveStateId) ?? scene.states[0];
  const effectiveReducedMotion = reducedMotion || staticOverride;

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen]);

  const cycleSpeed = () => {
    setSpeed((s) => (s === 1 ? 1.5 : s === 1.5 ? 0.5 : 1));
  };

  return (
    <section
      className={`scene-stage ${fullscreen ? 'fullscreen' : ''} ${paused ? 'scene-paused' : ''}`}
      data-scene-speed={speed}
      data-reduced-motion={effectiveReducedMotion ? 'true' : 'false'}
      aria-label={scene.title}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          padding: '9px 14px',
          borderBottom: '1px solid var(--border-subtle)',
          background: 'var(--bg-surface-1)',
          gap: '8px',
        }}
      >
        <div style={{ minWidth: 0, flex: '1 1 200px' }}>
          <div className="mono-label" style={{ fontSize: '10.5px', color: 'var(--uv-soft)' }}>
            {scene.title}
          </div>
          <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
            {activeState.title}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap', flexShrink: 0 }}>
          <button
            type="button"
            className="btn"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume visualization' : 'Pause visualization'}
            style={{ padding: '4px 9px', fontSize: '11.5px' }}
          >
            {paused ? <Play size={12} /> : <Pause size={12} />}
            <span>{paused ? 'Resume' : 'Pause'}</span>
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setPaused(false);
              setStaticOverride(false);
              setReplayNonce((n) => n + 1);
            }}
            aria-label="Replay current event"
            title="Replay current event (R)"
            style={{ padding: '4px 9px', fontSize: '11.5px' }}
          >
            <RotateCcw size={12} />
            <span>Replay</span>
          </button>
          <button
            type="button"
            className="btn"
            onClick={cycleSpeed}
            aria-label={`Playback speed ${speed}x`}
            title="Cycle playback speed"
            style={{ padding: '4px 8px', fontSize: '11.5px', fontFamily: 'var(--font-mono)' }}
          >
            {speed}x
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => setStaticOverride((v) => !v)}
            aria-pressed={effectiveReducedMotion}
            aria-label={effectiveReducedMotion ? 'Animated mode' : 'Skip transition / Static view'}
            title="Static reduced-motion view"
            style={{
              padding: '4px 9px',
              fontSize: '11.5px',
              borderColor: effectiveReducedMotion ? 'var(--uv-active)' : undefined,
              color: effectiveReducedMotion ? 'var(--uv-soft)' : undefined,
            }}
          >
            <SkipForward size={12} />
            <span>{effectiveReducedMotion ? 'Static' : 'Skip'}</span>
          </button>
          {scene.states.length > 1 && (
            <button
              type="button"
              className="btn"
              onClick={() => setPresetsExpanded((e) => !e)}
              aria-expanded={presetsExpanded}
              aria-label="Toggle scene states"
              style={{ padding: '4px 9px', fontSize: '11.5px' }}
            >
              <Layers size={12} />
              <span>States ({scene.states.length})</span>
            </button>
          )}
          <button
            type="button"
            className="btn"
            onClick={() => setFullscreen((f) => !f)}
            aria-label={fullscreen ? 'Exit diagram fullscreen' : 'Fullscreen diagram'}
            style={{ padding: '4px 9px', fontSize: '11.5px' }}
          >
            {fullscreen ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
            <span>{fullscreen ? 'Exit' : 'Fullscreen'}</span>
          </button>
        </div>
      </div>

      {/* Responsive single-fit stage — no nested diagram scrollbars */}
      <div className="scene-stage-canvas" style={{ flex: 1, minHeight: 0 }}>
        {scene.id.startsWith('scene-ch2-') ? (
          <Ch2SceneCanvas
            sceneId={scene.id}
            stateId={activeState.id}
            replayNonce={replayNonce}
          />
        ) : (
          <Ch1SceneCanvas
            sceneId={scene.id}
            stateId={activeState.id}
            replayNonce={replayNonce}
            reducedMotion={effectiveReducedMotion}
          />
        )}
        <p className="sr-only">{altText}</p>
      </div>

      {/* Collapsible interactive preset state explorer */}
      {scene.states.length > 1 && presetsExpanded && (
        <div
          style={{
            padding: '7px 14px',
            borderTop: '1px solid var(--border-subtle)',
            background: '#05050a',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            flexWrap: 'wrap',
          }}
        >
          <span className="mono-label" style={{ fontSize: '10px', marginRight: '4px' }}>
            PRESETS:
          </span>
          {scene.states.map((st, idx) => {
            const isActive = st.id === activeState.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  setOverrideStateId(st.id);
                  setReplayNonce((n) => n + 1);
                }}
                style={{
                  padding: '3px 9px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--uv-active)' : 'var(--border-subtle)',
                  background: isActive ? 'var(--uv-tint)' : 'transparent',
                  color: isActive ? 'var(--uv-soft)' : 'var(--text-secondary)',
                  fontSize: '11px',
                  cursor: 'pointer',
                }}
              >
                {idx + 1}. {st.title}
              </button>
            );
          })}
        </div>
      )}

      <div
        style={{
          padding: '9px 14px',
          borderTop: '1px solid var(--border-subtle)',
          background: 'var(--bg-surface-1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '7px',
        }}
      >
        <div style={{ fontSize: '13px', color: 'var(--text-primary)' }}>
          {effectiveReducedMotion ? activeState.reducedMotionSummary : activeState.caption}
        </div>

        {/* Direct legend */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          {scene.legend.map((item) => (
            <span
              key={item.label}
              title={item.meaning}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '11.5px',
                color: 'var(--text-secondary)',
              }}
            >
              <span
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '2px',
                  background: item.color,
                  display: 'inline-block',
                }}
              />
              <span className="mono-label" style={{ color: 'var(--text-primary)', fontSize: '11px' }}>
                {item.symbol ?? ''}
              </span>
              <span>{item.label}</span>
            </span>
          ))}
        </div>

        <div className="mono-label" style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>
          {scene.coordinateConvention} · {scene.units} · {scene.proportionsNote}
        </div>
      </div>
    </section>
  );
};
