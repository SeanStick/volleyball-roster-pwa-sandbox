import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  Zap,
  RotateCw,
  Shield,
  Users,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  RefreshCw,
  SlidersHorizontal,
  ArrowLeftRight,
  ArrowRight,
  X,
  Bell,
  BarChart3,
  Undo2,
  Trophy
} from 'lucide-react';
import confetti from 'canvas-confetti';
import VolleyballIcon from './icons/VolleyballIcon';
import SimpleAnimatedCourt from './SimpleAnimatedCourt';
import Smart62LiveBar from './Smart62LiveBar';
import QuickPointModal from './QuickPointModal';
import {
  storageService,
  sanitizeRosterForTeam,
  INITIAL_MATCH_STATS
} from '../services/storageService';
import { firebaseService } from '../services/firebaseService';
import { isPlayerPlayable, rotateLineupClockwise } from '../services/volleyballRules';
import {
  autoAssign62Roles,
  buildFull62RotationPlan,
  computeSmart62Transition,
  getSmart62RotationStep,
  reconcileSmart62PlanWithRoster,
  formatPlayerTag
} from '../services/smart62Engine';
import '../styles/simple.css';

const MINI_COURT_ZONES = [
  { key: 'pos4', num: 4, label: 'LF', isFront: true },
  { key: 'pos3', num: 3, label: 'MF', isFront: true },
  { key: 'pos2', num: 2, label: 'RF', isFront: true },
  { key: 'pos5', num: 5, label: 'LB', isFront: false },
  { key: 'pos6', num: 6, label: 'MB', isFront: false },
  { key: 'pos1', num: 1, label: 'RB', isFront: false }
];

export default function SimpleCoachApp({ onNavigateFullApp }) {
  const [teams, setTeams] = useState(() => storageService.getTeamsList() || []);
  const [activeTeamId, setActiveTeamId] = useState(() => storageService.getActiveTeamId());
  const [teamSettings, setTeamSettings] = useState(() => storageService.getTeamSettings());
  const [roster, setRoster] = useState(() => {
    const tid = storageService.getActiveTeamId();
    return sanitizeRosterForTeam(storageService.getRoster(), tid, { stampTeamId: true });
  });

  const savedMatchState = useMemo(() => storageService.getMatchState(), []);
  const [rotation, setRotation] = useState(() => savedMatchState?.rotation || 1);
  const [phase, setPhase] = useState(() => savedMatchState?.phase || 'receive');
  const [subHistory, setSubHistory] = useState(() => savedMatchState?.subHistory || []);
  const [maxSubs] = useState(() => savedMatchState?.maxSubs || 12);
  const [matchStats, setMatchStats] = useState(() => storageService.getMatchStats() || INITIAL_MATCH_STATS);

  // Initialize or auto-build Smart 6-2 Plan respecting current Active players
  const [smart62Plan, setSmart62Plan] = useState(() => {
    const tid = storageService.getActiveTeamId();
    const initialRoster = sanitizeRosterForTeam(storageService.getRoster(), tid, { stampTeamId: true });
    if (savedMatchState?.smart62Plan?.enabled) {
      const rec = reconcileSmart62PlanWithRoster(savedMatchState.smart62Plan, initialRoster);
      return rec?.updatedPlan || savedMatchState.smart62Plan;
    }
    return buildFull62RotationPlan(initialRoster, autoAssign62Roles(initialRoster, { serveState: savedMatchState?.phase || 'receive' }));
  });

  const [lineup, setLineup] = useState(() => {
    const step = getSmart62RotationStep(smart62Plan, savedMatchState?.rotation || 1, roster);
    return step?.lineup || savedMatchState?.lineup || { pos1: null, pos2: null, pos3: null, pos4: null, pos5: null, pos6: null };
  });
  const [liberoExchanges, setLiberoExchanges] = useState(() => {
    const step = getSmart62RotationStep(smart62Plan, savedMatchState?.rotation || 1, roster);
    return step?.liberoExchanges || savedMatchState?.liberoExchanges || {};
  });
  const [liberoServingRotation, setLiberoServingRotation] = useState(
    () => smart62Plan?.liberoServingRotation ?? savedMatchState?.liberoServingRotation ?? null
  );

  // UI state
  const [activeView, setActiveView] = useState('court'); // 'court' | 'lineup' | 'roster'
  const [showRoleEditor, setShowRoleEditor] = useState(false);
  const [copiedSheet, setCopiedSheet] = useState(false);
  const [toast, setToast] = useState(null);
  const [user, setUser] = useState(null);
  const [subPopupsEnabled, setSubPopupsEnabled] = useState(true);
  const [subPopupData, setSubPopupData] = useState(null);
  const [quickPointTeam, setQuickPointTeam] = useState(null); // 'us' | 'opponent' | null

  // Squad-switching isolation guards (prevents any cross-squad bleed during switches)
  const isSwitchingTeamRef = useRef(false);
  const loadedTeamIdRef = useRef(activeTeamId);
  const switchSeqRef = useRef(0);
  const deviceIdRef = useRef(`simple-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`);

  const flashToast = useCallback((title, message) => {
    setToast({ title, message });
    setTimeout(() => setToast(null), 3600);
  }, []);

  // Optional Firebase auth listener so changes sync seamlessly if signed in
  useEffect(() => {
    const unsub = firebaseService.onAuthChange?.((u) => setUser(u || null));
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  // Persist matchState + per-squad cache whenever key court state changes (strictly isolated by teamId)
  const persistState = useCallback(
    (overrides = {}) => {
      const targetId = overrides.teamId || activeTeamId;
      if (!targetId || isSwitchingTeamRef.current || loadedTeamIdRef.current !== targetId) {
        return;
      }

      const hasExplicitRosterUpdate = overrides.roster !== undefined;
      const nextRoster = sanitizeRosterForTeam(
        hasExplicitRosterUpdate ? overrides.roster : roster,
        targetId,
        { stampTeamId: true }
      );
      const nextPlan = overrides.smart62Plan ?? smart62Plan;
      const nextLineup = overrides.lineup ?? lineup;
      const nextRot = overrides.rotation ?? rotation;
      const nextPhase = overrides.phase ?? phase;
      const nextExchanges = overrides.liberoExchanges ?? liberoExchanges;
      const nextLibServe = overrides.liberoServingRotation !== undefined ? overrides.liberoServingRotation : liberoServingRotation;
      const nextSubHist = overrides.subHistory ?? subHistory;
      const nextStats = overrides.matchStats ?? matchStats;

      const ms = {
        lineup: nextLineup,
        startingLineup: nextPlan?.startingLineup || nextLineup,
        rotation: nextRot,
        phase: nextPhase,
        liberoExchanges: nextExchanges,
        liberoServingRotation: nextLibServe,
        subHistory: nextSubHist,
        maxSubs,
        enforcePositionLock: false,
        smart62Plan: nextPlan
      };

      storageService.saveRoster(nextRoster);
      storageService.saveMatchState(ms);
      storageService.saveMatchStats(nextStats);

      const existingCache = storageService.getTeamBundleCache(targetId) || {};
      const updatedBundle = {
        ...existingCache,
        teamId: targetId,
        teamSettings,
        roster: nextRoster,
        matchState: ms,
        matchStats: nextStats,
        updatedAt: new Date().toISOString()
      };
      storageService.saveTeamBundleCache(targetId, updatedBundle);

      if (user?.uid && targetId) {
        // Only send `roster` to Firestore when a roster status edit actually happened;
        // score/rotation taps omit `roster` so cloud roster is NEVER merged or touched!
        const cloudPayload = {
          teamId: targetId,
          teamSettings,
          matchState: ms,
          matchStats: nextStats,
          updatedAt: updatedBundle.updatedAt
        };
        if (hasExplicitRosterUpdate) {
          cloudPayload.roster = nextRoster;
        }
        firebaseService
          .syncFullTeamToCloud(user.uid, cloudPayload, user, deviceIdRef.current)
          .catch(() => {});
      }
    },
    [
      roster,
      smart62Plan,
      lineup,
      rotation,
      phase,
      liberoExchanges,
      liberoServingRotation,
      subHistory,
      maxSubs,
      matchStats,
      activeTeamId,
      teamSettings,
      user
    ]
  );

  // Switch Squad cleanly with strict isolation locks & Cloud-first hydration
  const handleSwitchSquad = async (targetTeamId) => {
    if (!targetTeamId || targetTeamId === activeTeamId) return;

    const seq = ++switchSeqRef.current;
    const outgoingId = activeTeamId;
    isSwitchingTeamRef.current = true;

    try {
      // 1. Snapshot outgoing squad locally ONLY (never fire a racing cloud roster write on switch!)
      if (outgoingId && loadedTeamIdRef.current === outgoingId) {
        const cleanOutRoster = sanitizeRosterForTeam(roster, outgoingId, { stampTeamId: true });
        const outMatchState = {
          lineup,
          startingLineup: smart62Plan?.startingLineup || lineup,
          rotation,
          phase,
          liberoExchanges,
          liberoServingRotation,
          subHistory,
          maxSubs,
          enforcePositionLock: false,
          smart62Plan
        };
        const existingOutCache = storageService.getTeamBundleCache(outgoingId) || {};
        storageService.saveTeamBundleCache(outgoingId, {
          ...existingOutCache,
          teamId: outgoingId,
          teamSettings,
          roster: cleanOutRoster,
          matchState: outMatchState,
          matchStats,
          updatedAt: new Date().toISOString()
        });
      }

      // 2. Fetch fresh target squad from Cloud FIRST when signed in; fallback to isolated per-team cache
      let bundle = null;
      if (user?.uid) {
        const res = await firebaseService.fetchTeamDataFromCloud(user.uid, targetTeamId);
        if (seq !== switchSeqRef.current) return; // Superseded by newer click
        if (res.success && res.data) {
          bundle = res.data;
        }
      }
      if (!bundle) {
        bundle = storageService.getTeamBundleCache(targetTeamId) || { teamId: targetTeamId, roster: [] };
      }

      const teamMeta = teams.find((t) => t.id === targetTeamId);
      const nextRoster = sanitizeRosterForTeam(bundle?.roster || [], targetTeamId, { stampTeamId: true });
      const nextSettings = bundle?.teamSettings || {
        teamName: teamMeta?.teamName || 'Squad',
        season: teamMeta?.season || '2026',
        primaryColor: teamMeta?.primaryColor || '#ff6b35',
        secondaryColor: teamMeta?.secondaryColor || '#1e3a8a',
        liberoColor: teamMeta?.liberoColor || '#8b5cf6'
      };
      const nextRot = bundle?.matchState?.rotation || 1;
      const nextPhase = bundle?.matchState?.phase || 'receive';
      const nextStats = bundle?.matchStats || { ...INITIAL_MATCH_STATS };
      const nextSubHist = Array.isArray(bundle?.matchState?.subHistory) ? bundle.matchState.subHistory : [];

      let nextPlan;
      if (bundle?.matchState?.smart62Plan?.enabled) {
        const rec = reconcileSmart62PlanWithRoster(bundle.matchState.smart62Plan, nextRoster);
        nextPlan = rec?.updatedPlan || bundle.matchState.smart62Plan;
      } else {
        nextPlan = buildFull62RotationPlan(nextRoster, autoAssign62Roles(nextRoster, { serveState: nextPhase }));
      }

      const step = getSmart62RotationStep(nextPlan, nextRot, nextRoster);
      const nextLineup = step?.lineup || nextPlan.startingLineup;
      const nextExchanges = step?.liberoExchanges || {};
      const nextMatchState = {
        lineup: nextLineup,
        startingLineup: nextPlan.startingLineup,
        rotation: nextRot,
        phase: nextPhase,
        liberoExchanges: nextExchanges,
        liberoServingRotation: nextPlan.liberoServingRotation ?? null,
        subHistory: nextSubHist,
        maxSubs,
        enforcePositionLock: false,
        smart62Plan: nextPlan
      };

      // 3. Update active local storage + per-team cache atomically for target squad
      loadedTeamIdRef.current = targetTeamId;
      storageService.setActiveTeamId(targetTeamId);
      storageService.saveTeamSettings(nextSettings);
      storageService.saveRoster(nextRoster);
      storageService.saveMatchState(nextMatchState);
      storageService.saveMatchStats(nextStats);
      storageService.saveTeamBundleCache(targetTeamId, {
        ...bundle,
        teamId: targetTeamId,
        teamSettings: nextSettings,
        roster: nextRoster,
        matchState: nextMatchState,
        matchStats: nextStats,
        updatedAt: bundle?.updatedAt || new Date().toISOString()
      });

      // 4. Apply all React state updates together
      setActiveTeamId(targetTeamId);
      setTeamSettings(nextSettings);
      setRoster(nextRoster);
      setSmart62Plan(nextPlan);
      setRotation(nextRot);
      setPhase(nextPhase);
      setLineup(nextLineup);
      setLiberoExchanges(nextExchanges);
      setLiberoServingRotation(nextPlan.liberoServingRotation ?? null);
      setSubHistory(nextSubHist);
      setMatchStats(nextStats);
      setSubPopupData(null);
      flashToast('Squad Switched', `Loaded ${nextSettings.teamName} (${nextRoster.filter(isPlayerPlayable).length} active players)`);
    } finally {
      if (seq === switchSeqRef.current) {
        isSwitchingTeamRef.current = false;
      }
    }
  };

  const playableRoster = useMemo(() => roster.filter(isPlayerPlayable), [roster]);
  const unavailableRoster = useMemo(() => roster.filter((p) => !isPlayerPlayable(p)), [roster]);
  const currentStep = useMemo(() => getSmart62RotationStep(smart62Plan, rotation, roster), [smart62Plan, rotation, roster]);

  // Apply a rotation jump or clockwise advance with Smart 6-2 Auto-Subs + Sub Pop-Up Alert
  const applyRotation = useCallback(
    (targetRot, nextPhaseOverride = null, statsOverride = null) => {
      const effectivePhase = nextPhaseOverride || phase;
      const effectiveStats = statsOverride || matchStats;

      // Ensure we always have a valid 6-2 plan even if storage had an empty/stale one
      let activePlan = smart62Plan;
      if (!activePlan?.enabled || !Array.isArray(activePlan.rotations) || activePlan.rotations.length !== 6) {
        activePlan = buildFull62RotationPlan(roster, autoAssign62Roles(roster, { serveState: effectivePhase }));
        setSmart62Plan(activePlan);
      }

      const transition = computeSmart62Transition({
        plan: activePlan,
        targetRotation: targetRot,
        currentLineup: lineup,
        roster,
        subHistory,
        maxSubs,
        matchStats: effectiveStats
      });

      if (transition) {
        const effectivePlan = transition.repairedPlan || activePlan;
        if (transition.repairedPlan) {
          setSmart62Plan(transition.repairedPlan);
        }

        const nextSubHist =
          effectivePlan?.config?.autoExecute && transition.newHistoryEntries.length > 0
            ? [...transition.newHistoryEntries, ...subHistory]
            : subHistory;

        setLineup(transition.nextLineup);
        setRotation(targetRot);
        setPhase(effectivePhase);
        setLiberoExchanges(transition.nextLiberoExchanges);
        if (transition.nextLiberoServingRotation !== undefined) {
          setLiberoServingRotation(transition.nextLiberoServingRotation);
        }
        setSubHistory(nextSubHist);
        if (statsOverride) setMatchStats(statsOverride);

        // Pop up loud, clear Sideline Sub Alert whenever subs or Libero exchanges happen!
        const subsToAnnounce = transition.appliedSubs.length > 0
          ? transition.appliedSubs
          : (transition.step?.subs || []);

        if (subsToAnnounce.length > 0) {
          if (subPopupsEnabled) {
            setSubPopupData({
              rotation: targetRot,
              phase: effectivePhase,
              headline: transition.step?.headline || `Rotation ${targetRot} Substitutions`,
              subs: subsToAnnounce,
              serverPlayer: transition.step?.serverPlayer || null,
              activeSetterPlayer: transition.step?.activeSetterPlayer || null
            });
          }
          flashToast(
            `R${targetRot} Sub Alert`,
            subsToAnnounce.map((s) => s.writtenLine).join(' • ')
          );
        }

        persistState({
          smart62Plan: effectivePlan,
          lineup: transition.nextLineup,
          rotation: targetRot,
          phase: effectivePhase,
          liberoExchanges: transition.nextLiberoExchanges,
          liberoServingRotation: transition.nextLiberoServingRotation ?? liberoServingRotation,
          subHistory: nextSubHist,
          matchStats: effectiveStats
        });
      } else {
        // Fallback: never let Rotate silently fail!
        const nextLineup = rotateLineupClockwise(lineup);
        setLineup(nextLineup);
        setRotation(targetRot);
        setPhase(effectivePhase);
        if (statsOverride) setMatchStats(statsOverride);
        persistState({
          lineup: nextLineup,
          rotation: targetRot,
          phase: effectivePhase,
          matchStats: effectiveStats
        });
      }
    },
    [smart62Plan, lineup, roster, subHistory, maxSubs, phase, matchStats, liberoServingRotation, subPopupsEnabled, persistState, flashToast]
  );

  // Direct clockwise rotation (always rotates forward 1 step!)
  const handleRotateNext = () => {
    const nextRot = rotation === 6 ? 1 : rotation + 1;
    applyRotation(nextRot, phase);
  };

  // Fast-pace Scoring with Full Rally Stat Tracking (matches main page pointHistory format!)
  const handlePointUs = () => {
    setQuickPointTeam('us');
  };

  const handlePointOpp = () => {
    setQuickPointTeam('opponent');
  };

  const handleConfirmQuickPoint = (pointDetails = {}) => {
    const isUs = pointDetails.pointWonBy === 'us' || quickPointTeam === 'us';
    const newPoint = {
      id: `pt-${Date.now()}`,
      timestamp: new Date().toISOString(),
      pointWonBy: isUs ? 'us' : 'opponent',
      rotation,
      phase,
      setNumber: matchStats?.setNumber || 1,
      lineup: { ...lineup },
      onCourtPlayerIds: Object.values(lineup || {}).filter(Boolean),
      ...pointDetails
    };

    const nextStats = {
      ...matchStats,
      ourScore: isUs ? (matchStats?.ourScore || 0) + 1 : (matchStats?.ourScore || 0),
      opponentScore: !isUs ? (matchStats?.opponentScore || 0) + 1 : (matchStats?.opponentScore || 0),
      pointHistory: [...(matchStats?.pointHistory || []), newPoint]
    };

    if (isUs) {
      if (phase === 'receive') {
        const nextRot = rotation === 6 ? 1 : rotation + 1;
        applyRotation(nextRot, 'serve', nextStats);
      } else {
        setMatchStats(nextStats);
        persistState({ matchStats: nextStats });
      }
    } else {
      const nextPhase = phase === 'serve' ? 'receive' : phase;
      setMatchStats(nextStats);
      setPhase(nextPhase);
      persistState({ matchStats: nextStats, phase: nextPhase });
    }
  };

  const handleUndoLastPoint = () => {
    const hist = Array.isArray(matchStats?.pointHistory) ? matchStats.pointHistory : [];
    if (hist.length === 0) return;
    const last = hist[hist.length - 1];
    const nextHist = hist.slice(0, -1);
    const nextStats = {
      ...matchStats,
      ourScore: last.pointWonBy === 'us' ? Math.max(0, (matchStats?.ourScore || 0) - 1) : (matchStats?.ourScore || 0),
      opponentScore: last.pointWonBy === 'opponent' ? Math.max(0, (matchStats?.opponentScore || 0) - 1) : (matchStats?.opponentScore || 0),
      pointHistory: nextHist
    };
    setMatchStats(nextStats);
    persistState({ matchStats: nextStats });
    flashToast('Point Undone', `Removed last ${last.pointWonBy === 'us' ? 'US' : 'OPP'} rally from stats.`);
  };

  // Compute Live Match Stats from pointHistory (100% compatible with main Stats tab)
  const simpleStatsSummary = useMemo(() => {
    const pts = Array.isArray(matchStats?.pointHistory) ? matchStats.pointHistory : [];
    let kills = 0;
    let aces = 0;
    let blocks = 0;
    let oppErrors = 0;
    let ourErrors = 0;
    let oppKills = 0;
    const playerMap = new Map();

    const ensurePlayer = (id, name, number) => {
      if (!id) return null;
      if (!playerMap.has(id)) {
        const live = roster.find((p) => p.id === id);
        playerMap.set(id, {
          id,
          name: live?.name || name || 'Player',
          number: live?.number ?? number ?? '?',
          kills: 0,
          aces: 0,
          blocks: 0,
          errors: 0
        });
      }
      return playerMap.get(id);
    };

    pts.forEach((pt) => {
      if (pt.pointWonBy === 'us') {
        const t = (pt.earnedType || '').toLowerCase();
        if (t === 'kill' || t === 'tip' || t === 'setter_dump') kills++;
        else if (t === 'ace') aces++;
        else if (t === 'block') blocks++;
        else if (t.includes('error') || t === 'opponent_error') oppErrors++;

        const rec = ensurePlayer(pt.earnedPlayerId, pt.earnedPlayerName, pt.earnedPlayerNumber);
        if (rec) {
          if (t === 'kill' || t === 'tip' || t === 'setter_dump') rec.kills++;
          else if (t === 'ace') rec.aces++;
          else if (t === 'block') rec.blocks++;
        }
      } else {
        const errId = (pt.errorTypeId || '').toLowerCase();
        if (errId === 'opponent_kill' || errId === 'opponent_ace' || errId === 'opponent_block') {
          oppKills++;
        } else if (errId) {
          ourErrors++;
        }
        const rec = ensurePlayer(pt.errorPlayerId, pt.errorPlayerName, pt.errorPlayerNumber);
        if (rec && errId && !errId.startsWith('opponent_')) {
          rec.errors++;
        }
      }
    });

    const players = Array.from(playerMap.values()).sort(
      (a, b) => (b.kills + b.aces + b.blocks) - (a.kills + a.aces + a.blocks)
    );

    return {
      totalRallies: pts.length,
      kills,
      aces,
      blocks,
      oppErrors,
      ourErrors,
      oppKills,
      players,
      recent: [...pts].reverse().slice(0, 20)
    };
  }, [matchStats?.pointHistory, roster]);

  const handleSideOutButton = () => {
    if (phase === 'receive') {
      const nextRot = rotation === 6 ? 1 : rotation + 1;
      applyRotation(nextRot, 'serve');
    } else {
      setPhase('receive');
      persistState({ phase: 'receive' });
    }
  };

  // Rebuild Smart 6-2 Plan from config
  const updateSmart62Config = (updater) => {
    const prevCfg = smart62Plan?.config || autoAssign62Roles(roster, { serveState: phase });
    const nextCfg = typeof updater === 'function' ? updater(prevCfg) : updater;
    const nextPlan = buildFull62RotationPlan(roster, nextCfg);
    const step = getSmart62RotationStep(nextPlan, rotation, roster);
    const nextLineup = step?.lineup || nextPlan.startingLineup;
    const nextExchanges = step?.liberoExchanges || {};
    const nextPhase = nextCfg.serveState === 'serve' ? 'serve' : 'receive';

    setSmart62Plan(nextPlan);
    setLineup(nextLineup);
    setLiberoExchanges(nextExchanges);
    setLiberoServingRotation(nextPlan.liberoServingRotation ?? null);
    setPhase(nextPhase);
    persistState({
      smart62Plan: nextPlan,
      lineup: nextLineup,
      liberoExchanges: nextExchanges,
      liberoServingRotation: nextPlan.liberoServingRotation ?? null,
      phase: nextPhase
    });
  };

  const handleSmartAutoBuild = () => {
    const freshCfg = autoAssign62Roles(roster, {
      serveState: smart62Plan?.config?.serveState || phase,
      autoExecute: smart62Plan?.config?.autoExecute ?? true
    });
    const freshPlan = buildFull62RotationPlan(roster, freshCfg);
    const step = getSmart62RotationStep(freshPlan, 1, roster);

    setSmart62Plan(freshPlan);
    setRotation(1);
    setPhase(freshCfg.serveState);
    setLineup(step?.lineup || freshPlan.startingLineup);
    setLiberoExchanges(step?.liberoExchanges || {});
    setLiberoServingRotation(freshPlan.liberoServingRotation ?? null);
    setSubHistory([]);

    persistState({
      smart62Plan: freshPlan,
      rotation: 1,
      phase: freshCfg.serveState,
      lineup: step?.lineup || freshPlan.startingLineup,
      liberoExchanges: step?.liberoExchanges || {},
      liberoServingRotation: freshPlan.liberoServingRotation ?? null,
      subHistory: []
    });

    try {
      confetti({ particleCount: 45, spread: 60, origin: { y: 0.55 } });
    } catch {
      // ignore
    }
    flashToast(
      '6-2 Smart Lineup Built!',
      `Using ${playableRoster.length} Active players${unavailableRoster.length > 0 ? ` (${unavailableRoster.length} unavailable excluded)` : ''}.`
    );
  };

  // 1-Tap Player Status Update (Active / Injured / Inactive) -> IMMEDIATELY adjusts 6-2 lineup!
  const handleQuickStatusChange = (playerId, nextStatus) => {
    const nextRoster = roster.map((p) =>
      p.id === playerId
        ? { ...p, status: nextStatus, teamId: activeTeamId, updatedAt: new Date().toISOString() }
        : p
    );
    const targetPlayer = nextRoster.find((p) => p.id === playerId);

    // Reconcile Smart 6-2 Plan immediately if player became unavailable, or rebuild cleanly
    let nextPlan = smart62Plan;
    const rec = reconcileSmart62PlanWithRoster(smart62Plan, nextRoster);
    if (rec.changed && rec.updatedPlan) {
      nextPlan = rec.updatedPlan;
    } else if (nextStatus === 'Active') {
      // If we had empty slots or disabled optional subs due to earlier injury, rebuild cleanly if helpful
      const hasEmptySlot = Object.values(lineup || {}).some((id) => !id);
      if (hasEmptySlot) {
        nextPlan = buildFull62RotationPlan(nextRoster, autoAssign62Roles(nextRoster, { serveState: phase }));
      }
    }

    const step = getSmart62RotationStep(nextPlan, rotation, nextRoster);
    const nextLineup = step?.lineup || nextPlan.startingLineup;
    const nextExchanges = step?.liberoExchanges || {};

    setRoster(nextRoster);
    setSmart62Plan(nextPlan);
    setLineup(nextLineup);
    setLiberoExchanges(nextExchanges);
    setLiberoServingRotation(nextPlan.liberoServingRotation ?? null);

    persistState({
      roster: nextRoster,
      smart62Plan: nextPlan,
      lineup: nextLineup,
      liberoExchanges: nextExchanges,
      liberoServingRotation: nextPlan.liberoServingRotation ?? null
    });

    if (targetPlayer) {
      flashToast(
        nextStatus === 'Active' ? 'Player Activated' : '6-2 Lineup Auto-Adjusted',
        nextStatus === 'Active'
          ? `#${targetPlayer.number} ${targetPlayer.name} is now Active and eligible for 6-2 rotations.`
          : `Removed #${targetPlayer.number} ${targetPlayer.name} (${nextStatus}) from all 6-2 rotations and filled with Active players.`
      );
    }
  };

  const handleCopyWrittenSheet = () => {
    if (!smart62Plan?.rotations) return;
    const lines = [
      `${teamSettings?.teamName || 'Squad'} — 6-2 SMART AUTO-SUB SHEET`,
      `Active Players: ${playableRoster.length} | Excluded: ${unavailableRoster.length}`,
      ''
    ];
    smart62Plan.rotations.forEach((r) => {
      lines.push(`R${r.rotation} (Serve: ${formatPlayerTag(r.serverPlayer)} | Set: ${formatPlayerTag(r.activeSetterPlayer)}):`);
      if (r.subs.length === 0) lines.push('  • Hold court (no subs)');
      else r.subs.forEach((s) => lines.push(`  • [${s.isLiberoExchange ? 'FREE L' : s.badge}] ${s.writtenLine}`));
    });
    navigator.clipboard?.writeText(lines.join('\n')).then(() => {
      setCopiedSheet(true);
      setTimeout(() => setCopiedSheet(false), 2000);
    }).catch(() => {});
  };

  const cfg = smart62Plan?.config || {};
  const getPlayer = (id) => playableRoster.find((p) => p.id === id) || null;

  return (
    <div className="simple-app">
      {/* Sticky Tournament Header */}
      <header className="simple-header">
        <div className="simple-brand">
          <div className="simple-brand-badge">
            <VolleyballIcon size={20} color="#ffffff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 900, fontSize: '1rem', color: '#fff' }}>
                {teamSettings?.teamName || 'Sideline 6-2'}
              </span>
              <span
                style={{
                  fontSize: '0.64rem',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  padding: '2px 7px',
                  borderRadius: '999px',
                  background: 'rgba(245, 158, 11, 0.2)',
                  border: '1px solid rgba(245, 158, 11, 0.5)',
                  color: '#fcd34d'
                }}
              >
                Simple Mode
              </span>
            </div>
            <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
              {playableRoster.length} Active
              {unavailableRoster.length > 0 ? ` • ${unavailableRoster.length} Out/Injured` : ''} • 6-2 Auto-Sub Ready
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          {teams.length > 1 && (
            <select
              value={activeTeamId}
              onChange={(e) => handleSwitchSquad(e.target.value)}
              style={{
                background: '#1e293b',
                color: '#f8fafc',
                border: '1px solid rgba(255,255,255,0.14)',
                borderRadius: '9px',
                padding: '0.35rem 0.6rem',
                fontSize: '0.78rem',
                fontWeight: 800,
                cursor: 'pointer'
              }}
              title="Switch Squad"
            >
              {teams.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.teamName}
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            onClick={onNavigateFullApp}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.32rem',
              padding: '0.38rem 0.7rem',
              borderRadius: '9px',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              background: 'rgba(30, 41, 59, 0.85)',
              color: '#cbd5e1',
              fontSize: '0.76rem',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            <span>Full App</span>
            <ExternalLink size={13} />
          </button>
        </div>
      </header>

      <main className="simple-main">
        {/* Live Toast */}
        {toast && (
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.22), rgba(15, 23, 42, 0.96))',
              border: '1.5px solid #10b981',
              borderRadius: '12px',
              padding: '0.65rem 0.9rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.55rem',
              color: '#ecfdf5',
              fontSize: '0.8rem'
            }}
          >
            <CheckCircle2 size={18} color="#34d399" style={{ flexShrink: 0 }} />
            <div>
              <strong>{toast.title}:</strong> {toast.message}
            </div>
          </div>
        )}

        {/* 3 Clean Tournament Tabs */}
        <nav className="simple-nav-tabs">
          <button
            type="button"
            className={`simple-nav-tab ${activeView === 'court' ? 'active' : ''}`}
            onClick={() => setActiveView('court')}
          >
            <Zap size={16} />
            <span>Court & Movement</span>
          </button>
          <button
            type="button"
            className={`simple-nav-tab ${activeView === 'lineup' ? 'active' : ''}`}
            onClick={() => setActiveView('lineup')}
          >
            <ArrowLeftRight size={16} />
            <span>6-2 Smart Lineup</span>
          </button>
          <button
            type="button"
            className={`simple-nav-tab ${activeView === 'roster' ? 'active' : ''}`}
            onClick={() => setActiveView('roster')}
          >
            <Users size={16} />
            <span>
              Roster ({playableRoster.length}/{roster.length})
            </span>
          </button>
          <button
            type="button"
            className={`simple-nav-tab ${activeView === 'stats' ? 'active' : ''}`}
            onClick={() => setActiveView('stats')}
          >
            <BarChart3 size={16} />
            <span>
              Stats ({simpleStatsSummary.totalRallies})
            </span>
          </button>
        </nav>

        {/* ============================================================
            TAB 1: LIVE ANIMATED COURT & FAST-PACE ROTATIONS
            ============================================================ */}
        {activeView === 'court' && (
          <>
            {/* Compact Scoreboard + Rotation Command Strip */}
            <div className="simple-command-card">
              {/* Mini Scoreboard + Undo */}
              <div className="simple-score-box">
                <button type="button" className="simple-score-btn us" onClick={handlePointUs} title="Log point for our team (with stat)">
                  +1 US
                </button>
                <div style={{ fontSize: '1.15rem', fontWeight: 900, padding: '0 0.4rem', letterSpacing: '0.03em' }}>
                  <span style={{ color: '#34d399' }}>{matchStats?.ourScore || 0}</span>
                  <span style={{ color: '#64748b', margin: '0 0.3rem' }}>–</span>
                  <span style={{ color: '#fca5a5' }}>{matchStats?.opponentScore || 0}</span>
                </div>
                <button type="button" className="simple-score-btn opp" onClick={handlePointOpp} title="Log point for opponent (with error/stat)">
                  +1 OPP
                </button>
                {simpleStatsSummary.totalRallies > 0 && (
                  <button
                    type="button"
                    onClick={handleUndoLastPoint}
                    style={{
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.14)',
                      borderRadius: '8px',
                      padding: '0.38rem 0.48rem',
                      color: '#cbd5e1',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center'
                    }}
                    title="Undo last recorded point"
                  >
                    <Undo2 size={14} />
                  </button>
                )}
              </div>

              {/* R1–R6 Quick Pills + Direct Rotate Button */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', flexWrap: 'wrap' }}>
                {[1, 2, 3, 4, 5, 6].map((rNum) => (
                  <button
                    key={rNum}
                    type="button"
                    onClick={() => applyRotation(rNum)}
                    style={{
                      padding: '0.4rem 0.65rem',
                      borderRadius: '9px',
                      border: rotation === rNum ? '2px solid #f59e0b' : '1px solid rgba(255,255,255,0.12)',
                      background: rotation === rNum ? 'rgba(245, 158, 11, 0.26)' : 'rgba(30, 41, 59, 0.75)',
                      color: rotation === rNum ? '#fcd34d' : '#cbd5e1',
                      fontWeight: 900,
                      fontSize: '0.84rem',
                      cursor: 'pointer'
                    }}
                  >
                    R{rNum}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleRotateNext}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    padding: '0.4rem 0.65rem',
                    borderRadius: '9px',
                    border: '1px solid rgba(245, 158, 11, 0.55)',
                    background: 'rgba(245, 158, 11, 0.16)',
                    color: '#fcd34d',
                    fontWeight: 900,
                    fontSize: '0.8rem',
                    cursor: 'pointer'
                  }}
                  title="Rotate Clockwise to Next Rotation"
                >
                  <RotateCw size={14} />
                  <span>Next</span>
                </button>
              </div>

              {/* Serve / Receive Toggle + Side-Out Rotate */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', background: 'rgba(2,6,23,0.75)', borderRadius: '10px', padding: '2px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <button
                    type="button"
                    onClick={() => {
                      setPhase('serve');
                      persistState({ phase: 'serve' });
                    }}
                    style={{
                      border: 'none',
                      borderRadius: '8px',
                      padding: '0.36rem 0.65rem',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      background: phase === 'serve' ? '#3b82f6' : 'transparent',
                      color: phase === 'serve' ? '#fff' : '#94a3b8',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <VolleyballIcon size={13} /> Serve
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPhase('receive');
                      persistState({ phase: 'receive' });
                    }}
                    style={{
                      border: 'none',
                      borderRadius: '8px',
                      padding: '0.36rem 0.65rem',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      background: phase === 'receive' ? '#10b981' : 'transparent',
                      color: phase === 'receive' ? '#fff' : '#94a3b8',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <Shield size={13} /> Receive
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleSideOutButton}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: '0.45rem 0.85rem',
                    borderRadius: '10px',
                    border: 'none',
                    background:
                      phase === 'receive'
                        ? 'linear-gradient(135deg, #10b981, #059669)'
                        : 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                    color: '#fff',
                    fontWeight: 900,
                    fontSize: '0.82rem',
                    cursor: 'pointer'
                  }}
                >
                  <RotateCw size={14} />
                  <span>{phase === 'receive' ? 'Side-Out & Rotate' : 'Switch to Receive'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSubPopupsEnabled((v) => !v)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.28rem',
                    padding: '0.42rem 0.62rem',
                    borderRadius: '9px',
                    border: `1px solid ${subPopupsEnabled ? '#f59e0b' : 'rgba(255,255,255,0.14)'}`,
                    background: subPopupsEnabled ? 'rgba(245, 158, 11, 0.2)' : 'rgba(30, 41, 59, 0.8)',
                    color: subPopupsEnabled ? '#fcd34d' : '#94a3b8',
                    fontWeight: 800,
                    fontSize: '0.74rem',
                    cursor: 'pointer'
                  }}
                  title="Toggle loud Sideline Sub Pop-Up Alerts on rotation"
                >
                  <Bell size={13} />
                  <span>Sub Pop-Up: {subPopupsEnabled ? 'ON' : 'OFF'}</span>
                </button>
              </div>
            </div>

            {/* Live Written + Visual 6-2 Auto-Sub Strip */}
            <Smart62LiveBar
              smart62Plan={smart62Plan}
              rotation={rotation}
              lineup={lineup}
              roster={roster}
              onApplyPendingSubs={(rNum) => applyRotation(rNum)}
              onToggleAutoExecute={() =>
                updateSmart62Config((prev) => ({ ...prev, autoExecute: !prev.autoExecute }))
              }
              onOpenSetupModal={() => setActiveView('lineup')}
              onSelectRotation={(rNum) => applyRotation(rNum)}
            />

            {/* Enhanced Animated 6-2 Movement Court */}
            <SimpleAnimatedCourt
              rotation={rotation}
              phase={phase}
              lineup={lineup}
              roster={roster}
              zoneChanges={currentStep?.zoneChanges || {}}
            />
          </>
        )}

        {/* ============================================================
            TAB 2: SMART 6-2 LINEUP BUILDER & R1–R6 AUTO-SUB SHEET
            ============================================================ */}
        {activeView === 'lineup' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {/* Top Action Bar */}
            <div className="simple-command-card">
              <div>
                <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 900, color: '#fff', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Sparkles size={18} color="#f59e0b" />
                  <span>Smart 6-2 Lineup Builder</span>
                </h2>
                <p style={{ margin: '0.15rem 0 0', fontSize: '0.76rem', color: '#94a3b8' }}>
                  Automatically builds all 6 rotations using Active players only (excludes Injured & Inactive).
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={handleSmartAutoBuild}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.52rem 0.95rem',
                    borderRadius: '11px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #f59e0b, #ea580c)',
                    color: '#fff',
                    fontWeight: 900,
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(245, 158, 11, 0.35)'
                  }}
                >
                  <RefreshCw size={15} />
                  <span>Smart Create 6-2 Lineup</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyWrittenSheet}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.32rem',
                    padding: '0.48rem 0.75rem',
                    borderRadius: '10px',
                    border: '1px solid rgba(255,255,255,0.14)',
                    background: 'rgba(30,41,59,0.85)',
                    color: '#e2e8f0',
                    fontWeight: 800,
                    fontSize: '0.78rem',
                    cursor: 'pointer'
                  }}
                >
                  {copiedSheet ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
                  <span>{copiedSheet ? 'Copied!' : 'Copy Sub Sheet'}</span>
                </button>
              </div>
            </div>

            {/* Excluded Injured / Non-Active Notice */}
            {unavailableRoster.length > 0 && (
              <div
                style={{
                  background: 'rgba(239, 68, 68, 0.14)',
                  border: '1px solid rgba(239, 68, 68, 0.4)',
                  borderRadius: '12px',
                  padding: '0.6rem 0.85rem',
                  fontSize: '0.78rem',
                  color: '#fecaca',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  flexWrap: 'wrap'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <AlertTriangle size={15} color="#f87171" />
                  <strong>Excluded ({unavailableRoster.length} Unavailable):</strong>{' '}
                  {unavailableRoster.map((p) => `#${p.number} ${p.name} (${p.status || 'Not Active'})`).join(', ')}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveView('roster')}
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    border: 'none',
                    borderRadius: '7px',
                    padding: '0.25rem 0.55rem',
                    color: '#fecaca',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  Edit Roster Status
                </button>
              </div>
            )}

            {/* Quick 6-2 Switches + Role Editor */}
            <div className="simple-command-card" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => updateSmart62Config((prev) => ({ ...prev, serveState: prev.serveState === 'serve' ? 'receive' : 'serve' }))}
                    style={{
                      padding: '0.38rem 0.7rem',
                      borderRadius: '999px',
                      border: '1px solid #38bdf8',
                      background: 'rgba(56, 189, 248, 0.16)',
                      color: '#7dd3fc',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    Toss: {cfg.serveState === 'serve' ? 'Serve 1st' : 'Receive 1st'}
                  </button>

                  <button
                    type="button"
                    onClick={() => updateSmart62Config((prev) => ({ ...prev, useDoubleSub: !prev.useDoubleSub }))}
                    style={{
                      padding: '0.38rem 0.7rem',
                      borderRadius: '999px',
                      border: `1px solid ${cfg.useDoubleSub ? '#10b981' : 'rgba(255,255,255,0.15)'}`,
                      background: cfg.useDoubleSub ? 'rgba(16, 185, 129, 0.2)' : 'rgba(15,23,42,0.6)',
                      color: cfg.useDoubleSub ? '#6ee7b7' : '#94a3b8',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    {cfg.useDoubleSub ? '✓' : '+'} S ↔ RS Double Sub
                  </button>

                  <button
                    type="button"
                    onClick={() => updateSmart62Config((prev) => ({ ...prev, useLibero: !prev.useLibero }))}
                    style={{
                      padding: '0.38rem 0.7rem',
                      borderRadius: '999px',
                      border: `1px solid ${cfg.useLibero ? '#a855f7' : 'rgba(255,255,255,0.15)'}`,
                      background: cfg.useLibero ? 'rgba(168, 85, 247, 0.2)' : 'rgba(15,23,42,0.6)',
                      color: cfg.useLibero ? '#e9d5ff' : '#94a3b8',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    {cfg.useLibero ? '✓' : '+'} Libero Auto
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      updateSmart62Config((prev) => ({
                        ...prev,
                        useDSSub: !prev.useDSSub,
                        dsTarget: !prev.useDSSub ? (prev.dsTarget === 'none' ? 'oh1' : prev.dsTarget) : 'none'
                      }))
                    }
                    style={{
                      padding: '0.38rem 0.7rem',
                      borderRadius: '999px',
                      border: `1px solid ${cfg.useDSSub ? '#38bdf8' : 'rgba(255,255,255,0.15)'}`,
                      background: cfg.useDSSub ? 'rgba(56, 189, 248, 0.2)' : 'rgba(15,23,42,0.6)',
                      color: cfg.useDSSub ? '#7dd3fc' : '#94a3b8',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    {cfg.useDSSub ? '✓' : '+'} DS Back-Row
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowRoleEditor((v) => !v)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.36rem 0.68rem',
                    borderRadius: '9px',
                    border: '1px solid rgba(255,255,255,0.14)',
                    background: 'rgba(30,41,59,0.85)',
                    color: '#fcd34d',
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  <SlidersHorizontal size={13} />
                  <span>{showRoleEditor ? 'Hide Role Picker' : 'Customize Players'}</span>
                </button>
              </div>

              {showRoleEditor && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.55rem', paddingTop: '0.65rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                  {[
                    { key: 's1', label: 'Setter 1 (Starts Z1)' },
                    { key: 's2', label: 'Setter 2 (Opposite S1)' },
                    { key: 'rsForS2', label: 'Right Side 1 (Subs for S2)', disabled: !cfg.useDoubleSub },
                    { key: 'rsForS1', label: 'Right Side 2 (Subs for S1)', disabled: !cfg.useDoubleSub },
                    { key: 'oh1', label: 'Outside Hitter 1' },
                    { key: 'oh2', label: 'Outside Hitter 2' },
                    { key: 'mb1', label: 'Middle Blocker 1' },
                    { key: 'mb2', label: 'Middle Blocker 2' },
                    { key: 'libero', label: 'Libero (Back Row)', disabled: !cfg.useLibero },
                    { key: 'ds', label: 'Defensive Specialist (DS)', disabled: !cfg.useDSSub }
                  ].map((rf) => (
                    <div key={rf.key} style={{ opacity: rf.disabled ? 0.4 : 1 }}>
                      <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.2rem' }}>
                        {rf.label}
                      </label>
                      <select
                        disabled={rf.disabled}
                        value={cfg.roles?.[rf.key] || ''}
                        onChange={(e) =>
                          updateSmart62Config((prev) => ({
                            ...prev,
                            roles: { ...prev.roles, [rf.key]: e.target.value || null }
                          }))
                        }
                        style={{
                          width: '100%',
                          background: '#0f172a',
                          color: '#f8fafc',
                          padding: '0.4rem 0.5rem',
                          borderRadius: '8px',
                          fontSize: '0.76rem',
                          border: '1px solid rgba(255,255,255,0.14)'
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
                </div>
              )}
            </div>

            {/* Full R1–R6 Visual + Written Auto-Sub Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
              {(smart62Plan?.rotations || []).map((rotStep) => {
                const isCurr = rotStep.rotation === rotation;
                return (
                  <div
                    key={rotStep.rotation}
                    onClick={() => {
                      applyRotation(rotStep.rotation);
                      setActiveView('court');
                    }}
                    style={{
                      background: isCurr ? 'rgba(245, 158, 11, 0.12)' : 'rgba(15, 23, 42, 0.88)',
                      border: isCurr ? '2px solid #f59e0b' : '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '14px',
                      padding: '0.75rem',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.55rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span
                        style={{
                          background: isCurr ? '#f59e0b' : 'rgba(255,255,255,0.1)',
                          color: isCurr ? '#0f172a' : '#fff',
                          fontWeight: 900,
                          fontSize: '0.84rem',
                          padding: '2px 8px',
                          borderRadius: '7px'
                        }}
                      >
                        R{rotStep.rotation} {isCurr ? '• ACTIVE' : ''}
                      </span>
                      <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#7dd3fc' }}>
                        Tap to animate →
                      </span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.3rem' }}>
                      {MINI_COURT_ZONES.map((z) => {
                        const p = getPlayer(rotStep.lineup[z.key]);
                        const ch = rotStep.zoneChanges?.[z.key];
                        return (
                          <div
                            key={z.key}
                            style={{
                              padding: '0.3rem 0.2rem',
                              borderRadius: '8px',
                              textAlign: 'center',
                              background: ch
                                ? (ch.isLiberoExchange ? 'rgba(168,85,247,0.22)' : 'rgba(16,185,129,0.22)')
                                : (z.isFront ? 'rgba(56,189,248,0.08)' : 'rgba(255,255,255,0.03)'),
                              border: ch
                                ? `1px solid ${ch.isLiberoExchange ? '#a855f7' : '#10b981'}`
                                : '1px solid rgba(255,255,255,0.07)'
                            }}
                          >
                            <div style={{ fontSize: '0.58rem', color: '#94a3b8', fontWeight: 800 }}>Z{z.num}</div>
                            <div style={{ fontSize: '0.85rem', fontWeight: 900, color: '#fff' }}>
                              {p ? `#${p.number}` : '--'}
                            </div>
                            <div style={{ fontSize: '0.64rem', color: '#cbd5e1', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {p ? p.name.split(' ')[0] : 'Empty'}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div style={{ fontSize: '0.74rem', color: '#e2e8f0', lineHeight: 1.4 }}>
                      {rotStep.subs.length === 0 ? (
                        <span style={{ color: '#64748b' }}>Hold court — no subs</span>
                      ) : (
                        rotStep.subs.map((s) => (
                          <div key={s.id} style={{ color: s.isLiberoExchange ? '#e9d5ff' : '#6ee7b7', fontWeight: 800 }}>
                            • {s.writtenLine}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 3: 1-TAP TOURNAMENT ROSTER STATUS (AUTO-ADJUSTS 6-2!)
            ============================================================ */}
        {activeView === 'roster' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div className="simple-command-card">
              <div>
                <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 900, color: '#fff' }}>
                  Tournament Roster Status
                </h2>
                <p style={{ margin: '0.15rem 0 0', fontSize: '0.76rem', color: '#94a3b8' }}>
                  Tap <strong>Injured</strong> or <strong>Inactive</strong> on any player to instantly remove them and re-balance all 6-2 rotations.
                </p>
              </div>
              <span style={{ fontSize: '0.82rem', fontWeight: 900, color: '#34d399' }}>
                {playableRoster.length} Active / {roster.length} Total
              </span>
            </div>

            <div className="simple-roster-grid">
              {roster.map((p) => {
                const playable = isPlayerPlayable(p);
                const status = p.status || 'Active';
                return (
                  <div key={p.id} className={`simple-roster-card ${!playable ? 'unavailable' : ''}`}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                        <div
                          style={{
                            width: 38,
                            height: 38,
                            borderRadius: '10px',
                            background: !playable
                              ? 'rgba(239, 68, 68, 0.25)'
                              : (p.position === 'Libero' || p.isLibero ? '#7c3aed' : '#1e3a8a'),
                            border: `1.5px solid ${!playable ? '#ef4444' : 'rgba(255,255,255,0.2)'}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 900,
                            fontSize: '0.92rem',
                            color: '#fff'
                          }}
                        >
                          #{p.number}
                        </div>
                        <div>
                          <div style={{ fontWeight: 900, fontSize: '0.9rem', color: playable ? '#fff' : '#fecaca' }}>
                            {p.name}
                          </div>
                          <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                            {p.position}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 1-Tap Status Buttons */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.35rem' }}>
                      {['Active', 'Injured', 'Inactive'].map((st) => {
                        const isSelected = status.toLowerCase() === st.toLowerCase();
                        const activeColors =
                          st === 'Active'
                            ? { bg: 'rgba(16, 185, 129, 0.26)', border: '#10b981', text: '#6ee7b7' }
                            : st === 'Injured'
                            ? { bg: 'rgba(239, 68, 68, 0.28)', border: '#ef4444', text: '#fca5a5' }
                            : { bg: 'rgba(245, 158, 11, 0.24)', border: '#f59e0b', text: '#fcd34d' };
                        return (
                          <button
                            key={st}
                            type="button"
                            onClick={() => handleQuickStatusChange(p.id, st)}
                            style={{
                              padding: '0.4rem 0.25rem',
                              borderRadius: '8px',
                              border: `1.5px solid ${isSelected ? activeColors.border : 'rgba(255,255,255,0.1)'}`,
                              background: isSelected ? activeColors.bg : 'rgba(2, 6, 23, 0.5)',
                              color: isSelected ? activeColors.text : '#94a3b8',
                              fontWeight: 900,
                              fontSize: '0.74rem',
                              cursor: 'pointer'
                            }}
                          >
                            {st}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 4: LIVE MATCH STATS & RALLY LOG (SYNCED WITH MAIN PAGE)
            ============================================================ */}
        {activeView === 'stats' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div className="simple-command-card">
              <div>
                <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 900, color: '#fff', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Trophy size={18} color="#f59e0b" />
                  <span>Live Match Stats (Set {matchStats?.setNumber || 1})</span>
                </h2>
                <p style={{ margin: '0.15rem 0 0', fontSize: '0.76rem', color: '#94a3b8' }}>
                  US {matchStats?.ourScore || 0} – {matchStats?.opponentScore || 0} OPP • {simpleStatsSummary.totalRallies} rallies tracked (shared with Full App Stats)
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                <button type="button" className="simple-score-btn us" onClick={handlePointUs}>
                  +1 US
                </button>
                <button type="button" className="simple-score-btn opp" onClick={handlePointOpp}>
                  +1 OPP
                </button>
                {simpleStatsSummary.totalRallies > 0 && (
                  <button
                    type="button"
                    onClick={handleUndoLastPoint}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      padding: '0.42rem 0.7rem',
                      borderRadius: '9px',
                      border: '1px solid rgba(255,255,255,0.14)',
                      background: 'rgba(30,41,59,0.85)',
                      color: '#cbd5e1',
                      fontWeight: 800,
                      fontSize: '0.78rem',
                      cursor: 'pointer'
                    }}
                  >
                    <Undo2 size={14} /> Undo Last
                  </button>
                )}
              </div>
            </div>

            {/* Team Stat Totals */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: '0.55rem' }}>
              {[
                { label: 'Kills', value: simpleStatsSummary.kills, color: '#34d399', bg: 'rgba(16, 185, 129, 0.14)' },
                { label: 'Aces', value: simpleStatsSummary.aces, color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.14)' },
                { label: 'Blocks', value: simpleStatsSummary.blocks, color: '#c084fc', bg: 'rgba(168, 85, 247, 0.14)' },
                { label: 'Opp Errors', value: simpleStatsSummary.oppErrors, color: '#fcd34d', bg: 'rgba(245, 158, 11, 0.14)' },
                { label: 'Our Errors', value: simpleStatsSummary.ourErrors, color: '#fca5a5', bg: 'rgba(239, 68, 68, 0.14)' }
              ].map((s) => (
                <div
                  key={s.label}
                  style={{
                    background: s.bg,
                    border: `1px solid ${s.color}44`,
                    borderRadius: '13px',
                    padding: '0.75rem',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '1.6rem', fontWeight: 900, color: s.color, lineHeight: 1.1 }}>{s.value}</div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#e2e8f0', marginTop: '0.2rem', textTransform: 'uppercase' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Player Stat Breakdown */}
            <div className="simple-command-card" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
              <div style={{ fontSize: '0.86rem', fontWeight: 900, color: '#f8fafc', marginBottom: '0.35rem' }}>
                Player Breakdown
              </div>
              {simpleStatsSummary.players.length === 0 ? (
                <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                  Tap <strong>+1 US</strong> or <strong>+1 OPP</strong> to log kills, aces, blocks, and errors by player.
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.5rem' }}>
                  {simpleStatsSummary.players.map((pl) => (
                    <div
                      key={pl.id}
                      style={{
                        background: 'rgba(2, 6, 23, 0.55)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '11px',
                        padding: '0.55rem 0.7rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem'
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 900, fontSize: '0.86rem', color: '#fff' }}>
                          #{pl.number} {pl.name}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.12rem' }}>
                          <span style={{ color: '#34d399', fontWeight: 800 }}>{pl.kills}K</span> •{' '}
                          <span style={{ color: '#38bdf8', fontWeight: 800 }}>{pl.aces}A</span> •{' '}
                          <span style={{ color: '#c084fc', fontWeight: 800 }}>{pl.blocks}B</span> •{' '}
                          <span style={{ color: '#fca5a5', fontWeight: 800 }}>{pl.errors}E</span>
                        </div>
                      </div>
                      <span
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 900,
                          color: '#fcd34d',
                          background: 'rgba(245,158,11,0.16)',
                          padding: '2px 8px',
                          borderRadius: '999px'
                        }}
                      >
                        +{pl.kills + pl.aces + pl.blocks} pts
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Rally Feed */}
            <div className="simple-command-card" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
              <div style={{ fontSize: '0.86rem', fontWeight: 900, color: '#f8fafc', marginBottom: '0.35rem' }}>
                Recent Rallies
              </div>
              {simpleStatsSummary.recent.length === 0 ? (
                <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>No rallies recorded yet this match.</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.38rem' }}>
                  {simpleStatsSummary.recent.map((pt) => {
                    const isUs = pt.pointWonBy === 'us';
                    const label = isUs
                      ? `${pt.earnedTypeName || pt.earnedType || 'Point Won'}${pt.earnedPlayerName ? ` — #${pt.earnedPlayerNumber ?? ''} ${pt.earnedPlayerName}` : ''}`
                      : `${pt.errorTypeName || pt.errorTypeId || 'Opponent Point'}${pt.errorPlayerName ? ` — #${pt.errorPlayerNumber ?? ''} ${pt.errorPlayerName}` : ''}`;
                    return (
                      <div
                        key={pt.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          padding: '0.45rem 0.65rem',
                          borderRadius: '9px',
                          background: isUs ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                          border: `1px solid ${isUs ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
                          fontSize: '0.78rem'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                          <span
                            style={{
                              fontSize: '0.65rem',
                              fontWeight: 900,
                              padding: '2px 7px',
                              borderRadius: '999px',
                              background: isUs ? '#059669' : '#dc2626',
                              color: '#fff'
                            }}
                          >
                            {isUs ? 'US +1' : 'OPP +1'}
                          </span>
                          <span style={{ color: '#f8fafc', fontWeight: 700 }}>{label}</span>
                        </div>
                        <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, flexShrink: 0 }}>
                          R{pt.rotation || 1} • {pt.phase === 'serve' ? 'Serve' : 'Recv'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Quick Point Stat Tracker Modal (exact same stat recording as main page) */}
      <QuickPointModal
        isOpen={Boolean(quickPointTeam)}
        onClose={() => setQuickPointTeam(null)}
        scoringTeam={quickPointTeam || 'us'}
        onConfirmPoint={handleConfirmQuickPoint}
        lineup={lineup}
        roster={roster}
        rotation={rotation}
        phase={phase}
        currentScore={{
          ourScore: matchStats?.ourScore || 0,
          opponentScore: matchStats?.opponentScore || 0,
          setNumber: matchStats?.setNumber || 1
        }}
      />

      {/* ============================================================
          SIDELINE SUB CALL-OUT POP-UP MODAL (WHO IN, WHO OUT, WHAT THEY DO)
          ============================================================ */}
      {subPopupData && (
        <div
          onClick={() => setSubPopupData(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1400,
            background: 'rgba(2, 6, 23, 0.84)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '560px',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: '#0b1120',
              border: '2px solid #f59e0b',
              borderRadius: '20px',
              boxShadow: '0 24px 60px rgba(245, 158, 11, 0.35)',
              overflow: 'hidden',
              color: '#f8fafc'
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.28), rgba(15, 23, 42, 0.96))',
                borderBottom: '1px solid rgba(245, 158, 11, 0.35)',
                padding: '1rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #f59e0b, #ea580c)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 14px rgba(245, 158, 11, 0.45)',
                    flexShrink: 0
                  }}
                >
                  <ArrowLeftRight size={22} color="#fff" />
                </div>
                <div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#fef3c7' }}>
                    ROTATION R{subPopupData.rotation} — SUB ALERT!
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#fcd34d', fontWeight: 700 }}>
                    {subPopupData.headline} • Send {subPopupData.subs.length === 1 ? 'this player' : `these ${subPopupData.subs.length} players`} in now
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSubPopupData(null)}
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: 'none',
                  borderRadius: '9px',
                  padding: '0.45rem',
                  color: '#cbd5e1',
                  cursor: 'pointer'
                }}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            {/* Sub Cards List */}
            <div style={{ padding: '1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {subPopupData.subs.map((sub) => {
                const isLib = Boolean(sub.isLiberoExchange);
                const roleInstruction =
                  sub.whatTheyAreDoing ||
                  sub.reason ||
                  `Enters Zone ${sub.zoneNum} to play ${sub.incomingPlayer?.position || 'assigned role'}.`;

                return (
                  <div
                    key={sub.id}
                    style={{
                      background: isLib
                        ? 'rgba(168, 85, 247, 0.12)'
                        : 'rgba(16, 185, 129, 0.1)',
                      border: `1.5px solid ${isLib ? 'rgba(168, 85, 247, 0.55)' : 'rgba(16, 185, 129, 0.5)'}`,
                      borderRadius: '14px',
                      padding: '0.85rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.65rem'
                    }}
                  >
                    {/* Badge Row */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 900,
                          textTransform: 'uppercase',
                          padding: '3px 9px',
                          borderRadius: '999px',
                          background: isLib ? '#7c3aed' : '#059669',
                          color: '#ffffff'
                        }}
                      >
                        {isLib ? 'FREE LIBERO EXCHANGE (NO SUB USED)' : sub.badge || 'TEAM SUB'}
                      </span>
                      <span style={{ fontSize: '0.76rem', fontWeight: 900, color: '#cbd5e1' }}>
                        Zone {sub.zoneNum} ({sub.zoneName || `Z${sub.zoneNum}`})
                      </span>
                    </div>

                    {/* Visual IN -> OUT Exchange */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: '0.6rem' }}>
                      {/* INCOMING PLAYER */}
                      <div
                        style={{
                          background: 'rgba(16, 185, 129, 0.16)',
                          border: '1.5px solid #10b981',
                          borderRadius: '12px',
                          padding: '0.6rem 0.5rem',
                          textAlign: 'center',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center'
                        }}
                      >
                        <span style={{ fontSize: '0.62rem', fontWeight: 900, color: '#34d399', textTransform: 'uppercase' }}>
                          GOING IN
                        </span>
                        <div
                          style={{
                            width: 44,
                            height: 44,
                            borderRadius: '50%',
                            background: isLib ? '#7c3aed' : '#10b981',
                            color: '#fff',
                            fontWeight: 900,
                            fontSize: '1.15rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0.3rem 0',
                            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.35)'
                          }}
                        >
                          #{sub.incomingPlayer?.number ?? '?'}
                        </div>
                        <div style={{ fontWeight: 900, fontSize: '0.92rem', color: '#fff' }}>
                          {sub.incomingPlayer?.name || 'Incoming Player'}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: '#a7f3d0', fontWeight: 700 }}>
                          {sub.incomingPlayer?.position || ''}
                        </div>
                      </div>

                      {/* ARROW */}
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.15rem' }}>
                        <span style={{ fontSize: '0.65rem', fontWeight: 900, color: '#fbbf24' }}>FOR</span>
                        <ArrowRight size={22} color="#f59e0b" />
                      </div>

                      {/* OUTGOING PLAYER */}
                      <div
                        style={{
                          background: 'rgba(239, 68, 68, 0.14)',
                          border: '1.5px solid rgba(239, 68, 68, 0.5)',
                          borderRadius: '12px',
                          padding: '0.6rem 0.5rem',
                          textAlign: 'center',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center'
                        }}
                      >
                        <span style={{ fontSize: '0.62rem', fontWeight: 900, color: '#f87171', textTransform: 'uppercase' }}>
                          COMING OUT
                        </span>
                        <div
                          style={{
                            width: 44,
                            height: 44,
                            borderRadius: '50%',
                            background: '#ef4444',
                            color: '#fff',
                            fontWeight: 900,
                            fontSize: '1.15rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0.3rem 0',
                            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.35)'
                          }}
                        >
                          #{sub.outgoingPlayer?.number ?? '?'}
                        </div>
                        <div style={{ fontWeight: 900, fontSize: '0.92rem', color: '#fff' }}>
                          {sub.outgoingPlayer?.name || 'Outgoing Player'}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: '#fecaca', fontWeight: 700 }}>
                          {sub.outgoingPlayer?.position || ''}
                        </div>
                      </div>
                    </div>

                    {/* WHAT THEY ARE DOING */}
                    <div
                      style={{
                        background: 'rgba(15, 23, 42, 0.85)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '10px',
                        padding: '0.55rem 0.75rem',
                        fontSize: '0.82rem',
                        color: '#f8fafc',
                        lineHeight: 1.45
                      }}
                    >
                      <strong style={{ color: '#38bdf8' }}>What they're doing: </strong>
                      {roleInstruction}
                    </div>
                  </div>
                );
              })}

              {/* Quick Serve & Setter Reminder */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  flexWrap: 'wrap',
                  fontSize: '0.78rem',
                  color: '#cbd5e1',
                  background: 'rgba(30, 41, 59, 0.65)',
                  borderRadius: '10px',
                  padding: '0.55rem 0.8rem'
                }}
              >
                <span>
                  🏐 <strong>Server:</strong> {formatPlayerTag(subPopupData.serverPlayer)}
                </span>
                <span>
                  🎯 <strong>Back-Row Setter:</strong> {formatPlayerTag(subPopupData.activeSetterPlayer)}
                </span>
              </div>
            </div>

            {/* Big Thumb-Friendly Confirm Button */}
            <div style={{ padding: '0.85rem 1.25rem 1.1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <button
                type="button"
                onClick={() => setSubPopupData(null)}
                style={{
                  width: '100%',
                  padding: '0.8rem 1rem',
                  borderRadius: '12px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 6px 20px rgba(16, 185, 129, 0.4)'
                }}
              >
                <CheckCircle2 size={20} />
                <span>Got It — Subs Sent In!</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
