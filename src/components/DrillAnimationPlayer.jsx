import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Repeat,
  Info,
  Maximize2,
  Minimize2,
  Grid,
  Sun,
  Moon,
  Hand
} from 'lucide-react';

const COURT_THEME_KEY = 'gostandoverthere_drill_court_theme_v1';
const SHOW_ZONES_KEY = 'gostandoverthere_drill_show_zones_v1';

export default function DrillAnimationPlayer({
  drill,
  controlledPhaseIndex,
  onPhaseChange,
  onToggleHuddle,
  isHuddleMode = false
}) {
  const [internalPhaseIndex, setInternalPhaseIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [isLooping, setIsLooping] = useState(true);
  const [spotlightPlayerId, setSpotlightPlayerId] = useState(null);
  const [courtTheme, setCourtTheme] = useState(() => {
    try {
      return localStorage.getItem(COURT_THEME_KEY) || 'wood';
    } catch {
      return 'wood';
    }
  });
  const [showZones, setShowZones] = useState(() => {
    try {
      const saved = localStorage.getItem(SHOW_ZONES_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const touchStartRef = useRef(null);
  const timerRef = useRef(null);

  const animationData = drill?.animationData || {
    courtType: 'half',
    phases: []
  };

  const phases = animationData.phases || [];
  const isControlled = typeof controlledPhaseIndex === 'number';
  const currentPhaseIndex = isControlled
    ? Math.min(Math.max(0, controlledPhaseIndex), Math.max(0, phases.length - 1))
    : internalPhaseIndex;

  const setPhaseIndex = (updater) => {
    const next = typeof updater === 'function' ? updater(currentPhaseIndex) : updater;
    if (!isControlled) {
      setInternalPhaseIndex(next);
    }
    if (onPhaseChange) {
      onPhaseChange(next);
    }
  };

  const currentPhase = phases[currentPhaseIndex] || phases[0];

  // Persist court preferences
  const handleToggleCourtTheme = () => {
    const next = courtTheme === 'wood' ? 'dark' : 'wood';
    setCourtTheme(next);
    try {
      localStorage.setItem(COURT_THEME_KEY, next);
    } catch {
      // ignore
    }
  };

  const handleToggleZones = () => {
    const next = !showZones;
    setShowZones(next);
    try {
      localStorage.setItem(SHOW_ZONES_KEY, String(next));
    } catch {
      // ignore
    }
  };

  // Auto-advance phases when playing
  useEffect(() => {
    if (!isPlaying || phases.length <= 1) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    const duration = (currentPhase?.duration || 2400) / speedMultiplier;

    timerRef.current = setTimeout(() => {
      if (currentPhaseIndex < phases.length - 1) {
        setPhaseIndex(currentPhaseIndex + 1);
      } else if (isLooping) {
        setPhaseIndex(0);
      } else {
        setIsPlaying(false);
      }
    }, duration);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isPlaying, currentPhaseIndex, speedMultiplier, isLooping, phases.length]);

  // Reset phase & spotlight when drill changes
  useEffect(() => {
    setInternalPhaseIndex(0);
    if (onPhaseChange) onPhaseChange(0);
    setSpotlightPlayerId(null);
    setIsPlaying(true);
  }, [drill?.id]);

  if (!drill || phases.length === 0) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
        No animation data available for this drill.
      </div>
    );
  }

  const isFullCourt = animationData.courtType === 'full';
  const isWood = courtTheme === 'wood';
  const phaseDurationMs = (currentPhase?.duration || 2400) / speedMultiplier;
  const transitionDuration = Math.min(1.4, phaseDurationMs / 1000 * 0.78);
  const ballHeight = currentPhase?.ball?.height ?? 1.6;

  // Touch swipe handlers for iPad Mini one-handed phase scrubbing
  const handleTouchStart = (e) => {
    if (!e.touches || e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      time: Date.now()
    };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || !e.changedTouches || e.changedTouches.length === 0) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      setIsPlaying(false);
      if (dx < 0 && currentPhaseIndex < phases.length - 1) {
        setPhaseIndex(currentPhaseIndex + 1);
      } else if (dx > 0 && currentPhaseIndex > 0) {
        setPhaseIndex(currentPhaseIndex - 1);
      }
    }
  };

  const spotlightPlayer = currentPhase?.players?.find((p) => p.id === spotlightPlayerId) || null;

  // Half-court vs Full-court zone coordinates
  const halfCourtZones = [
    { label: 'Z4', sub: 'LF', x: 23, y: 31 },
    { label: 'Z3', sub: 'MF', x: 50, y: 31 },
    { label: 'Z2', sub: 'RF', x: 77, y: 31 },
    { label: 'Z5', sub: 'LB', x: 23, y: 69 },
    { label: 'Z6', sub: 'MB', x: 50, y: 69 },
    { label: 'Z1', sub: 'RB', x: 77, y: 69 }
  ];

  const fullCourtZones = [
    // Side B (Top — facing net downward: Z2 left, Z3 mid, Z4 right; Z1 top-left, Z6 top-mid, Z5 top-right)
    { label: 'Z1', x: 23, y: 21 },
    { label: 'Z6', x: 50, y: 21 },
    { label: 'Z5', x: 77, y: 21 },
    { label: 'Z2', x: 23, y: 42 },
    { label: 'Z3', x: 50, y: 42 },
    { label: 'Z4', x: 77, y: 42 },
    // Side A (Bottom — facing net upward: Z4 left, Z3 mid, Z2 right; Z5 bot-left, Z6 bot-mid, Z1 bot-right)
    { label: 'Z4', x: 23, y: 58 },
    { label: 'Z3', x: 50, y: 58 },
    { label: 'Z2', x: 77, y: 58 },
    { label: 'Z5', x: 23, y: 79 },
    { label: 'Z6', x: 50, y: 79 },
    { label: 'Z1', x: 77, y: 79 }
  ];

  return (
    <div className={`drill-anim-card ${isHuddleMode ? 'is-huddle' : ''}`}>
      {/* =========================================================================
          1. TOP HEADER & QUICK VISUAL AIDS BAR (IPAD MINI TOUCH SIZED)
         ========================================================================= */}
      <div className="drill-anim-topbar">
        <div className="drill-anim-title-group">
          <span
            className={`drill-live-dot ${isPlaying ? 'playing' : 'paused'}`}
            aria-hidden="true"
          />
          <span className="drill-anim-heading">
            {isFullCourt ? 'Full-Court 2D Demo' : 'Half-Court 2D Demo'}
          </span>
          <span className="drill-swipe-hint">
            <Hand size={12} /> Swipe steps
          </span>
        </div>

        <div className="drill-anim-toggles">
          <button
            type="button"
            className={`drill-chip-toggle ${showZones ? 'active' : ''}`}
            onClick={handleToggleZones}
            title="Show or Hide Court Zones 1–6"
          >
            <Grid size={13} />
            <span>Zones 1-6</span>
          </button>

          <button
            type="button"
            className="drill-chip-toggle"
            onClick={handleToggleCourtTheme}
            title="Switch between Maple Gym Floor and Dark Tactical Court"
          >
            {isWood ? <Moon size={13} /> : <Sun size={13} />}
            <span>{isWood ? 'Dark' : 'Wood'}</span>
          </button>

          {onToggleHuddle && (
            <button
              type="button"
              className={`drill-chip-toggle huddle-btn ${isHuddleMode ? 'active' : ''}`}
              onClick={onToggleHuddle}
              title={isHuddleMode ? 'Exit Huddle Presentation View' : 'Expand Full-Screen iPad Huddle View to Show Team'}
            >
              {isHuddleMode ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
              <span>{isHuddleMode ? 'Exit Huddle' : 'Show Team'}</span>
            </button>
          )}
        </div>
      </div>

      {/* =========================================================================
          2. STEP PILL SCRUBBER WITH LIVE PROGRESS BAR
         ========================================================================= */}
      <div className="drill-phase-strip" role="tablist" aria-label="Drill Animation Phases">
        {phases.map((ph, idx) => {
          const isCur = idx === currentPhaseIndex;
          const shortTitle = ph.name
            ? ph.name.replace(/^Phase\s*\d+\s*:\s*/i, '')
            : `Step ${idx + 1}`;
          return (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={isCur}
              className={`drill-phase-pill ${isCur ? 'active' : ''}`}
              onClick={() => {
                setPhaseIndex(idx);
                setIsPlaying(false);
              }}
            >
              <span className="drill-phase-num">{idx + 1}</span>
              <span className="drill-phase-label">{shortTitle}</span>
              {isCur && isPlaying && phases.length > 1 && (
                <span
                  key={`${drill.id}-${currentPhaseIndex}-${speedMultiplier}`}
                  className="drill-phase-progress"
                  style={{ animationDuration: `${phaseDurationMs}ms` }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* =========================================================================
          3. INTERACTIVE 2D ANIMATED VOLLEYBALL COURT
         ========================================================================= */}
      <div
        className={`drill-court-stage ${isFullCourt ? 'full-court' : 'half-court'} ${isWood ? 'theme-wood' : 'theme-dark'}`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClick={() => {
          if (spotlightPlayerId) setSpotlightPlayerId(null);
        }}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
          className="drill-court-svg"
        >
          <defs>
            <linearGradient id="wood-floor-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d99b56" />
              <stop offset="50%" stopColor="#c98842" />
              <stop offset="100%" stopColor="#b87632" />
            </linearGradient>
            <linearGradient id="wood-apron-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e3a5f" />
              <stop offset="100%" stopColor="#0f233d" />
            </linearGradient>
            <pattern id="wood-planks" width="6" height="100" patternUnits="userSpaceOnUse">
              <line x1="6" y1="0" x2="6" y2="100" stroke="rgba(92, 48, 12, 0.16)" strokeWidth="0.35" />
            </pattern>
            <radialGradient id="ball-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(0,0,0,0.65)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
            <marker id="move-arrow" markerWidth="5" markerHeight="5" refX="4.2" refY="2.5" orient="auto">
              <path d="M0,0.4 L0,4.6 L4.6,2.5 z" fill="#ffffff" />
            </marker>
            <marker id="ball-arrow" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
              <path d="M0,0.4 L0,4.6 L4.6,2.5 z" fill="#fbbf24" />
            </marker>
          </defs>

          {/* Outer Out-of-Bounds Apron */}
          <rect
            x="1"
            y="1"
            width="98"
            height="98"
            rx="4"
            fill={isWood ? 'url(#wood-apron-grad)' : '#0b1324'}
          />

          {/* Main Court Playing Surface */}
          <rect
            x="10"
            y="10"
            width="80"
            height="80"
            fill={isWood ? 'url(#wood-floor-grad)' : '#17233b'}
          />
          {isWood && <rect x="10" y="10" width="80" height="80" fill="url(#wood-planks)" />}

          {/* Front-Row Attack Zone Subtle Highlight */}
          {isFullCourt ? (
            <rect
              x="10"
              y="35"
              width="80"
              height="30"
              fill={isWood ? 'rgba(255, 255, 255, 0.09)' : 'rgba(59, 130, 246, 0.08)'}
            />
          ) : (
            <rect
              x="10"
              y="15"
              width="80"
              height="30"
              fill={isWood ? 'rgba(255, 255, 255, 0.1)' : 'rgba(59, 130, 246, 0.08)'}
            />
          )}

          {/* Crisp Court Boundary Lines */}
          <rect
            x="10"
            y="10"
            width="80"
            height="80"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.25"
          />

          {/* Optional Zone 1-6 Watermarks */}
          {showZones &&
            (isFullCourt ? fullCourtZones : halfCourtZones).map((z, idx) => (
              <g key={`zone-${idx}`} transform={`translate(${z.x}, ${z.y})`} style={{ pointerEvents: 'none' }}>
                <circle
                  cx="0"
                  cy="0"
                  r={isFullCourt ? '3.8' : '4.8'}
                  fill={isWood ? 'rgba(15, 23, 42, 0.22)' : 'rgba(255, 255, 255, 0.05)'}
                />
                <text
                  x="0"
                  y={isFullCourt ? '1.1' : '1.3'}
                  fill={isWood ? 'rgba(255, 255, 255, 0.72)' : 'rgba(255, 255, 255, 0.28)'}
                  fontSize={isFullCourt ? '2.8' : '3.4'}
                  fontWeight="900"
                  textAnchor="middle"
                >
                  {z.label}
                </text>
              </g>
            ))}

          {/* Net, Attack Lines & Antennas */}
          {isFullCourt ? (
            <>
              {/* Side B 10ft Attack Line (y=35) & Side A 10ft Attack Line (y=65) */}
              <line x1="10" y1="35" x2="90" y2="35" stroke="#ffffff" strokeWidth="0.95" />
              <line x1="6" y1="35" x2="10" y2="35" stroke="#ffffff" strokeWidth="0.7" strokeDasharray="1,1" />
              <line x1="90" y1="35" x2="94" y2="35" stroke="#ffffff" strokeWidth="0.7" strokeDasharray="1,1" />

              <line x1="10" y1="65" x2="90" y2="65" stroke="#ffffff" strokeWidth="0.95" />
              <line x1="6" y1="65" x2="10" y2="65" stroke="#ffffff" strokeWidth="0.7" strokeDasharray="1,1" />
              <line x1="90" y1="65" x2="94" y2="65" stroke="#ffffff" strokeWidth="0.7" strokeDasharray="1,1" />

              {/* Net Mesh Shadow + Tape at y=50 */}
              <line x1="6" y1="51.2" x2="94" y2="51.2" stroke="rgba(0,0,0,0.4)" strokeWidth="1.8" />
              <line x1="5" y1="50" x2="95" y2="50" stroke="#f59e0b" strokeWidth="2.4" />
              <line x1="5" y1="50" x2="95" y2="50" stroke="#ffffff" strokeWidth="1.1" strokeDasharray="2.5,1.2" />
              {/* Posts & Red/White Antennas */}
              <circle cx="5.5" cy="50" r="1.5" fill="#475569" stroke="#ffffff" strokeWidth="0.5" />
              <circle cx="94.5" cy="50" r="1.5" fill="#475569" stroke="#ffffff" strokeWidth="0.5" />
              <circle cx="10" cy="50" r="1.7" fill="#ef4444" stroke="#ffffff" strokeWidth="0.6" />
              <circle cx="90" cy="50" r="1.7" fill="#ef4444" stroke="#ffffff" strokeWidth="0.6" />

              <text x="50" y="6.8" fill="#cbd5e1" fontSize="2.7" fontWeight="900" textAnchor="middle">
                SIDE B (OPPONENT / SERVER)
              </text>
              <text x="50" y="96.5" fill="#6ee7b7" fontSize="2.7" fontWeight="900" textAnchor="middle">
                SIDE A (OUR COURT)
              </text>
            </>
          ) : (
            <>
              {/* 10ft Attack Line at y=45 */}
              <line x1="10" y1="45" x2="90" y2="45" stroke="#ffffff" strokeWidth="1.05" />
              <line x1="6" y1="45" x2="10" y2="45" stroke="#ffffff" strokeWidth="0.75" strokeDasharray="1,1" />
              <line x1="90" y1="45" x2="94" y2="45" stroke="#ffffff" strokeWidth="0.75" strokeDasharray="1,1" />
              <text
                x="88.5"
                y="43.5"
                fill="#ffffff"
                fontSize="2.4"
                fontWeight="900"
                textAnchor="end"
                opacity="0.85"
              >
                10FT ATTACK LINE
              </text>

              {/* Net at y=15 */}
              <line x1="6" y1="16.4" x2="94" y2="16.4" stroke="rgba(0,0,0,0.42)" strokeWidth="2" />
              <line x1="5" y1="15" x2="95" y2="15" stroke="#f59e0b" strokeWidth="2.8" />
              <line x1="5" y1="15" x2="95" y2="15" stroke="#ffffff" strokeWidth="1.2" strokeDasharray="2.5,1.2" />
              <circle cx="5.5" cy="15" r="1.6" fill="#475569" stroke="#ffffff" strokeWidth="0.5" />
              <circle cx="94.5" cy="15" r="1.6" fill="#475569" stroke="#ffffff" strokeWidth="0.5" />
              <circle cx="10" cy="15" r="1.9" fill="#ef4444" stroke="#ffffff" strokeWidth="0.6" />
              <circle cx="90" cy="15" r="1.9" fill="#ef4444" stroke="#ffffff" strokeWidth="0.6" />

              <text x="50" y="7" fill="#fbbf24" fontSize="3" fontWeight="900" textAnchor="middle">
                ━━━ NET &amp; ANTENNAS ━━━
              </text>
              <text x="50" y="96.5" fill="#cbd5e1" fontSize="2.5" fontWeight="800" textAnchor="middle">
                ENDLINE / BASELINE (30 FT)
              </text>
            </>
          )}

          {/* Player Footwork Vectors + Ghost Starting Rings */}
          {currentPhase?.players?.map((player) => {
            if (!player.path || player.path.length < 2) return null;
            const start = player.path[0];
            const end = player.path[1];
            const isDimmed = spotlightPlayerId && spotlightPlayerId !== player.id;
            return (
              <g key={`path-${player.id}`} opacity={isDimmed ? 0.2 : 0.92}>
                {/* Ghost Start Ring */}
                <circle
                  cx={start.x}
                  cy={start.y}
                  r="3.2"
                  fill="none"
                  stroke={player.color || '#60a5fa'}
                  strokeWidth="0.7"
                  strokeDasharray="1.4,1.2"
                />
                {/* Movement Vector */}
                <line
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                  stroke="#ffffff"
                  strokeWidth="1.2"
                  strokeDasharray="2.2,1.6"
                  markerEnd="url(#move-arrow)"
                />
              </g>
            );
          })}

          {/* Parabolic Ball Flight Path + Landing Target Ring */}
          {currentPhase?.ball?.visible && currentPhase?.ball?.arc && currentPhase.ball.from && (
            <g>
              <circle
                cx={currentPhase.ball.x}
                cy={currentPhase.ball.y}
                r="4.2"
                fill="rgba(251, 191, 36, 0.18)"
                stroke="#fbbf24"
                strokeWidth="0.7"
                strokeDasharray="1.5,1.2"
              />
              <path
                d={`M ${currentPhase.ball.from.x} ${currentPhase.ball.from.y} Q ${(currentPhase.ball.from.x + currentPhase.ball.x) / 2} ${Math.max(6, Math.min(currentPhase.ball.from.y, currentPhase.ball.y) - 13)} ${currentPhase.ball.x} ${currentPhase.ball.y}`}
                fill="none"
                stroke="#fde047"
                strokeWidth="1.35"
                strokeDasharray="2.5,2"
                markerEnd="url(#ball-arrow)"
                style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.65))' }}
              />
            </g>
          )}

          {/* Court Callout Annotations (Auto-sized so text never clips!) */}
          {currentPhase?.annotations?.map((ann, aIdx) => {
            const textStr = ann.text || '';
            const pillW = Math.min(68, Math.max(24, textStr.length * 1.55 + 6));
            const clampedX = Math.min(95 - pillW / 2, Math.max(5 + pillW / 2, ann.x));
            const clampedY = Math.min(92, Math.max(8, ann.y));
            return (
              <g key={`ann-${aIdx}`} transform={`translate(${clampedX}, ${clampedY})`} style={{ pointerEvents: 'none' }}>
                <rect
                  x={-pillW / 2}
                  y="-3.8"
                  width={pillW}
                  height="7.4"
                  rx="3.7"
                  fill="rgba(9, 14, 26, 0.92)"
                  stroke="#fbbf24"
                  strokeWidth="0.65"
                  style={{ filter: 'drop-shadow(0 2px 5px rgba(0,0,0,0.75))' }}
                />
                <text x="0" y="1.1" fill="#fef3c7" fontSize="2.45" fontWeight="800" textAnchor="middle">
                  {textStr}
                </text>
              </g>
            );
          })}

          {/* =========================================================================
              ANIMATED ATHLETE TOKENS (TAPPABLE ON IPAD MINI FOR ROLE SPOTLIGHT)
             ========================================================================= */}
          {currentPhase?.players?.map((player) => {
            const isSpotlit = spotlightPlayerId === player.id;
            const isDimmed = spotlightPlayerId && !isSpotlit;
            const actionStr = player.action || '';
            const badgeW = Math.min(34, Math.max(16, actionStr.length * 1.42 + 4));

            return (
              <g
                key={player.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setSpotlightPlayerId(isSpotlit ? null : player.id);
                }}
                style={{
                  transition: `transform ${transitionDuration}s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease`,
                  opacity: isDimmed ? 0.32 : 1,
                  cursor: 'pointer'
                }}
                transform={`translate(${player.x}, ${player.y})`}
              >
                {/* Spotlight Halo */}
                {isSpotlit && (
                  <circle
                    cx="0"
                    cy="0"
                    r="7.4"
                    fill="none"
                    stroke="#fde047"
                    strokeWidth="1"
                    strokeDasharray="2,1.2"
                  />
                )}

                {/* Floor Shadow */}
                <ellipse cx="0" cy="4.4" rx="4.6" ry="1.9" fill="rgba(0,0,0,0.52)" />

                {/* Jersey Token */}
                <circle
                  cx="0"
                  cy="0"
                  r="5.2"
                  fill={player.color || '#3b82f6'}
                  stroke="#ffffff"
                  strokeWidth={isSpotlit ? '1.4' : '1.05'}
                  style={{ filter: 'drop-shadow(0 2px 5px rgba(0,0,0,0.75))' }}
                />

                {/* Label */}
                <text
                  x="0"
                  y="1.25"
                  fill="#ffffff"
                  fontSize={String(player.label || '').length > 4 ? '2.2' : '2.75'}
                  fontWeight="900"
                  textAnchor="middle"
                >
                  {player.label}
                </text>

                {/* Action Status Pill Above Player */}
                {actionStr && (
                  <g transform="translate(0, -7.6)">
                    <rect
                      x={-badgeW / 2}
                      y="-2.8"
                      width={badgeW}
                      height="5.4"
                      rx="2.7"
                      fill="rgba(9, 14, 26, 0.94)"
                      stroke={player.color || '#3b82f6'}
                      strokeWidth="0.6"
                    />
                    <text x="0" y="1" fill="#ffffff" fontSize="2.05" fontWeight="800" textAnchor="middle">
                      {actionStr}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* =========================================================================
              3D VOLLEYBALL WITH HEIGHT-SCALED SHADOW
             ========================================================================= */}
          {currentPhase?.ball && currentPhase.ball.visible && (
            <g
              style={{
                transition: `transform ${transitionDuration}s cubic-bezier(0.22, 1, 0.36, 1)`,
                pointerEvents: 'none'
              }}
              transform={`translate(${currentPhase.ball.x}, ${currentPhase.ball.y})`}
            >
              <ellipse
                cx="0"
                cy={ballHeight * 3.1}
                rx={Math.max(1.6, 4.6 - ballHeight * 0.8)}
                ry={Math.max(0.8, 2.2 - ballHeight * 0.35)}
                fill="url(#ball-shadow)"
                opacity={Math.max(0.28, 0.82 - ballHeight * 0.14)}
              />
              <circle
                cx="0"
                cy={-ballHeight * 1.9}
                r="3.4"
                fill="#ffffff"
                stroke="#f59e0b"
                strokeWidth="0.85"
                style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.8))' }}
              />
              <path
                d={`M -2.5 ${-ballHeight * 1.9 - 0.8} Q 0 ${-ballHeight * 1.9 - 2.6} 2.5 ${-ballHeight * 1.9 - 0.8}`}
                stroke="#2563eb"
                strokeWidth="0.85"
                fill="none"
              />
              <path
                d={`M -2.4 ${-ballHeight * 1.9 + 1} Q 0 ${-ballHeight * 1.9 + 2.5} 2.4 ${-ballHeight * 1.9 + 1}`}
                stroke="#f59e0b"
                strokeWidth="0.85"
                fill="none"
              />
            </g>
          )}
        </svg>

        {/* Corner Watermark */}
        <div className="drill-court-step-badge">
          Step {currentPhaseIndex + 1} / {phases.length}
        </div>
      </div>

      {/* =========================================================================
          4. TAPPABLE PLAYER ROLE LEGEND STRIP ("WHO AM I ON THE COURT?")
         ========================================================================= */}
      {currentPhase?.players?.length > 0 && (
        <div className="drill-role-legend" aria-label="Players in this drill">
          <span className="drill-legend-caption">Tap role to spotlight:</span>
          {currentPhase.players.map((p) => {
            const isSpot = spotlightPlayerId === p.id;
            return (
              <button
                key={p.id}
                type="button"
                className={`drill-role-chip ${isSpot ? 'active' : ''}`}
                onClick={() => setSpotlightPlayerId(isSpot ? null : p.id)}
                style={{
                  borderColor: isSpot ? '#fde047' : `${p.color || '#3b82f6'}66`,
                  background: isSpot ? `${p.color || '#3b82f6'}40` : 'rgba(15, 23, 42, 0.7)'
                }}
              >
                <span
                  className="drill-role-dot"
                  style={{ background: p.color || '#3b82f6' }}
                />
                <strong>{p.label}</strong>
                {p.role && <span className="drill-role-sub">• {p.role}</span>}
              </button>
            );
          })}
          {spotlightPlayer && (
            <button
              type="button"
              className="drill-role-reset"
              onClick={() => setSpotlightPlayerId(null)}
            >
              Show All
            </button>
          )}
        </div>
      )}

      {/* =========================================================================
          5. ACTIVE PHASE COACHING NARRATIVE BANNER
         ========================================================================= */}
      <div className="drill-phase-banner">
        <div className="drill-phase-banner-icon">
          <Info size={17} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="drill-phase-banner-title">
            {spotlightPlayer
              ? `${spotlightPlayer.label} (${spotlightPlayer.role || 'Player'}): ${spotlightPlayer.action || 'Ready'}`
              : currentPhase?.name}
          </div>
          <div className="drill-phase-banner-desc">
            {currentPhase?.description}
          </div>
        </div>
      </div>

      {/* =========================================================================
          6. IPAD MINI THUMB-FRIENDLY PLAYBACK TRANSPORT BAR (44PX TARGETS)
         ========================================================================= */}
      <div className="drill-transport-bar">
        <div className="drill-transport-left">
          <button
            type="button"
            className="drill-ctrl-btn"
            onClick={() => {
              setPhaseIndex(Math.max(0, currentPhaseIndex - 1));
              setIsPlaying(false);
            }}
            disabled={currentPhaseIndex === 0}
            title="Previous Step"
            aria-label="Previous Step"
          >
            <ChevronLeft size={19} />
          </button>

          <button
            type="button"
            className={`drill-play-btn ${isPlaying ? 'is-playing' : ''}`}
            onClick={() => {
              if (!isPlaying && currentPhaseIndex === phases.length - 1 && !isLooping) {
                setPhaseIndex(0);
              }
              setIsPlaying(!isPlaying);
            }}
          >
            {isPlaying ? (
              <>
                <Pause size={16} fill="currentColor" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play size={16} fill="currentColor" />
                <span>Play</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="drill-ctrl-btn"
            onClick={() => {
              setPhaseIndex(Math.min(phases.length - 1, currentPhaseIndex + 1));
              setIsPlaying(false);
            }}
            disabled={currentPhaseIndex === phases.length - 1}
            title="Next Step"
            aria-label="Next Step"
          >
            <ChevronRight size={19} />
          </button>

          <button
            type="button"
            className="drill-ctrl-btn"
            onClick={() => {
              setPhaseIndex(0);
              setIsPlaying(true);
            }}
            title="Replay from Step 1"
            aria-label="Replay from Step 1"
          >
            <RotateCcw size={16} />
          </button>
        </div>

        <div className="drill-transport-right">
          <div className="drill-speed-group" role="group" aria-label="Playback speed">
            {[
              { val: 0.5, label: '0.5x Slow' },
              { val: 1, label: '1x' },
              { val: 1.5, label: '1.5x' }
            ].map((spd) => (
              <button
                key={spd.val}
                type="button"
                className={`drill-speed-pill ${speedMultiplier === spd.val ? 'active' : ''}`}
                onClick={() => setSpeedMultiplier(spd.val)}
              >
                {spd.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`drill-loop-pill ${isLooping ? 'active' : ''}`}
            onClick={() => setIsLooping(!isLooping)}
            title={isLooping ? 'Auto-Loop ON' : 'Auto-Loop OFF'}
          >
            <Repeat size={14} />
            <span>Loop</span>
          </button>
        </div>
      </div>
    </div>
  );
}
