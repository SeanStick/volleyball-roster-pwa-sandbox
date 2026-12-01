import React, { useState, useMemo, useEffect } from 'react';
import {
  X,
  Share2,
  Send,
  Copy,
  Check,
  Users,
  Link,
  FileText,
  Download,
  Clock,
  KeyRound,
  Sparkles,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  VOLLEYBALL_DRILLS,
  encodePracticePlanShareToken,
  decodePracticePlanShareToken,
  formatPracticePlanTextSummary,
  normalizePracticePlanItems
} from '../services/drillsData';
import { firebaseService } from '../services/firebaseService';

export default function SharePracticePlanModal({
  isOpen,
  onClose,
  planItems = [],
  initialPlanName = '',
  activeTeam,
  teams = [],
  user,
  onOpenAuth,
  onImportPlan,
  incomingSharedPlan = null
}) {
  const [activeTab, setActiveTab] = useState('teams'); // 'teams' | 'link' | 'import'
  const [planName, setPlanName] = useState(initialPlanName || "Today's Practice Plan");
  const [alsoSetActiveOnTarget, setAlsoSetActiveOnTarget] = useState(false);

  // Team-to-Team push states
  const [sendingTeamId, setSendingTeamId] = useState(null);
  const [sentTeamIds, setSentTeamIds] = useState([]);
  const [externalTeamCode, setExternalTeamCode] = useState('');
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [statusBanner, setStatusBanner] = useState(null); // { type: 'success' | 'error', text: string }

  // Link & Text copy states
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedAgenda, setCopiedAgenda] = useState(false);

  // Manual Import tab states
  const [importInput, setImportInput] = useState('');
  const [targetImportTeamId, setTargetImportTeamId] = useState(activeTeam?.id || '');

  useEffect(() => {
    if (isOpen) {
      setPlanName(
        incomingSharedPlan?.name ||
          initialPlanName ||
          `${activeTeam?.teamName || 'Squad'} Practice Plan`
      );
      setSentTeamIds([]);
      setStatusBanner(null);
      setTargetImportTeamId(activeTeam?.id || teams[0]?.id || '');
      if (planItems.length === 0 && !incomingSharedPlan) {
        setActiveTab('import');
      } else {
        setActiveTab('teams');
      }
    }
  }, [isOpen, initialPlanName, incomingSharedPlan, activeTeam?.id]);

  const normalizedItems = useMemo(
    () => normalizePracticePlanItems(planItems),
    [planItems]
  );

  const resolvedDrills = useMemo(() => {
    const map = new Map(VOLLEYBALL_DRILLS.map((d) => [d.id, d]));
    return normalizedItems
      .map((it) => {
        const drill = map.get(it.id);
        if (!drill) return null;
        return {
          drill,
          minutes: it.customMinutes || drill.durationMinutes || 12
        };
      })
      .filter(Boolean);
  }, [normalizedItems]);

  const totalMinutes = useMemo(
    () => resolvedDrills.reduce((sum, r) => sum + r.minutes, 0),
    [resolvedDrills]
  );

  const otherTeams = useMemo(
    () => (Array.isArray(teams) ? teams.filter((t) => t.id && t.id !== activeTeam?.id) : []),
    [teams, activeTeam?.id]
  );

  const shareToken = useMemo(() => {
    if (normalizedItems.length === 0) return '';
    return encodePracticePlanShareToken({
      name: planName.trim() || 'Practice Plan',
      senderTeam: activeTeam?.teamName || '',
      senderCoach: user?.displayName || '',
      items: normalizedItems
    });
  }, [normalizedItems, planName, activeTeam?.teamName, user?.displayName]);

  const shareUrl = useMemo(() => {
    if (!shareToken || typeof window === 'undefined') return '';
    return `${window.location.origin}/?plan=${encodeURIComponent(shareToken)}`;
  }, [shareToken]);

  const parsedManualImport = useMemo(
    () => (importInput.trim() ? decodePracticePlanShareToken(importInput.trim()) : null),
    [importInput]
  );

  if (!isOpen) return null;

  // =========================================================================
  // MODE A: INCOMING SHARED LINK PREVIEW (?plan=...)
  // =========================================================================
  if (incomingSharedPlan) {
    return (
      <div className="modal-overlay" onClick={onClose} style={{ zIndex: 2300, padding: '0.75rem' }}>
        <div
          className="modal-content"
          onClick={(e) => e.stopPropagation()}
          style={{
            maxWidth: '580px',
            width: '100%',
            background: 'linear-gradient(160deg, #131d36 0%, #090e1a 100%)',
            border: '1.5px solid rgba(16, 185, 129, 0.5)',
            borderRadius: '22px',
            padding: 0,
            overflow: 'hidden',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.85)'
          }}
        >
          <div
            style={{
              padding: '1.1rem 1.35rem',
              background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.25), rgba(59, 130, 246, 0.25))',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff'
                }}
              >
                <Download size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#ffffff', margin: 0 }}>
                  Shared Practice Plan Received!
                </h3>
                <p style={{ fontSize: '0.78rem', color: '#a7f3d0', margin: 0, fontWeight: 700 }}>
                  {incomingSharedPlan.senderTeam
                    ? `From ${incomingSharedPlan.senderTeam}${
                        incomingSharedPlan.senderCoach ? ` (${incomingSharedPlan.senderCoach})` : ''
                      }`
                    : 'Ready to import into your Drill Lab'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: 'none',
                borderRadius: '50%',
                width: '34px',
                height: '34px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#cbd5e1',
                cursor: 'pointer'
              }}
            >
              <X size={17} />
            </button>
          </div>

          <div style={{ padding: '1.2rem 1.35rem', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div>
              <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#f8fafc' }}>
                {incomingSharedPlan.name}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#93c5fd', fontWeight: 700, marginTop: '0.15rem' }}>
                {incomingSharedPlan.resolvedDrills.length} Drills • {incomingSharedPlan.totalMinutes} Total Minutes
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem',
                maxHeight: '240px',
                overflowY: 'auto',
                paddingRight: '0.2rem'
              }}
            >
              {incomingSharedPlan.resolvedDrills.map((entry, idx) => (
                <div
                  key={`${entry.drill.id}-${idx}`}
                  style={{
                    background: 'rgba(30, 41, 59, 0.72)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '10px',
                    padding: '0.55rem 0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    <span
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        background: '#3b82f6',
                        color: '#ffffff',
                        fontSize: '0.72rem',
                        fontWeight: 900,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      {idx + 1}
                    </span>
                    <div>
                      <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#f8fafc' }}>
                        {entry.drill.title}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
                        {entry.drill.categoryLabel} • {entry.drill.difficulty}
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.76rem', fontWeight: 900, color: '#6ee7b7', flexShrink: 0 }}>
                    {entry.minutes}m
                  </span>
                </div>
              ))}
            </div>

            {teams.length > 1 && (
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', marginBottom: '0.3rem' }}>
                  SAVE TO WHICH OF YOUR TEAMS?
                </label>
                <select
                  className="form-control"
                  value={targetImportTeamId}
                  onChange={(e) => setTargetImportTeamId(e.target.value)}
                  style={{ minHeight: '42px', fontSize: '0.86rem' }}
                >
                  {teams.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.teamName} ({t.season || '2026'})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', paddingTop: '0.25rem' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  if (onImportPlan) {
                    onImportPlan(incomingSharedPlan, {
                      targetTeamId: targetImportTeamId || activeTeam?.id,
                      loadAsActive: true
                    });
                  }
                  confetti({ particleCount: 55, spread: 65, origin: { y: 0.55 } });
                  onClose();
                }}
                style={{
                  flex: 1,
                  minHeight: '44px',
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  borderColor: '#10b981',
                  fontWeight: 900
                }}
              >
                <CheckCircle2 size={17} />
                <span>Load Into Drill Lab &amp; Save</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  if (onImportPlan) {
                    onImportPlan(incomingSharedPlan, {
                      targetTeamId: targetImportTeamId || activeTeam?.id,
                      loadAsActive: false
                    });
                  }
                  onClose();
                }}
                style={{ minHeight: '44px', fontWeight: 800 }}
              >
                Save to Library Only
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // HANDLERS FOR OUTBOUND TEAM-TO-TEAM & LINK SHARING
  // =========================================================================
  const handleSendToOwnSquad = async (targetTeam) => {
    if (!targetTeam?.id || normalizedItems.length === 0) return;
    setSendingTeamId(targetTeam.id);
    setStatusBanner(null);

    const res = await firebaseService.sendPracticePlanToTeam(
      user,
      targetTeam.id,
      {
        name: planName.trim() || 'Shared Practice Plan',
        items: normalizedItems,
        totalMinutes,
        senderTeam: activeTeam?.teamName || 'Squad',
        senderCoach: user?.displayName || 'Coach'
      },
      { byShareCode: false, setAsActive: alsoSetActiveOnTarget }
    );

    setSendingTeamId(null);
    if (res.success) {
      setSentTeamIds((prev) => [...prev, targetTeam.id]);
      setStatusBanner({
        type: 'success',
        text: `Sent "${planName.trim() || 'Practice Plan'}" to ${targetTeam.teamName}!`
      });
      confetti({ particleCount: 35, spread: 55, origin: { y: 0.6 } });
    } else {
      setStatusBanner({
        type: 'error',
        text: res.error || 'Could not send to squad.'
      });
    }
  };

  const handleSendByShareCode = async (e) => {
    e.preventDefault();
    if (!externalTeamCode.trim() || normalizedItems.length === 0) return;
    setIsSendingCode(true);
    setStatusBanner(null);

    const res = await firebaseService.sendPracticePlanToTeam(
      user,
      externalTeamCode.trim(),
      {
        name: planName.trim() || 'Shared Practice Plan',
        items: normalizedItems,
        totalMinutes,
        senderTeam: activeTeam?.teamName || 'Co-Coach',
        senderCoach: user?.displayName || 'Coach'
      },
      { byShareCode: true, setAsActive: false }
    );

    setIsSendingCode(false);
    if (res.success) {
      setExternalTeamCode('');
      setStatusBanner({
        type: 'success',
        text: `Delivered directly to "${res.targetTeamName}"! Their coaches now have it in Saved Team Practice Plans.`
      });
      confetti({ particleCount: 45, spread: 65, origin: { y: 0.55 } });
    } else {
      setStatusBanner({
        type: 'error',
        text: res.error || 'Team code not found.'
      });
    }
  };

  const handleCopyShareLink = () => {
    if (!shareUrl) return;
    navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    confetti({ particleCount: 25, spread: 45, origin: { y: 0.6 } });
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleCopyTextAgenda = () => {
    const text = formatPracticePlanTextSummary({
      name: planName.trim() || 'Practice Plan',
      senderTeam: activeTeam?.teamName || '',
      items: normalizedItems,
      shareUrl
    });
    navigator.clipboard.writeText(text);
    setCopiedAgenda(true);
    setTimeout(() => setCopiedAgenda(false), 2200);
  };

  const handleNativeShare = async () => {
    if (!shareUrl) return;
    const summaryText = formatPracticePlanTextSummary({
      name: planName.trim() || 'Practice Plan',
      senderTeam: activeTeam?.teamName || '',
      items: normalizedItems,
      shareUrl: ''
    });

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `🏐 ${planName.trim() || 'Volleyball Practice Plan'} (${totalMinutes}m)`,
          text: summaryText,
          url: shareUrl
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          handleCopyShareLink();
        }
      }
    } else {
      handleCopyShareLink();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 2250, padding: '0.65rem' }}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '600px',
          width: '100%',
          maxHeight: '92dvh',
          background: 'linear-gradient(160deg, #131d36 0%, #090e1a 100%)',
          border: '1.5px solid rgba(59, 130, 246, 0.45)',
          borderRadius: '22px',
          padding: 0,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.85)'
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '1rem 1.25rem',
            background: 'linear-gradient(90deg, rgba(59, 130, 246, 0.25), rgba(16, 185, 129, 0.22))',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexShrink: 0
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #3b82f6, #10b981)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff'
              }}
            >
              <Share2 size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.08rem', fontWeight: 900, color: '#ffffff', margin: 0 }}>
                Share &amp; Import Practice Plans
              </h3>
              <p style={{ fontSize: '0.76rem', color: '#93c5fd', margin: 0, fontWeight: 700 }}>
                Send to your other squads, external team codes, or AirDrop/iMessage
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: 'none',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#cbd5e1',
              cursor: 'pointer'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Mode Tabs */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0.35rem',
            padding: '0.5rem 1rem',
            background: 'rgba(9, 14, 26, 0.75)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
            flexShrink: 0
          }}
        >
          <button
            type="button"
            onClick={() => setActiveTab('teams')}
            disabled={normalizedItems.length === 0}
            style={{
              minHeight: '40px',
              borderRadius: '10px',
              border: activeTab === 'teams' ? '1px solid #3b82f6' : 'none',
              background: activeTab === 'teams' ? 'rgba(59, 130, 246, 0.28)' : 'transparent',
              color: activeTab === 'teams' ? '#ffffff' : '#94a3b8',
              fontSize: '0.78rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.35rem',
              cursor: normalizedItems.length === 0 ? 'not-allowed' : 'pointer',
              opacity: normalizedItems.length === 0 ? 0.4 : 1
            }}
          >
            <Users size={15} />
            <span>Send to Team</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('link')}
            disabled={normalizedItems.length === 0}
            style={{
              minHeight: '40px',
              borderRadius: '10px',
              border: activeTab === 'link' ? '1px solid #10b981' : 'none',
              background: activeTab === 'link' ? 'rgba(16, 185, 129, 0.24)' : 'transparent',
              color: activeTab === 'link' ? '#ffffff' : '#94a3b8',
              fontSize: '0.78rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.35rem',
              cursor: normalizedItems.length === 0 ? 'not-allowed' : 'pointer',
              opacity: normalizedItems.length === 0 ? 0.4 : 1
            }}
          >
            <Link size={15} />
            <span>Link / AirDrop</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('import')}
            style={{
              minHeight: '40px',
              borderRadius: '10px',
              border: activeTab === 'import' ? '1px solid #f59e0b' : 'none',
              background: activeTab === 'import' ? 'rgba(245, 158, 11, 0.24)' : 'transparent',
              color: activeTab === 'import' ? '#ffffff' : '#94a3b8',
              fontSize: '0.78rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.35rem',
              cursor: 'pointer'
            }}
          >
            <Download size={15} />
            <span>Import Link</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div
          style={{
            padding: '1.1rem 1.25rem',
            overflowY: 'auto',
            WebkitOverflowScrolling: 'touch',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            flex: 1
          }}
        >
          {/* Shared Plan Name Header (when sharing outbound) */}
          {activeTab !== 'import' && (
            <div
              style={{
                background: 'rgba(30, 41, 59, 0.6)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '14px',
                padding: '0.8rem 0.95rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.45rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ fontSize: '0.72rem', fontWeight: 900, color: '#93c5fd', textTransform: 'uppercase' }}>
                  Practice Plan Title
                </label>
                <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#6ee7b7', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Clock size={12} /> {resolvedDrills.length} Drills • {totalMinutes}m
                </span>
              </div>
              <input
                type="text"
                className="form-control"
                value={planName}
                onChange={(e) => setPlanName(e.target.value)}
                placeholder="e.g. 16U Tuesday Serve & Pass"
                style={{ minHeight: '40px', fontSize: '0.88rem', fontWeight: 700 }}
              />
            </div>
          )}

          {statusBanner && (
            <div
              style={{
                padding: '0.7rem 0.9rem',
                borderRadius: '12px',
                background:
                  statusBanner.type === 'success'
                    ? 'rgba(16, 185, 129, 0.18)'
                    : 'rgba(239, 68, 68, 0.18)',
                border:
                  statusBanner.type === 'success'
                    ? '1px solid rgba(16, 185, 129, 0.5)'
                    : '1px solid rgba(239, 68, 68, 0.5)',
                color: statusBanner.type === 'success' ? '#a7f3d0' : '#fecaca',
                fontSize: '0.82rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              {statusBanner.type === 'success' ? (
                <CheckCircle2 size={17} color="#34d399" />
              ) : (
                <AlertCircle size={17} color="#f87171" />
              )}
              <span>{statusBanner.text}</span>
            </div>
          )}

          {/* ---------------------------------------------------------------
              TAB 1: SEND DIRECTLY TO OTHER TEAMS (MY SQUADS OR VB-CODE)
             --------------------------------------------------------------- */}
          {activeTab === 'teams' && (
            <>
              {!user?.uid && (
                <div
                  style={{
                    background: 'rgba(245, 158, 11, 0.14)',
                    border: '1px solid rgba(245, 158, 11, 0.45)',
                    borderRadius: '12px',
                    padding: '0.8rem 0.95rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    flexWrap: 'wrap'
                  }}
                >
                  <span style={{ fontSize: '0.8rem', color: '#fde68a', fontWeight: 700 }}>
                    Sign in to push directly into another team’s cloud library—or switch to <strong>Link / AirDrop</strong> to share without signing in!
                  </span>
                  {onOpenAuth && (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        onClose();
                        onOpenAuth();
                      }}
                    >
                      Sign In
                    </button>
                  )}
                </div>
              )}

              {/* Section A: Coach's Own Other Squads */}
              <div
                style={{
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '14px',
                  padding: '0.9rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 900, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Users size={15} color="#60a5fa" />
                    <span>1. Copy to Your Other Squads ({otherTeams.length})</span>
                  </div>

                  {otherTeams.length > 0 && (
                    <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.74rem', color: '#cbd5e1', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={alsoSetActiveOnTarget}
                        onChange={(e) => setAlsoSetActiveOnTarget(e.target.checked)}
                      />
                      <span>Also set as their active Today’s Plan</span>
                    </label>
                  )}
                </div>

                {otherTeams.length === 0 ? (
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8', padding: '0.35rem 0' }}>
                    You currently have 1 squad in your account. Use <strong>Team Share Code</strong> below or <strong>Link / AirDrop</strong> to send to another coach’s team!
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {otherTeams.map((t) => {
                      const isSent = sentTeamIds.includes(t.id);
                      const isSending = sendingTeamId === t.id;
                      return (
                        <div
                          key={t.id}
                          style={{
                            background: 'rgba(30, 41, 59, 0.7)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            borderRadius: '11px',
                            padding: '0.6rem 0.8rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '0.5rem'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            <span
                              style={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                background: t.primaryColor || '#3b82f6',
                                flexShrink: 0
                              }}
                            />
                            <div>
                              <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#ffffff' }}>
                                {t.teamName}
                              </div>
                              <div style={{ fontSize: '0.71rem', color: '#94a3b8' }}>
                                {t.season || '2026'} {t.shareCode ? `• ${t.shareCode}` : ''}
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            className="drill-stepper-btn"
                            disabled={isSending || !user?.uid}
                            onClick={() => handleSendToOwnSquad(t)}
                            style={{
                              minHeight: '38px',
                              background: isSent
                                ? 'rgba(16, 185, 129, 0.25)'
                                : 'rgba(59, 130, 246, 0.28)',
                              borderColor: isSent ? '#10b981' : '#3b82f6',
                              color: isSent ? '#6ee7b7' : '#ffffff'
                            }}
                          >
                            {isSent ? (
                              <>
                                <Check size={14} /> Sent!
                              </>
                            ) : (
                              <>
                                <Send size={14} /> {isSending ? 'Sending...' : 'Send Plan'}
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Section B: Send to ANY Other Team via VB-XXXX Share Code */}
              <form
                onSubmit={handleSendByShareCode}
                style={{
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '14px',
                  padding: '0.9rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem'
                }}
              >
                <div style={{ fontSize: '0.78rem', fontWeight: 900, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <KeyRound size={15} color="#fbbf24" />
                  <span>2. Send to Another Coach’s Team via Share Code</span>
                </div>
                <p style={{ fontSize: '0.77rem', color: '#94a3b8', margin: 0, lineHeight: 1.4 }}>
                  Enter another team’s <strong>VB-XXXX</strong> Share Code to drop this practice plan directly into their Saved Team Practice Plans (without joining their roster).
                </p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Team Code (e.g. VB-7K9M)"
                    value={externalTeamCode}
                    onChange={(e) => setExternalTeamCode(e.target.value.toUpperCase())}
                    style={{
                      flex: '1 1 180px',
                      minHeight: '42px',
                      fontFamily: 'monospace',
                      fontWeight: 800,
                      letterSpacing: '0.08em'
                    }}
                  />
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSendingCode || !externalTeamCode.trim() || !user?.uid}
                    style={{ minHeight: '42px', fontWeight: 800 }}
                  >
                    <Send size={15} />
                    <span>{isSendingCode ? 'Delivering...' : 'Deliver to Team'}</span>
                  </button>
                </div>
              </form>
            </>
          )}

          {/* ---------------------------------------------------------------
              TAB 2: UNIVERSAL SHARE LINK / AIRDROP / TEXT AGENDA
             --------------------------------------------------------------- */}
          {activeTab === 'link' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  background: 'rgba(16, 185, 129, 0.08)',
                  border: '1px dashed rgba(16, 185, 129, 0.45)',
                  borderRadius: '16px',
                  padding: '1.1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#6ee7b7', fontSize: '0.82rem', fontWeight: 900 }}>
                  <Sparkles size={16} />
                  <span>Instant Share Link (Works for Any Coach or Team!)</span>
                </div>
                <p style={{ fontSize: '0.8rem', color: '#cbd5e1', margin: 0, lineHeight: 1.45 }}>
                  Anyone who taps this link on an iPad, phone, or laptop gets an instant preview of all{' '}
                  <strong>{resolvedDrills.length} drills</strong> with 2D animations and can import the plan into their own team in one tap.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))', gap: '0.55rem' }}>
                  {typeof navigator !== 'undefined' && navigator.share && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={handleNativeShare}
                      style={{
                        minHeight: '44px',
                        justifyContent: 'center',
                        background: 'linear-gradient(135deg, #10b981, #059669)',
                        borderColor: '#10b981',
                        fontWeight: 900
                      }}
                    >
                      <Share2 size={16} />
                      <span>AirDrop / Share...</span>
                    </button>
                  )}

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleCopyShareLink}
                    style={{ minHeight: '44px', justifyContent: 'center', fontWeight: 800 }}
                  >
                    {copiedLink ? <Check size={16} /> : <Copy size={16} />}
                    <span>{copiedLink ? 'Share Link Copied!' : 'Copy Share Link'}</span>
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCopyTextAgenda}
                    style={{ minHeight: '44px', justifyContent: 'center', fontWeight: 800 }}
                  >
                    {copiedAgenda ? <Check size={16} /> : <FileText size={16} />}
                    <span>{copiedAgenda ? 'Agenda Copied!' : 'Copy Text Agenda'}</span>
                  </button>
                </div>
              </div>

              {/* Printable / Readable Drill List Preview */}
              <div
                style={{
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '14px',
                  padding: '0.85rem',
                  fontSize: '0.78rem',
                  color: '#cbd5e1',
                  whiteSpace: 'pre-wrap',
                  fontFamily: 'inherit',
                  lineHeight: 1.5
                }}
              >
                {formatPracticePlanTextSummary({
                  name: planName.trim() || 'Practice Plan',
                  senderTeam: activeTeam?.teamName || '',
                  items: normalizedItems,
                  shareUrl: ''
                })}
              </div>
            </div>
          )}

          {/* ---------------------------------------------------------------
              TAB 3: PASTE / IMPORT A SHARED PRACTICE PLAN LINK
             --------------------------------------------------------------- */}
          {activeTab === 'import' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.45 }}>
                Paste a Practice Plan Share Link received from another coach via text, email, or group chat to import it into your team:
              </div>

              <textarea
                className="form-control"
                rows={3}
                placeholder="Paste https://.../?plan=... link here"
                value={importInput}
                onChange={(e) => setImportInput(e.target.value)}
                style={{ fontSize: '0.82rem', resize: 'vertical' }}
              />

              {importInput.trim() && !parsedManualImport && (
                <div style={{ fontSize: '0.78rem', color: '#fca5a5', fontWeight: 700 }}>
                  Could not recognize a valid practice plan in that text. Make sure you pasted the full `?plan=...` link!
                </div>
              )}

              {parsedManualImport && (
                <div
                  style={{
                    background: 'rgba(16, 185, 129, 0.12)',
                    border: '1px solid rgba(16, 185, 129, 0.45)',
                    borderRadius: '14px',
                    padding: '0.9rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.6rem'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 900, color: '#ffffff' }}>
                      {parsedManualImport.name}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#6ee7b7', fontWeight: 700 }}>
                      {parsedManualImport.resolvedDrills.length} Drills • {parsedManualImport.totalMinutes} Minutes
                      {parsedManualImport.senderTeam ? ` • From ${parsedManualImport.senderTeam}` : ''}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      if (onImportPlan) {
                        onImportPlan(parsedManualImport, {
                          targetTeamId: activeTeam?.id,
                          loadAsActive: true
                        });
                      }
                      confetti({ particleCount: 45, spread: 60, origin: { y: 0.55 } });
                      setImportInput('');
                      onClose();
                    }}
                    style={{
                      minHeight: '42px',
                      justifyContent: 'center',
                      background: 'linear-gradient(135deg, #10b981, #059669)',
                      borderColor: '#10b981',
                      fontWeight: 900
                    }}
                  >
                    <Download size={16} />
                    <span>Import &amp; Load Into Drill Lab</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
