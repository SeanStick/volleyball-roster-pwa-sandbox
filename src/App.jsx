import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Users,
  Search,
  Plus,
  Filter,
  ArrowUpDown,
  Shield,
  LayoutGrid,
  ShieldCheck,
  Trophy,
  Sparkles,
  Compass,
  BarChart3,
  Cloud,
  Share2,
  ArrowRight,
  Dumbbell,
  FileText
} from 'lucide-react';
import VolleyballIcon from './components/icons/VolleyballIcon';
import confetti from 'canvas-confetti';
import Navbar from './components/Navbar';
import PlayerCard from './components/PlayerCard';
import PlayerModal from './components/PlayerModal';
import CourtView from './components/CourtView';
import FormationsView from './components/FormationsView';
import ScoreboardBar from './components/ScoreboardBar';
import MatchStatsView from './components/MatchStatsView';
import OfficialRosterLineupSheetView from './components/OfficialRosterLineupSheetView';
import DrillHubPage from './components/DrillHubPage';
import WhiteboardPage from './components/WhiteboardPage';
import ImportExportModal from './components/ImportExportModal';
import InstallPrompt from './components/InstallPrompt';
import AuthModal from './components/AuthModal';
import TeamManagerModal from './components/TeamManagerModal';
import ShareTeamModal from './components/ShareTeamModal';
import SharePracticePlanModal from './components/SharePracticePlanModal';
import MatchSetupModal from './components/MatchSetupModal';
import MatchWizardModal from './components/MatchWizardModal';
import TournamentDayHubModal from './components/TournamentDayHubModal';
import TournamentSyncToast from './components/TournamentSyncToast';
import RemoteScoreUpdateOverlay from './components/RemoteScoreUpdateOverlay';
import RemoteTimeoutOverlay from './components/RemoteTimeoutOverlay';
import FirebaseSettingsModal from './components/FirebaseSettingsModal';
import DrillCenterModal from './components/DrillCenterModal';
import GameCenterModal from './components/GameCenterModal';
import SetBreakModal from './components/SetBreakModal';
import MatchRecapModal from './components/MatchRecapModal';
import LineupStudioModal from './components/LineupStudioModal';
import OfficialLineupCardModal from './components/OfficialLineupCardModal';
import GymSidelineHUDModal from './components/GymSidelineHUDModal';
import PlayingTimeModal from './components/PlayingTimeModal';
import NotificationSettingsModal from './components/NotificationSettingsModal';
import AutoSubConfirmModal from './components/AutoSubConfirmModal';
import GeminiCoachModal from './components/GeminiCoachModal';
import { storageService, DEFAULT_TEAM_ID } from './services/storageService';
import { normalizePracticePlanItems, decodePracticePlanShareToken } from './services/drillsData';
import { notificationService } from './services/notificationService';
import { soundEffectsService } from './services/soundEffectsService';
import { firebaseService } from './services/firebaseService';
import { rotateLineupClockwise, checkLineupFrontRowLiberoViolation, ZONE_LABELS } from './services/volleyballRules';
import './styles/court.css';
import './styles/formations.css';
import './styles/stats.css';
import './styles/whiteboard.css';

export default function App() {
  // -------------------------------------------------------------
  // User Authentication & Cloud Sync State
  // -------------------------------------------------------------
  const [user, setUser] = useState(() => storageService.getCachedUser());
  const [teams, setTeams] = useState(() => storageService.getTeamsList());
  const [activeTeamId, setActiveTeamId] = useState(() => storageService.getActiveTeamId());
  const [syncStatus, setSyncStatus] = useState('synced'); // 'synced' | 'syncing' | 'offline' | 'error'
  const [lastSyncTime, setLastSyncTime] = useState('Just now');
  const [syncToast, setSyncToast] = useState(null);

  // Unique session device ID to differentiate multiple tabs/devices under the same or shared account
  const deviceIdRef = useRef(`dev-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);
  const currentDeviceId = deviceIdRef.current;

  // Guards against race conditions & overwrite loops
  const isHydratingCloudRef = useRef(false);
  const isApplyingRemoteUpdateRef = useRef(false);
  const syncTimeoutRef = useRef(null);

  // Modal visibility states
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState('login');
  const [isTeamManagerModalOpen, setIsTeamManagerModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [teamToShare, setTeamToShare] = useState(null);
  const [isMatchSetupModalOpen, setIsMatchSetupModalOpen] = useState(false);
  const [isMatchWizardOpen, setIsMatchWizardOpen] = useState(false);
  const [isTournamentDayHubOpen, setIsTournamentDayHubOpen] = useState(false);
  const [isGameCenterOpen, setIsGameCenterOpen] = useState(false);
  const [gameCenterInitialTab, setGameCenterInitialTab] = useState('start');
  const [isSetBreakOpen, setIsSetBreakOpen] = useState(false);
  const [isMatchRecapOpen, setIsMatchRecapOpen] = useState(false);
  const [lastCompletedSet, setLastCompletedSet] = useState(null);
  const [daySchedule, setDaySchedule] = useState(() => storageService.getDaySchedule());
  const [isLineupStudioOpen, setIsLineupStudioOpen] = useState(false);
  const [isR2LineupCardOpen, setIsR2LineupCardOpen] = useState(false);
  const [isGymHudOpen, setIsGymHudOpen] = useState(false);
  const [isPlayingTimeOpen, setIsPlayingTimeOpen] = useState(false);
  const [savedLineupPresets, setSavedLineupPresets] = useState(() => storageService.getSavedLineups());
  const [practicePlan, setPracticePlan] = useState(() => storageService.getPracticePlan());
  const [savedPracticePlans, setSavedPracticePlans] = useState(() => storageService.getSavedPracticePlans());
  const [favoriteDrills, setFavoriteDrills] = useState(() => storageService.getFavoriteDrills());
  const [incomingSharedPlan, setIncomingSharedPlan] = useState(null);
  const [isFirebaseSettingsModalOpen, setIsFirebaseSettingsModalOpen] = useState(false);
  const [isPlayerModalOpen, setIsPlayerModalOpen] = useState(false);
  const [playerToEdit, setPlayerToEdit] = useState(null);
  const [isImportExportModalOpen, setIsImportExportModalOpen] = useState(false);
  const [isDrillsModalOpen, setIsDrillsModalOpen] = useState(false);
  const [isNotificationModalOpen, setIsNotificationModalOpen] = useState(false);
  const [isGeminiCoachOpen, setIsGeminiCoachOpen] = useState(false);
  const [geminiCoachQuestion, setGeminiCoachQuestion] = useState('');

  const handleOpenGeminiCoach = (questionOrEvent = '') => {
    // Require a login for the AI coach to be an option
    if (!user || !user.uid) {
      setAuthModalTab('login');
      setIsAuthModalOpen(true);
      return;
    }
    const validQuestion = typeof questionOrEvent === 'string' ? questionOrEvent : '';
    setGeminiCoachQuestion(validQuestion);
    setIsGeminiCoachOpen(true);
  };

  // -------------------------------------------------------------
  // Core Application Data State
  // -------------------------------------------------------------
  const [roster, setRoster] = useState(() => storageService.getRoster());
  const [teamSettings, setTeamSettings] = useState(() => storageService.getTeamSettings());
  const [activeTab, setActiveTab] = useState(() => storageService.getActiveTab()); // 'roster' | 'court' | 'formations' | 'stats'
  const [searchTerm, setSearchTerm] = useState('');
  const [positionFilter, setPositionFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('number-asc');

  // Persist active tab selection across page refreshes
  useEffect(() => {
    storageService.saveActiveTab(activeTab);
  }, [activeTab]);

  // Lifted Match State (shared between Court Lineup and 6-2 Formations Board)
  const getDefaultLineup = (rosterPool) => {
    if (!Array.isArray(rosterPool) || rosterPool.length === 0) {
      return { pos1: null, pos2: null, pos3: null, pos4: null, pos5: null, pos6: null };
    }
    const setters = rosterPool.filter(p => p.position === 'Setter');
    const outsides = rosterPool.filter(p => p.position === 'Outside Hitter');
    const middles = rosterPool.filter(p => p.position === 'Middle Blocker');
    const opposites = rosterPool.filter(p => p.position === 'Opposite Hitter' || p.position === 'Right Side');
    const liberos = rosterPool.filter(p => p.position === 'Libero' || p.isLibero);
    const starters = rosterPool.filter(p => p.isStarter);

    const pos1 = setters[0]?.id || starters[0]?.id || rosterPool[0]?.id || null;
    const pos2 = outsides[0]?.id || starters[1]?.id || rosterPool[1]?.id || null;
    const pos3 = middles[0]?.id || starters[2]?.id || rosterPool[2]?.id || null;
    const pos4 = setters[1]?.id || opposites[0]?.id || starters[3]?.id || rosterPool[3]?.id || null;
    const pos5 = outsides[1]?.id || starters[4]?.id || rosterPool[4]?.id || null;
    const pos6 = liberos[0]?.id || middles[1]?.id || starters[5]?.id || rosterPool[5]?.id || null;

    return { pos1, pos2, pos3, pos4, pos5, pos6 };
  };

  const savedMatchState = storageService.getMatchState();

  const [lineup, setLineup] = useState(() => savedMatchState?.lineup || getDefaultLineup(roster));
  const [startingLineup, setStartingLineup] = useState(() => savedMatchState?.startingLineup || savedMatchState?.lineup || getDefaultLineup(roster));
  const [rotation, setRotation] = useState(() => savedMatchState?.rotation || 1);
  const [phase, setPhase] = useState(() => savedMatchState?.phase || 'serve'); // 'serve' | 'receive'
  const [liberoExchanges, setLiberoExchanges] = useState(() => {
    if (savedMatchState?.liberoExchanges) return savedMatchState.liberoExchanges;
    const initialExchanges = {};
    const initialLineup = savedMatchState?.lineup || getDefaultLineup(roster);
    if (initialLineup && Array.isArray(roster)) {
      const liberoInLineup = Object.values(initialLineup).find(id => {
        const p = roster.find(player => player.id === id);
        return p && (p.position === 'Libero' || p.isLibero);
      });
      if (liberoInLineup) {
        const mbOnBench = roster.find(p => p.position === 'Middle Blocker' && !Object.values(initialLineup).includes(p.id));
        if (mbOnBench) initialExchanges[liberoInLineup] = mbOnBench.id;
      }
    }
    return initialExchanges;
  });
  const [liberoServingRotation, setLiberoServingRotation] = useState(() => savedMatchState?.liberoServingRotation ?? null);
  const [subHistory, setSubHistory] = useState(() => savedMatchState?.subHistory || []);
  const [maxSubs, setMaxSubs] = useState(() => savedMatchState?.maxSubs || 12);
  const [enforcePositionLock, setEnforcePositionLock] = useState(() => savedMatchState?.enforcePositionLock || false);

  // Match Stats & History State (Fully Lifted to App Level for 100% Cross-Device Sync)
  const [matchStats, setMatchStats] = useState(() => storageService.getMatchStats());
  const [matchHistory, setMatchHistory] = useState(() => storageService.getMatchHistory());
  const [remoteScoreEvent, setRemoteScoreEvent] = useState(null);
  const [remoteTimeoutEvent, setRemoteTimeoutEvent] = useState(null);
  const [autoSubModalData, setAutoSubModalData] = useState(null);
  const lastSeenScoreEventIdRef = useRef(null);
  const lastSeenTimeoutEventIdRef = useRef(null);
  const lastSeenRosterEventIdRef = useRef(null);
  const lastSeenPracticeEventIdRef = useRef(null);
  const lastSeenSharedPlanEventIdRef = useRef(null);
  const syncChannelRef = useRef(null);
  const lastScoreStateRef = useRef({
    ourScore: matchStats?.ourScore ?? 0,
    opponentScore: matchStats?.opponentScore ?? 0
  });

  // -------------------------------------------------------------
  // Instant Cloud Sync Function for Game Events (Scores, Points, Rotations, Tournament Setup)
  // -------------------------------------------------------------
  const syncCloudImmediately = useCallback((bundleOverrides = {}) => {
    // Explicit user actions (overrides) should never be dropped even if a background snapshot is processing
    if (!user?.uid || isHydratingCloudRef.current) return;

    if (syncTimeoutRef.current) {
      clearTimeout(syncTimeoutRef.current);
    }

    const activeTeamObj = teams.find(t => t.id === activeTeamId);
    const now = new Date().toISOString();

    const fullBundle = {
      teamId: activeTeamId,
      shareCode: activeTeamObj?.shareCode || '',
      ownerId: activeTeamObj?.ownerId || user.uid,
      ownerName: activeTeamObj?.ownerName || user.displayName || 'Coach',
      teamSettings,
      roster,
      matchState: {
        lineup,
        startingLineup,
        rotation,
        phase,
        liberoExchanges,
        liberoServingRotation,
        subHistory,
        maxSubs,
        enforcePositionLock
      },
      matchStats,
      matchHistory,
      daySchedule,
      savedLineups: savedLineupPresets,
      practicePlan,
      savedPracticePlans,
      favoriteDrills,
      updatedAt: now,
      updatedByDeviceId: currentDeviceId,
      ...bundleOverrides
    };

    setSyncStatus('syncing');
    firebaseService.syncFullTeamToCloud(user.uid, fullBundle, user, currentDeviceId).then((res) => {
      if (res.success) {
        setSyncStatus('synced');
        setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      } else {
        setSyncStatus('error');
      }
    }).catch((err) => {
      console.error('Immediate sync error:', err);
      setSyncStatus('error');
    });
  }, [user, activeTeamId, teams, teamSettings, roster, lineup, startingLineup, rotation, phase, liberoExchanges, liberoServingRotation, subHistory, maxSubs, enforcePositionLock, matchStats, matchHistory, daySchedule, savedLineupPresets, practicePlan, savedPracticePlans, favoriteDrills, currentDeviceId]);

  // -------------------------------------------------------------
  // Check URL Join Invite (?join=VB-CODE) & Shared Practice Plan (?plan=...) on Startup
  // -------------------------------------------------------------
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedPlanToken = params.get('plan');
    if (sharedPlanToken) {
      const decoded = decodePracticePlanShareToken(sharedPlanToken);
      if (decoded) {
        setIncomingSharedPlan(decoded);
        params.delete('plan');
        const cleanSearch = params.toString();
        window.history.replaceState(
          {},
          document.title,
          `${window.location.pathname}${cleanSearch ? `?${cleanSearch}` : ''}`
        );
      }
    }

    const joinCode = params.get('join');
    if (joinCode) {
      if (user?.uid) {
        handleJoinTeam(joinCode).then((res) => {
          if (res.success) {
            window.history.replaceState({}, document.title, window.location.pathname);
          }
        });
      } else {
        setIsAuthModalOpen(true);
      }
    }
  }, [user?.uid]);

  // -------------------------------------------------------------
  // Hook 1: Firebase Auth Lifecycle & Initial Cloud Hydration
  // -------------------------------------------------------------
  useEffect(() => {
    const unsubscribeAuth = firebaseService.onAuthChange(async (currentUser) => {
      setUser(currentUser);
      storageService.setCachedUser(currentUser);

      if (currentUser?.uid) {
        isHydratingCloudRef.current = true;
        setSyncStatus('syncing');

        try {
          // Check if there was a pending join from the URL
          const params = new URLSearchParams(window.location.search);
          const joinCode = params.get('join');
          if (joinCode) {
            await firebaseService.joinTeamWithCode(currentUser, joinCode);
            window.history.replaceState({}, document.title, window.location.pathname);
          }

          // 1. Fetch user's teams from Google Cloud Firestore
          const res = await firebaseService.fetchUserTeamsFromCloud(currentUser.uid);

          if (res.success && Array.isArray(res.teams) && res.teams.length > 0) {
            const formattedTeams = res.teams.map(t => ({
              id: t.id,
              teamName: t.teamSettings?.teamName || t.teamName || 'Volleyball Team',
              season: t.teamSettings?.season || t.season || '2026',
              primaryColor: t.teamSettings?.primaryColor || t.primaryColor || '#ff6b35',
              secondaryColor: t.teamSettings?.secondaryColor || t.secondaryColor || '#1e3a8a',
              liberoColor: t.teamSettings?.liberoColor || t.liberoColor || '#8b5cf6',
              shareCode: t.shareCode || '',
              role: t.role || (t.ownerId === currentUser.uid ? 'owner' : 'coach'),
              ownerId: t.ownerId || currentUser.uid,
              ownerName: t.ownerName || currentUser.displayName || 'Coach',
              members: t.members || {},
              updatedAt: t.updatedAt || new Date().toISOString()
            }));

            setTeams(formattedTeams);
            storageService.saveTeamsList(formattedTeams);

            // Find current active team or first team from cloud
            const currentActiveId = storageService.getActiveTeamId();
            const targetCloudTeam = res.teams.find(t => t.id === currentActiveId) || res.teams[0];

            if (targetCloudTeam) {
              setActiveTeamId(targetCloudTeam.id);
              storageService.setActiveTeamId(targetCloudTeam.id);

              if (targetCloudTeam.teamSettings) setTeamSettings(targetCloudTeam.teamSettings);
              if (Array.isArray(targetCloudTeam.roster)) setRoster(targetCloudTeam.roster);

              if (targetCloudTeam.matchState?.lineup) {
                setLineup(targetCloudTeam.matchState.lineup);
                setStartingLineup(targetCloudTeam.matchState.startingLineup || targetCloudTeam.matchState.lineup);
                setRotation(targetCloudTeam.matchState.rotation || 1);
                setPhase(targetCloudTeam.matchState.phase || 'serve');
                setLiberoExchanges(targetCloudTeam.matchState.liberoExchanges || {});
                setLiberoServingRotation(targetCloudTeam.matchState.liberoServingRotation ?? null);
                setSubHistory(targetCloudTeam.matchState.subHistory || []);
                setMaxSubs(targetCloudTeam.matchState.maxSubs || 12);
                setEnforcePositionLock(targetCloudTeam.matchState.enforcePositionLock || false);
              }
              if (targetCloudTeam.matchStats) setMatchStats(targetCloudTeam.matchStats);
              if (Array.isArray(targetCloudTeam.matchHistory)) setMatchHistory(targetCloudTeam.matchHistory);
              if (Array.isArray(targetCloudTeam.daySchedule)) {
                setDaySchedule(targetCloudTeam.daySchedule);
                storageService.saveDaySchedule(targetCloudTeam.daySchedule);
              }
              if (Array.isArray(targetCloudTeam.savedLineups)) {
                setSavedLineupPresets(targetCloudTeam.savedLineups);
                storageService.saveSavedLineups(targetCloudTeam.savedLineups);
              }

              // Hydrate Practice Plan, Saved Plan Presets & Favorite Drills (or backfill cloud if local has pre-existing plan)
              const localPlan = storageService.getPracticePlan();
              const localSavedPlans = storageService.getSavedPracticePlans();
              const localFavs = storageService.getFavoriteDrills();
              const backfillUpdates = {};

              if (Array.isArray(targetCloudTeam.practicePlan)) {
                const normalized = normalizePracticePlanItems(targetCloudTeam.practicePlan);
                setPracticePlan(normalized);
                storageService.savePracticePlan(normalized);
              } else if (localPlan.length > 0) {
                backfillUpdates.practicePlan = localPlan;
              }

              if (Array.isArray(targetCloudTeam.savedPracticePlans)) {
                setSavedPracticePlans(targetCloudTeam.savedPracticePlans);
                storageService.saveSavedPracticePlans(targetCloudTeam.savedPracticePlans);
              } else if (localSavedPlans.length > 0) {
                backfillUpdates.savedPracticePlans = localSavedPlans;
              }

              if (Array.isArray(targetCloudTeam.favoriteDrills)) {
                setFavoriteDrills(targetCloudTeam.favoriteDrills);
                storageService.saveFavoriteDrills(targetCloudTeam.favoriteDrills);
              } else if (localFavs.length > 0) {
                backfillUpdates.favoriteDrills = localFavs;
              }

              if (Object.keys(backfillUpdates).length > 0) {
                firebaseService.saveTeamPracticeData(
                  targetCloudTeam.id,
                  currentUser,
                  backfillUpdates,
                  currentDeviceId
                ).catch(() => {});
              }
            }
          } else {
            // True first-time user login: upload initial team bundle to cloud
            const currentBundle = storageService.getFullTeamBundle(activeTeamId);
            await firebaseService.syncFullTeamToCloud(currentUser.uid, currentBundle, currentUser, currentDeviceId);
          }

          setSyncStatus('synced');
          setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        } catch (err) {
          console.error('Error during cloud hydration:', err);
          setSyncStatus('error');
        } finally {
          setTimeout(() => {
            isHydratingCloudRef.current = false;
          }, 300);
        }
      }
    });

    return () => {
      if (typeof unsubscribeAuth === 'function') unsubscribeAuth();
    };
  }, []);

  // -------------------------------------------------------------
  // Hook 1.5: Instant Cross-Tab / Multi-Window Local Peer Sync
  // -------------------------------------------------------------
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.BroadcastChannel === 'undefined') return;

    try {
      const channel = new BroadcastChannel('volleyball_realtime_sync');
      syncChannelRef.current = channel;

      channel.onmessage = (event) => {
        const data = event?.data;
        if (!data || data.deviceId === currentDeviceId) return;

        if (data.type === 'timeout_called' && data.event) {
          const incomingTO = data.event;
          if (incomingTO.id && incomingTO.id !== lastSeenTimeoutEventIdRef.current) {
            lastSeenTimeoutEventIdRef.current = incomingTO.id;

            // 1. Referee Whistle & Haptic Vibration
            soundEffectsService.playTimeoutAlertSound(incomingTO.teamCalling || 'us');

            // 2. Dispatch Lock Screen / Background System Notification
            notificationService.sendTimeoutNotification({
              teamCalling: incomingTO.teamCalling || 'us',
              ourScore: incomingTO.ourScore,
              opponentScore: incomingTO.opponentScore,
              callerName: incomingTO.callerName,
              setNumber: incomingTO.setNumber,
              opponentName: incomingTO.opponentName || matchStats?.opponentName || 'Opponent'
            });

            // 3. Open Real-Time Timeout Overlay with countdown
            setRemoteTimeoutEvent(incomingTO);

            // 4. In-App Sync Toast
            const isUs = incomingTO.teamCalling === 'us';
            setSyncToast({
              title: isUs ? `⏱️ Timeout Called by ${incomingTO.callerName || 'Co-Coach'}` : `⏱️ Timeout (${incomingTO.opponentName || 'Opponent'})`,
              message: `Set ${incomingTO.setNumber || 1} • US ${incomingTO.ourScore} - ${incomingTO.opponentScore} OPP (${isUs ? incomingTO.ourTimeoutsRemaining : incomingTO.opponentTimeoutsRemaining} left this set)`,
              type: 'new_point'
            });

            // Update local timeouts remaining if provided
            if (incomingTO.ourTimeoutsRemaining !== undefined || incomingTO.opponentTimeoutsRemaining !== undefined) {
              setMatchStats(prev => ({
                ...prev,
                ourTimeoutsRemaining: incomingTO.ourTimeoutsRemaining ?? prev?.ourTimeoutsRemaining,
                opponentTimeoutsRemaining: incomingTO.opponentTimeoutsRemaining ?? prev?.opponentTimeoutsRemaining
              }));
            }
          }
        }

        // Instant local cross-tab roster sync
        if (data.type === 'roster_updated' && Array.isArray(data.roster)) {
          setRoster(data.roster);
          storageService.saveRoster(data.roster);

          const pName = data.player?.name || 'Player';
          const actionText = data.action === 'delete_player'
            ? 'Removed a player from roster'
            : (data.action === 'add_player' ? `Added ${pName}` : `Updated ${pName}`);

          setSyncToast({
            title: '📋 Roster Synced',
            message: actionText,
            type: 'new_point'
          });
        }

        // Instant local cross-tab practice plan sync
        if (data.type === 'practice_plan_updated') {
          if (Array.isArray(data.practicePlan)) {
            const norm = normalizePracticePlanItems(data.practicePlan);
            setPracticePlan(norm);
            storageService.savePracticePlan(norm);
          }
          if (Array.isArray(data.savedPracticePlans)) {
            setSavedPracticePlans(data.savedPracticePlans);
            storageService.saveSavedPracticePlans(data.savedPracticePlans);
          }
          if (Array.isArray(data.favoriteDrills)) {
            setFavoriteDrills(data.favoriteDrills);
            storageService.saveFavoriteDrills(data.favoriteDrills);
          }
        }
      };

      return () => {
        channel.close();
      };
    } catch (e) {
      console.warn('BroadcastChannel initialization notice:', e);
    }
  }, [currentDeviceId, matchStats?.opponentName]);

  // -------------------------------------------------------------
  // Hook 2: Dedicated Real-Time Collaborative Listener on Active Squad
  // -------------------------------------------------------------
  useEffect(() => {
    if (!user?.uid || !activeTeamId) return;

    const unsubscribeSnapshot = firebaseService.subscribeToUserTeam(
      user.uid,
      activeTeamId,
      (cloudTeam, { hasPendingWrites }) => {
        if (hasPendingWrites || isHydratingCloudRef.current || !cloudTeam) return;

        // Ignore update only if it was written by this EXACT same browser session
        if (cloudTeam.updatedByDeviceId && cloudTeam.updatedByDeviceId === currentDeviceId) {
          return;
        }

        // Mark that we are applying remote updates (prevents echo loop)
        isApplyingRemoteUpdateRef.current = true;

        // 1. Live Match Score & Stats
        if (cloudTeam.matchStats) {
          const incomingOurScore = cloudTeam.matchStats.ourScore ?? 0;
          const incomingOppScore = cloudTeam.matchStats.opponentScore ?? 0;
          const localOurScore = lastScoreStateRef.current.ourScore;
          const localOppScore = lastScoreStateRef.current.opponentScore;

          // Check if remote score changed or if there's an incoming lastScoreEvent from another coach
          const incomingScoreEvent = cloudTeam.lastScoreEvent;
          const isNewEventId = incomingScoreEvent && incomingScoreEvent.id !== lastSeenScoreEventIdRef.current;
          const isScoreDifferent = incomingOurScore !== localOurScore || incomingOppScore !== localOppScore;

          if (isNewEventId || isScoreDifferent) {
            const eventTimestamp = incomingScoreEvent?.timestamp
              ? new Date(incomingScoreEvent.timestamp).getTime()
              : Date.now();
            const isRecent = Date.now() - eventTimestamp < 90000; // within last 90 seconds

            if (isRecent) {
              // Resolve the most accurate name for the person who entered the score
              const scorerUid = incomingScoreEvent?.scorer?.uid || cloudTeam.updatedBy;
              const memberInfo = cloudTeam.members && scorerUid ? cloudTeam.members[scorerUid] : null;
              const resolvedName = (incomingScoreEvent?.scorer?.name && incomingScoreEvent.scorer.name !== 'Coach' && incomingScoreEvent.scorer.name !== 'Co-Coach')
                ? incomingScoreEvent.scorer.name
                : (memberInfo?.displayName || cloudTeam.updatedByName || incomingScoreEvent?.scorer?.name || 'Co-Coach');

              const eventToShow = {
                ...(incomingScoreEvent || {
                  id: `remote-score-${Date.now()}`,
                  type: incomingOurScore > localOurScore ? 'point_won_by_us' : 'point_won_by_opponent',
                  pointWonBy: incomingOurScore > localOurScore ? 'us' : (incomingOppScore > localOppScore ? 'opponent' : 'adjust'),
                  timestamp: new Date().toISOString(),
                  newScore: {
                    ourScore: incomingOurScore,
                    opponentScore: incomingOppScore,
                    setNumber: cloudTeam.matchStats.setNumber || 1
                  },
                  details: {
                    earnedTypeName: incomingOurScore > localOurScore ? 'Point Awarded (+1)' : null,
                    errorTypeName: incomingOppScore > localOppScore ? 'Opponent Point (+1)' : null,
                    opponentName: cloudTeam.matchStats.opponentName || 'Opponent',
                    rotation: cloudTeam.matchState?.rotation || rotation,
                    phase: cloudTeam.matchState?.phase || phase
                  }
                }),
                scorer: {
                  ...(incomingScoreEvent?.scorer || {}),
                  name: resolvedName,
                  email: incomingScoreEvent?.scorer?.email || memberInfo?.email || '',
                  uid: scorerUid,
                  deviceId: cloudTeam.updatedByDeviceId || incomingScoreEvent?.scorer?.deviceId
                }
              };

              lastSeenScoreEventIdRef.current = eventToShow.id;
              setRemoteScoreEvent(eventToShow);

              // 🔔 Dispatch Lock Screen Notification for Remote Co-Coach Score Update
              const targetPoints = cloudTeam.matchStats?.targetPoints || 25;
              const isSetPoint = incomingOurScore >= targetPoints - 1 || incomingOppScore >= targetPoints - 1;
              const isMatchPoint = isSetPoint && ((cloudTeam.matchStats?.ourSetsWon || 0) >= 1 || (cloudTeam.matchStats?.opponentSetsWon || 0) >= 1);

              if (isSetPoint) {
                notificationService.sendSetPointNotification({
                  teamLeading: incomingOurScore >= incomingOppScore ? 'us' : 'opponent',
                  ourScore: incomingOurScore,
                  opponentScore: incomingOppScore,
                  setNumber: cloudTeam.matchStats.setNumber || 1,
                  isMatchPoint
                });
              } else {
                notificationService.sendScoreUpdateNotification({
                  ourScore: incomingOurScore,
                  opponentScore: incomingOppScore,
                  opponentName: cloudTeam.matchStats.opponentName || 'Opponent',
                  setNumber: cloudTeam.matchStats.setNumber || 1,
                  scorerName: resolvedName,
                  detailText: incomingOurScore > localOurScore ? 'Point for Our Squad' : 'Opponent Point'
                });
              }
            }
          }

          lastScoreStateRef.current = { ourScore: incomingOurScore, opponentScore: incomingOppScore };

          // Detect set changes or tournament context changes to display friendly toast & alert
          if (cloudTeam.matchStats.setNumber && cloudTeam.matchStats.setNumber !== matchStats?.setNumber) {
            setSyncToast({
              title: `🏐 Set ${cloudTeam.matchStats.setNumber} Started`,
              message: `Co-coach advanced match to Set ${cloudTeam.matchStats.setNumber}`,
              type: 'new_set'
            });

            notificationService.sendLockScreenNotification({
              title: `🏐 Set ${cloudTeam.matchStats.setNumber} Started`,
              body: `Match against ${cloudTeam.matchStats.opponentName || 'Opponent'} advanced to Set ${cloudTeam.matchStats.setNumber}`,
              tag: 'volleyball-set-start',
              alertType: 'new_game'
            });
          }

          setMatchStats(cloudTeam.matchStats);
          storageService.saveMatchStats(cloudTeam.matchStats);
        }

        // Check for incoming remote timeout event from another device
        if (cloudTeam.lastTimeoutEvent) {
          const incomingTO = cloudTeam.lastTimeoutEvent;
          const isNewTO = incomingTO.id && incomingTO.id !== lastSeenTimeoutEventIdRef.current;

          if (isNewTO) {
            const eventTime = incomingTO.timestamp ? new Date(incomingTO.timestamp).getTime() : Date.now();
            const isRecent = Date.now() - eventTime < 180000; // within last 3 minutes

            if (isRecent) {
              lastSeenTimeoutEventIdRef.current = incomingTO.id;

              // 1. Play referee whistle alert & haptics
              soundEffectsService.playTimeoutAlertSound(incomingTO.teamCalling || 'us');

              // 2. Dispatch Lock Screen / Background Notification
              notificationService.sendTimeoutNotification({
                teamCalling: incomingTO.teamCalling || 'us',
                ourScore: incomingTO.ourScore,
                opponentScore: incomingTO.opponentScore,
                callerName: incomingTO.callerName,
                setNumber: incomingTO.setNumber,
                opponentName: incomingTO.opponentName || cloudTeam.matchStats?.opponentName || 'Opponent'
              });

              // 3. Trigger High-Visibility Remote Timeout Overlay
              setRemoteTimeoutEvent(incomingTO);

              // 4. In-App Sync Toast
              const isUs = incomingTO.teamCalling === 'us';
              setSyncToast({
                title: isUs ? `⏱️ Timeout Called by ${incomingTO.callerName || 'Co-Coach'}` : `⏱️ Timeout (${incomingTO.opponentName || 'Opponent'})`,
                message: `Set ${incomingTO.setNumber || 1} • US ${incomingTO.ourScore} - ${incomingTO.opponentScore} OPP (${isUs ? incomingTO.ourTimeoutsRemaining : incomingTO.opponentTimeoutsRemaining} TOs left)`,
                type: 'new_point'
              });
            }
          }
        }

        // 2. Match State (Lineups, Rotations, Subs, Liberos)
        if (cloudTeam.matchState) {
          const ms = cloudTeam.matchState;
          if (ms.lineup) setLineup(ms.lineup);
          if (ms.startingLineup) setStartingLineup(ms.startingLineup);
          if (typeof ms.rotation === 'number') setRotation(ms.rotation);
          if (ms.phase) setPhase(ms.phase);
          if (ms.liberoExchanges) setLiberoExchanges(ms.liberoExchanges);
          if (ms.liberoServingRotation !== undefined) setLiberoServingRotation(ms.liberoServingRotation);
          if (Array.isArray(ms.subHistory)) setSubHistory(ms.subHistory);
          if (ms.maxSubs !== undefined) setMaxSubs(ms.maxSubs);
          if (ms.enforcePositionLock !== undefined) setEnforcePositionLock(ms.enforcePositionLock);
          storageService.saveMatchState(ms);
        }

        // 3. Team Settings
        if (cloudTeam.teamSettings) {
          setTeamSettings(cloudTeam.teamSettings);
          storageService.saveTeamSettings(cloudTeam.teamSettings);
        }

        // 4. Player Roster (Smart Collaborative Merge)
        if (Array.isArray(cloudTeam.roster)) {
          setRoster(prevLocal => {
            if (!Array.isArray(prevLocal) || prevLocal.length === 0) {
              storageService.saveRoster(cloudTeam.roster);
              return cloudTeam.roster;
            }

            const cloudMap = new Map(cloudTeam.roster.map(p => [p.id, p]));
            const deletedSet = new Set(cloudTeam.deletedPlayerIds || []);

            const isIdentical = prevLocal.length === cloudTeam.roster.length &&
              prevLocal.every((lp, i) => cloudTeam.roster[i] && lp.id === cloudTeam.roster[i].id && lp.updatedAt === cloudTeam.roster[i].updatedAt);

            if (isIdentical) return prevLocal;

            const merged = [];
            cloudTeam.roster.forEach(cp => {
              if (!deletedSet.has(cp.id)) {
                merged.push(cp);
              }
            });

            // Preserve newly created local players that haven't reached cloud yet
            prevLocal.forEach(lp => {
              if (!cloudMap.has(lp.id) && !deletedSet.has(lp.id)) {
                const isVeryRecent = lp.updatedAt && (Date.now() - new Date(lp.updatedAt).getTime()) < 15000;
                if (isVeryRecent) {
                  merged.unshift(lp);
                }
              }
            });

            storageService.saveRoster(merged);
            return merged;
          });
        }

        // 4b. Notify on incoming collaborative roster events from co-coaches
        if (cloudTeam.lastRosterEvent) {
          const rEvent = cloudTeam.lastRosterEvent;
          if (rEvent.id && rEvent.id !== lastSeenRosterEventIdRef.current) {
            lastSeenRosterEventIdRef.current = rEvent.id;
            const isRecent = (Date.now() - new Date(rEvent.timestamp || 0).getTime()) < 120000;
            if (isRecent) {
              const actionLabel = rEvent.type === 'delete_player'
                ? `Removed #${rEvent.playerNumber !== undefined ? rEvent.playerNumber : ''} ${rEvent.playerName || 'Player'}`
                : (rEvent.type === 'add_player'
                    ? `Added #${rEvent.playerNumber !== undefined ? rEvent.playerNumber : ''} ${rEvent.playerName || 'Player'}`
                    : `Updated #${rEvent.playerNumber !== undefined ? rEvent.playerNumber : ''} ${rEvent.playerName || 'Player'}`);

              setSyncToast({
                title: `📋 Roster Updated by ${rEvent.callerName || 'Co-Coach'}`,
                message: actionLabel,
                type: 'new_point'
              });
            }
          }
        }

        // 5. Match History
        if (Array.isArray(cloudTeam.matchHistory)) {
          setMatchHistory(cloudTeam.matchHistory);
          storageService.saveMatchHistory(cloudTeam.matchHistory);
        }

        // 6. Day Schedule
        if (Array.isArray(cloudTeam.daySchedule)) {
          setDaySchedule(cloudTeam.daySchedule);
          storageService.saveDaySchedule(cloudTeam.daySchedule);
        }

        // 7. Saved Lineups Presets
        if (Array.isArray(cloudTeam.savedLineups)) {
          setSavedLineupPresets(cloudTeam.savedLineups);
          storageService.saveSavedLineups(cloudTeam.savedLineups);
        }

        // 7b. Practice Plan, Saved Practice Plans & Favorite Drills (Cross-Device Sync)
        if (Array.isArray(cloudTeam.practicePlan)) {
          const normalizedPlan = normalizePracticePlanItems(cloudTeam.practicePlan);
          setPracticePlan(normalizedPlan);
          storageService.savePracticePlan(normalizedPlan);
        }
        if (Array.isArray(cloudTeam.savedPracticePlans)) {
          setSavedPracticePlans(cloudTeam.savedPracticePlans);
          storageService.saveSavedPracticePlans(cloudTeam.savedPracticePlans);
        }
        if (Array.isArray(cloudTeam.favoriteDrills)) {
          setFavoriteDrills(cloudTeam.favoriteDrills);
          storageService.saveFavoriteDrills(cloudTeam.favoriteDrills);
        }

        if (cloudTeam.lastPracticePlanEvent) {
          const ppEvt = cloudTeam.lastPracticePlanEvent;
          if (ppEvt.id && ppEvt.id !== lastSeenPracticeEventIdRef.current) {
            lastSeenPracticeEventIdRef.current = ppEvt.id;
            const isRecent = (Date.now() - new Date(ppEvt.timestamp || 0).getTime()) < 120000;
            if (isRecent && ppEvt.drillCount !== undefined) {
              setSyncToast({
                title: `🏐 Practice Plan Synced`,
                message: `${ppEvt.callerName || 'Coach'} updated today's plan (${ppEvt.drillCount} drill${ppEvt.drillCount === 1 ? '' : 's'})`,
                type: 'new_match'
              });
            }
          }
        }

        if (cloudTeam.lastSharedPlanEvent) {
          const spEvt = cloudTeam.lastSharedPlanEvent;
          if (spEvt.id && spEvt.id !== lastSeenSharedPlanEventIdRef.current) {
            lastSeenSharedPlanEventIdRef.current = spEvt.id;
            const isRecent = (Date.now() - new Date(spEvt.timestamp || 0).getTime()) < 180000;
            if (isRecent) {
              setSyncToast({
                title: `🎁 Practice Plan Shared With Your Team!`,
                message: `${spEvt.senderTeam || spEvt.senderCoach || 'Coach'} sent "${spEvt.planName || 'Practice Plan'}" (${spEvt.drillCount || 0} drills)`,
                type: 'new_match'
              });
            }
          }
        }

        // 8. Share Code & Members
        if (cloudTeam.shareCode) {
          setTeams(prevTeams => prevTeams.map(t => t.id === cloudTeam.id ? { ...t, shareCode: cloudTeam.shareCode, members: cloudTeam.members || t.members } : t));
        }

        setSyncStatus('synced');
        setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      }
    );

    return () => {
      if (typeof unsubscribeSnapshot === 'function') {
        unsubscribeSnapshot();
      }
    };
  }, [user?.uid, activeTeamId, currentDeviceId, matchStats?.setNumber]);

  // -------------------------------------------------------------
  // Real-Time Local Persistence + Google Cloud Auto-Save (Debounced)
  // -------------------------------------------------------------
  const performCloudAutoSync = useCallback((fullBundle) => {
    if (!user?.uid || isHydratingCloudRef.current || isApplyingRemoteUpdateRef.current) return;

    if (syncTimeoutRef.current) {
      clearTimeout(syncTimeoutRef.current);
    }

    setSyncStatus('syncing');
    syncTimeoutRef.current = setTimeout(async () => {
      try {
        const res = await firebaseService.syncFullTeamToCloud(user.uid, fullBundle, user, currentDeviceId);
        if (res.success) {
          setSyncStatus('synced');
          setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        } else {
          setSyncStatus('error');
        }
      } catch (err) {
        console.error('Auto sync error:', err);
        setSyncStatus('error');
      }
    }, 400);
  }, [user, currentDeviceId]);

  // Sync state changes locally and trigger debounced cloud sync
  useEffect(() => {
    storageService.saveRoster(roster);
    storageService.saveTeamSettings(teamSettings);
    storageService.saveMatchState({
      lineup,
      startingLineup,
      rotation,
      phase,
      liberoExchanges,
      liberoServingRotation,
      subHistory,
      maxSubs,
      enforcePositionLock
    });
    storageService.saveMatchStats(matchStats);
    storageService.saveMatchHistory(matchHistory);

    // If this state change was caused by receiving a remote snapshot, consume the flag and don't re-upload
    if (isApplyingRemoteUpdateRef.current) {
      isApplyingRemoteUpdateRef.current = false;
      return;
    }

    const activeTeamObj = teams.find(t => t.id === activeTeamId);

    const fullBundle = {
      teamId: activeTeamId,
      shareCode: activeTeamObj?.shareCode || '',
      ownerId: activeTeamObj?.ownerId || user?.uid,
      ownerName: activeTeamObj?.ownerName || user?.displayName || 'Coach',
      teamSettings,
      roster,
      matchState: {
        lineup,
        startingLineup,
        rotation,
        phase,
        liberoExchanges,
        liberoServingRotation,
        subHistory,
        maxSubs,
        enforcePositionLock
      },
      matchStats,
      matchHistory,
      daySchedule,
      savedLineups: savedLineupPresets,
      practicePlan,
      savedPracticePlans,
      favoriteDrills,
      updatedAt: new Date().toISOString(),
      updatedByDeviceId: currentDeviceId
    };

    performCloudAutoSync(fullBundle);
  }, [
    roster,
    teamSettings,
    lineup,
    startingLineup,
    rotation,
    phase,
    liberoExchanges,
    liberoServingRotation,
    subHistory,
    maxSubs,
    enforcePositionLock,
    matchStats,
    matchHistory,
    daySchedule,
    savedLineupPresets,
    practicePlan,
    savedPracticePlans,
    favoriteDrills,
    activeTeamId,
    performCloudAutoSync,
    currentDeviceId
  ]);

  // Live Match Protection: Prevent accidental swipe-close or tab navigation during active rallies
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      const hasActiveMatch = ((matchStats?.ourScore || 0) > 0 || (matchStats?.opponentScore || 0) > 0 || (matchStats?.setNumber || 1) > 1);
      if (hasActiveMatch) {
        e.preventDefault();
        e.returnValue = '';
        return '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [matchStats?.ourScore, matchStats?.opponentScore, matchStats?.setNumber]);

  // -------------------------------------------------------------
  // Tournament & Match Setup Handlers
  // -------------------------------------------------------------
  const handleUpdateMatchDetails = (details) => {
    if (details.maxSubs !== undefined) {
      setMaxSubs(Number(details.maxSubs));
    }

    if (details.matchFormat !== undefined || details.maxSubs !== undefined || details.targetPoints !== undefined) {
      storageService.saveDefaultMatchSettings({
        ...(details.matchFormat !== undefined ? { matchFormat: details.matchFormat } : {}),
        ...(details.targetPoints !== undefined ? { targetPoints: details.targetPoints } : {}),
        ...(details.maxSubs !== undefined ? { maxSubs: Number(details.maxSubs) } : {})
      });
      setTeamSettings(prev => ({
        ...prev,
        ...(details.matchFormat !== undefined ? { defaultMatchFormat: details.matchFormat } : {}),
        ...(details.targetPoints !== undefined ? { defaultTargetPoints: details.targetPoints } : {}),
        ...(details.maxSubs !== undefined ? { defaultMaxSubs: Number(details.maxSubs) } : {})
      }));
    }

    const nextStats = {
      ...matchStats,
      ...details
    };
    setMatchStats(nextStats);
    storageService.saveMatchStats(nextStats);

    setSyncToast({
      title: '📍 Match Details Updated',
      message: `${details.tournamentName || matchStats?.tournamentName || 'Tournament'} • ${details.courtNumber || matchStats?.courtNumber || 'Court 1'} (vs ${details.opponentName || matchStats?.opponentName || 'Opponent'})`,
      type: 'court_change'
    });

    syncCloudImmediately({
      matchStats: nextStats,
      ...(details.maxSubs !== undefined ? { maxSubs: Number(details.maxSubs) } : {})
    });
  };

  const handleStartFreshMatch = (newMatchPayload = {}) => {
    // 1. If previous match had scores or sets, archive it
    if ((matchStats?.ourScore > 0 || matchStats?.opponentScore > 0 || (matchStats?.setHistory && matchStats.setHistory.length > 0))) {
      storageService.archiveCurrentMatch(matchStats, matchStats.opponentName);
      const nextHistory = storageService.getMatchHistory();
      setMatchHistory(nextHistory);
    }

    const defaultSettings = storageService.getDefaultMatchSettings();
    const chosenMatchFormat = newMatchPayload.matchFormat || defaultSettings.matchFormat || 'Best of 3 (25, 25, 15)';
    const chosenTargetPoints = newMatchPayload.targetPoints || (chosenMatchFormat.includes('21') ? 21 : 25);
    const chosenMaxSubs = newMatchPayload.maxSubs !== undefined
      ? Number(newMatchPayload.maxSubs)
      : (maxSubs || defaultSettings.maxSubs || 12);

    const freshStats = {
      ...storageService.resetFullMatch(),
      tournamentName: newMatchPayload.tournamentName || matchStats?.tournamentName || 'Tournament Day',
      courtNumber: newMatchPayload.courtNumber || matchStats?.courtNumber || 'Court 1',
      opponentName: newMatchPayload.opponentName || 'Opponent',
      matchStage: newMatchPayload.matchStage || 'Match 1',
      matchFormat: chosenMatchFormat,
      targetPoints: chosenTargetPoints,
      setNumber: 1,
      ourScore: 0,
      opponentScore: 0,
      ourSetsWon: 0,
      opponentSetsWon: 0,
      ourTimeoutsRemaining: 2,
      opponentTimeoutsRemaining: 2,
      timeoutHistory: [],
      maxSubs: chosenMaxSubs,
      subHistory: [],
      pointHistory: [],
      setHistory: []
    };

    const newLineup = newMatchPayload.lineup || startingLineup || getDefaultLineup(roster);
    const newPhase = newMatchPayload.phase || 'serve';
    const newRotation = newMatchPayload.rotation || 1;

    setMatchStats(freshStats);
    setLineup(newLineup);
    setStartingLineup(newLineup);
    setRotation(newRotation);
    setPhase(newPhase);
    setSubHistory([]);
    setMaxSubs(chosenMaxSubs);

    const nextExchanges = {};
    if (newMatchPayload.liberoId) {
      const mbOnBench = roster.find(p => p.position === 'Middle Blocker' && !Object.values(newLineup).includes(p.id));
      if (mbOnBench) {
        nextExchanges[newMatchPayload.liberoId] = mbOnBench.id;
      }
    }
    setLiberoExchanges(nextExchanges);
    setLiberoServingRotation(null);

    setSyncToast({
      title: '🏆 New Match Started',
      message: `${freshStats.matchStage} vs ${freshStats.opponentName} at ${freshStats.courtNumber} (Set 1)`,
      type: 'new_match'
    });

    notificationService.sendNewMatchNotification({
      opponentName: freshStats.opponentName,
      tournamentName: freshStats.tournamentName,
      courtNumber: freshStats.courtNumber,
      matchFormat: freshStats.matchFormat
    });

    syncCloudImmediately({
      matchStats: freshStats,
      matchHistory: storageService.getMatchHistory(),
      matchState: {
        lineup: newLineup,
        startingLineup: newLineup,
        rotation: newRotation,
        phase: newPhase,
        liberoExchanges: nextExchanges,
        liberoServingRotation: null,
        subHistory: [],
        maxSubs: chosenMaxSubs,
        enforcePositionLock
      }
    });
  };

  const handleCallTimeout = (team) => {
    const isUs = team === 'us';
    const currentRemaining = isUs ? (matchStats?.ourTimeoutsRemaining ?? 2) : (matchStats?.opponentTimeoutsRemaining ?? 2);
    if (currentRemaining <= 0) return;

    const timeoutEventId = `to-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const callerName = user?.displayName || user?.email?.split('@')[0] || 'Coach';

    const timeoutEntry = {
      id: timeoutEventId,
      setNumber: matchStats?.setNumber || 1,
      team: isUs ? 'us' : 'opponent',
      callerName,
      callerUid: user?.uid || null,
      callerDeviceId: currentDeviceId,
      ourScore: matchStats?.ourScore || 0,
      opponentScore: matchStats?.opponentScore || 0,
      timestamp: new Date().toISOString()
    };

    const nextStats = {
      ...matchStats,
      ourTimeoutsRemaining: isUs ? Math.max(0, currentRemaining - 1) : (matchStats?.ourTimeoutsRemaining ?? 2),
      opponentTimeoutsRemaining: !isUs ? Math.max(0, currentRemaining - 1) : (matchStats?.opponentTimeoutsRemaining ?? 2),
      timeoutHistory: [...(matchStats?.timeoutHistory || []), timeoutEntry]
    };

    setMatchStats(nextStats);

    const timeoutEvent = {
      id: timeoutEventId,
      type: 'timeout',
      teamCalling: isUs ? 'us' : 'opponent',
      callerName,
      callerUid: user?.uid || null,
      callerDeviceId: currentDeviceId,
      setNumber: nextStats.setNumber || 1,
      ourScore: nextStats.ourScore,
      opponentScore: nextStats.opponentScore,
      opponentName: matchStats?.opponentName || 'Opponent',
      ourTimeoutsRemaining: nextStats.ourTimeoutsRemaining,
      opponentTimeoutsRemaining: nextStats.opponentTimeoutsRemaining,
      timestamp: new Date().toISOString()
    };

    // Mark as locally seen so this device does not trigger a remote alert on itself
    lastSeenTimeoutEventIdRef.current = timeoutEventId;

    // Sound referee whistle & haptics locally
    soundEffectsService.playTimeoutAlertSound(isUs ? 'us' : 'opponent');

    // Post to BroadcastChannel for other open tabs/windows
    if (syncChannelRef.current) {
      try {
        syncChannelRef.current.postMessage({
          type: 'timeout_called',
          event: timeoutEvent,
          deviceId: currentDeviceId
        });
      } catch (err) {
        console.warn('BroadcastChannel error:', err);
      }
    }

    setSyncToast({
      title: isUs ? '⏱️ Timeout Called (US)' : `⏱️ Timeout (${matchStats?.opponentName || 'Opponent'})`,
      message: `Score: US ${nextStats.ourScore} - ${nextStats.opponentScore} OPP (${isUs ? nextStats.ourTimeoutsRemaining : nextStats.opponentTimeoutsRemaining} left this set)`,
      type: 'new_point'
    });

    notificationService.sendTimeoutNotification({
      teamCalling: isUs ? 'us' : 'opponent',
      ourScore: nextStats.ourScore,
      opponentScore: nextStats.opponentScore,
      callerName,
      setNumber: nextStats.setNumber || 1,
      opponentName: matchStats?.opponentName || 'Opponent'
    });

    // Broadcast immediately to Firestore for all other devices
    syncCloudImmediately({
      matchStats: nextStats,
      lastTimeoutEvent: timeoutEvent
    });
  };

  // -------------------------------------------------------------
  // Team Management & Sharing Handlers
  // -------------------------------------------------------------
  const handleSelectTeam = async (targetTeamId) => {
    if (targetTeamId === activeTeamId) return;

    // 1. Save current team bundle before switching
    const currentBundle = storageService.getFullTeamBundle(activeTeamId);
    if (user?.uid) {
      await firebaseService.syncFullTeamToCloud(user.uid, currentBundle, user, currentDeviceId);
    }

    // 2. Fetch target team data
    setActiveTeamId(targetTeamId);
    storageService.setActiveTeamId(targetTeamId);

    if (user?.uid) {
      setSyncStatus('syncing');
      const res = await firebaseService.fetchTeamDataFromCloud(user.uid, targetTeamId);
      if (res.success && res.data) {
        const d = res.data;
        isApplyingRemoteUpdateRef.current = true;
        if (d.teamSettings) setTeamSettings(d.teamSettings);
        if (Array.isArray(d.roster)) setRoster(d.roster);
        if (d.matchState?.lineup) {
          setLineup(d.matchState.lineup);
          setStartingLineup(d.matchState.startingLineup || d.matchState.lineup);
          setRotation(d.matchState.rotation || 1);
          setPhase(d.matchState.phase || 'serve');
          setLiberoExchanges(d.matchState.liberoExchanges || {});
          setLiberoServingRotation(d.matchState.liberoServingRotation ?? null);
          setSubHistory(d.matchState.subHistory || []);
          setMaxSubs(d.matchState.maxSubs || 12);
          setEnforcePositionLock(d.matchState.enforcePositionLock || false);
        } else {
          const newLineup = getDefaultLineup(d.roster || []);
          setLineup(newLineup);
          setStartingLineup(newLineup);
          setRotation(1);
          setPhase('serve');
        }
        if (d.matchStats) setMatchStats(d.matchStats);
        if (Array.isArray(d.matchHistory)) setMatchHistory(d.matchHistory);
        if (Array.isArray(d.daySchedule)) {
          setDaySchedule(d.daySchedule);
          storageService.saveDaySchedule(d.daySchedule);
        }
        if (Array.isArray(d.savedLineups)) {
          setSavedLineupPresets(d.savedLineups);
          storageService.saveSavedLineups(d.savedLineups);
        }
        if (Array.isArray(d.practicePlan)) {
          const norm = normalizePracticePlanItems(d.practicePlan);
          setPracticePlan(norm);
          storageService.savePracticePlan(norm);
        } else {
          setPracticePlan([]);
          storageService.savePracticePlan([]);
        }
        if (Array.isArray(d.savedPracticePlans)) {
          setSavedPracticePlans(d.savedPracticePlans);
          storageService.saveSavedPracticePlans(d.savedPracticePlans);
        } else {
          setSavedPracticePlans([]);
          storageService.saveSavedPracticePlans([]);
        }
        if (Array.isArray(d.favoriteDrills)) {
          setFavoriteDrills(d.favoriteDrills);
          storageService.saveFavoriteDrills(d.favoriteDrills);
        }
        setSyncStatus('synced');
        setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        return;
      }
    }

    const targetTeam = teams.find(t => t.id === targetTeamId);
    if (targetTeam) {
      const updatedSettings = {
        teamName: targetTeam.teamName,
        season: targetTeam.season,
        primaryColor: targetTeam.primaryColor || '#ff6b35',
        secondaryColor: targetTeam.secondaryColor || '#1e3a8a',
        liberoColor: targetTeam.liberoColor || '#8b5cf6'
      };
      setTeamSettings(updatedSettings);
    }
  };

  const handleCreateTeam = async (newTeamPayload) => {
    const newTeamId = newTeamPayload.id || `team-${Date.now()}`;
    const newShareCode = firebaseService.generateShareCode();

    const newSettings = {
      teamName: newTeamPayload.teamName,
      season: newTeamPayload.season,
      primaryColor: newTeamPayload.primaryColor,
      secondaryColor: newTeamPayload.secondaryColor,
      liberoColor: newTeamPayload.liberoColor
    };

    const initialTeamRoster = newTeamPayload.cloneRoster ? [...roster] : [];
    const newLineup = getDefaultLineup(initialTeamRoster);

    const newTeamEntry = {
      id: newTeamId,
      teamName: newTeamPayload.teamName,
      season: newTeamPayload.season,
      primaryColor: newTeamPayload.primaryColor,
      secondaryColor: newTeamPayload.secondaryColor,
      liberoColor: newTeamPayload.liberoColor,
      shareCode: newShareCode,
      role: 'owner',
      ownerId: user?.uid,
      ownerName: user?.displayName || 'Coach',
      updatedAt: new Date().toISOString()
    };

    const updatedTeams = [newTeamEntry, ...teams];
    setTeams(updatedTeams);
    storageService.saveTeamsList(updatedTeams);

    // Set new team as active
    setActiveTeamId(newTeamId);
    storageService.setActiveTeamId(newTeamId);
    setTeamSettings(newSettings);
    setRoster(initialTeamRoster);
    setLineup(newLineup);
    setStartingLineup(newLineup);
    setRotation(1);
    setPhase('serve');
    setLiberoExchanges({});
    setLiberoServingRotation(null);
    setSubHistory([]);
    setMatchStats(storageService.resetFullMatch());
    setMatchHistory([]);

    // Sync to cloud
    if (user?.uid) {
      const bundle = {
        teamId: newTeamId,
        shareCode: newShareCode,
        ownerId: user.uid,
        ownerName: user.displayName || 'Coach',
        teamSettings: newSettings,
        roster: initialTeamRoster,
        matchState: {
          lineup: newLineup,
          startingLineup: newLineup,
          rotation: 1,
          phase: 'serve',
          liberoExchanges: {},
          liberoServingRotation: null,
          subHistory: [],
          maxSubs: 12,
          enforcePositionLock: false
        },
        matchStats: storageService.resetFullMatch(),
        matchHistory: [],
        updatedAt: new Date().toISOString(),
        updatedByDeviceId: currentDeviceId
      };
      await firebaseService.syncFullTeamToCloud(user.uid, bundle, user, currentDeviceId);
    }
  };

  const handleJoinTeam = async (shareCode) => {
    if (!user?.uid) {
      setIsAuthModalOpen(true);
      return { success: false, error: 'Please sign in with your Google account first.' };
    }

    const res = await firebaseService.joinTeamWithCode(user, shareCode);
    if (res.success && res.team) {
      const joined = res.team;
      const joinedEntry = {
        id: joined.id,
        teamName: joined.teamSettings?.teamName || joined.teamName || 'Shared Squad',
        season: joined.teamSettings?.season || joined.season || '2026',
        primaryColor: joined.teamSettings?.primaryColor || joined.primaryColor || '#ff6b35',
        secondaryColor: joined.teamSettings?.secondaryColor || joined.secondaryColor || '#1e3a8a',
        liberoColor: joined.teamSettings?.liberoColor || joined.liberoColor || '#8b5cf6',
        shareCode: joined.shareCode || shareCode.toUpperCase(),
        role: 'coach',
        ownerId: joined.ownerId,
        ownerName: joined.ownerName || 'Head Coach',
        members: joined.members || {},
        updatedAt: new Date().toISOString()
      };

      const existingIndex = teams.findIndex(t => t.id === joined.id);
      let updatedTeams;
      if (existingIndex >= 0) {
        updatedTeams = [...teams];
        updatedTeams[existingIndex] = joinedEntry;
      } else {
        updatedTeams = [joinedEntry, ...teams];
      }

      setTeams(updatedTeams);
      storageService.saveTeamsList(updatedTeams);

      // Switch active squad to joined team
      setActiveTeamId(joined.id);
      storageService.setActiveTeamId(joined.id);

      isApplyingRemoteUpdateRef.current = true;
      if (joined.teamSettings) setTeamSettings(joined.teamSettings);
      if (Array.isArray(joined.roster)) setRoster(joined.roster);
      if (joined.matchState?.lineup) {
        setLineup(joined.matchState.lineup);
        setStartingLineup(joined.matchState.startingLineup || joined.matchState.lineup);
        setRotation(joined.matchState.rotation || 1);
        setPhase(joined.matchState.phase || 'serve');
        setLiberoExchanges(joined.matchState.liberoExchanges || {});
        setLiberoServingRotation(joined.matchState.liberoServingRotation ?? null);
        setSubHistory(joined.matchState.subHistory || []);
        setMaxSubs(joined.matchState.maxSubs || 12);
        setEnforcePositionLock(joined.matchState.enforcePositionLock || false);
      }
      if (joined.matchStats) setMatchStats(joined.matchStats);
      if (Array.isArray(joined.matchHistory)) setMatchHistory(joined.matchHistory);
      if (Array.isArray(joined.daySchedule)) {
        setDaySchedule(joined.daySchedule);
        storageService.saveDaySchedule(joined.daySchedule);
      }
      if (Array.isArray(joined.savedLineups)) {
        setSavedLineupPresets(joined.savedLineups);
        storageService.saveSavedLineups(joined.savedLineups);
      }
      if (Array.isArray(joined.practicePlan)) {
        const norm = normalizePracticePlanItems(joined.practicePlan);
        setPracticePlan(norm);
        storageService.savePracticePlan(norm);
      }
      if (Array.isArray(joined.savedPracticePlans)) {
        setSavedPracticePlans(joined.savedPracticePlans);
        storageService.saveSavedPracticePlans(joined.savedPracticePlans);
      }
      if (Array.isArray(joined.favoriteDrills)) {
        setFavoriteDrills(joined.favoriteDrills);
        storageService.saveFavoriteDrills(joined.favoriteDrills);
      }

      return { success: true, team: joined };
    }
    return res;
  };

  const handleShareCodeGenerated = (teamId, code) => {
    setTeams(prev => prev.map(t => t.id === teamId ? { ...t, shareCode: code } : t));
    const currentTeams = storageService.getTeamsList();
    const updated = currentTeams.map(t => t.id === teamId ? { ...t, shareCode: code } : t);
    storageService.saveTeamsList(updated);
  };

  const handleDuplicateTeam = async (targetTeam) => {
    const newTeamId = `team-${Date.now()}`;
    const newTeamEntry = {
      ...targetTeam,
      id: newTeamId,
      teamName: `${targetTeam.teamName} (Copy)`,
      shareCode: firebaseService.generateShareCode(),
      role: 'owner',
      ownerId: user?.uid,
      ownerName: user?.displayName || 'Coach',
      updatedAt: new Date().toISOString()
    };

    const updatedTeams = [newTeamEntry, ...teams];
    setTeams(updatedTeams);
    storageService.saveTeamsList(updatedTeams);

    if (user?.uid) {
      const bundle = storageService.getFullTeamBundle(activeTeamId);
      await firebaseService.syncFullTeamToCloud(user.uid, {
        ...bundle,
        teamId: newTeamId,
        shareCode: newTeamEntry.shareCode,
        teamSettings: {
          ...bundle.teamSettings,
          teamName: `${targetTeam.teamName} (Copy)`
        }
      }, user, currentDeviceId);
    }
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.5 } });
  };

  const handleDeleteTeam = async (teamIdToDelete) => {
    const updated = teams.filter(t => t.id !== teamIdToDelete);
    setTeams(updated);
    storageService.saveTeamsList(updated);

    if (user?.uid) {
      await firebaseService.deleteTeamFromCloud(user.uid, teamIdToDelete);
    }

    if (activeTeamId === teamIdToDelete && updated.length > 0) {
      handleSelectTeam(updated[0].id);
    }
  };

  const handleOpenShare = async (team) => {
    const target = team || activeTeamObj;
    setTeamToShare(target);
    setIsShareModalOpen(true);

    if (user?.uid) {
      const currentBundle = storageService.getFullTeamBundle(target.id || activeTeamId);
      await firebaseService.syncFullTeamToCloud(user.uid, currentBundle, user, currentDeviceId);
    }
  };

  const handleManualSync = async (options = {}) => {
    if (!user?.uid) {
      setIsAuthModalOpen(true);
      return;
    }

    setSyncStatus('syncing');
    try {
      // Check latest cloud snapshot first so an asleep/empty device never overwrites a co-coach's or laptop's practice plan
      const cloudRes = await firebaseService.fetchTeamDataFromCloud(user.uid, activeTeamId);
      if (cloudRes.success && cloudRes.data) {
        const cd = cloudRes.data;
        if (options?.pullOnly) {
          isApplyingRemoteUpdateRef.current = true;
          if (Array.isArray(cd.practicePlan)) {
            const norm = normalizePracticePlanItems(cd.practicePlan);
            setPracticePlan(norm);
            storageService.savePracticePlan(norm);
          }
          if (Array.isArray(cd.savedPracticePlans)) {
            setSavedPracticePlans(cd.savedPracticePlans);
            storageService.saveSavedPracticePlans(cd.savedPracticePlans);
          }
          if (Array.isArray(cd.favoriteDrills)) {
            setFavoriteDrills(cd.favoriteDrills);
            storageService.saveFavoriteDrills(cd.favoriteDrills);
          }
          setSyncStatus('synced');
          setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
          return;
        }

        // If local practicePlan is empty while cloud has drills, adopt cloud's plan before syncing
        if (practicePlan.length === 0 && Array.isArray(cd.practicePlan) && cd.practicePlan.length > 0) {
          const norm = normalizePracticePlanItems(cd.practicePlan);
          setPracticePlan(norm);
          storageService.savePracticePlan(norm);
        }
        if (savedPracticePlans.length === 0 && Array.isArray(cd.savedPracticePlans) && cd.savedPracticePlans.length > 0) {
          setSavedPracticePlans(cd.savedPracticePlans);
          storageService.saveSavedPracticePlans(cd.savedPracticePlans);
        }
      }

      const bundle = storageService.getFullTeamBundle(activeTeamId);
      const res = await firebaseService.syncFullTeamToCloud(user.uid, bundle, user, currentDeviceId);
      if (res.success) {
        setSyncStatus('synced');
        setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        confetti({ particleCount: 30, spread: 40, origin: { y: 0.2 } });
      } else {
        setSyncStatus('error');
      }
    } catch {
      setSyncStatus('error');
    }
  };

  // Automatically pull latest cloud practice plan when iPad / phone wakes up from sleep
  useEffect(() => {
    if (!user?.uid || !activeTeamId) return undefined;
    const handleVisibilityWake = () => {
      if (document.visibilityState === 'visible') {
        firebaseService.fetchTeamDataFromCloud(user.uid, activeTeamId).then((res) => {
          if (!res.success || !res.data) return;
          const cd = res.data;
          if (cd.updatedByDeviceId && cd.updatedByDeviceId === currentDeviceId) return;
          if (
            Array.isArray(cd.practicePlan) ||
            Array.isArray(cd.savedPracticePlans) ||
            Array.isArray(cd.favoriteDrills)
          ) {
            isApplyingRemoteUpdateRef.current = true;
          }
          if (Array.isArray(cd.practicePlan)) {
            const norm = normalizePracticePlanItems(cd.practicePlan);
            setPracticePlan(norm);
            storageService.savePracticePlan(norm);
          }
          if (Array.isArray(cd.savedPracticePlans)) {
            setSavedPracticePlans(cd.savedPracticePlans);
            storageService.saveSavedPracticePlans(cd.savedPracticePlans);
          }
          if (Array.isArray(cd.favoriteDrills)) {
            setFavoriteDrills(cd.favoriteDrills);
            storageService.saveFavoriteDrills(cd.favoriteDrills);
          }
        }).catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityWake);
    return () => document.removeEventListener('visibilitychange', handleVisibilityWake);
  }, [user?.uid, activeTeamId, currentDeviceId]);

  const handleLogout = async () => {
    await firebaseService.logout();
    setUser(null);
    storageService.clearCachedUser();
  };

  // -------------------------------------------------------------
  // Rotation & Rally Handlers (With 0ms Instant Cloud Sync & Auto-Sub Confirmation)
  // -------------------------------------------------------------
  const recordAutoSubHistory = (zoneKey, outgoingPlayer, incomingPlayer, isLiberoExchange = true) => {
    if (!outgoingPlayer || !incomingPlayer) return;
    const newEntry = {
      id: `sub-${Date.now()}`,
      timestamp: new Date().toISOString(),
      zoneKey,
      outgoingPlayerId: outgoingPlayer.id,
      outgoingPlayerName: outgoingPlayer.name,
      outgoingPlayerNumber: outgoingPlayer.number,
      incomingPlayerId: incomingPlayer.id,
      incomingPlayerName: incomingPlayer.name,
      incomingPlayerNumber: incomingPlayer.number,
      isLiberoExchange: Boolean(isLiberoExchange),
      subNumber: isLiberoExchange ? null : (subHistory.filter(s => !s.isLiberoExchange).length + 1)
    };
    setSubHistory(prev => [newEntry, ...prev]);
  };

  const handleConfirmAutoSub = (chosenPlayer, turnOffFuture) => {
    if (!autoSubModalData) return;
    const {
      outgoingPlayer,
      targetZone,
      pendingLineup,
      pendingRotation,
      pendingPhase,
      pendingStats,
      scoreEvent,
      isLiberoExchange
    } = autoSubModalData;

    const finalPlayer = chosenPlayer || autoSubModalData.incomingPlayer;
    const finalLineup = { ...(pendingLineup || lineup) };
    if (finalPlayer?.id && targetZone) {
      finalLineup[targetZone] = finalPlayer.id;
    }

    setLineup(finalLineup);
    if (pendingRotation !== undefined) setRotation(pendingRotation);
    if (pendingPhase) setPhase(pendingPhase);
    if (pendingStats) {
      setMatchStats(pendingStats);
      lastScoreStateRef.current = { ourScore: pendingStats.ourScore, opponentScore: pendingStats.opponentScore || 0 };
    }

    if (targetZone && outgoingPlayer && finalPlayer) {
      recordAutoSubHistory(targetZone, outgoingPlayer, finalPlayer, isLiberoExchange);
    }

    let nextExchanges = { ...liberoExchanges };
    if (isLiberoExchange && outgoingPlayer?.id) {
      delete nextExchanges[outgoingPlayer.id];
      setLiberoExchanges(nextExchanges);
    }

    if (turnOffFuture) {
      notificationService.setAutoSubConfirmation(false);
    }

    const subEntry = (outgoingPlayer && finalPlayer) ? [{
      id: `sub-${Date.now()}`,
      timestamp: new Date().toISOString(),
      zoneKey: targetZone,
      outgoingPlayerId: outgoingPlayer.id,
      outgoingPlayerName: outgoingPlayer.name,
      outgoingPlayerNumber: outgoingPlayer.number,
      incomingPlayerId: finalPlayer.id,
      incomingPlayerName: finalPlayer.name,
      incomingPlayerNumber: finalPlayer.number,
      isLiberoExchange: Boolean(isLiberoExchange),
      subNumber: isLiberoExchange ? null : ((subHistory || []).filter(s => !s.isLiberoExchange).length + 1)
    }] : [];

    syncCloudImmediately({
      matchStats: pendingStats || matchStats,
      matchState: {
        lineup: finalLineup,
        startingLineup,
        rotation: pendingRotation ?? rotation,
        phase: pendingPhase || phase,
        liberoExchanges: nextExchanges,
        liberoServingRotation,
        subHistory: [...subEntry, ...(subHistory || [])],
        maxSubs,
        enforcePositionLock
      },
      lastScoreEvent: scoreEvent
    });

    if (finalPlayer && outgoingPlayer) {
      setSyncToast({
        type: 'court_change',
        title: 'Auto-Substitution Confirmed',
        message: `#${finalPlayer.number} ${finalPlayer.name} subbed in for #${outgoingPlayer.number} ${outgoingPlayer.name}.`
      });
    }

    setAutoSubModalData(null);
  };

  const handleDeclineAutoSub = () => {
    if (!autoSubModalData) return;
    const { pendingLineup, pendingRotation, pendingPhase, pendingStats, scoreEvent } = autoSubModalData;
    if (pendingLineup) setLineup(pendingLineup);
    if (pendingRotation !== undefined) setRotation(pendingRotation);
    if (pendingPhase) setPhase(pendingPhase);
    if (pendingStats) {
      setMatchStats(pendingStats);
      lastScoreStateRef.current = { ourScore: pendingStats.ourScore, opponentScore: pendingStats.opponentScore || 0 };
    }

    syncCloudImmediately({
      matchStats: pendingStats || matchStats,
      matchState: {
        lineup: pendingLineup || lineup,
        startingLineup,
        rotation: pendingRotation ?? rotation,
        phase: pendingPhase || phase,
        liberoExchanges,
        liberoServingRotation,
        subHistory: subHistory || [],
        maxSubs,
        enforcePositionLock
      },
      lastScoreEvent: scoreEvent
    });

    setAutoSubModalData(null);
  };

  const handleUpdateRotation = (newRotation) => {
    if (newRotation === rotation) return;
    const steps = (newRotation - rotation + 6) % 6;
    let current = { ...lineup };
    let detectedViolation = null;
    for (let i = 0; i < steps; i++) {
      current = rotateLineupClockwise(current);
      const violation = checkLineupFrontRowLiberoViolation(current, roster, liberoExchanges);
      if (violation.hasViolation && violation.replacedPlayer) {
        detectedViolation = violation;
        current[violation.zoneKey] = violation.replacedPlayer.id;
      }
    }

    if (detectedViolation && notificationService.getAutoSubConfirmation()) {
      setAutoSubModalData({
        incomingPlayer: detectedViolation.replacedPlayer,
        outgoingPlayer: detectedViolation.libero,
        targetZone: detectedViolation.zoneKey,
        zoneNum: detectedViolation.zoneNum,
        zoneName: ZONE_LABELS[detectedViolation.zoneKey]?.name || 'Left Front',
        reason: 'Rule 19.3.1 Libero Front-Row Exchange',
        ruleNote: 'Liberos cannot play in the front row and must exchange for the original player upon rotating to Zone 4.',
        pendingLineup: current,
        pendingRotation: newRotation,
        pendingPhase: phase,
        pendingStats: matchStats,
        isLiberoExchange: true
      });
      return;
    }

    setLineup(current);
    setRotation(newRotation);

    if (detectedViolation) {
      recordAutoSubHistory(detectedViolation.zoneKey, detectedViolation.libero, detectedViolation.replacedPlayer, true);
      setSyncToast({
        type: 'court_change',
        title: 'Auto-Sub Applied',
        message: `#${detectedViolation.replacedPlayer.number} ${detectedViolation.replacedPlayer.name} subbed in for #${detectedViolation.libero.number} ${detectedViolation.libero.name} in Zone ${detectedViolation.zoneNum}.`
      });
    }

    // Sync rotation change immediately to collaborators
    syncCloudImmediately({
      matchState: {
        lineup: current,
        startingLineup,
        rotation: newRotation,
        phase,
        liberoExchanges,
        liberoServingRotation,
        subHistory,
        maxSubs,
        enforcePositionLock
      }
    });
  };

  const handleRallyWonByUs = (pointDetails = {}) => {
    const newPoint = {
      id: `pt-${Date.now()}`,
      timestamp: new Date().toISOString(),
      pointWonBy: 'us',
      rotation,
      phase,
      setNumber: matchStats?.setNumber || 1,
      lineup: { ...lineup },
      onCourtPlayerIds: Object.values(lineup || {}).filter(Boolean),
      ...pointDetails
    };

    const nextStats = {
      ...matchStats,
      ourScore: (matchStats?.ourScore || 0) + 1,
      pointHistory: [...(matchStats?.pointHistory || []), newPoint]
    };

    let nextRot = rotation;
    let nextPhase = phase;
    let nextLineup = lineup;
    let autoSubTriggered = null;

    if (phase === 'receive') {
      nextRot = rotation === 6 ? 1 : rotation + 1;
      nextLineup = rotateLineupClockwise(lineup);
      const violation = checkLineupFrontRowLiberoViolation(nextLineup, roster, liberoExchanges);
      if (violation.hasViolation && violation.replacedPlayer) {
        autoSubTriggered = violation;
      }
      nextPhase = 'serve';
    }

    const scoreEvent = {
      id: newPoint.id,
      type: 'point_won_by_us',
      pointWonBy: 'us',
      timestamp: newPoint.timestamp,
      newScore: {
        ourScore: nextStats.ourScore,
        opponentScore: nextStats.opponentScore || 0,
        setNumber: nextStats.setNumber || 1
      },
      scorer: {
        name: user?.displayName || user?.email?.split('@')[0] || 'Coach',
        email: user?.email || '',
        uid: user?.uid || null,
        deviceId: currentDeviceId
      },
      details: {
        earnedType: pointDetails.earnedType || 'quick_point',
        earnedTypeName: pointDetails.earnedTypeName || (pointDetails.earnedType === 'quick_point' ? 'Quick Point (+1)' : 'Point Won'),
        earnedPlayerId: pointDetails.earnedPlayerId || null,
        earnedPlayerName: pointDetails.earnedPlayerName || null,
        earnedPlayerNumber: pointDetails.earnedPlayerNumber || null,
        rotation,
        phase
      }
    };
    lastSeenScoreEventIdRef.current = scoreEvent.id;

    if (autoSubTriggered && notificationService.getAutoSubConfirmation()) {
      setAutoSubModalData({
        incomingPlayer: autoSubTriggered.replacedPlayer,
        outgoingPlayer: autoSubTriggered.libero,
        targetZone: autoSubTriggered.zoneKey,
        zoneNum: autoSubTriggered.zoneNum,
        zoneName: ZONE_LABELS[autoSubTriggered.zoneKey]?.name || 'Left Front',
        reason: 'Rule 19.3.1 Libero Front-Row Exchange',
        ruleNote: 'Liberos cannot play in the front row and must exchange for the original player upon rotating to Zone 4.',
        pendingLineup: nextLineup,
        pendingRotation: nextRot,
        pendingPhase: nextPhase,
        pendingStats: nextStats,
        scoreEvent,
        isLiberoExchange: true
      });
      return;
    }

    if (autoSubTriggered) {
      // Auto-sub silently if user turned off the notification
      nextLineup[autoSubTriggered.zoneKey] = autoSubTriggered.replacedPlayer.id;
      recordAutoSubHistory(autoSubTriggered.zoneKey, autoSubTriggered.libero, autoSubTriggered.replacedPlayer, true);
      setSyncToast({
        type: 'court_change',
        title: 'Auto-Sub Applied',
        message: `#${autoSubTriggered.replacedPlayer.number} ${autoSubTriggered.replacedPlayer.name} subbed in for #${autoSubTriggered.libero.number} ${autoSubTriggered.libero.name} in Zone ${autoSubTriggered.zoneNum}.`
      });
    }

    if (phase === 'receive') {
      setLineup(nextLineup);
      setRotation(nextRot);
      setPhase(nextPhase);
    }

    setMatchStats(nextStats);
    lastScoreStateRef.current = { ourScore: nextStats.ourScore, opponentScore: nextStats.opponentScore || 0 };

    // Push score update to cloud IMMEDIATELY (0ms delay)
    syncCloudImmediately({
      matchStats: nextStats,
      matchState: {
        lineup: nextLineup,
        startingLineup,
        rotation: nextRot,
        phase: nextPhase,
        liberoExchanges,
        liberoServingRotation,
        subHistory,
        maxSubs,
        enforcePositionLock
      },
      lastScoreEvent: scoreEvent
    });
  };

  const handleRallyWonByOpponent = (pointDetails = {}) => {
    const newPoint = {
      id: `pt-${Date.now()}`,
      timestamp: new Date().toISOString(),
      pointWonBy: 'opponent',
      rotation,
      phase,
      setNumber: matchStats?.setNumber || 1,
      lineup: { ...lineup },
      onCourtPlayerIds: Object.values(lineup || {}).filter(Boolean),
      ...pointDetails
    };

    const nextStats = {
      ...matchStats,
      opponentScore: (matchStats?.opponentScore || 0) + 1,
      pointHistory: [...(matchStats?.pointHistory || []), newPoint]
    };

    let nextPhase = phase;
    if (phase === 'serve') {
      nextPhase = 'receive';
      setPhase('receive');
    }

    setMatchStats(nextStats);
    lastScoreStateRef.current = { ourScore: nextStats.ourScore || 0, opponentScore: nextStats.opponentScore };

    const scoreEvent = {
      id: newPoint.id,
      type: 'point_won_by_opponent',
      pointWonBy: 'opponent',
      timestamp: newPoint.timestamp,
      newScore: {
        ourScore: nextStats.ourScore || 0,
        opponentScore: nextStats.opponentScore,
        setNumber: nextStats.setNumber || 1
      },
      scorer: {
        name: user?.displayName || user?.email?.split('@')[0] || 'Coach',
        email: user?.email || '',
        uid: user?.uid || null,
        deviceId: currentDeviceId
      },
      details: {
        errorTypeId: pointDetails.errorTypeId || 'unspecified_error',
        errorTypeName: pointDetails.errorTypeName || (pointDetails.errorTypeId === 'unspecified_error' ? 'Opponent Point (+1)' : 'Opponent Point'),
        errorCategory: pointDetails.errorCategory || null,
        errorPlayerName: pointDetails.errorPlayerName || null,
        errorPlayerNumber: pointDetails.errorPlayerNumber || null,
        opponentName: matchStats?.opponentName || 'Opponent',
        rotation,
        phase
      }
    };
    lastSeenScoreEventIdRef.current = scoreEvent.id;

    // Push opponent score update to cloud IMMEDIATELY (0ms delay)
    syncCloudImmediately({
      matchStats: nextStats,
      matchState: {
        lineup,
        startingLineup,
        rotation,
        phase: nextPhase,
        liberoExchanges,
        liberoServingRotation,
        subHistory,
        maxSubs,
        enforcePositionLock
      },
      lastScoreEvent: scoreEvent
    });
  };

  const handleUndoLastPoint = () => {
    if (!matchStats?.pointHistory || matchStats.pointHistory.length === 0) return;
    const lastPoint = matchStats.pointHistory[matchStats.pointHistory.length - 1];

    const updatedHistory = matchStats.pointHistory.slice(0, -1);
    const nextStats = {
      ...matchStats,
      ourScore: lastPoint.pointWonBy === 'us' ? Math.max(0, matchStats.ourScore - 1) : matchStats.ourScore,
      opponentScore: lastPoint.pointWonBy === 'opponent' ? Math.max(0, matchStats.opponentScore - 1) : matchStats.opponentScore,
      pointHistory: updatedHistory
    };

    setMatchStats(nextStats);
    lastScoreStateRef.current = { ourScore: nextStats.ourScore, opponentScore: nextStats.opponentScore };

    let nextRot = rotation;
    let nextPhase = phase;
    let nextLineup = lineup;

    if (lastPoint.rotation && lastPoint.rotation !== rotation) {
      nextRot = lastPoint.rotation;
      handleUpdateRotation(lastPoint.rotation);
    }
    if (lastPoint.phase && lastPoint.phase !== phase) {
      nextPhase = lastPoint.phase;
      setPhase(lastPoint.phase);
    }
    if (lastPoint.lineup && Object.keys(lastPoint.lineup).length > 0) {
      nextLineup = { ...lastPoint.lineup };
      setLineup(nextLineup);
    }

    const scoreEvent = {
      id: `undo-${Date.now()}`,
      type: 'point_undone',
      pointWonBy: 'undo',
      isUndo: true,
      timestamp: new Date().toISOString(),
      newScore: {
        ourScore: nextStats.ourScore,
        opponentScore: nextStats.opponentScore,
        setNumber: nextStats.setNumber || 1
      },
      scorer: {
        name: user?.displayName || user?.email?.split('@')[0] || 'Coach',
        email: user?.email || '',
        uid: user?.uid || null,
        deviceId: currentDeviceId
      },
      details: {
        description: 'Point undone / score reverted by coach'
      }
    };
    lastSeenScoreEventIdRef.current = scoreEvent.id;

    syncCloudImmediately({
      matchStats: nextStats,
      matchState: {
        lineup: nextLineup,
        startingLineup,
        rotation: nextRot,
        phase: nextPhase,
        liberoExchanges,
        liberoServingRotation,
        subHistory,
        maxSubs,
        enforcePositionLock
      },
      lastScoreEvent: scoreEvent
    });
  };

  const handleUpdatePoint = (pointId, updatedPointData, isOverturn = false) => {
    if (!matchStats?.pointHistory) return;
    const existingIndex = matchStats.pointHistory.findIndex(p => p.id === pointId);
    if (existingIndex === -1) return;

    const oldPoint = matchStats.pointHistory[existingIndex];
    const newHistory = [...matchStats.pointHistory];
    newHistory[existingIndex] = { ...oldPoint, ...updatedPointData };

    let nextOurScore = matchStats.ourScore || 0;
    let nextOppScore = matchStats.opponentScore || 0;

    // If referee overturned the call
    if (isOverturn && oldPoint.pointWonBy !== updatedPointData.pointWonBy) {
      if (updatedPointData.pointWonBy === 'us') {
        nextOurScore = nextOurScore + 1;
        nextOppScore = Math.max(0, nextOppScore - 1);
      } else {
        nextOurScore = Math.max(0, nextOurScore - 1);
        nextOppScore = nextOppScore + 1;
      }
    }

    const nextStats = {
      ...matchStats,
      ourScore: nextOurScore,
      opponentScore: nextOppScore,
      pointHistory: newHistory
    };

    setMatchStats(nextStats);
    lastScoreStateRef.current = { ourScore: nextOurScore, opponentScore: nextOppScore };

    syncCloudImmediately({
      matchStats: nextStats,
      matchState: {
        lineup,
        startingLineup,
        rotation,
        phase,
        liberoExchanges,
        liberoServingRotation,
        subHistory,
        maxSubs,
        enforcePositionLock
      }
    });
  };

  const handleDeletePointById = (pointId) => {
    if (!matchStats?.pointHistory) return;
    const pointToDelete = matchStats.pointHistory.find(p => p.id === pointId);
    if (!pointToDelete) return;

    const newHistory = matchStats.pointHistory.filter(p => p.id !== pointId);
    const nextStats = {
      ...matchStats,
      ourScore: pointToDelete.pointWonBy === 'us' ? Math.max(0, matchStats.ourScore - 1) : matchStats.ourScore,
      opponentScore: pointToDelete.pointWonBy === 'opponent' ? Math.max(0, matchStats.opponentScore - 1) : matchStats.opponentScore,
      pointHistory: newHistory
    };

    setMatchStats(nextStats);
    lastScoreStateRef.current = { ourScore: nextStats.ourScore, opponentScore: nextStats.opponentScore };

    syncCloudImmediately({
      matchStats: nextStats,
      matchState: {
        lineup,
        startingLineup,
        rotation,
        phase,
        liberoExchanges,
        liberoServingRotation,
        subHistory,
        maxSubs,
        enforcePositionLock
      }
    });
  };

  const handleResetScore = () => {
    const nextStats = {
      ...matchStats,
      ourScore: 0,
      opponentScore: 0,
      pointHistory: []
    };
    setMatchStats(nextStats);
    lastScoreStateRef.current = { ourScore: 0, opponentScore: 0 };

    const scoreEvent = {
      id: `reset-${Date.now()}`,
      type: 'score_reset',
      pointWonBy: 'undo',
      isUndo: true,
      timestamp: new Date().toISOString(),
      newScore: {
        ourScore: 0,
        opponentScore: 0,
        setNumber: matchStats?.setNumber || 1
      },
      scorer: {
        name: user?.displayName || user?.email?.split('@')[0] || 'Coach',
        deviceId: currentDeviceId
      },
      details: {
        description: 'Score reset to 0 - 0'
      }
    };
    lastSeenScoreEventIdRef.current = scoreEvent.id;

    syncCloudImmediately({
      matchStats: nextStats,
      lastScoreEvent: scoreEvent
    });
  };

  const handleOpenSetBreak = () => {
    const isOurSet = (matchStats?.ourScore || 0) > (matchStats?.opponentScore || 0);
    const currentSubs = (subHistory || []).filter(s => !s.isLiberoExchange).length;
    setLastCompletedSet({
      setNumber: matchStats?.setNumber || 1,
      ourScore: matchStats?.ourScore || 0,
      opponentScore: matchStats?.opponentScore || 0,
      winner: isOurSet ? 'us' : 'opponent',
      subsCount: currentSubs
    });
    setIsSetBreakOpen(true);
  };

  const handleConfirmStartNextSet = ({ nextSetNumber, nextPhase, useSameLineup = true } = {}) => {
    const isOurSet = (matchStats?.ourScore || 0) > (matchStats?.opponentScore || 0);
    const currentSubs = (subHistory || []).filter(s => !s.isLiberoExchange).length;
    const ourTOsUsed = 2 - (matchStats?.ourTimeoutsRemaining ?? 2);
    const oppTOsUsed = 2 - (matchStats?.opponentTimeoutsRemaining ?? 2);

    const completedSet = {
      setNumber: matchStats?.setNumber || 1,
      ourScore: matchStats?.ourScore || 0,
      opponentScore: matchStats?.opponentScore || 0,
      winner: isOurSet ? 'us' : 'opponent',
      subsCount: currentSubs,
      ourTimeoutsUsed: ourTOsUsed,
      opponentTimeoutsUsed: oppTOsUsed
    };

    const targetSetNumber = nextSetNumber || ((matchStats?.setNumber || 1) + 1);
    const targetPhase = nextPhase || (phase === 'serve' ? 'receive' : 'serve');

    const nextStats = {
      ...matchStats,
      ourScore: 0,
      opponentScore: 0,
      setNumber: targetSetNumber,
      ourSetsWon: isOurSet ? (matchStats?.ourSetsWon || 0) + 1 : (matchStats?.ourSetsWon || 0),
      opponentSetsWon: !isOurSet ? (matchStats?.opponentSetsWon || 0) + 1 : (matchStats?.opponentSetsWon || 0),
      ourTimeoutsRemaining: 2,
      opponentTimeoutsRemaining: 2,
      setHistory: [...(matchStats?.setHistory || []), completedSet]
    };

    const newLineup = useSameLineup ? (startingLineup || lineup) : lineup;

    setMatchStats(nextStats);
    setLineup(newLineup);
    setRotation(1);
    setPhase(targetPhase);
    setSubHistory([]);
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.3 } });

    setSyncToast({
      title: `🏐 Set ${targetSetNumber} Started`,
      message: `Set ${matchStats?.setNumber || 1} finished (${completedSet.ourScore}-${completedSet.opponentScore}). ${targetPhase === 'serve' ? 'We Serve First' : 'We Receive First'} (0-0).`,
      type: 'new_set'
    });

    syncCloudImmediately({
      matchStats: nextStats,
      matchState: {
        lineup: newLineup,
        startingLineup,
        rotation: 1,
        phase: targetPhase,
        liberoExchanges,
        liberoServingRotation,
        subHistory: [],
        maxSubs,
        enforcePositionLock
      }
    });
  };

  const handleStartNewSet = () => {
    handleOpenSetBreak();
  };

  const handleSelectSetNumber = (targetSetNum) => {
    if (!targetSetNum || targetSetNum === matchStats?.setNumber) return;
    const nextStats = {
      ...matchStats,
      setNumber: targetSetNum
    };
    setMatchStats(nextStats);
    syncCloudImmediately({ matchStats: nextStats });
  };

  const handleQuickStartScrimmage = () => {
    handleStartFreshMatch({
      opponentName: 'Practice / Scrimmage',
      tournamentName: matchStats?.tournamentName || 'Practice',
      courtNumber: matchStats?.courtNumber || 'Court 1',
      matchStage: 'Scrimmage',
      matchFormat: '1 Set (to 25)',
      targetPoints: 25,
      maxSubs: maxSubs || 12,
      phase: 'serve',
      rotation: 1,
      lineup: lineup || startingLineup
    });
  };

  const handleStartScheduledMatch = (schedItem) => {
    handleStartFreshMatch({
      opponentName: schedItem.opponentName,
      tournamentName: matchStats?.tournamentName || 'Tournament Day',
      courtNumber: schedItem.courtNumber || matchStats?.courtNumber || 'Court 1',
      matchStage: schedItem.matchStage || 'Match',
      matchFormat: schedItem.format || 'Best of 3 (25, 25, 15)',
      targetPoints: 25,
      maxSubs: maxSubs || 12,
      phase: 'serve',
      rotation: 1,
      lineup: startingLineup || lineup
    });

    const updated = daySchedule.map(s =>
      s.id === schedItem.id ? { ...s, status: 'in_progress' } : s
    );
    setDaySchedule(updated);
    storageService.saveDaySchedule(updated);
    syncCloudImmediately({ daySchedule: updated });
  };

  const handleUpdateDaySchedule = (newSchedule) => {
    setDaySchedule(newSchedule);
    storageService.saveDaySchedule(newSchedule);
    syncCloudImmediately({ daySchedule: newSchedule });
  };

  const handleArchiveMatch = (customOpponentOrOptions = null) => {
    let opp = matchStats?.opponentName || 'Opponent';
    let overrides = {
      tournamentName: matchStats?.tournamentName,
      courtNumber: matchStats?.courtNumber,
      matchStage: matchStats?.matchStage,
      matchFormat: matchStats?.matchFormat
    };

    if (typeof customOpponentOrOptions === 'string') {
      opp = customOpponentOrOptions;
    } else if (customOpponentOrOptions && typeof customOpponentOrOptions === 'object') {
      if (customOpponentOrOptions.opponentName) opp = customOpponentOrOptions.opponentName;
      if (customOpponentOrOptions.tournamentName) overrides.tournamentName = customOpponentOrOptions.tournamentName;
      if (customOpponentOrOptions.courtNumber) overrides.courtNumber = customOpponentOrOptions.courtNumber;
    } else if (customOpponentOrOptions === null) {
      const promptRes = window.prompt('Enter Opponent Team Name for match archive:', opp);
      if (!promptRes || promptRes.trim() === '') return false;
      opp = promptRes;
    }

    if (opp && opp.trim() !== '') {
      const archived = storageService.archiveCurrentMatch(matchStats, opp.trim(), overrides);
      if (archived) {
        const nextHistory = storageService.getMatchHistory();
        setMatchHistory(nextHistory);
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.3 } });

        setSyncToast({
          title: '🏆 Match Saved to Archive',
          message: `Saved vs ${opp.trim()} (${overrides.tournamentName || 'Tournament'} • ${overrides.courtNumber || 'Court 1'})`,
          type: 'new_match'
        });

        syncCloudImmediately({
          matchHistory: nextHistory
        });
        return true;
      }
    }
    return false;
  };

  const handleDeleteMatchHistory = (matchId) => {
    const updated = storageService.deleteMatchFromHistory(matchId);
    setMatchHistory(updated);

    syncCloudImmediately({
      matchHistory: updated
    });
  };

  const handleSaveLineupPreset = (name, lineupObj, liberoId = null, description = '') => {
    const newPreset = storageService.saveLineupPreset(name, lineupObj, liberoId, description);
    if (newPreset) {
      const updated = storageService.getSavedLineups();
      setSavedLineupPresets(updated);
      setSyncToast({
        title: '💾 Lineup Preset Saved',
        message: `Saved "${name}" to team presets.`,
        type: 'new_match'
      });
      syncCloudImmediately({
        savedLineups: updated
      });
    }
  };

  const handleDeleteLineupPreset = (presetId) => {
    const updated = storageService.deleteLineupPreset(presetId);
    setSavedLineupPresets(updated);
    syncCloudImmediately({
      savedLineups: updated
    });
  };

  // -------------------------------------------------------------
  // Cross-Device Practice Plan, Saved Plans & Favorite Drills Sync
  // -------------------------------------------------------------
  const pushPracticeUpdatesToCloud = useCallback((updates) => {
    if (syncChannelRef.current) {
      try {
        syncChannelRef.current.postMessage({
          type: 'practice_plan_updated',
          ...updates,
          deviceId: currentDeviceId
        });
      } catch {
        // Ignore BroadcastChannel errors
      }
    }

    if (user?.uid && activeTeamId) {
      setSyncStatus('syncing');
      firebaseService
        .saveTeamPracticeData(activeTeamId, user, updates, currentDeviceId)
        .then((res) => {
          if (res.success) {
            setSyncStatus('synced');
            setLastSyncTime(
              new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            );
          } else {
            setSyncStatus('error');
          }
        })
        .catch(() => {
          setSyncStatus('error');
        });
    }
  }, [user, activeTeamId, currentDeviceId]);

  const handleUpdatePracticePlan = useCallback((updaterOrArray) => {
    setPracticePlan((prev) => {
      const rawNext =
        typeof updaterOrArray === 'function' ? updaterOrArray(prev) : updaterOrArray;
      const normalized = normalizePracticePlanItems(rawNext);
      storageService.savePracticePlan(normalized);
      pushPracticeUpdatesToCloud({ practicePlan: normalized });
      return normalized;
    });
  }, [pushPracticeUpdatesToCloud]);

  const handleUpdateSavedPracticePlans = useCallback((updaterOrArray) => {
    setSavedPracticePlans((prev) => {
      const rawNext =
        typeof updaterOrArray === 'function' ? updaterOrArray(prev) : updaterOrArray;
      const clean = Array.isArray(rawNext) ? rawNext : [];
      storageService.saveSavedPracticePlans(clean);
      pushPracticeUpdatesToCloud({ savedPracticePlans: clean });
      return clean;
    });
  }, [pushPracticeUpdatesToCloud]);

  const handleUpdateFavoriteDrills = useCallback((updaterOrArray) => {
    setFavoriteDrills((prev) => {
      const rawNext =
        typeof updaterOrArray === 'function' ? updaterOrArray(prev) : updaterOrArray;
      const clean = Array.isArray(rawNext) ? rawNext : [];
      storageService.saveFavoriteDrills(clean);
      pushPracticeUpdatesToCloud({ favoriteDrills: clean });
      return clean;
    });
  }, [pushPracticeUpdatesToCloud]);

  const handleImportSharedPracticePlan = useCallback(
    async (decodedPlan, { targetTeamId, loadAsActive = true } = {}) => {
      if (!decodedPlan || !Array.isArray(decodedPlan.items) || decodedPlan.items.length === 0) {
        return;
      }

      const normalized = normalizePracticePlanItems(decodedPlan.items);
      const savedEntry = {
        id: `shared-plan-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: decodedPlan.name || 'Shared Practice Plan',
        items: normalized,
        totalMinutes: decodedPlan.totalMinutes || 0,
        sharedFromTeam: decodedPlan.senderTeam || '',
        sharedByCoach: decodedPlan.senderCoach || '',
        createdAt: new Date().toISOString()
      };

      // If saving into a DIFFERENT team owned by this user
      if (targetTeamId && targetTeamId !== activeTeamId && user?.uid) {
        await firebaseService.sendPracticePlanToTeam(
          user,
          targetTeamId,
          {
            name: savedEntry.name,
            items: normalized,
            totalMinutes: savedEntry.totalMinutes,
            senderTeam: decodedPlan.senderTeam || '',
            senderCoach: decodedPlan.senderCoach || ''
          },
          { byShareCode: false, setAsActive: loadAsActive }
        );
        const targetObj = teams.find((t) => t.id === targetTeamId);
        setSyncToast({
          title: '📥 Practice Plan Saved to Squad',
          message: `Added "${savedEntry.name}" to ${targetObj?.teamName || 'Selected Squad'}.`,
          type: 'new_match'
        });
        if (loadAsActive) {
          await handleSelectTeam(targetTeamId);
          setActiveTab('drills');
        }
        return;
      }

      // Save into current active team
      handleUpdateSavedPracticePlans((prev) => [savedEntry, ...prev]);
      if (loadAsActive) {
        handleUpdatePracticePlan(normalized);
        setActiveTab('drills');
      }

      setSyncToast({
        title: '🏐 Practice Plan Imported!',
        message: `"${savedEntry.name}" (${normalized.length} drills) saved to ${teamSettings?.teamName || 'your squad'}.`,
        type: 'new_match'
      });
    },
    [
      activeTeamId,
      user,
      teams,
      teamSettings?.teamName,
      handleUpdateSavedPracticePlans,
      handleUpdatePracticePlan
    ]
  );

  const handleApplyLineupFromStudio = (newLineup, newLiberoId = null) => {
    setLineup(newLineup);
    setStartingLineup(newLineup);
    setRotation(1);
    setPhase('serve');

    const nextExchanges = {};
    if (newLiberoId) {
      const mbOnBench = roster.find(p => p.position === 'Middle Blocker' && !Object.values(newLineup).includes(p.id));
      if (mbOnBench) {
        nextExchanges[newLiberoId] = mbOnBench.id;
      }
    }
    setLiberoExchanges(nextExchanges);
    setLiberoServingRotation(null);

    setSyncToast({
      title: '📋 Lineup Applied to Match',
      message: 'Starting 6 updated to selected 6-2 rotation.',
      type: 'new_match'
    });

    syncCloudImmediately({
      matchState: {
        lineup: newLineup,
        startingLineup: newLineup,
        rotation: 1,
        phase: 'serve',
        liberoExchanges: nextExchanges,
        liberoServingRotation: null,
        subHistory: [],
        maxSubs,
        enforcePositionLock
      }
    });
  };

  const handleUpdateRosterPlayerStatus = (playerId, updates) => {
    let targetPlayer = null;
    const currentRoster = Array.isArray(roster) ? roster : [];
    const updatedRoster = currentRoster.map(p => {
      if (p.id === playerId) {
        targetPlayer = { ...p, ...updates, updatedAt: new Date().toISOString() };
        return targetPlayer;
      }
      return p;
    });
    setRoster(updatedRoster);
    storageService.saveRoster(updatedRoster);

    if (syncChannelRef.current && targetPlayer) {
      try {
        syncChannelRef.current.postMessage({
          type: 'roster_updated',
          action: 'update_player',
          player: targetPlayer,
          roster: updatedRoster,
          deviceId: currentDeviceId
        });
      } catch (err) {
        console.warn('BroadcastChannel error:', err);
      }
    }

    if (targetPlayer && user?.uid && activeTeamId) {
      firebaseService.saveRosterPlayer(activeTeamId, user, targetPlayer, currentDeviceId).catch(() => {});
    }

    syncCloudImmediately({
      roster: updatedRoster
    });
  };

  const handleResetFullMatch = () => {
    const fresh = storageService.resetFullMatch();
    setMatchStats(fresh);
    if (startingLineup) {
      setLineup(startingLineup);
    }
    setRotation(1);
    setPhase('serve');

    syncCloudImmediately({
      matchStats: fresh,
      matchState: {
        lineup: startingLineup || lineup,
        startingLineup,
        rotation: 1,
        phase: 'serve',
        liberoExchanges: {},
        liberoServingRotation: null,
        subHistory: [],
        maxSubs,
        enforcePositionLock
      }
    });
  };

  // -------------------------------------------------------------
  // Player Actions (Robust Collaborative Roster Sync)
  // -------------------------------------------------------------
  const handleSavePlayer = (playerData) => {
    const playerId = playerData.id || playerToEdit?.id || `p-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    const fullPlayerData = {
      ...playerData,
      id: playerId,
      updatedAt: new Date().toISOString()
    };

    const currentRoster = Array.isArray(roster) ? roster : [];
    const isEdit = Boolean(playerToEdit || currentRoster.some(p => p.id === playerId));
    let nextRoster = isEdit
      ? currentRoster.map(p => p.id === playerId ? fullPlayerData : p)
      : [fullPlayerData, ...currentRoster];

    if (fullPlayerData.isFirstServer) {
      nextRoster = nextRoster.map(p => p.id === playerId ? p : { ...p, isFirstServer: false });
    }

    // 1. Synchronously update local React state & storage
    setRoster(nextRoster);
    storageService.saveRoster(nextRoster);

    if (!playerToEdit) {
      confetti({ particleCount: 35, spread: 50, origin: { y: 0.6 } });
    }
    setIsPlayerModalOpen(false);
    setPlayerToEdit(null);

    // 2. Broadcast immediately to local peer tabs via BroadcastChannel
    if (syncChannelRef.current) {
      try {
        syncChannelRef.current.postMessage({
          type: 'roster_updated',
          action: isEdit ? 'update_player' : 'add_player',
          player: fullPlayerData,
          roster: nextRoster,
          deviceId: currentDeviceId
        });
      } catch (err) {
        console.warn('BroadcastChannel error:', err);
      }
    }

    // 3. Dedicated atomic player save in Firestore
    if (user?.uid && activeTeamId) {
      firebaseService.saveRosterPlayer(activeTeamId, user, fullPlayerData, currentDeviceId).catch(err => {
        console.warn('Direct saveRosterPlayer error:', err);
      });
    }

    // 4. Synchronize full bundle immediately
    syncCloudImmediately({ roster: nextRoster });
  };

  const handleDeletePlayer = (id) => {
    if (window.confirm('Are you sure you want to remove this player from the roster?')) {
      const currentRoster = Array.isArray(roster) ? roster : [];
      const nextRoster = currentRoster.filter(p => p.id !== id);
      setRoster(nextRoster);
      storageService.saveRoster(nextRoster);

      const nextLineup = { ...lineup };
      Object.keys(nextLineup).forEach(k => {
        if (nextLineup[k] === id) nextLineup[k] = null;
      });
      setLineup(nextLineup);

      const nextStartingLineup = { ...startingLineup };
      Object.keys(nextStartingLineup).forEach(k => {
        if (nextStartingLineup[k] === id) nextStartingLineup[k] = null;
      });
      setStartingLineup(nextStartingLineup);

      const nextExchanges = { ...liberoExchanges };
      delete nextExchanges[id];
      Object.keys(nextExchanges).forEach(k => {
        if (nextExchanges[k] === id) delete nextExchanges[k];
      });
      setLiberoExchanges(nextExchanges);

      // Broadcast immediately to local peer tabs
      if (syncChannelRef.current) {
        try {
          syncChannelRef.current.postMessage({
            type: 'roster_updated',
            action: 'delete_player',
            playerId: id,
            roster: nextRoster,
            deviceId: currentDeviceId
          });
        } catch (err) {
          console.warn('BroadcastChannel error:', err);
        }
      }

      // Atomic delete in Firestore
      if (user?.uid && activeTeamId) {
        firebaseService.deleteRosterPlayer(activeTeamId, user, id, currentDeviceId).catch(err => {
          console.warn('Direct deleteRosterPlayer error:', err);
        });
      }

      syncCloudImmediately({
        roster: nextRoster,
        deletedPlayerId: id,
        matchState: {
          lineup: nextLineup,
          startingLineup: nextStartingLineup,
          rotation,
          phase,
          liberoExchanges: nextExchanges,
          liberoServingRotation,
          subHistory,
          maxSubs,
          enforcePositionLock
        }
      });
    }
  };

  const handleUpdatePlayerPosition = (playerId, targetPosition) => {
    let updatedPlayer = null;
    const currentRoster = Array.isArray(roster) ? roster : [];
    const nextRoster = currentRoster.map(p => {
      if (p.id === playerId) {
        updatedPlayer = {
          ...p,
          position: targetPosition,
          isLibero: targetPosition === 'Libero',
          updatedAt: new Date().toISOString()
        };
        return updatedPlayer;
      }
      return p;
    });
    setRoster(nextRoster);
    storageService.saveRoster(nextRoster);

    if (updatedPlayer && user?.uid && activeTeamId) {
      firebaseService.saveRosterPlayer(activeTeamId, user, updatedPlayer, currentDeviceId).catch(() => {});
    }
    syncCloudImmediately({ roster: nextRoster });
  };

  const handleDuplicatePlayer = (player) => {
    const nextNumber = Math.min(99, (player.number || 0) + 1);
    const newPlayer = {
      ...player,
      id: `p-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      name: `${player.name} (Copy)`,
      number: nextNumber,
      isCaptain: false,
      updatedAt: new Date().toISOString()
    };
    const currentRoster = Array.isArray(roster) ? roster : [];
    const nextRoster = [newPlayer, ...currentRoster];
    setRoster(nextRoster);
    storageService.saveRoster(nextRoster);

    if (user?.uid && activeTeamId) {
      firebaseService.saveRosterPlayer(activeTeamId, user, newPlayer, currentDeviceId).catch(() => {});
    }
    syncCloudImmediately({ roster: nextRoster });
  };

  const handleOpenAdd = () => {
    setPlayerToEdit(null);
    setIsPlayerModalOpen(true);
  };

  const handleOpenEdit = (player) => {
    setPlayerToEdit(player);
    setIsPlayerModalOpen(true);
  };

  // Filter & Search Logic
  const filteredRoster = roster
    .filter(p => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        String(p.number).includes(searchTerm) ||
        (p.position && p.position.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesPosition = positionFilter === 'ALL' || p.position === positionFilter;
      return matchesSearch && matchesPosition;
    })
    .sort((a, b) => {
      if (sortBy === 'number-asc') return a.number - b.number;
      if (sortBy === 'number-desc') return b.number - a.number;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'position') return a.position.localeCompare(b.position);
      return 0;
    });

  // Team Stats Calculations
  const totalPlayers = roster.length;
  const startersCount = roster.filter(p => p.isStarter).length;
  const captain = roster.find(p => p.isCaptain);
  const setters = roster.filter(p => p.position === 'Setter').length;
  const activeTeamObj = teams.find(t => t.id === activeTeamId) || { teamName: teamSettings.teamName, season: teamSettings.season, primaryColor: teamSettings.primaryColor, shareCode: '' };

  const userRole = teamSettings?.userRole || 'head_coach';
  const isCoachOrAssistant = userRole === 'head_coach' || userRole === 'assistant_coach';

  const handleUpdateUserRole = (newRole) => {
    const updated = { ...teamSettings, userRole: newRole };
    setTeamSettings(updated);
    storageService.saveTeamSettings(updated);
  };

  return (
    <div className="app-container">
      <Navbar
        onOpenAddModal={handleOpenAdd}
        onOpenImportExportModal={() => setIsImportExportModalOpen(true)}
        onOpenMatchWizard={() => setIsMatchWizardOpen(true)}
        onOpenLineupStudio={() => setIsLineupStudioOpen(true)}
        onOpenDrillsModal={() => setActiveTab('drills')}
        onOpenWhiteboard={() => setActiveTab('whiteboard')}
        onOpenNotificationSettings={() => setIsNotificationModalOpen(true)}
        onOpenMatchStats={() => setActiveTab('stats')}
        onOpenOfficialSheet={() => setActiveTab('official-sheet')}
        onOpenR2LineupCard={() => setIsR2LineupCardOpen(true)}
        user={user}
        syncStatus={syncStatus}
        lastSyncTime={lastSyncTime}
        activeTeam={activeTeamObj}
        lastScoreEvent={remoteScoreEvent || activeTeamObj?.lastScoreEvent}
        userRole={userRole}
        onUpdateUserRole={handleUpdateUserRole}
        onOpenAuthModal={(tab) => {
          setAuthModalTab(tab || 'login');
          setIsAuthModalOpen(true);
        }}
        onOpenTeamManagerModal={() => setIsTeamManagerModalOpen(true)}
        onOpenShareModal={handleOpenShare}
        onOpenFirebaseSettingsModal={() => setIsFirebaseSettingsModalOpen(true)}
        onManualSync={handleManualSync}
        onLogout={handleLogout}
      />

      <InstallPrompt />

      {/* Floating Tournament Sync Notification Toast */}
      <TournamentSyncToast toast={syncToast} onDismiss={() => setSyncToast(null)} />

      {/* Real-Time Co-Coach Score Update Overlay & Anti-Duplicate Alert */}
      <RemoteScoreUpdateOverlay
        scoreEvent={remoteScoreEvent}
        onDismiss={() => setRemoteScoreEvent(null)}
        autoDismissSeconds={15}
      />

      {/* Real-Time Co-Coach Timeout Alert Overlay with 60s/30s Huddle Countdown */}
      <RemoteTimeoutOverlay
        timeoutEvent={remoteTimeoutEvent}
        onDismiss={() => setRemoteTimeoutEvent(null)}
        onOpenWhiteboard={() => setActiveTab('whiteboard')}
        onOpenGeminiCoach={handleOpenGeminiCoach}
      />

      {/* Navigation Tabs: Core Sideline & Tactical Navigation */}
      <div className="tabs-bar" role="tablist" aria-label="Main Navigation">
        <button
          id="tab-roster"
          role="tab"
          aria-selected={activeTab === 'roster'}
          className={`tab-button ${activeTab === 'roster' ? 'active' : ''}`}
          onClick={() => setActiveTab('roster')}
          title="Team Roster"
        >
          <Users size={18} className="tab-icon" />
          <span className="tab-label-desktop">Team Roster ({totalPlayers})</span>
          <span className="tab-label-mobile">Roster</span>
        </button>

        <button
          id="tab-court"
          role="tab"
          aria-selected={activeTab === 'court'}
          className={`tab-button ${activeTab === 'court' ? 'active' : ''}`}
          onClick={() => setActiveTab('court')}
          title="6-Position Court Lineup & Rotations"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <LayoutGrid size={18} className="tab-icon" />
            <span
              style={{
                fontSize: '0.6rem',
                fontWeight: 900,
                padding: '1px 5px',
                borderRadius: '999px',
                background: phase === 'serve' ? 'rgba(16, 185, 129, 0.25)' : 'rgba(59, 130, 246, 0.25)',
                color: phase === 'serve' ? '#34d399' : '#93c5fd',
                border: `1px solid ${phase === 'serve' ? '#10b981' : '#3b82f6'}`,
                lineHeight: 1.2
              }}
            >
              {phase === 'serve' ? 'SERVE' : 'RECV'}
            </span>
          </div>
          <span className="tab-label-desktop">Court & Rotations</span>
          <span className="tab-label-mobile">Court</span>
        </button>

        <button
          id="tab-formations"
          role="tab"
          aria-selected={activeTab === 'formations'}
          className={`tab-button ${activeTab === 'formations' ? 'active' : ''}`}
          onClick={() => setActiveTab('formations')}
          title="6-2 Formations & Tactics"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Compass size={18} className="tab-icon" />
            <span
              style={{
                fontSize: '0.6rem',
                fontWeight: 900,
                padding: '1px 5px',
                borderRadius: '999px',
                background: phase === 'serve' ? 'rgba(16, 185, 129, 0.25)' : 'rgba(59, 130, 246, 0.25)',
                color: phase === 'serve' ? '#34d399' : '#93c5fd',
                border: `1px solid ${phase === 'serve' ? '#10b981' : '#3b82f6'}`,
                lineHeight: 1.2
              }}
            >
              {phase === 'serve' ? 'SERVE' : 'RECV'}
            </span>
          </div>
          <span className="tab-label-desktop">6-2 Formations & Tactics</span>
          <span className="tab-label-mobile">6-2</span>
        </button>
      </div>

      {/* Floating In-Game Scoreboard Ribbon with Tournament Context Header (Hidden on Drills, Whiteboard & Official Sheet pages for maximum coaching area) */}
      {activeTab !== 'drills' && activeTab !== 'whiteboard' && activeTab !== 'official-sheet' && (
        <ScoreboardBar
          matchStats={matchStats}
          setMatchStats={setMatchStats}
          onRallyWonByUs={handleRallyWonByUs}
          onRallyWonByOpponent={handleRallyWonByOpponent}
          onUndoLastPoint={handleUndoLastPoint}
          onResetScore={handleResetScore}
          onStartNewSet={handleOpenSetBreak}
          onArchiveMatch={handleArchiveMatch}
          onResetFullMatch={handleResetFullMatch}
          onOpenMatchSetup={() => {
            setGameCenterInitialTab('start');
            setIsGameCenterOpen(true);
          }}
          onOpenMatchWizard={() => setIsMatchWizardOpen(true)}
          onOpenTournamentDayHub={() => {
            setGameCenterInitialTab('schedule');
            setIsGameCenterOpen(true);
          }}
          onOpenGameCenter={() => {
            setGameCenterInitialTab('start');
            setIsGameCenterOpen(true);
          }}
          onOpenSetBreak={handleOpenSetBreak}
          onOpenMatchRecap={() => setIsMatchRecapOpen(true)}
          onSelectSetNumber={handleSelectSetNumber}
          onCallTimeout={handleCallTimeout}
          onOpenSubModal={() => setActiveTab('court')}
          onOpenLineupStudio={() => setIsLineupStudioOpen(true)}
          onOpenR2LineupCard={() => setIsR2LineupCardOpen(true)}
          onOpenGymHud={() => setIsGymHudOpen(true)}
          onOpenPlayingTime={() => setIsPlayingTimeOpen(true)}
          subHistory={subHistory}
          maxSubs={maxSubs}
          lineup={lineup}
          roster={roster}
          rotation={rotation}
          phase={phase}
          liberoExchanges={liberoExchanges}
          liberoServingRotation={liberoServingRotation}
          userRole={userRole}
          isCoachOrAssistant={isCoachOrAssistant}
          onOpenWhiteboard={() => setActiveTab('whiteboard')}
          onUpdatePoint={handleUpdatePoint}
          onDeletePoint={handleDeletePointById}
          onNavigateTab={(tab) => setActiveTab(tab)}
          onOpenGeminiCoach={handleOpenGeminiCoach}
          isLoggedIn={Boolean(user?.uid)}
        />
      )}

      {activeTab === 'roster' && (
        <>
          {/* Quick Action Banners: Start Game & Make a Lineup Studio */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
            {/* Quick Start Game Banner */}
            <div
              onClick={() => {
                setGameCenterInitialTab('start');
                setIsGameCenterOpen(true);
              }}
              style={{
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(5, 150, 105, 0.3))',
                border: '1.5px solid rgba(16, 185, 129, 0.5)',
                borderRadius: 'var(--radius-lg)',
                padding: '0.85rem 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(16, 185, 129, 0.2)',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    boxShadow: '0 4px 12px rgba(16, 185, 129, 0.4)',
                    flexShrink: 0
                  }}
                >
                  <VolleyballIcon size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#f8fafc' }}>
                    Start Game Wizard
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#a7f3d0' }}>
                    Match setup & coin toss
                  </div>
                </div>
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: 900, color: '#34d399' }}>Start →</span>
            </div>

            {/* 📋 6-2 Make a Lineup Studio Banner */}
            <div
              onClick={() => setIsLineupStudioOpen(true)}
              style={{
                background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(126, 34, 206, 0.3))',
                border: '1.5px solid rgba(168, 85, 247, 0.5)',
                borderRadius: 'var(--radius-lg)',
                padding: '0.85rem 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(168, 85, 247, 0.2)',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, #a855f7, #7c3aed)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    boxShadow: '0 4px 12px rgba(168, 85, 247, 0.4)',
                    flexShrink: 0
                  }}
                >
                  <Sparkles size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#f8fafc' }}>
                    Make a Lineup (6-2 Studio)
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#e9d5ff' }}>
                    AI stats, presets & injury subs
                  </div>
                </div>
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: 900, color: '#c084fc' }}>Open Studio →</span>
            </div>
          </div>

          {/* Stats Ribbon (Roster Size, Captain, Starting 6, Setters) */}
          <div className="stats-ribbon">
            <div className="stat-card">
              <div className="stat-icon-wrapper" style={{ background: 'rgba(255, 107, 53, 0.15)', color: 'var(--accent-orange)' }}>
                <Users size={22} />
              </div>
              <div>
                <div className="stat-val">{totalPlayers}</div>
                <div className="stat-label">Roster Size</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon-wrapper" style={{ background: 'rgba(168, 85, 247, 0.15)', color: '#c084fc' }}>
                <Shield size={22} />
              </div>
              <div>
                <div className="stat-val">{captain ? `#${captain.number}` : 'None'}</div>
                <div className="stat-label">Captain: {captain?.name ? captain.name.split(' ')[0] : '—'}</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#34d399' }}>
                <Trophy size={22} />
              </div>
              <div>
                <div className="stat-val">{startersCount}/6</div>
                <div className="stat-label">Starting 6 Set</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon-wrapper" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa' }}>
                <Sparkles size={22} />
              </div>
              <div>
                <div className="stat-val">{setters}</div>
                <div className="stat-label">Setters</div>
              </div>
            </div>
          </div>

          {/* Roster Controls & Filters Bar */}
          <div className="controls-bar">
            <div className="search-filter-group">
              <div className="search-box">
                <Search size={16} />
                <input
                  type="text"
                  placeholder="Search name, jersey #, or position..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <select
                className="filter-select"
                value={positionFilter}
                onChange={(e) => setPositionFilter(e.target.value)}
                aria-label="Filter by Position"
              >
                <option value="ALL">All Positions</option>
                <option value="Setter">Setters</option>
                <option value="Outside Hitter">Outside Hitters</option>
                <option value="Middle Blocker">Middle Blockers</option>
                <option value="Libero">Liberos</option>
                <option value="Opposite Hitter">Opposites</option>
                <option value="Defensive Specialist">Defensive Specialists</option>
              </select>

              <select
                className="filter-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort Roster"
              >
                <option value="number-asc">Sort: Number (Low to High)</option>
                <option value="number-desc">Sort: Number (High to Low)</option>
                <option value="name">Sort: Player Name (A-Z)</option>
                <option value="position">Sort: Position</option>
              </select>
            </div>

            <button className="btn btn-primary" onClick={handleOpenAdd}>
              <Plus size={16} />
              <span>New Player</span>
            </button>
          </div>

          {/* Roster Cards Grid */}
          {filteredRoster.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <Users size={36} />
              </div>
              <h3 style={{ fontSize: '1.2rem', color: '#ffffff', fontWeight: 700 }}>
                {searchTerm || positionFilter !== 'ALL' ? 'No matching players found' : 'No players in roster yet'}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', maxWidth: '400px' }}>
                {searchTerm || positionFilter !== 'ALL'
                  ? 'Try adjusting your search query or position filter.'
                  : 'Start building your volleyball roster by adding player names and jersey numbers.'}
              </p>
              <button className="btn btn-primary" onClick={handleOpenAdd}>
                <Plus size={16} /> Add First Player
              </button>
            </div>
          ) : (
            <div className="roster-grid">
              {filteredRoster.map((player) => (
                <PlayerCard
                  key={player.id}
                  player={player}
                  onEdit={handleOpenEdit}
                  onDelete={handleDeletePlayer}
                  onDuplicate={handleDuplicatePlayer}
                  roster={roster}
                />
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === 'court' && (
        <CourtView
          roster={roster}
          lineup={lineup}
          setLineup={setLineup}
          startingLineup={startingLineup}
          setStartingLineup={setStartingLineup}
          rotation={rotation}
          setRotation={setRotation}
          phase={phase}
          setPhase={setPhase}
          liberoExchanges={liberoExchanges}
          setLiberoExchanges={setLiberoExchanges}
          liberoServingRotation={liberoServingRotation}
          setLiberoServingRotation={setLiberoServingRotation}
          subHistory={subHistory}
          setSubHistory={setSubHistory}
          maxSubs={maxSubs}
          setMaxSubs={setMaxSubs}
          enforcePositionLock={enforcePositionLock}
          setEnforcePositionLock={setEnforcePositionLock}
          onUpdatePlayerPosition={handleUpdatePlayerPosition}
          matchStats={matchStats}
          savedPresets={savedLineupPresets}
          onSavePreset={handleSaveLineupPreset}
          onDeletePreset={handleDeleteLineupPreset}
          onApplyPresetLineup={handleApplyLineupFromStudio}
          onOpenLineupStudio={() => setIsLineupStudioOpen(true)}
          onOpenR2LineupCard={() => setIsR2LineupCardOpen(true)}
          onOpenMatchWizard={() => setIsMatchWizardOpen(true)}
          onRallyWonByUs={handleRallyWonByUs}
          onRallyWonByOpponent={handleRallyWonByOpponent}
          onStartNewSet={handleStartNewSet}
          onArchiveMatch={handleArchiveMatch}
          onResetScore={handleResetScore}
          onResetFullMatch={handleResetFullMatch}
          onNavigateTab={(tab) => setActiveTab(tab)}
          onUpdateMatchDetails={handleUpdateMatchDetails}
        />
      )}

      {activeTab === 'formations' && (
        <FormationsView
          roster={roster}
          lineup={lineup}
          setLineup={setLineup}
          startingLineup={startingLineup}
          setStartingLineup={setStartingLineup}
          rotation={rotation}
          setRotation={setRotation}
          phase={phase}
          setPhase={setPhase}
          liberoExchanges={liberoExchanges}
          setLiberoExchanges={setLiberoExchanges}
          liberoServingRotation={liberoServingRotation}
          setLiberoServingRotation={setLiberoServingRotation}
          subHistory={subHistory}
          setSubHistory={setSubHistory}
          maxSubs={maxSubs}
          enforcePositionLock={enforcePositionLock}
          onSelectRotation={handleUpdateRotation}
          onUpdatePlayerPosition={handleUpdatePlayerPosition}
          onNavigateTab={(tab, rot) => {
            setActiveTab(tab);
            if (rot) setRotation(rot);
          }}
          matchStats={matchStats}
          onRallyWonByUs={handleRallyWonByUs}
          onRallyWonByOpponent={handleRallyWonByOpponent}
          onStartNewSet={handleStartNewSet}
          onArchiveMatch={handleArchiveMatch}
          onResetScore={handleResetScore}
          onResetFullMatch={handleResetFullMatch}
        />
      )}

      {activeTab === 'stats' && (
        <MatchStatsView
          matchStats={matchStats}
          setMatchStats={setMatchStats}
          roster={roster}
          teamSettings={teamSettings}
          onResetScore={handleResetScore}
          onStartNewSet={handleStartNewSet}
          onResetFullMatch={handleResetFullMatch}
          onNavigateTab={(tab, rot) => {
            setActiveTab(tab);
            if (rot) setRotation(rot);
          }}
          matchHistory={matchHistory}
          onArchiveMatch={handleArchiveMatch}
          onDeleteMatchHistory={handleDeleteMatchHistory}
          onOpenMatchSetup={() => setIsMatchSetupModalOpen(true)}
          onOpenPlayingTime={() => setIsPlayingTimeOpen(true)}
          onUpdatePoint={handleUpdatePoint}
          onDeletePoint={handleDeletePointById}
          onOpenGeminiCoach={handleOpenGeminiCoach}
          isLoggedIn={Boolean(user?.uid)}
        />
      )}

      {/* Official NFHS / High School Athletic Union Scoresheet & Lineup View */}
      {activeTab === 'official-sheet' && (
        <OfficialRosterLineupSheetView
          roster={roster}
          startingLineup={startingLineup}
          lineup={lineup}
          teamSettings={teamSettings}
          matchStats={matchStats}
          phase={phase}
          rotation={rotation}
          savedLineupPresets={savedLineupPresets}
          onNavigateTab={(tab, rot) => {
            setActiveTab(tab);
            if (rot) setRotation(rot);
          }}
        />
      )}

      {/* Dedicated Volleyball Practice Drills & 2D Animated Lab Page */}
      {activeTab === 'drills' && (
        <DrillHubPage
          onBack={() => setActiveTab('roster')}
          onNavigateToWhiteboard={() => setActiveTab('whiteboard')}
          practicePlan={practicePlan}
          onUpdatePracticePlan={handleUpdatePracticePlan}
          savedPracticePlans={savedPracticePlans}
          onUpdateSavedPracticePlans={handleUpdateSavedPracticePlans}
          favoriteIds={favoriteDrills}
          onUpdateFavorites={handleUpdateFavoriteDrills}
          activeTeam={activeTeamObj}
          teams={teams}
          onImportPlan={handleImportSharedPracticePlan}
          user={user}
          syncStatus={syncStatus}
          lastSyncTime={lastSyncTime}
          onManualSync={handleManualSync}
          onOpenAuth={() => {
            setAuthModalTab('login');
            setIsAuthModalOpen(true);
          }}
        />
      )}

      {/* Dedicated Tactical Volleyball Whiteboard & Chalkboard Page */}
      {activeTab === 'whiteboard' && (
        <WhiteboardPage
          lineup={lineup}
          roster={roster}
          rotation={rotation}
          teamSettings={teamSettings}
          onBack={() => setActiveTab('roster')}
          onNavigateToDrills={() => setActiveTab('drills')}
        />
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        initialTab={authModalTab}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={(authUser) => {
          setUser(authUser);
          storageService.setCachedUser(authUser);
        }}
      />

      {/* Team Manager Modal */}
      <TeamManagerModal
        isOpen={isTeamManagerModalOpen}
        onClose={() => setIsTeamManagerModalOpen(false)}
        teams={teams}
        activeTeamId={activeTeamId}
        onSelectTeam={handleSelectTeam}
        onCreateTeam={handleCreateTeam}
        onDuplicateTeam={handleDuplicateTeam}
        onDeleteTeam={handleDeleteTeam}
        onJoinTeam={handleJoinTeam}
        onOpenShareModal={handleOpenShare}
        user={user}
      />

      {/* Share Team Modal */}
      <ShareTeamModal
        isOpen={isShareModalOpen}
        onClose={() => {
          setIsShareModalOpen(false);
          setTeamToShare(null);
        }}
        activeTeam={teamToShare || activeTeamObj}
        user={user}
        onShareCodeGenerated={handleShareCodeGenerated}
      />

      {/* Tournament & Match Setup Modal */}
      <MatchSetupModal
        isOpen={isMatchSetupModalOpen}
        onClose={() => setIsMatchSetupModalOpen(false)}
        matchStats={matchStats}
        maxSubs={maxSubs}
        onUpdateMatchDetails={handleUpdateMatchDetails}
        onStartFreshMatch={handleStartFreshMatch}
      />

      {/* 3-Step Start Match & Rules Wizard */}
      <MatchWizardModal
        isOpen={isMatchWizardOpen}
        onClose={() => setIsMatchWizardOpen(false)}
        matchStats={matchStats}
        matchHistory={matchHistory}
        roster={roster}
        currentLineup={lineup}
        teamSettings={teamSettings}
        onStartFreshMatch={handleStartFreshMatch}
      />

      {/* Tournament Day Hub (Slide-up Mobile Sheet) */}
      <TournamentDayHubModal
        isOpen={isTournamentDayHubOpen}
        onClose={() => setIsTournamentDayHubOpen(false)}
        matchStats={matchStats}
        matchHistory={matchHistory}
        onUpdateMatchDetails={handleUpdateMatchDetails}
        onStartFreshMatch={handleStartFreshMatch}
        onStartNewSet={handleStartNewSet}
        onArchiveMatch={handleArchiveMatch}
        onDeleteMatchHistory={handleDeleteMatchHistory}
        onSelectSetNumber={handleSelectSetNumber}
        onOpenMatchWizard={() => setIsMatchWizardOpen(true)}
        onOpenShareModal={handleOpenShare}
        activeTeam={activeTeamObj}
      />

      {/* Unified Game Operations Center */}
      <GameCenterModal
        isOpen={isGameCenterOpen}
        onClose={() => setIsGameCenterOpen(false)}
        initialTab={gameCenterInitialTab}
        matchStats={matchStats}
        matchHistory={matchHistory}
        daySchedule={daySchedule}
        onUpdateDaySchedule={handleUpdateDaySchedule}
        onUpdateMatchDetails={handleUpdateMatchDetails}
        onStartFreshMatch={handleStartFreshMatch}
        onQuickStartScrimmage={handleQuickStartScrimmage}
        onStartScheduledMatch={handleStartScheduledMatch}
        onArchiveMatch={handleArchiveMatch}
        onDeleteMatchHistory={handleDeleteMatchHistory}
        onOpenPdfExport={() => setActiveTab('stats')}
        onOpenMatchWizard={() => setIsMatchWizardOpen(true)}
        onOpenLineupStudio={() => setIsLineupStudioOpen(true)}
        roster={roster}
        lineup={lineup}
      />

      {/* Guided Set Intermission & Side Switch Break Modal */}
      <SetBreakModal
        isOpen={isSetBreakOpen}
        onClose={() => setIsSetBreakOpen(false)}
        completedSet={lastCompletedSet}
        matchStats={matchStats}
        roster={roster}
        lineup={lineup}
        startingLineup={startingLineup}
        currentPhase={phase}
        onConfirmStartNextSet={handleConfirmStartNextSet}
        onOpenMatchRecap={() => setIsMatchRecapOpen(true)}
      />

      {/* Broadcast Post-Match Box Score & Recap Modal */}
      <MatchRecapModal
        isOpen={isMatchRecapOpen}
        onClose={() => setIsMatchRecapOpen(false)}
        matchStats={matchStats}
        roster={roster}
        onConfirmArchive={handleArchiveMatch}
        onOpenPdfExport={() => setActiveTab('stats')}
        onStartNextMatchFromQueue={handleStartScheduledMatch}
        nextScheduledMatch={daySchedule.find(s => s.status === 'upcoming' || s.status === 'ready')}
      />

      {/* Firebase Cloud Settings Modal */}
      <FirebaseSettingsModal
        isOpen={isFirebaseSettingsModalOpen}
        onClose={() => setIsFirebaseSettingsModalOpen(false)}
        onConfigSaved={() => {
          handleManualSync();
        }}
        onTriggerSync={handleManualSync}
      />

      {/* Player Add/Edit Modal */}
      <PlayerModal
        isOpen={isPlayerModalOpen}
        onClose={() => {
          setIsPlayerModalOpen(false);
          setPlayerToEdit(null);
        }}
        onSave={handleSavePlayer}
        playerToEdit={playerToEdit}
        teamSettings={teamSettings}
        roster={roster}
      />

      {/* Import / Export Backup Modal */}
      <ImportExportModal
        isOpen={isImportExportModalOpen}
        onClose={() => setIsImportExportModalOpen(false)}
        onRosterUpdated={(newRoster) => {
          setRoster(newRoster);
          storageService.saveRoster(newRoster);
          syncCloudImmediately({ roster: newRoster });
        }}
      />

      {/* 🎯 Volleyball Drills & Animated Practice Hub Modal */}
      <DrillCenterModal
        isOpen={isDrillsModalOpen}
        onClose={() => setIsDrillsModalOpen(false)}
        practicePlan={practicePlan}
        onUpdatePracticePlan={handleUpdatePracticePlan}
        favoriteIds={favoriteDrills}
        onUpdateFavorites={handleUpdateFavoriteDrills}
        user={user}
        syncStatus={syncStatus}
      />

      {/* 🎁 Incoming Shared Practice Plan Preview (?plan=...) */}
      <SharePracticePlanModal
        isOpen={Boolean(incomingSharedPlan)}
        onClose={() => setIncomingSharedPlan(null)}
        incomingSharedPlan={incomingSharedPlan}
        activeTeam={activeTeamObj}
        teams={teams}
        user={user}
        onImportPlan={handleImportSharedPracticePlan}
      />

      {/* 📋 6-2 Make a Lineup & Rotation Studio */}
      {isLineupStudioOpen && (
        <LineupStudioModal
          isOpen={isLineupStudioOpen}
          onClose={() => setIsLineupStudioOpen(false)}
          roster={roster}
          lineup={lineup}
          startingLineup={startingLineup}
          matchStats={matchStats}
          matchHistory={matchHistory}
          savedPresets={savedLineupPresets}
          onSavePreset={handleSaveLineupPreset}
          onDeletePreset={handleDeleteLineupPreset}
          onApplyLineup={handleApplyLineupFromStudio}
          onUpdateRosterPlayer={handleUpdateRosterPlayerStatus}
          onOpenR2LineupCard={() => setIsR2LineupCardOpen(true)}
        />
      )}

      {/* 📋 Official R2 Lineup Card (USAV / NFHS / NCAA) */}
      {isR2LineupCardOpen && (
        <OfficialLineupCardModal
          isOpen={isR2LineupCardOpen}
          onClose={() => setIsR2LineupCardOpen(false)}
          roster={roster}
          lineup={lineup}
          startingLineup={startingLineup}
          rotation={rotation}
          phase={phase}
          liberoServingRotation={liberoServingRotation}
          matchStats={matchStats}
          teamName={teams.find(t => t.id === activeTeamId)?.name || teamSettings?.name || 'Our Team'}
          onApplyLineup={(newLineup, isStarting) => {
            if (isStarting) {
              setStartingLineup(newLineup);
            } else {
              setLineup(newLineup);
            }
          }}
        />
      )}

      {/* 🔔 Lock Screen & Background Match Alerts Modal */}
      {isNotificationModalOpen && (
        <NotificationSettingsModal
          isOpen={isNotificationModalOpen}
          onClose={() => setIsNotificationModalOpen(false)}
        />
      )}

      {/* 🔄 Auto-Substitution Confirmation Modal */}
      {autoSubModalData && (
        <AutoSubConfirmModal
          isOpen={Boolean(autoSubModalData)}
          onClose={handleDeclineAutoSub}
          onDecline={handleDeclineAutoSub}
          onConfirmSub={handleConfirmAutoSub}
          incomingPlayer={autoSubModalData.incomingPlayer}
          outgoingPlayer={autoSubModalData.outgoingPlayer}
          targetZone={autoSubModalData.targetZone}
          zoneNum={autoSubModalData.zoneNum}
          zoneName={autoSubModalData.zoneName}
          reason={autoSubModalData.reason}
          ruleNote={autoSubModalData.ruleNote}
          benchPlayers={roster.filter(p => !Object.values(lineup).includes(p.id))}
        />
      )}

      {/* 🧠✨ Gemini AI Head Coach Tactical Advisor & Huddle Pep Talk */}
      {isGeminiCoachOpen && (
        <GeminiCoachModal
          isOpen={isGeminiCoachOpen}
          onClose={() => {
            setIsGeminiCoachOpen(false);
            setGeminiCoachQuestion('');
          }}
          user={user}
          onOpenAuthModal={() => {
            setIsGeminiCoachOpen(false);
            setAuthModalTab('login');
            setIsAuthModalOpen(true);
          }}
          matchStats={matchStats}
          roster={roster}
          courtLineup={lineup}
          rotation={rotation}
          phase={phase}
          opponentName={matchStats?.opponentName || 'Opponent'}
          teamSettings={teamSettings}
          initialQuestion={geminiCoachQuestion}
        />
      )}

      {/* 📱 Gym Sideline HUD Mode (15-20ft High-Contrast Sideline Display) */}
      {isGymHudOpen && (
        <GymSidelineHUDModal
          isOpen={isGymHudOpen}
          onClose={() => setIsGymHudOpen(false)}
          matchStats={matchStats}
          lineup={lineup}
          roster={roster}
          rotation={rotation}
          phase={phase}
          liberoServingRotation={liberoServingRotation}
          liberoExchanges={liberoExchanges}
          onPlusUs={handleRallyWonByUs}
          onPlusOpponent={handleRallyWonByOpponent}
          onUndoLastPoint={handleUndoLastPoint}
          onCallTimeout={handleCallTimeout}
          onOpenR2LineupCard={() => setIsR2LineupCardOpen(true)}
          onOpenGeminiCoach={handleOpenGeminiCoach}
          teamName={teams.find(t => t.id === activeTeamId)?.name || teamSettings?.name || 'Our Team'}
        />
      )}

      {/* ⏱️ Playing Time & Rotations Tracker Modal */}
      {isPlayingTimeOpen && (
        <PlayingTimeModal
          isOpen={isPlayingTimeOpen}
          onClose={() => setIsPlayingTimeOpen(false)}
          roster={roster}
          pointHistory={matchStats?.pointHistory || []}
          matchStats={matchStats}
          currentLineup={lineup}
          teamName={teams.find(t => t.id === activeTeamId)?.name || teamSettings?.name || 'Our Team'}
        />
      )}
    </div>
  );
}
