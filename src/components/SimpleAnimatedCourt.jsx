import React, { useState, useEffect, useMemo } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  SkipBack,
  SkipForward,
  Eye,
  EyeOff,
  Compass,
  Sparkles,
  X
} from 'lucide-react';
import { FORMATION_ANIMATIONS } from '../services/formationAnimationsData';

const ROLE_COLORS = {
  S1: '#38bdf8',
  S2: '#38bdf8',
  OH1: '#f59e0b',
  OH2: '#fb923c',
  MB1: '#34d399',
  MB2: '#10b981',
  RS1: '#f472b6',
  RS2: '#f472b6',
  L: '#c084fc'
};

function getRoleClass(roleKey, player) {
  const isLib = player && (player.position === 'Libero' || player.isLibero);
  if (isLib || roleKey === 'L') return 'role-libero';
  if (roleKey === 'S1' || roleKey === 'S2' || player?.position === 'Setter') return 'role-setter';
  if (roleKey === 'MB1' || roleKey === 'MB2' || player?.position === 'Middle Blocker') return 'role-middle';
  return 'role-hitter';
}

/**
 * Enhanced Animated 6-2 Court for /simple
 * - Maps real roster players (from active 6-2 lineup pos1..pos6) onto every animated court token
 * - Draws smooth curved SVG movement paths with directional arrowheads from Stage 1 -> current -> Stage 5
 * - Supports Play/Pause, 0.5x/1x/1.5x speed, 5-stage scrubbing, and Tap-a-Player spotlight ("Where do I move?")
 */
export default function SimpleAnimatedCourt({
  rotation = 1,
  phase = 'receive', // 'serve' | 'receive'
  lineup = {},
  roster = [],
  zoneChanges = {}
}) {
  const animPhaseKey = phase === 'serve' ? 'serving' : 'receiving';
  const rotData = FORMATION_ANIMATIONS[rotation] || FORMATION_ANIMATIONS[1];
  const phaseData = rotData?.[animPhaseKey] || rotData?.receiving;
  const stages = phaseData?.stages || [];

  const [stageIdx, setStageIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showPaths, setShowPaths] = useState(true);
  const [focusedRoleKey, setFocusedRoleKey] = useState(null);

  // Reset stage when rotation or phase changes
  useEffect(() => {
    setStageIdx(0);
    setFocusedRoleKey(null);
  }, [rotation, animPhaseKey]);

  // Playback loop
  useEffect(() => {
    if (!isPlaying || stages.length === 0) return;
    const ms = Math.round(1700 / speed);
    const timer = setInterval(() => {
      setStageIdx((prev) => (prev + 1) % stages.length);
    }, ms);
    return () => clearInterval(timer);
  }, [isPlaying, speed, stages.length]);

  const currentStage = stages[stageIdx] || stages[0];
  const firstStage = stages[0];
  const lastStage = stages[stages.length - 1] || firstStage;

  const getPlayer = (id) => (roster || []).find((p) => p.id === id) || null;

  // Build unified token list mapping each animation role's `zone` (1..6) -> real player in `lineup.pos{zone}`
  const tokens = useMemo(() => {
    if (!currentStage?.positions) return [];
    return Object.entries(currentStage.positions).map(([roleKey, pos]) => {
      const zoneNum = pos.zone || 1;
      const zoneKey = `pos${zoneNum}`;
      const playerId = lineup?.[zoneKey] || null;
      const player = getPlayer(playerId);
      const subChange = zoneChanges?.[zoneKey] || null;

      // Full multi-stage trajectory points for this role
      const trailPoints = stages
        .map((st) => st.positions?.[roleKey])
        .filter(Boolean)
        .map((pt) => ({ x: pt.x, y: pt.y }));

      const startPt = firstStage?.positions?.[roleKey] || pos;
      const endPt = lastStage?.positions?.[roleKey] || pos;
      const movedDistance = Math.hypot(endPt.x - startPt.x, endPt.y - startPt.y);

      return {
        roleKey,
        zoneNum,
        zoneKey,
        x: pos.x,
        y: pos.y,
        action: pos.action || '',
        player,
        subChange,
        color: ROLE_COLORS[roleKey] || '#38bdf8',
        roleClass: getRoleClass(roleKey, player),
        trailPoints,
        startPt,
        endPt,
        movedDistance
      };
    });
  }, [currentStage, firstStage, lastStage, stages, lineup, roster, zoneChanges]);

  const focusedToken = focusedRoleKey
    ? tokens.find((t) => t.roleKey === focusedRoleKey) || null
    : null;

  const buildSvgPath = (points) => {
    if (!points || points.length < 2) return '';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const midX = (prev.x + curr.x) / 2;
      const midY = (prev.y + curr.y) / 2;
      d += ` Q ${prev.x} ${prev.y}, ${midX} ${midY}`;
    }
    const last = points[points.length - 1];
    d += ` L ${last.x} ${last.y}`;
    return d;
  };

  const ball = currentStage?.ball || { visible: false, x: 50, y: 50 };

  return (
    <div className="simple-court-card">
      {/* Top Stage Header + Quick Play / Paths Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: '9px',
              background: 'rgba(56, 189, 248, 0.18)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Compass size={17} color="#38bdf8" />
          </div>
          <div>
            <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#fff' }}>
              R{rotation} • {phase === 'serve' ? 'Serving' : 'Serve Receive'} Movement
            </div>
            <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
              {currentStage?.title || 'Tap Play or tap any player to spotlight their movement'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.45rem 0.9rem',
              borderRadius: '10px',
              border: 'none',
              background: isPlaying
                ? 'linear-gradient(135deg, #ef4444, #dc2626)'
                : 'linear-gradient(135deg, #10b981, #059669)',
              color: '#fff',
              fontWeight: 900,
              fontSize: '0.82rem',
              cursor: 'pointer',
              boxShadow: isPlaying
                ? '0 4px 12px rgba(239, 68, 68, 0.35)'
                : '0 4px 12px rgba(16, 185, 129, 0.35)'
            }}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            <span>{isPlaying ? 'Pause' : 'Play Movement'}</span>
          </button>

          <button
            type="button"
            onClick={() => setStageIdx((prev) => (prev - 1 + stages.length) % stages.length)}
            style={{
              padding: '0.42rem 0.55rem',
              borderRadius: '9px',
              border: '1px solid rgba(255,255,255,0.12)',
              background: 'rgba(30,41,59,0.8)',
              color: '#e2e8f0',
              cursor: 'pointer'
            }}
            title="Previous Stage"
          >
            <SkipBack size={15} />
          </button>

          <button
            type="button"
            onClick={() => setStageIdx((prev) => (prev + 1) % stages.length)}
            style={{
              padding: '0.42rem 0.55rem',
              borderRadius: '9px',
              border: '1px solid rgba(255,255,255,0.12)',
              background: 'rgba(30,41,59,0.8)',
              color: '#e2e8f0',
              cursor: 'pointer'
            }}
            title="Next Stage"
          >
            <SkipForward size={15} />
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStageIdx(0);
            }}
            style={{
              padding: '0.42rem 0.55rem',
              borderRadius: '9px',
              border: '1px solid rgba(255,255,255,0.12)',
              background: 'rgba(30,41,59,0.8)',
              color: '#e2e8f0',
              cursor: 'pointer'
            }}
            title="Reset to Start"
          >
            <RotateCcw size={15} />
          </button>

          <button
            type="button"
            onClick={() => setShowPaths((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.28rem',
              padding: '0.42rem 0.65rem',
              borderRadius: '9px',
              border: `1px solid ${showPaths ? '#38bdf8' : 'rgba(255,255,255,0.12)'}`,
              background: showPaths ? 'rgba(56, 189, 248, 0.18)' : 'rgba(30,41,59,0.8)',
              color: showPaths ? '#7dd3fc' : '#94a3b8',
              fontSize: '0.74rem',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            {showPaths ? <Eye size={14} /> : <EyeOff size={14} />}
            <span>Paths</span>
          </button>

          <div style={{ display: 'flex', background: 'rgba(2,6,23,0.7)', borderRadius: '8px', padding: '2px', border: '1px solid rgba(255,255,255,0.08)' }}>
            {[0.5, 1, 1.5].map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => setSpeed(spd)}
                style={{
                  border: 'none',
                  borderRadius: '6px',
                  padding: '0.25rem 0.45rem',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  background: speed === spd ? '#38bdf8' : 'transparent',
                  color: speed === spd ? '#0f172a' : '#94a3b8'
                }}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Animated Court Canvas */}
      <div className="simple-court-stage">
        <div className="simple-court-net" />
        <div className="simple-court-attack-line" />
        <div className="simple-court-attack-label">3M ATTACK LINE</div>

        {/* Subtle Zone Grid Guides */}
        <div className="simple-court-zone-guides">
          <div className="simple-court-zone-cell">Z4 LF</div>
          <div className="simple-court-zone-cell">Z3 MF</div>
          <div className="simple-court-zone-cell">Z2 RF</div>
          <div className="simple-court-zone-cell">Z5 LB</div>
          <div className="simple-court-zone-cell">Z6 MB</div>
          <div className="simple-court-zone-cell">Z1 RB</div>
        </div>

        {/* SVG Curved Motion Trails & Directional Arrows */}
        {showPaths && (
          <svg className="simple-court-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              {tokens.map((t) => (
                <marker
                  key={`arrow-${t.roleKey}`}
                  id={`simple-arrow-${t.roleKey}`}
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="4.5"
                  markerHeight="4.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={t.color} />
                </marker>
              ))}
            </defs>

            {tokens.map((t) => {
              if (t.movedDistance < 4) return null;
              const isDimmed = focusedRoleKey && focusedRoleKey !== t.roleKey;
              const isFocused = focusedRoleKey === t.roleKey;
              const d = buildSvgPath(t.trailPoints);

              return (
                <g key={`path-${t.roleKey}`} opacity={isDimmed ? 0.14 : isFocused ? 1 : 0.78}>
                  {/* Soft glow backdrop */}
                  <path
                    d={d}
                    fill="none"
                    stroke={t.color}
                    strokeWidth={isFocused ? 2.4 : 1.4}
                    strokeOpacity={0.28}
                    strokeLinecap="round"
                  />
                  {/* Animated marching dashed route */}
                  <path
                    d={d}
                    fill="none"
                    stroke={t.color}
                    strokeWidth={isFocused ? 1.25 : 0.75}
                    strokeDasharray="2.4 2.0"
                    strokeLinecap="round"
                    markerEnd={`url(#simple-arrow-${t.roleKey})`}
                    className="simple-motion-path"
                  />
                  {/* Start anchor dot */}
                  <circle
                    cx={t.startPt.x}
                    cy={t.startPt.y}
                    r={isFocused ? 1.6 : 1.1}
                    fill={t.color}
                    fillOpacity={0.85}
                  />
                </g>
              );
            })}
          </svg>
        )}

        {/* Animated Volleyball */}
        {ball.visible && (
          <div
            className="simple-volleyball"
            style={{
              left: `${Math.max(4, Math.min(96, ball.x))}%`,
              top: `${Math.max(4, Math.min(96, ball.y))}%`
            }}
          >
            🏐
          </div>
        )}

        {/* Real Player Jersey Tokens */}
        {tokens.map((t) => {
          const isFocused = focusedRoleKey === t.roleKey;
          const isDimmed = focusedRoleKey && !isFocused;
          const firstName = t.player?.name ? t.player.name.split(' ')[0] : t.roleKey;

          return (
            <button
              key={t.roleKey}
              type="button"
              onClick={() => setFocusedRoleKey((prev) => (prev === t.roleKey ? null : t.roleKey))}
              className={`simple-player-token ${isFocused ? 'focused' : ''} ${isDimmed ? 'dimmed' : ''}`}
              style={{ left: `${t.x}%`, top: `${t.y}%` }}
              title={`Tap to spotlight ${firstName}'s movement`}
            >
              <div className={`simple-token-circle ${t.roleClass} ${t.subChange ? 'is-sub-in' : ''}`}>
                <span className="simple-token-num">
                  {t.player ? `#${t.player.number}` : t.roleKey}
                </span>
                <span className="simple-token-role">Z{t.zoneNum} • {t.roleKey}</span>
              </div>
              <span className="simple-token-name">
                {firstName}
                {t.subChange ? ' ★' : ''}
              </span>
              {t.action && (
                <span className="simple-token-action">{t.action}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* 5-Stage Scrubbing Strip */}
      <div className="simple-stage-strip">
        {stages.map((st, idx) => (
          <button
            key={st.id || idx}
            type="button"
            className={`simple-stage-pill ${stageIdx === idx ? 'active' : ''}`}
            onClick={() => {
              setIsPlaying(false);
              setStageIdx(idx);
            }}
          >
            {st.name || `Step ${idx + 1}`}
          </button>
        ))}
      </div>

      {/* Coach Narrative or Focused Player Call-Out */}
      {focusedToken ? (
        <div
          style={{
            background: 'rgba(245, 158, 11, 0.14)',
            border: '1.5px solid #f59e0b',
            borderRadius: '12px',
            padding: '0.65rem 0.85rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.6rem'
          }}
        >
          <div style={{ fontSize: '0.82rem', color: '#fef3c7', lineHeight: 1.4 }}>
            <strong style={{ color: '#fbbf24' }}>
              Spotlight: {focusedToken.player ? `#${focusedToken.player.number} ${focusedToken.player.name}` : focusedToken.roleKey} (Z{focusedToken.zoneNum} • {focusedToken.roleKey})
            </strong>
            <div style={{ color: '#f8fafc', marginTop: '0.15rem' }}>
              Current Move: <strong>{focusedToken.action || 'Hold base position'}</strong>
              {focusedToken.subChange && (
                <span style={{ color: '#6ee7b7', marginLeft: '0.5rem', fontWeight: 800 }}>
                  • {focusedToken.subChange.writtenLine}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setFocusedRoleKey(null)}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              borderRadius: '8px',
              padding: '0.35rem',
              color: '#fde68a',
              cursor: 'pointer'
            }}
            title="Clear Spotlight"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <div
          style={{
            background: 'rgba(30, 41, 59, 0.65)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '12px',
            padding: '0.6rem 0.85rem',
            fontSize: '0.78rem',
            color: '#cbd5e1',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.5rem',
            lineHeight: 1.45
          }}
        >
          <Sparkles size={16} color="#38bdf8" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong style={{ color: '#f8fafc' }}>{currentStage?.title}: </strong>
            {currentStage?.narrative}
            <span style={{ color: '#7dd3fc', marginLeft: '0.4rem', fontWeight: 700 }}>
              (Tap any player circle to isolate their path)
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
