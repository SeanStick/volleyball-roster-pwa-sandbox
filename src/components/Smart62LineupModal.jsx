import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  X,
  CheckCircle2,
  ArrowLeftRight,
  Shield,
  Zap,
  Copy,
  Check,
  LayoutGrid,
  SlidersHorizontal,
  Power,
  RefreshCw,
  Users
} from 'lucide-react';
import confetti from 'canvas-confetti';
import VolleyballIcon from './icons/VolleyballIcon';
import {
  autoAssign62Roles,
  buildFull62RotationPlan,
  reconcileSmart62PlanWithRoster,
  formatPlayerTag
} from '../services/smart62Engine';
import { isPlayerPlayable } from '../services/volleyballRules';

const MINI_COURT_ZONES = [
  { key: 'pos4', num: 4, label: 'LF', isFront: true },
  { key: 'pos3', num: 3, label: 'MF', isFront: true },
  { key: 'pos2', num: 2, label: 'RF', isFront: true },
  { key: 'pos5', num: 5, label: 'LB', isFront: false },
  { key: 'pos6', num: 6, label: 'MB', isFront: false },
  { key: 'pos1', num: 1, label: 'RB', isFront: false }
];

export default function Smart62LineupModal({
  isOpen,
  onClose,
  roster = [],
  currentPhase = 'serve',
  activePlan = null,
  onActivatePlan,
  onDisablePlan
}) {
  const [config, setConfig] = useState(() =>
    activePlan?.config ? activePlan.config : autoAssign62Roles(roster, { serveState: currentPhase })
  );
  const [viewMode, setViewMode] = useState('all'); // 'all' | 'single'
  const [selectedRot, setSelectedRot] = useState(1);
  const [showRoleEditor, setShowRoleEditor] = useState(false);
  const [copiedSheet, setCopiedSheet] = useState(false);

  const playableRoster = useMemo(() => (roster || []).filter(isPlayerPlayable), [roster]);
  const unavailableRoster = useMemo(() => (roster || []).filter((p) => !isPlayerPlayable(p)), [roster]);

  useEffect(() => {
    if (!isOpen) return;
    if (activePlan?.config) {
      const reconciled = reconcileSmart62PlanWithRoster(activePlan, roster);
      setConfig(reconciled?.updatedPlan?.config || activePlan.config);
    } else {
      setConfig(autoAssign62Roles(roster, { serveState: currentPhase }));
    }
    setCopiedSheet(false);
  }, [isOpen, activePlan, roster, currentPhase]);

  const plan = useMemo(() => buildFull62RotationPlan(roster, config), [roster, config]);
  const getPlayer = (id) => playableRoster.find((p) => p.id === id) || null;

  if (!isOpen) return null;

  const updateRole = (roleKey, playerId) => {
    setConfig((prev) => ({
      ...prev,
      roles: {
        ...prev.roles,
        [roleKey]: playerId || null
      }
    }));
  };

  const handleAutoDetect = () => {
    const fresh = autoAssign62Roles(roster, {
      serveState: config.serveState,
      autoExecute: config.autoExecute,
      liberoServesFor: config.liberoServesFor
    });
    setConfig(fresh);
  };

  const handleActivate = () => {
    if (onActivatePlan) {
      onActivatePlan(plan);
      try {
        confetti({ particleCount: 55, spread: 70, origin: { y: 0.55 } });
      } catch {
        // ignore
      }
    }
    onClose();
  };

  const handleCopyWrittenSheet = () => {
    const lines = [
      `6-2 SMART AUTO-SUB SHEET (${config.serveState === 'serve' ? 'SERVE 1ST' : 'RECEIVE 1ST'})`,
      `Regular Subs / Full Cycle: ${plan.totalRegularSubsPerCycle} • Free Libero Exchanges: ${plan.totalLiberoExchangesPerCycle}`,
      ''
    ];
    plan.rotations.forEach((r) => {
      lines.push(`--- ROTATION ${r.rotation} (Serve: ${formatPlayerTag(r.serverPlayer)} | Setter: ${formatPlayerTag(r.activeSetterPlayer)}) ---`);
      if (r.subs.length === 0) {
        lines.push('  • No subs — hold court');
      } else {
        r.subs.forEach((s) => {
          lines.push(`  • [${s.isLiberoExchange ? 'FREE LIBERO' : s.badge}] ${s.writtenLine}`);
        });
      }
    });
    const text = lines.join('\n');
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedSheet(true);
        setTimeout(() => setCopiedSheet(false), 2200);
      }).catch(() => {});
    }
  };

  const renderRotationCard = (rotStep, compact = false) => {
    const hasSubs = rotStep.subs.length > 0;

    return (
      <div
        key={rotStep.rotation}
        style={{
          background: 'rgba(15, 23, 42, 0.85)',
          border: hasSubs
            ? '1.5px solid rgba(245, 158, 11, 0.55)'
            : '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '14px',
          padding: compact ? '0.75rem' : '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.65rem'
        }}
      >
        {/* Rotation Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <span
              style={{
                background: 'linear-gradient(135deg, #f59e0b, #ea580c)',
                color: '#fff',
                fontWeight: 900,
                fontSize: compact ? '0.82rem' : '0.95rem',
                padding: '0.2rem 0.55rem',
                borderRadius: '8px'
              }}
            >
              R{rotStep.rotation}
            </span>
            <span
              style={{
                fontSize: compact ? '0.72rem' : '0.82rem',
                fontWeight: 800,
                color: hasSubs ? '#fcd34d' : '#94a3b8'
              }}
            >
              {rotStep.headline}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.7rem', color: '#cbd5e1' }}>
            <span
              style={{
                background: 'rgba(16, 185, 129, 0.16)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                color: '#6ee7b7',
                padding: '0.15rem 0.45rem',
                borderRadius: '999px',
                fontWeight: 700
              }}
            >
              Serve: {formatPlayerTag(rotStep.serverPlayer)}
            </span>
            {rotStep.activeSetterPlayer && (
              <span
                style={{
                  background: 'rgba(56, 189, 248, 0.15)',
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                  color: '#7dd3fc',
                  padding: '0.15rem 0.45rem',
                  borderRadius: '999px',
                  fontWeight: 700
                }}
              >
                Set: {formatPlayerTag(rotStep.activeSetterPlayer)}
              </span>
            )}
          </div>
        </div>

        {/* Visual 6-Zone Mini Court */}
        <div
          style={{
            background: 'linear-gradient(180deg, rgba(30, 41, 59, 0.9) 0%, rgba(15, 23, 42, 0.95) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '10px',
            padding: '0.45rem'
          }}
        >
          <div
            style={{
              textAlign: 'center',
              fontSize: '0.6rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#38bdf8',
              borderBottom: '2px solid rgba(56, 189, 248, 0.45)',
              paddingBottom: '0.2rem',
              marginBottom: '0.4rem'
            }}
          >
            NET • FRONT ROW (Z4 / Z3 / Z2)
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.35rem' }}>
            {MINI_COURT_ZONES.map((z) => {
              const p = getPlayer(rotStep.lineup[z.key]);
              const change = rotStep.zoneChanges?.[z.key] || null;
              const isLib = p && (p.position === 'Libero' || p.isLibero);
              const isSetter = p && rotStep.activeSetterPlayer?.id === p.id && !z.isFront;
              const isServer = z.key === 'pos1';

              let borderColor = 'rgba(255, 255, 255, 0.08)';
              let bg = z.isFront ? 'rgba(56, 189, 248, 0.07)' : 'rgba(255, 255, 255, 0.03)';

              if (change) {
                borderColor = change.isLiberoExchange ? '#a855f7' : '#10b981';
                bg = change.isLiberoExchange
                  ? 'rgba(168, 85, 247, 0.2)'
                  : 'rgba(16, 185, 129, 0.2)';
              } else if (isLib) {
                borderColor = 'rgba(168, 85, 247, 0.5)';
                bg = 'rgba(168, 85, 247, 0.12)';
              } else if (isServer) {
                borderColor = 'rgba(245, 158, 11, 0.45)';
              }

              return (
                <div
                  key={z.key}
                  style={{
                    background: bg,
                    border: `1.5px solid ${borderColor}`,
                    borderRadius: '8px',
                    padding: compact ? '0.3rem 0.25rem' : '0.45rem 0.35rem',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.1rem',
                    position: 'relative'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: '0.58rem', fontWeight: 800, color: '#94a3b8' }}>
                    <span>Z{z.num}</span>
                    {isServer ? (
                      <span style={{ color: '#fbbf24' }}>SRV</span>
                    ) : isSetter ? (
                      <span style={{ color: '#38bdf8' }}>SET</span>
                    ) : (
                      <span>{z.label}</span>
                    )}
                  </div>

                  <div style={{ fontSize: compact ? '0.84rem' : '0.96rem', fontWeight: 900, color: '#f8fafc', lineHeight: 1.15 }}>
                    {p ? `#${p.number}` : '--'}
                  </div>
                  <div style={{ fontSize: compact ? '0.66rem' : '0.74rem', fontWeight: 700, color: '#e2e8f0', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {p ? (p.name ? p.name.split(' ')[0] : 'Player') : 'Empty'}
                  </div>

                  {change ? (
                    <div
                      style={{
                        marginTop: '0.12rem',
                        fontSize: '0.58rem',
                        fontWeight: 900,
                        padding: '1px 5px',
                        borderRadius: '999px',
                        background: change.isLiberoExchange ? '#7c3aed' : '#059669',
                        color: '#ffffff',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      IN (for #{change.outgoingPlayer?.number ?? '?'})
                    </div>
                  ) : (
                    <div style={{ fontSize: '0.58rem', color: isLib ? '#d8b4fe' : '#94a3b8', fontWeight: 600 }}>
                      {p?.position ? p.position.split(' ')[0] : ''}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Written Auto-Sub Call-Out List */}
        <div
          style={{
            background: hasSubs ? 'rgba(245, 158, 11, 0.08)' : 'rgba(255, 255, 255, 0.025)',
            border: `1px solid ${hasSubs ? 'rgba(245, 158, 11, 0.28)' : 'rgba(255, 255, 255, 0.06)'}`,
            borderRadius: '9px',
            padding: '0.5rem 0.65rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.35rem'
          }}
        >
          <div style={{ fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em', color: hasSubs ? '#fbbf24' : '#64748b' }}>
            Written Auto-Sub Call-Out (Entering R{rotStep.rotation}):
          </div>

          {rotStep.subs.length === 0 ? (
            <div style={{ fontSize: '0.76rem', color: '#94a3b8', fontWeight: 600 }}>
              Hold court — all 6 players stay in position.
            </div>
          ) : (
            rotStep.subs.map((sub) => (
              <div
                key={sub.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.4rem',
                  fontSize: compact ? '0.74rem' : '0.8rem',
                  color: '#f8fafc',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
                  <span
                    style={{
                      fontSize: '0.6rem',
                      fontWeight: 900,
                      padding: '2px 6px',
                      borderRadius: '6px',
                      background: sub.isLiberoExchange ? 'rgba(168, 85, 247, 0.25)' : 'rgba(16, 185, 129, 0.22)',
                      border: `1px solid ${sub.isLiberoExchange ? '#a855f7' : '#10b981'}`,
                      color: sub.isLiberoExchange ? '#e9d5ff' : '#6ee7b7'
                    }}
                  >
                    {sub.isLiberoExchange ? 'FREE LIBERO' : sub.badge}
                  </span>
                  <span style={{ fontWeight: 800, color: '#6ee7b7' }}>
                    {formatPlayerTag(sub.incomingPlayer)} IN
                  </span>
                  <span style={{ color: '#94a3b8', fontSize: '0.72rem' }}>for</span>
                  <span style={{ fontWeight: 800, color: '#fca5a5' }}>
                    {formatPlayerTag(sub.outgoingPlayer)} OUT
                  </span>
                  <span style={{ color: '#cbd5e1', fontWeight: 700, fontSize: '0.72rem' }}>
                    (Z{sub.zoneNum})
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  const roleFields = [
    { key: 's1', label: 'Setter 1 (Starts Z1)', hint: 'Back-row setter R1–R3' },
    { key: 's2', label: 'Setter 2 (Opposite S1)', hint: 'Back-row setter R4–R6' },
    { key: 'rsForS2', label: 'Right Side 1 (Subs for S2)', hint: 'Front-row hitter opposite S1', disabled: !config.useDoubleSub },
    { key: 'rsForS1', label: 'Right Side 2 (Subs for S1)', hint: 'Front-row hitter opposite S2', disabled: !config.useDoubleSub },
    { key: 'oh1', label: 'Outside Hitter 1 (Z2)', hint: 'Opposite OH2' },
    { key: 'oh2', label: 'Outside Hitter 2 (Z5)', hint: 'Opposite OH1' },
    { key: 'mb1', label: 'Middle Blocker 1 (Z3)', hint: 'Opposite MB2' },
    { key: 'mb2', label: 'Middle Blocker 2 (Z6)', hint: 'Opposite MB1' },
    { key: 'libero', label: 'Libero (Back Row)', hint: 'Free exchange for MB1 & MB2', disabled: !config.useLibero },
    { key: 'ds', label: 'Defensive Specialist (DS)', hint: 'Optional back-row sub for OH', disabled: !config.useDSSub }
  ];

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1200 }}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '940px',
          width: '96vw',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          padding: 0,
          background: '#0b1120',
          border: '1.5px solid rgba(245, 158, 11, 0.45)'
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1rem 1.25rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            background: 'linear-gradient(90deg, rgba(245, 158, 11, 0.16), rgba(15, 23, 42, 0.95))'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #f59e0b, #ea580c)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(245, 158, 11, 0.35)'
              }}
            >
              <Zap size={21} color="#fff" />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 900, color: '#fff' }}>
                Smart 6-2 Lineup & Auto-Sub Playbook
              </h2>
              <p style={{ margin: 0, fontSize: '0.76rem', color: '#cbd5e1' }}>
                Full 6-rotation 6-2 rules • Auto-executes double-subs, Libero & DS exchanges at game pace
              </p>
            </div>
          </div>

          <button className="btn-icon" onClick={onClose} title="Close">
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div style={{ padding: '1rem 1.25rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Excluded Injured / Non-Active Players Banner */}
          {unavailableRoster.length > 0 && (
            <div
              style={{
                background: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                borderRadius: '10px',
                padding: '0.55rem 0.8rem',
                fontSize: '0.76rem',
                color: '#fecaca',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                flexWrap: 'wrap'
              }}
            >
              <span>
                <strong style={{ color: '#f87171' }}>Excluded ({unavailableRoster.length} Unavailable):</strong>{' '}
                {unavailableRoster.map((p) => `#${p.number} ${p.name} (${p.status || 'Not Active'})`).join(', ')}
              </span>
              <span style={{ fontSize: '0.7rem', color: '#fca5a5', fontWeight: 700 }}>
                6-2 lineup auto-adjusted with Active players only
              </span>
            </div>
          )}

          {/* Fast-Pace Controls Strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '0.65rem'
            }}
          >
            {/* 1. Serve vs Receive */}
            <div style={{ background: 'rgba(30, 41, 59, 0.65)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '0.65rem' }}>
              <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                1. Opening Toss
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem' }}>
                <button
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, serveState: 'serve' }))}
                  style={{
                    padding: '0.45rem 0.5rem',
                    borderRadius: '8px',
                    border: config.serveState === 'serve' ? '1.5px solid #3b82f6' : '1px solid rgba(255,255,255,0.1)',
                    background: config.serveState === 'serve' ? 'rgba(59, 130, 246, 0.22)' : 'rgba(15, 23, 42, 0.6)',
                    color: config.serveState === 'serve' ? '#93c5fd' : '#cbd5e1',
                    fontWeight: 800,
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <VolleyballIcon size={14} /> Serve 1st
                </button>
                <button
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, serveState: 'receive' }))}
                  style={{
                    padding: '0.45rem 0.5rem',
                    borderRadius: '8px',
                    border: config.serveState === 'receive' ? '1.5px solid #10b981' : '1px solid rgba(255,255,255,0.1)',
                    background: config.serveState === 'receive' ? 'rgba(16, 185, 129, 0.22)' : 'rgba(15, 23, 42, 0.6)',
                    color: config.serveState === 'receive' ? '#6ee7b7' : '#cbd5e1',
                    fontWeight: 800,
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <Shield size={14} /> Receive 1st
                </button>
              </div>
            </div>

            {/* 2. In-Game Auto-Sub Pace */}
            <div style={{ background: 'rgba(30, 41, 59, 0.65)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '0.65rem' }}>
              <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                2. In-Game Sub Speed
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem' }}>
                <button
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, autoExecute: true }))}
                  style={{
                    padding: '0.45rem 0.5rem',
                    borderRadius: '8px',
                    border: config.autoExecute ? '1.5px solid #f59e0b' : '1px solid rgba(255,255,255,0.1)',
                    background: config.autoExecute ? 'rgba(245, 158, 11, 0.22)' : 'rgba(15, 23, 42, 0.6)',
                    color: config.autoExecute ? '#fcd34d' : '#cbd5e1',
                    fontWeight: 800,
                    fontSize: '0.76rem',
                    cursor: 'pointer'
                  }}
                >
                  ⚡ Auto on Rotate
                </button>
                <button
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, autoExecute: false }))}
                  style={{
                    padding: '0.45rem 0.5rem',
                    borderRadius: '8px',
                    border: !config.autoExecute ? '1.5px solid #38bdf8' : '1px solid rgba(255,255,255,0.1)',
                    background: !config.autoExecute ? 'rgba(56, 189, 248, 0.22)' : 'rgba(15, 23, 42, 0.6)',
                    color: !config.autoExecute ? '#7dd3fc' : '#cbd5e1',
                    fontWeight: 800,
                    fontSize: '0.76rem',
                    cursor: 'pointer'
                  }}
                >
                  👆 1-Tap Confirm
                </button>
              </div>
            </div>

            {/* 3. Active Rules Switches */}
            <div style={{ background: 'rgba(30, 41, 59, 0.65)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '0.65rem' }}>
              <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                3. 6-2 Auto-Sub Rules
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                <button
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, useDoubleSub: !prev.useDoubleSub }))}
                  style={{
                    padding: '0.32rem 0.55rem',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    border: `1px solid ${config.useDoubleSub ? '#10b981' : 'rgba(255,255,255,0.14)'}`,
                    background: config.useDoubleSub ? 'rgba(16, 185, 129, 0.2)' : 'rgba(15,23,42,0.5)',
                    color: config.useDoubleSub ? '#6ee7b7' : '#94a3b8'
                  }}
                >
                  {config.useDoubleSub ? '✓' : '+'} S ↔ RS Double Sub
                </button>
                <button
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, useLibero: !prev.useLibero }))}
                  style={{
                    padding: '0.32rem 0.55rem',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    border: `1px solid ${config.useLibero ? '#a855f7' : 'rgba(255,255,255,0.14)'}`,
                    background: config.useLibero ? 'rgba(168, 85, 247, 0.2)' : 'rgba(15,23,42,0.5)',
                    color: config.useLibero ? '#e9d5ff' : '#94a3b8'
                  }}
                >
                  {config.useLibero ? '✓' : '+'} Libero Auto
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({
                      ...prev,
                      useDSSub: !prev.useDSSub,
                      dsTarget: !prev.useDSSub ? (prev.dsTarget === 'none' ? 'oh1' : prev.dsTarget) : 'none'
                    }))
                  }
                  style={{
                    padding: '0.32rem 0.55rem',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    border: `1px solid ${config.useDSSub ? '#38bdf8' : 'rgba(255,255,255,0.14)'}`,
                    background: config.useDSSub ? 'rgba(56, 189, 248, 0.2)' : 'rgba(15,23,42,0.5)',
                    color: config.useDSSub ? '#7dd3fc' : '#94a3b8'
                  }}
                >
                  {config.useDSSub ? '✓' : '+'} DS Back-Row
                </button>
              </div>
            </div>
          </div>

          {/* Role Assignment Bar + Collapsible Role Editor */}
          <div
            style={{
              background: 'rgba(30, 41, 59, 0.5)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '12px',
              padding: '0.65rem 0.85rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', fontSize: '0.76rem', color: '#e2e8f0' }}>
                <Users size={15} color="#f59e0b" />
                <strong>6-2 Pairs:</strong>
                <span>S: {formatPlayerTag(getPlayer(config.roles?.s1))} ⇄ {formatPlayerTag(getPlayer(config.roles?.s2))}</span>
                <span>• OH: {formatPlayerTag(getPlayer(config.roles?.oh1))} ⇄ {formatPlayerTag(getPlayer(config.roles?.oh2))}</span>
                <span>• MB: {formatPlayerTag(getPlayer(config.roles?.mb1))} ⇄ {formatPlayerTag(getPlayer(config.roles?.mb2))}</span>
                {config.useLibero && config.roles?.libero && (
                  <span style={{ color: '#d8b4fe' }}>• L: {formatPlayerTag(getPlayer(config.roles.libero))}</span>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleAutoDetect}
                  style={{ fontSize: '0.72rem', padding: '0.28rem 0.55rem' }}
                >
                  <RefreshCw size={12} /> Auto-Detect
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setShowRoleEditor((prev) => !prev)}
                  style={{
                    fontSize: '0.72rem',
                    padding: '0.28rem 0.6rem',
                    borderColor: showRoleEditor ? '#f59e0b' : undefined,
                    color: showRoleEditor ? '#fcd34d' : undefined
                  }}
                >
                  <SlidersHorizontal size={12} /> {showRoleEditor ? 'Hide Players' : 'Customize Players'}
                </button>
              </div>
            </div>

            {showRoleEditor && (
              <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.55rem' }}>
                  {roleFields.map((rf) => (
                    <div key={rf.key} style={{ opacity: rf.disabled ? 0.45 : 1 }}>
                      <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.2rem' }}>
                        {rf.label}
                      </label>
                      <select
                        className="form-select"
                        disabled={rf.disabled}
                        value={config.roles?.[rf.key] || ''}
                        onChange={(e) => updateRole(rf.key, e.target.value)}
                        style={{
                          width: '100%',
                          background: '#0f172a',
                          color: '#f8fafc',
                          padding: '0.38rem 0.5rem',
                          borderRadius: '7px',
                          fontSize: '0.76rem',
                          border: '1px solid rgba(255,255,255,0.12)'
                        }}
                      >
                        <option value="">— None —</option>
                        {playableRoster.map((p) => (
                          <option key={p.id} value={p.id}>
                            #{p.number} {p.name} ({p.position})
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}

                  {config.useLibero && (
                    <div>
                      <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 800, color: '#d8b4fe', marginBottom: '0.2rem' }}>
                        Libero Serves For (Rule 19.3.1.3)
                      </label>
                      <select
                        className="form-select"
                        value={config.liberoServesFor || 'none'}
                        onChange={(e) => setConfig((prev) => ({ ...prev, liberoServesFor: e.target.value }))}
                        style={{
                          width: '100%',
                          background: '#0f172a',
                          color: '#f3e8ff',
                          padding: '0.38rem 0.5rem',
                          borderRadius: '7px',
                          fontSize: '0.76rem',
                          border: '1px solid rgba(168,85,247,0.4)'
                        }}
                      >
                        <option value="mb2">Serve for MB2 ({formatPlayerTag(getPlayer(config.roles?.mb2))})</option>
                        <option value="mb1">Serve for MB1 ({formatPlayerTag(getPlayer(config.roles?.mb1))})</option>
                        <option value="none">Libero Does Not Serve (Enters Z6)</option>
                      </select>
                    </div>
                  )}

                  {config.useDSSub && (
                    <div>
                      <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 800, color: '#7dd3fc', marginBottom: '0.2rem' }}>
                        DS Covers Which Outside?
                      </label>
                      <select
                        className="form-select"
                        value={config.dsTarget || 'oh1'}
                        onChange={(e) => setConfig((prev) => ({ ...prev, dsTarget: e.target.value }))}
                        style={{
                          width: '100%',
                          background: '#0f172a',
                          color: '#e0f2fe',
                          padding: '0.38rem 0.5rem',
                          borderRadius: '7px',
                          fontSize: '0.76rem',
                          border: '1px solid rgba(56,189,248,0.4)'
                        }}
                      >
                        <option value="oh1">Cover OH1 ({formatPlayerTag(getPlayer(config.roles?.oh1))})</option>
                        <option value="oh2">Cover OH2 ({formatPlayerTag(getPlayer(config.roles?.oh2))})</option>
                      </select>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Playbook Toolbar: Summary + View Mode + Copy Written Sheet */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.84rem', fontWeight: 900, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <ArrowLeftRight size={15} color="#f59e0b" />
                Written & Visual Auto-Sub Sheet (R1–R6)
              </span>
              <span style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 700 }}>
                ({plan.totalRegularSubsPerCycle} regular subs + {plan.totalLiberoExchangesPerCycle} free Libero / cycle)
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleCopyWrittenSheet}
                style={{ fontSize: '0.72rem', padding: '0.28rem 0.6rem' }}
              >
                {copiedSheet ? <Check size={13} color="#34d399" /> : <Copy size={13} />}
                <span>{copiedSheet ? 'Copied!' : 'Copy Written Sheet'}</span>
              </button>

              <div style={{ display: 'flex', background: 'rgba(15,23,42,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '2px' }}>
                <button
                  type="button"
                  onClick={() => setViewMode('all')}
                  style={{
                    padding: '0.22rem 0.5rem',
                    borderRadius: '6px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    background: viewMode === 'all' ? '#f59e0b' : 'transparent',
                    color: viewMode === 'all' ? '#0f172a' : '#94a3b8',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <LayoutGrid size={12} /> All 6
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('single')}
                  style={{
                    padding: '0.22rem 0.5rem',
                    borderRadius: '6px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    background: viewMode === 'single' ? '#f59e0b' : 'transparent',
                    color: viewMode === 'single' ? '#0f172a' : '#94a3b8'
                  }}
                >
                  Focus R1–R6
                </button>
              </div>
            </div>
          </div>

          {/* Rotation Cards */}
          {viewMode === 'all' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.7rem' }}>
              {plan.rotations.map((rotStep) => renderRotationCard(rotStep, true))}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '0.4rem' }}>
                {plan.rotations.map((r) => (
                  <button
                    key={r.rotation}
                    type="button"
                    onClick={() => setSelectedRot(r.rotation)}
                    style={{
                      padding: '0.45rem 0.25rem',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      fontWeight: 900,
                      fontSize: '0.85rem',
                      border: selectedRot === r.rotation ? '2px solid #f59e0b' : '1px solid rgba(255,255,255,0.1)',
                      background: selectedRot === r.rotation ? 'rgba(245, 158, 11, 0.22)' : 'rgba(30, 41, 59, 0.6)',
                      color: selectedRot === r.rotation ? '#fcd34d' : '#cbd5e1',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.1rem'
                    }}
                  >
                    <span>R{r.rotation}</span>
                    <span style={{ fontSize: '0.62rem', fontWeight: 700, color: r.subs.length > 0 ? '#6ee7b7' : '#64748b' }}>
                      {r.subs.length > 0 ? `${r.subs.length} sub${r.subs.length > 1 ? 's' : ''}` : 'Hold'}
                    </span>
                  </button>
                ))}
              </div>
              {renderRotationCard(plan.rotations[selectedRot - 1] || plan.rotations[0], false)}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.65rem',
            padding: '0.85rem 1.25rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            background: 'rgba(15, 23, 42, 0.95)',
            flexWrap: 'wrap'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {activePlan?.enabled && onDisablePlan && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  onDisablePlan();
                  onClose();
                }}
                style={{ borderColor: 'rgba(239, 68, 68, 0.45)', color: '#fca5a5' }}
              >
                <Power size={14} /> Turn Off Auto-Sub
              </button>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleActivate}
              style={{
                background: 'linear-gradient(135deg, #f59e0b, #ea580c)',
                borderColor: '#f59e0b',
                fontWeight: 900,
                boxShadow: '0 4px 16px rgba(245, 158, 11, 0.4)'
              }}
            >
              <CheckCircle2 size={16} />
              <span>Activate Smart 6-2 Auto-Sub Lineup</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
