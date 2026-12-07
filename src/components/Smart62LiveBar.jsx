import React, { useState, useMemo } from 'react';
import {
  Zap,
  ArrowLeftRight,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import {
  getSmart62RotationStep,
  formatPlayerTag
} from '../services/smart62Engine';

const MINI_ZONES = [
  { key: 'pos4', num: 4, isFront: true },
  { key: 'pos3', num: 3, isFront: true },
  { key: 'pos2', num: 2, isFront: true },
  { key: 'pos5', num: 5, isFront: false },
  { key: 'pos6', num: 6, isFront: false },
  { key: 'pos1', num: 1, isFront: false }
];

export default function Smart62LiveBar({
  smart62Plan,
  rotation = 1,
  lineup = {},
  roster = [],
  onApplyPendingSubs,
  onToggleAutoExecute,
  onOpenSetupModal,
  onSelectRotation
}) {
  const [showAllRotations, setShowAllRotations] = useState(false);

  const currentStep = useMemo(
    () => getSmart62RotationStep(smart62Plan, rotation, roster),
    [smart62Plan, rotation, roster]
  );

  const nextRotNum = (rotation % 6) + 1;
  const nextStep = useMemo(
    () => getSmart62RotationStep(smart62Plan, nextRotNum, roster),
    [smart62Plan, nextRotNum, roster]
  );

  const allSteps = useMemo(() => {
    if (!smart62Plan?.enabled) return [];
    return [1, 2, 3, 4, 5, 6]
      .map((r) => getSmart62RotationStep(smart62Plan, r, roster))
      .filter(Boolean);
  }, [smart62Plan, roster]);

  if (!smart62Plan?.enabled || !currentStep) return null;

  const getPlayer = (id) => roster.find((p) => p.id === id) || null;
  const autoExecute = Boolean(smart62Plan.config?.autoExecute);

  // Check if any scheduled subs for the current rotation are still pending (e.g. in 1-Tap Confirm mode)
  const pendingSubs = currentStep.subs.filter(
    (s) => s.incomingPlayerId && lineup[s.zoneKey] !== s.incomingPlayerId
  );
  const allCurrentSubsApplied = currentStep.subs.length > 0 && pendingSubs.length === 0;

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.14), rgba(15, 23, 42, 0.96))',
        border: pendingSubs.length > 0
          ? '2px solid #f59e0b'
          : '1.5px solid rgba(245, 158, 11, 0.45)',
        borderRadius: '14px',
        padding: '0.65rem 0.85rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.55rem',
        boxShadow: pendingSubs.length > 0
          ? '0 6px 22px rgba(245, 158, 11, 0.28)'
          : '0 4px 14px rgba(0, 0, 0, 0.28)'
      }}
    >
      {/* Top Row: Mode Pill + Current Rotation Written Call-Out + Quick Controls */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          flexWrap: 'wrap'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={onToggleAutoExecute}
            title="Tap to switch between automatic execution on rotate and 1-tap confirmation"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              padding: '0.24rem 0.6rem',
              borderRadius: '999px',
              border: `1px solid ${autoExecute ? '#f59e0b' : '#38bdf8'}`,
              background: autoExecute ? 'rgba(245, 158, 11, 0.25)' : 'rgba(56, 189, 248, 0.2)',
              color: autoExecute ? '#fcd34d' : '#7dd3fc',
              fontSize: '0.72rem',
              fontWeight: 900,
              cursor: 'pointer'
            }}
          >
            <Zap size={12} />
            <span>{autoExecute ? '6-2 AUTO-SUB: ON' : '6-2 AUTO-SUB: 1-TAP'}</span>
          </button>

          <span style={{ fontSize: '0.82rem', fontWeight: 900, color: '#fff' }}>
            R{rotation}: {currentStep.headline}
          </span>

          {allCurrentSubsApplied && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontSize: '0.68rem',
                fontWeight: 800,
                color: '#6ee7b7',
                background: 'rgba(16, 185, 129, 0.18)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                padding: '0.15rem 0.45rem',
                borderRadius: '999px'
              }}
            >
              <CheckCircle2 size={11} /> Applied
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
          {pendingSubs.length > 0 && onApplyPendingSubs && (
            <button
              type="button"
              onClick={() => onApplyPendingSubs(rotation)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.38rem 0.85rem',
                borderRadius: '10px',
                border: '1px solid #f59e0b',
                background: 'linear-gradient(135deg, #f59e0b, #ea580c)',
                color: '#ffffff',
                fontSize: '0.8rem',
                fontWeight: 900,
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(245, 158, 11, 0.4)'
              }}
            >
              <ArrowLeftRight size={14} />
              <span>Apply All R{rotation} Subs ({pendingSubs.length})</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowAllRotations((prev) => !prev)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.28rem',
              padding: '0.28rem 0.58rem',
              borderRadius: '8px',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              background: showAllRotations ? 'rgba(245, 158, 11, 0.2)' : 'rgba(30, 41, 59, 0.8)',
              color: showAllRotations ? '#fcd34d' : '#e2e8f0',
              fontSize: '0.72rem',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            <span>R1–R6 Sheet</span>
            {showAllRotations ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </button>

          <button
            type="button"
            onClick={onOpenSetupModal}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              padding: '0.28rem 0.55rem',
              borderRadius: '8px',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              background: 'rgba(30, 41, 59, 0.8)',
              color: '#cbd5e1',
              fontSize: '0.72rem',
              fontWeight: 700,
              cursor: 'pointer'
            }}
            title="Edit 6-2 Smart Lineup & Roles"
          >
            <SlidersHorizontal size={12} />
            <span>Edit</span>
          </button>
        </div>
      </div>

      {/* Written + Visual Call-Out Chips for Current Rotation */}
      {currentStep.subs.length > 0 ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {currentStep.subs.map((sub) => {
            const isApplied = lineup[sub.zoneKey] === sub.incomingPlayerId;
            return (
              <div
                key={sub.id}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.32rem 0.65rem',
                  borderRadius: '10px',
                  background: sub.isLiberoExchange
                    ? 'rgba(168, 85, 247, 0.18)'
                    : 'rgba(16, 185, 129, 0.15)',
                  border: `1px solid ${sub.isLiberoExchange ? 'rgba(168, 85, 247, 0.5)' : 'rgba(16, 185, 129, 0.45)'}`,
                  fontSize: '0.78rem',
                  color: '#f8fafc'
                }}
              >
                <span
                  style={{
                    fontSize: '0.62rem',
                    fontWeight: 900,
                    padding: '2px 6px',
                    borderRadius: '6px',
                    background: sub.isLiberoExchange ? '#7c3aed' : '#059669',
                    color: '#fff'
                  }}
                >
                  {sub.isLiberoExchange ? 'FREE L' : sub.badge}
                </span>
                <strong style={{ color: '#6ee7b7' }}>{formatPlayerTag(sub.incomingPlayer)} IN</strong>
                <ArrowRight size={12} color="#94a3b8" />
                <strong style={{ color: '#fca5a5' }}>{formatPlayerTag(sub.outgoingPlayer)} OUT</strong>
                <span style={{ color: '#cbd5e1', fontWeight: 800, fontSize: '0.72rem' }}>
                  (Z{sub.zoneNum})
                </span>
                {isApplied && <CheckCircle2 size={13} color="#34d399" />}
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{ fontSize: '0.78rem', color: '#cbd5e1', fontWeight: 600 }}>
          Hold court in R{rotation} — no subs required.
        </div>
      )}

      {/* On-Deck Preview for Next Rotation (so coach gets bench players standing up!) */}
      {nextStep && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            flexWrap: 'wrap',
            paddingTop: '0.38rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            fontSize: '0.74rem',
            color: '#94a3b8'
          }}
        >
          <span style={{ fontWeight: 900, color: '#38bdf8', textTransform: 'uppercase', fontSize: '0.66rem', letterSpacing: '0.04em' }}>
            On Deck (Next R{nextRotNum}):
          </span>
          {nextStep.subs.length === 0 ? (
            <span>No subs on next rotation (Serve: {formatPlayerTag(nextStep.serverPlayer)})</span>
          ) : (
            <span style={{ color: '#e2e8f0', fontWeight: 700 }}>
              {nextStep.subs.map((s) => s.writtenLine).join('  •  ')}
            </span>
          )}
        </div>
      )}

      {/* Expandable Full R1–R6 Visual + Written Playbook Strip */}
      {showAllRotations && (
        <div
          style={{
            marginTop: '0.25rem',
            paddingTop: '0.65rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(225px, 1fr))',
            gap: '0.55rem'
          }}
        >
          {allSteps.map((step) => {
            const isCurrent = step.rotation === rotation;
            return (
              <div
                key={step.rotation}
                onClick={() => onSelectRotation && onSelectRotation(step.rotation)}
                style={{
                  background: isCurrent ? 'rgba(245, 158, 11, 0.14)' : 'rgba(15, 23, 42, 0.82)',
                  border: isCurrent
                    ? '2px solid #f59e0b'
                    : '1px solid rgba(255, 255, 255, 0.09)',
                  borderRadius: '11px',
                  padding: '0.55rem',
                  cursor: onSelectRotation ? 'pointer' : 'default',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.3rem' }}>
                  <span
                    style={{
                      fontWeight: 900,
                      fontSize: '0.78rem',
                      color: isCurrent ? '#0f172a' : '#fff',
                      background: isCurrent ? '#f59e0b' : 'rgba(255,255,255,0.1)',
                      padding: '1px 7px',
                      borderRadius: '6px'
                    }}
                  >
                    R{step.rotation} {isCurrent ? '• NOW' : ''}
                  </span>
                  <span style={{ fontSize: '0.66rem', fontWeight: 700, color: step.subs.length > 0 ? '#fcd34d' : '#64748b' }}>
                    {step.subs.length > 0 ? `${step.subs.length} auto-sub${step.subs.length > 1 ? 's' : ''}` : 'Hold'}
                  </span>
                </div>

                {/* Mini 6-Zone Visual */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.22rem' }}>
                  {MINI_ZONES.map((z) => {
                    const p = getPlayer(step.lineup[z.key]);
                    const ch = step.zoneChanges?.[z.key];
                    return (
                      <div
                        key={z.key}
                        style={{
                          padding: '0.22rem 0.15rem',
                          borderRadius: '6px',
                          textAlign: 'center',
                          fontSize: '0.65rem',
                          fontWeight: 800,
                          background: ch
                            ? (ch.isLiberoExchange ? 'rgba(168, 85, 247, 0.28)' : 'rgba(16, 185, 129, 0.26)')
                            : (z.isFront ? 'rgba(56, 189, 248, 0.08)' : 'rgba(255,255,255,0.03)'),
                          border: ch
                            ? `1px solid ${ch.isLiberoExchange ? '#a855f7' : '#10b981'}`
                            : '1px solid rgba(255,255,255,0.06)',
                          color: '#f8fafc'
                        }}
                      >
                        <div style={{ fontSize: '0.52rem', color: '#94a3b8' }}>Z{z.num}</div>
                        <div>{p ? `#${p.number}` : '--'}</div>
                        {ch && (
                          <div style={{ fontSize: '0.5rem', color: ch.isLiberoExchange ? '#e9d5ff' : '#6ee7b7' }}>
                            IN
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Written Sub Summary */}
                <div style={{ fontSize: '0.68rem', color: '#cbd5e1', lineHeight: 1.35 }}>
                  {step.subs.length === 0 ? (
                    <span style={{ color: '#64748b' }}>Hold court</span>
                  ) : (
                    step.subs.map((s) => (
                      <div key={s.id} style={{ color: s.isLiberoExchange ? '#e9d5ff' : '#a7f3d0', fontWeight: 700 }}>
                        • {s.writtenLine}
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
