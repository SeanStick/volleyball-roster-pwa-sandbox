import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Search,
  Sparkles,
  Flame,
  Target,
  Shield,
  Layers,
  Zap,
  ShieldAlert,
  Trophy,
  Clock,
  Users,
  Bookmark,
  BookmarkCheck,
  Play,
  Pause,
  RotateCcw,
  ArrowLeft,
  CheckCircle2,
  ListOrdered,
  Plus,
  Minus,
  Trash2,
  Printer,
  ChevronRight,
  ChevronLeft,
  ChevronUp,
  ChevronDown,
  Dumbbell,
  PenTool,
  Star,
  Volume2,
  Maximize2,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  BookOpen,
  ClipboardList,
  Timer,
  FileText,
  Type,
  Cloud,
  RefreshCw,
  Save,
  FolderOpen,
  Share2,
  Download
} from 'lucide-react';
import {
  DRILL_CATEGORIES,
  VOLLEYBALL_DRILLS,
  PRACTICE_PLAN_TEMPLATES,
  drillStorage,
  normalizePracticePlanItems
} from '../services/drillsData';
import { soundEffectsService } from '../services/soundEffectsService';
import DrillAnimationPlayer from './DrillAnimationPlayer';
import SharePracticePlanModal from './SharePracticePlanModal';
import '../styles/drills.css';
import '../styles/whiteboard.css';

export default function DrillHubPage({
  onBack,
  onNavigateToWhiteboard,
  practicePlan: externalPracticePlan,
  onUpdatePracticePlan,
  savedPracticePlans: externalSavedPlans,
  onUpdateSavedPracticePlans,
  favoriteIds: externalFavoriteIds,
  onUpdateFavorites,
  activeTeam,
  teams = [],
  onImportPlan,
  user,
  syncStatus = 'synced',
  lastSyncTime = '',
  onManualSync,
  onOpenAuth
}) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [playerGroupFilter, setPlayerGroupFilter] = useState('all'); // 'all' | 'solo_pair' | 'small_group' | 'team'
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const [selectedDrillId, setSelectedDrillId] = useState(
    VOLLEYBALL_DRILLS[0]?.id || 'warmup-3step-approach'
  );

  // Tablet/Mobile mode ('studio' | 'library') + Desktop collapsible sidebar for iPad Mini Landscape split view
  const [tabletPane, setTabletPane] = useState('studio');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Full-Screen "Show Team / Huddle" Mode & Large Text
  const [isHuddleMode, setIsHuddleMode] = useState(false);
  const [isLargePrint, setIsLargePrint] = useState(false);

  // Synced Step-by-Step + Animation Phase & Checked Steps
  const [syncedPhaseIndex, setSyncedPhaseIndex] = useState(0);
  const [activeStepHighlight, setActiveStepHighlight] = useState(0);
  const [checkedSteps, setCheckedSteps] = useState({}); // { [drillId]: number[] }
  const [activeGuideTab, setActiveGuideTab] = useState('howto'); // 'howto' | 'coaching' | 'timer' | 'sheet'

  // Persisted & Cloud-Synced Favorites & Practice Plan
  const [localFavoriteIds, setLocalFavoriteIds] = useState(() => drillStorage.getFavorites());
  const [localPracticePlan, setLocalPracticePlan] = useState(() => drillStorage.getPracticePlan());
  const [localSavedPlans, setLocalSavedPlans] = useState(() => drillStorage.getSavedPracticePlans());
  const [newPresetName, setNewPresetName] = useState('');
  const [isPlanDrawerOpen, setIsPlanDrawerOpen] = useState(false);
  const [shareModalState, setShareModalState] = useState(null); // { items, name } | null
  const [activePlanStepIdx, setActivePlanStepIdx] = useState(null); // Live Practice Session Runner index

  const favoriteIds = Array.isArray(externalFavoriteIds) ? externalFavoriteIds : localFavoriteIds;
  const practicePlan = Array.isArray(externalPracticePlan)
    ? externalPracticePlan
    : localPracticePlan;
  const savedPracticePlans = Array.isArray(externalSavedPlans)
    ? externalSavedPlans
    : localSavedPlans;

  const setFavoriteIds = (updater) => {
    if (onUpdateFavorites) {
      onUpdateFavorites(updater);
    } else {
      setLocalFavoriteIds((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        drillStorage.saveFavorites(next);
        return next;
      });
    }
  };

  const setPracticePlan = (updater) => {
    if (onUpdatePracticePlan) {
      onUpdatePracticePlan(updater);
    } else {
      setLocalPracticePlan((prev) => {
        const rawNext = typeof updater === 'function' ? updater(prev) : updater;
        const norm = normalizePracticePlanItems(rawNext);
        drillStorage.savePracticePlan(norm);
        return norm;
      });
    }
  };

  const setSavedPracticePlans = (updater) => {
    if (onUpdateSavedPracticePlans) {
      onUpdateSavedPracticePlans(updater);
    } else {
      setLocalSavedPlans((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        drillStorage.saveSavedPracticePlans(next);
        return next;
      });
    }
  };

  // Live Gym Countdown Timer & Drill Scoreboard
  const [timerSecondsLeft, setTimerSecondsLeft] = useState(600);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [scoreTeamA, setScoreTeamA] = useState(0);
  const [scoreTeamB, setScoreTeamB] = useState(0);
  const [repStreak, setRepStreak] = useState(0);

  const detailTopRef = useRef(null);

  // Filtered drills
  const filteredDrills = useMemo(() => {
    return VOLLEYBALL_DRILLS.filter((d) => {
      const matchesCat = activeCategory === 'all' || d.category === activeCategory;
      const matchesDiff =
        difficultyFilter === 'all' ||
        d.difficulty.toLowerCase() === difficultyFilter.toLowerCase();
      const matchesFav = !onlyFavorites || favoriteIds.includes(d.id);

      let matchesGroup = true;
      if (playerGroupFilter === 'solo_pair') {
        matchesGroup = d.minPlayers <= 2;
      } else if (playerGroupFilter === 'small_group') {
        matchesGroup = d.minPlayers <= 5 && d.maxPlayers >= 3;
      } else if (playerGroupFilter === 'team') {
        matchesGroup = d.maxPlayers >= 8;
      }

      const q = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.overview.toLowerCase().includes(q) ||
        d.categoryLabel.toLowerCase().includes(q) ||
        d.equipment.some((eq) => eq.toLowerCase().includes(q)) ||
        d.instructions.some((ins) => ins.toLowerCase().includes(q)) ||
        d.coachingKeys.some((ck) => ck.toLowerCase().includes(q));

      return matchesCat && matchesDiff && matchesFav && matchesGroup && matchesSearch;
    });
  }, [activeCategory, difficultyFilter, onlyFavorites, favoriteIds, playerGroupFilter, searchTerm]);

  // Active selected drill
  const activeDrill = useMemo(() => {
    return (
      VOLLEYBALL_DRILLS.find((d) => d.id === selectedDrillId) ||
      filteredDrills[0] ||
      VOLLEYBALL_DRILLS[0]
    );
  }, [selectedDrillId, filteredDrills]);

  const currentFilteredIdx = useMemo(() => {
    if (!activeDrill) return -1;
    return filteredDrills.findIndex((d) => d.id === activeDrill.id);
  }, [filteredDrills, activeDrill]);

  // Reset drill-local timer & highlights when switching drills
  useEffect(() => {
    if (!activeDrill) return;
    setSyncedPhaseIndex(0);
    setActiveStepHighlight(0);
    setIsTimerRunning(false);
    const planItem = practicePlan.find((item) => item.id === activeDrill.id);
    const mins = planItem?.customMinutes || activeDrill.durationMinutes || 10;
    setTimerSecondsLeft(mins * 60);
  }, [activeDrill?.id]);

  // Live Gym Countdown Tick
  useEffect(() => {
    if (!isTimerRunning) return undefined;
    const interval = setInterval(() => {
      setTimerSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsTimerRunning(false);
          soundEffectsService.playTimeoutAlertSound('us');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  // Select drill & smoothly bring into view on iPad Mini portrait
  const handleSelectDrill = (drillId) => {
    setSelectedDrillId(drillId);
    setTabletPane('studio');
    if (detailTopRef.current && window.innerWidth <= 940) {
      setTimeout(() => {
        detailTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  // Prev / Next Drill Stepper
  const handleStepDrill = (delta) => {
    if (filteredDrills.length === 0) return;
    const baseIdx = currentFilteredIdx >= 0 ? currentFilteredIdx : 0;
    const nextIdx = Math.min(filteredDrills.length - 1, Math.max(0, baseIdx + delta));
    if (filteredDrills[nextIdx]) {
      handleSelectDrill(filteredDrills[nextIdx].id);
    }
  };

  // Toggle Favorite
  const handleToggleFavorite = (drillId, e) => {
    if (e) e.stopPropagation();
    setFavoriteIds((prev) =>
      prev.includes(drillId) ? prev.filter((id) => id !== drillId) : [...prev, drillId]
    );
  };

  // Practice Plan Management
  const isDrillInPlan = (drillId) => practicePlan.some((item) => item.id === drillId);

  const handleTogglePlan = (drillId, e) => {
    if (e) e.stopPropagation();
    setPracticePlan((prev) =>
      prev.some((item) => item.id === drillId)
        ? prev.filter((item) => item.id !== drillId)
        : [...prev, { id: drillId, customMinutes: null }]
    );
  };

  const handleMovePlanItem = (index, direction) => {
    setPracticePlan((prev) => {
      const next = [...prev];
      const target = index + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const handleAdjustPlanMinutes = (drillId, delta) => {
    const drillObj = VOLLEYBALL_DRILLS.find((d) => d.id === drillId);
    if (!drillObj) return;
    setPracticePlan((prev) =>
      prev.map((item) => {
        if (item.id !== drillId) return item;
        const current = item.customMinutes || drillObj.durationMinutes || 10;
        const updated = Math.max(3, Math.min(60, current + delta));
        return { ...item, customMinutes: updated };
      })
    );
  };

  const handleLoadTemplate = (template) => {
    const validItems = template.drillIds
      .filter((id) => VOLLEYBALL_DRILLS.some((d) => d.id === id))
      .map((id) => ({ id, customMinutes: null }));
    setPracticePlan(validItems);
    if (validItems[0]) {
      setSelectedDrillId(validItems[0].id);
      setActivePlanStepIdx(0);
      setTabletPane('studio');
    }
  };

  const planEntries = useMemo(() => {
    return practicePlan
      .map((item) => {
        const drill = VOLLEYBALL_DRILLS.find((d) => d.id === item.id);
        if (!drill) return null;
        return {
          drill,
          minutes: item.customMinutes || drill.durationMinutes || 12
        };
      })
      .filter(Boolean);
  }, [practicePlan]);

  const totalPlanMinutes = planEntries.reduce((sum, entry) => sum + entry.minutes, 0);

  // Toggle execution step check
  const handleStepTap = (stepIdx) => {
    setActiveStepHighlight(stepIdx);
    const phaseCount = activeDrill?.animationData?.phases?.length || 1;
    // Map instruction index proportionally or directly to court animation phase
    const mappedPhase = Math.min(
      phaseCount - 1,
      Math.floor((stepIdx / Math.max(1, activeDrill.instructions.length)) * phaseCount)
    );
    setSyncedPhaseIndex(mappedPhase);
  };

  const handleToggleStepDone = (stepIdx, e) => {
    e.stopPropagation();
    if (!activeDrill) return;
    setCheckedSteps((prev) => {
      const current = prev[activeDrill.id] || [];
      const next = current.includes(stepIdx)
        ? current.filter((i) => i !== stepIdx)
        : [...current, stepIdx];
      return { ...prev, [activeDrill.id]: next };
    });
  };

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Flame':
        return <Flame size={15} />;
      case 'Target':
        return <Target size={15} />;
      case 'Shield':
        return <Shield size={15} />;
      case 'Layers':
        return <Layers size={15} />;
      case 'Zap':
        return <Zap size={15} />;
      case 'ShieldAlert':
        return <ShieldAlert size={15} />;
      case 'Trophy':
        return <Trophy size={15} />;
      default:
        return <Sparkles size={15} />;
    }
  };

  const activeDrillChecked = checkedSteps[activeDrill?.id] || [];

  return (
    <div className="drills-page-container">
      {/* =========================================================================
          1. COMPACT IPAD MINI HERO BANNER
         ========================================================================= */}
      <div className="drills-hero-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '13px',
              background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 4px 16px rgba(59, 130, 246, 0.45)',
              flexShrink: 0
            }}
          >
            <Dumbbell size={22} />
          </div>
          <div style={{ minWidth: 0 }}>
            <h2
              style={{
                fontSize: '1.15rem',
                fontWeight: 900,
                color: '#f8fafc',
                margin: 0,
                letterSpacing: '-0.3px'
              }}
            >
              Volleyball Practice &amp; Drill Lab ({VOLLEYBALL_DRILLS.length} Drills)
            </h2>
            <p style={{ fontSize: '0.76rem', color: '#93c5fd', margin: '0.1rem 0 0 0', fontWeight: 700 }}>
              iPad Huddle 2D court animations, step-by-step teaching guides &amp; live gym timer
            </p>
          </div>
        </div>

        <div className="drills-hero-actions">
          <div className="coaching-nav-pills">
            {onNavigateToWhiteboard && (
              <button
                type="button"
                className="coaching-nav-pill"
                onClick={onNavigateToWhiteboard}
                title="Tactical Chalkboard & Whiteboard"
              >
                <PenTool size={14} />
                <span>Whiteboard</span>
              </button>
            )}
            <button type="button" className="coaching-nav-pill active">
              <Dumbbell size={14} />
              <span>Drills Lab</span>
            </button>
          </div>

          {/* Practice Plan Pill */}
          <button
            type="button"
            onClick={() => setIsPlanDrawerOpen(!isPlanDrawerOpen)}
            style={{
              minHeight: '38px',
              background:
                planEntries.length > 0
                  ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.35), rgba(5, 150, 105, 0.45))'
                  : 'rgba(255, 255, 255, 0.06)',
              border:
                planEntries.length > 0
                  ? '1.5px solid #10b981'
                  : '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: '999px',
              padding: '0.4rem 0.9rem',
              color: planEntries.length > 0 ? '#a7f3d0' : '#e2e8f0',
              fontSize: '0.8rem',
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              cursor: 'pointer'
            }}
          >
            <ListOrdered size={15} color={planEntries.length > 0 ? '#34d399' : '#94a3b8'} />
            <span>Practice Plan ({planEntries.length})</span>
            {planEntries.length > 0 && (
              <span
                style={{
                  background: '#10b981',
                  color: '#090e1a',
                  padding: '0.08rem 0.42rem',
                  borderRadius: '999px',
                  fontSize: '0.7rem',
                  fontWeight: 900
                }}
              >
                {totalPlanMinutes}m
              </span>
            )}
          </button>

          {onBack && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onBack}
              style={{
                minHeight: '38px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.78rem',
                fontWeight: 800,
                padding: '0.4rem 0.8rem'
              }}
            >
              <ArrowLeft size={15} />
              <span>Team</span>
            </button>
          )}
        </div>
      </div>

      {/* =========================================================================
          ACTIVE PRACTICE SESSION RUNNER RIBBON (WHEN RUNNING TODAY'S PLAN)
         ========================================================================= */}
      {activePlanStepIdx !== null && planEntries[activePlanStepIdx] && (
        <div className="practice-runner-ribbon">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <span
              style={{
                background: '#10b981',
                color: '#06101f',
                fontWeight: 900,
                fontSize: '0.72rem',
                padding: '0.2rem 0.55rem',
                borderRadius: '999px'
              }}
            >
              LIVE PRACTICE • DRILL {activePlanStepIdx + 1} OF {planEntries.length}
            </span>
            <strong style={{ color: '#f8fafc', fontSize: '0.88rem' }}>
              {planEntries[activePlanStepIdx].drill.title} ({planEntries[activePlanStepIdx].minutes}m)
            </strong>
            {planEntries[activePlanStepIdx + 1] && (
              <span style={{ fontSize: '0.76rem', color: '#93c5fd' }}>
                Next: {planEntries[activePlanStepIdx + 1].drill.title}
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <button
              type="button"
              className="drill-stepper-btn"
              disabled={activePlanStepIdx === 0}
              onClick={() => {
                const prev = activePlanStepIdx - 1;
                setActivePlanStepIdx(prev);
                handleSelectDrill(planEntries[prev].drill.id);
              }}
            >
              <ChevronLeft size={15} /> Prev
            </button>
            <button
              type="button"
              className="drill-stepper-btn"
              disabled={activePlanStepIdx >= planEntries.length - 1}
              onClick={() => {
                const nxt = activePlanStepIdx + 1;
                setActivePlanStepIdx(nxt);
                handleSelectDrill(planEntries[nxt].drill.id);
              }}
              style={{ background: 'rgba(16, 185, 129, 0.28)', borderColor: '#10b981', color: '#a7f3d0' }}
            >
              Next Plan Drill <ChevronRight size={15} />
            </button>
            <button
              type="button"
              className="drill-stepper-btn"
              onClick={() => setActivePlanStepIdx(null)}
              title="Exit Practice Runner"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          2. HORIZONTAL CATEGORY CHIPS BAR
         ========================================================================= */}
      <div className="drills-categories-bar" role="tablist" aria-label="Drill Categories">
        {DRILL_CATEGORIES.map((cat) => {
          const isSel = activeCategory === cat.id;
          const count =
            cat.id === 'all'
              ? VOLLEYBALL_DRILLS.length
              : VOLLEYBALL_DRILLS.filter((d) => d.category === cat.id).length;

          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSel}
              className={`drills-category-chip ${isSel ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory(cat.id);
                const firstInCat =
                  cat.id === 'all'
                    ? VOLLEYBALL_DRILLS[0]
                    : VOLLEYBALL_DRILLS.find((d) => d.category === cat.id);
                if (firstInCat && tabletPane === 'studio') {
                  setSelectedDrillId(firstInCat.id);
                }
              }}
              style={{
                borderColor: isSel ? cat.color : 'rgba(255, 255, 255, 0.1)',
                background: isSel ? `${cat.color}33` : 'rgba(15, 23, 42, 0.78)'
              }}
            >
              <span style={{ color: cat.color, display: 'inline-flex' }}>
                {getCategoryIcon(cat.icon)}
              </span>
              <span>{cat.label}</span>
              <span className="drills-category-count">{count}</span>
            </button>
          );
        })}
      </div>

      {/* =========================================================================
          3. IPAD MINI PORTRAIT / MOBILE MODE SWITCHER (<= 940PX)
         ========================================================================= */}
      <div ref={detailTopRef} style={{ scrollMarginTop: '8.5rem' }} className="drills-tablet-switcher">
        <button
          type="button"
          className={`drills-tablet-switch-btn ${tabletPane === 'library' ? 'active' : ''}`}
          onClick={() => setTabletPane('library')}
        >
          <BookOpen size={16} />
          <span>Browse Library ({filteredDrills.length})</span>
        </button>
        <button
          type="button"
          className={`drills-tablet-switch-btn ${tabletPane === 'studio' ? 'active' : ''}`}
          onClick={() => setTabletPane('studio')}
        >
          <Play size={16} />
          <span>Active Drill Studio</span>
        </button>
      </div>

      {/* =========================================================================
          4. MAIN WORKSPACE (SIDEBAR LIBRARY + DRILL TEACHING STUDIO)
         ========================================================================= */}
      <div
        className={`drills-main-layout ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}
      >
        {/* -----------------------------------------------------------------
            LEFT SIDEBAR: SMART FILTERS & DRILL BROWSER
           ----------------------------------------------------------------- */}
        {!isSidebarCollapsed && (
          <div className={`drills-sidebar ${tabletPane !== 'library' ? 'tablet-hidden' : ''}`}>
            {/* Search Input with Instant Clear */}
            <div style={{ position: 'relative' }}>
              <Search
                size={15}
                color="#94a3b8"
                style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                className="form-control"
                placeholder="Search skill, zone, cue, or gear..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ paddingLeft: '2.15rem', paddingRight: searchTerm ? '2rem' : '0.75rem', fontSize: '0.84rem', minHeight: '40px' }}
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  style={{
                    position: 'absolute',
                    right: '0.5rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(255,255,255,0.1)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '22px',
                    height: '22px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#cbd5e1',
                    cursor: 'pointer'
                  }}
                  aria-label="Clear search"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            {/* Skill Level Pills + Starred Filter */}
            <div className="drills-filter-pills-row">
              {[
                { id: 'all', label: 'All Levels' },
                { id: 'beginner', label: 'Beginner' },
                { id: 'intermediate', label: 'Interm.' },
                { id: 'advanced', label: 'Advanced' }
              ].map((lv) => (
                <button
                  key={lv.id}
                  type="button"
                  className={`drills-mini-filter-pill ${difficultyFilter === lv.id ? 'active' : ''}`}
                  onClick={() => setDifficultyFilter(lv.id)}
                >
                  {lv.label}
                </button>
              ))}

              <button
                type="button"
                className={`drills-mini-filter-pill fav-pill ${onlyFavorites ? 'active' : ''}`}
                onClick={() => setOnlyFavorites(!onlyFavorites)}
                title="Show Starred Favorite Drills"
              >
                <Star size={12} fill={onlyFavorites ? '#f59e0b' : 'none'} color="#f59e0b" />
                <span>Saved ({favoriteIds.length})</span>
              </button>
            </div>

            {/* Roster Size at Practice Filter */}
            <div className="drills-filter-pills-row">
              {[
                { id: 'all', label: 'Any Roster' },
                { id: 'solo_pair', label: '1-2 Pair' },
                { id: 'small_group', label: '3-5 Group' },
                { id: 'team', label: '6+ Team' }
              ].map((grp) => (
                <button
                  key={grp.id}
                  type="button"
                  className={`drills-mini-filter-pill ${playerGroupFilter === grp.id ? 'active' : ''}`}
                  onClick={() => setPlayerGroupFilter(grp.id)}
                >
                  <Users size={11} />
                  <span>{grp.label}</span>
                </button>
              ))}
            </div>

            {/* Result Count */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '0.74rem',
                color: '#94a3b8',
                padding: '0 0.15rem'
              }}
            >
              <span>
                Showing <strong style={{ color: '#f8fafc' }}>{filteredDrills.length}</strong> Drills
              </span>
              {(difficultyFilter !== 'all' || playerGroupFilter !== 'all' || onlyFavorites || searchTerm) && (
                <button
                  type="button"
                  onClick={() => {
                    setDifficultyFilter('all');
                    setPlayerGroupFilter('all');
                    setOnlyFavorites(false);
                    setSearchTerm('');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#60a5fa',
                    fontSize: '0.73rem',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  Reset Filters
                </button>
              )}
            </div>

            {/* Scrollable Drill Cards */}
            <div className="drills-scroll-list">
              {filteredDrills.length === 0 ? (
                <div style={{ padding: '2rem 1rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.84rem' }}>
                  No drills match those filters. Tap <strong>Reset Filters</strong> above to see all {VOLLEYBALL_DRILLS.length} drills!
                </div>
              ) : (
                filteredDrills.map((drill) => {
                  const isSelected = activeDrill?.id === drill.id;
                  const inPlan = isDrillInPlan(drill.id);
                  const isFav = favoriteIds.includes(drill.id);

                  return (
                    <div
                      key={drill.id}
                      className={`drill-browser-card ${isSelected ? 'is-selected' : ''} ${inPlan ? 'in-plan' : ''}`}
                      onClick={() => handleSelectDrill(drill.id)}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.35rem' }}>
                        <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                          <span
                            style={{
                              fontSize: '0.66rem',
                              fontWeight: 800,
                              color: '#38bdf8',
                              background: 'rgba(56, 189, 248, 0.15)',
                              padding: '0.1rem 0.38rem',
                              borderRadius: '5px'
                            }}
                          >
                            {drill.categoryLabel}
                          </span>
                          <span
                            style={{
                              fontSize: '0.66rem',
                              fontWeight: 800,
                              color:
                                drill.difficulty === 'Beginner'
                                  ? '#34d399'
                                  : drill.difficulty === 'Intermediate'
                                  ? '#fbbf24'
                                  : '#f87171',
                              background: 'rgba(255, 255, 255, 0.06)',
                              padding: '0.1rem 0.38rem',
                              borderRadius: '5px'
                            }}
                          >
                            {drill.difficulty}
                          </span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                          <button
                            type="button"
                            onClick={(e) => handleToggleFavorite(drill.id, e)}
                            style={{ background: 'none', border: 'none', padding: '0.25rem', cursor: 'pointer' }}
                            title={isFav ? 'Remove Favorite' : 'Star Favorite Drill'}
                          >
                            <Star
                              size={16}
                              color={isFav ? '#f59e0b' : '#64748b'}
                              fill={isFav ? '#f59e0b' : 'none'}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleTogglePlan(drill.id, e)}
                            style={{ background: 'none', border: 'none', padding: '0.25rem', cursor: 'pointer' }}
                            title={inPlan ? 'Remove from Practice Plan' : 'Add to Practice Plan'}
                          >
                            {inPlan ? (
                              <BookmarkCheck size={17} color="#10b981" />
                            ) : (
                              <Bookmark size={17} color="#64748b" />
                            )}
                          </button>
                        </div>
                      </div>

                      <h4
                        style={{
                          fontSize: '0.9rem',
                          fontWeight: 900,
                          color: '#f8fafc',
                          margin: 0,
                          lineHeight: 1.3
                        }}
                      >
                        {drill.title}
                      </h4>

                      <p
                        style={{
                          fontSize: '0.75rem',
                          color: '#94a3b8',
                          margin: 0,
                          lineHeight: 1.35,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden'
                        }}
                      >
                        {drill.overview}
                      </p>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: '0.72rem',
                          color: '#cbd5e1',
                          paddingTop: '0.3rem',
                          borderTop: '1px solid rgba(255, 255, 255, 0.06)'
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Clock size={12} color="#60a5fa" /> {drill.durationMinutes}m •{' '}
                          <Users size={12} color="#c084fc" /> {drill.minPlayers}-{drill.maxPlayers}p
                        </span>
                        <span
                          style={{
                            color: isSelected ? '#60a5fa' : '#34d399',
                            fontWeight: 800,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.15rem'
                          }}
                        >
                          <span>Open</span>
                          <ChevronRight size={13} />
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* -----------------------------------------------------------------
            RIGHT DRILL TEACHING STUDIO (COURT + HOW-TO-DO-IT GUIDE)
           ----------------------------------------------------------------- */}
        {activeDrill && (
          <div className={`drills-detail-view ${tabletPane !== 'studio' ? 'tablet-hidden' : ''}`}>
            {/* Top Navigation Bar: Sidebar Split Toggle + Prev/Next Flashcard Stepper */}
            <div className="drill-studio-nav-strip">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                {/* Desktop / iPad Landscape Split-Screen Focus Toggle */}
                <button
                  type="button"
                  className="drill-stepper-btn drills-desktop-only"
                  onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                  title={
                    isSidebarCollapsed
                      ? 'Show Drill Library Sidebar'
                      : 'Hide Sidebar for Side-by-Side Court & Steps View'
                  }
                >
                  {isSidebarCollapsed ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
                  <span>{isSidebarCollapsed ? 'Show Library' : 'Side-by-Side Focus'}</span>
                </button>

                {/* Prev / Next Drill Flashcard Flipper */}
                <div className="drill-nav-stepper">
                  <button
                    type="button"
                    className="drill-stepper-btn"
                    onClick={() => handleStepDrill(-1)}
                    disabled={currentFilteredIdx <= 0}
                  >
                    <ChevronLeft size={15} />
                    <span>Prev</span>
                  </button>
                  <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#94a3b8', padding: '0 0.35rem' }}>
                    {currentFilteredIdx >= 0
                      ? `${currentFilteredIdx + 1} / ${filteredDrills.length}`
                      : activeDrill.categoryLabel}
                  </span>
                  <button
                    type="button"
                    className="drill-stepper-btn"
                    onClick={() => handleStepDrill(1)}
                    disabled={currentFilteredIdx < 0 || currentFilteredIdx >= filteredDrills.length - 1}
                  >
                    <span>Next</span>
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>

              {/* Action Buttons: Star, Add to Plan, Show Team Huddle */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="drill-stepper-btn"
                  onClick={() => handleToggleFavorite(activeDrill.id)}
                  style={{
                    borderColor: favoriteIds.includes(activeDrill.id) ? '#f59e0b' : undefined,
                    color: favoriteIds.includes(activeDrill.id) ? '#fde68a' : undefined
                  }}
                >
                  <Star
                    size={15}
                    color="#f59e0b"
                    fill={favoriteIds.includes(activeDrill.id) ? '#f59e0b' : 'none'}
                  />
                  <span>{favoriteIds.includes(activeDrill.id) ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  type="button"
                  className="drill-stepper-btn"
                  onClick={() => handleTogglePlan(activeDrill.id)}
                  style={{
                    background: isDrillInPlan(activeDrill.id)
                      ? 'rgba(16, 185, 129, 0.22)'
                      : 'rgba(255, 255, 255, 0.06)',
                    borderColor: isDrillInPlan(activeDrill.id)
                      ? '#10b981'
                      : 'rgba(255, 255, 255, 0.14)',
                    color: isDrillInPlan(activeDrill.id) ? '#6ee7b7' : '#e2e8f0'
                  }}
                >
                  {isDrillInPlan(activeDrill.id) ? (
                    <>
                      <BookmarkCheck size={15} color="#10b981" />
                      <span>In Plan</span>
                    </>
                  ) : (
                    <>
                      <Plus size={15} />
                      <span>Add to Plan</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  className="drill-stepper-btn"
                  onClick={() => setIsHuddleMode(true)}
                  style={{
                    background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.28), rgba(234, 88, 12, 0.36))',
                    borderColor: '#f59e0b',
                    color: '#fef3c7'
                  }}
                >
                  <Maximize2 size={14} />
                  <span>Huddle View</span>
                </button>
              </div>
            </div>

            {/* Title & Visual Quick-Specs */}
            <div>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                <span
                  style={{
                    background: 'rgba(59, 130, 246, 0.22)',
                    color: '#93c5fd',
                    padding: '0.15rem 0.55rem',
                    borderRadius: '6px',
                    fontSize: '0.73rem',
                    fontWeight: 800
                  }}
                >
                  {activeDrill.categoryLabel}
                </span>
                <span
                  style={{
                    background: 'rgba(245, 158, 11, 0.18)',
                    color: '#fbbf24',
                    padding: '0.15rem 0.55rem',
                    borderRadius: '6px',
                    fontSize: '0.73rem',
                    fontWeight: 800
                  }}
                >
                  {activeDrill.difficulty}
                </span>
                <span
                  style={{
                    background: 'rgba(168, 85, 247, 0.2)',
                    color: '#e9d5ff',
                    padding: '0.15rem 0.55rem',
                    borderRadius: '6px',
                    fontSize: '0.73rem',
                    fontWeight: 800
                  }}
                >
                  Intensity: {activeDrill.intensity}
                </span>
              </div>

              <h2
                style={{
                  fontSize: '1.35rem',
                  fontWeight: 900,
                  color: '#f8fafc',
                  margin: '0 0 0.65rem 0',
                  lineHeight: 1.24
                }}
              >
                {activeDrill.title}
              </h2>

              {/* Visual At-a-Glance Specs Tiles */}
              <div className="drill-specs-strip">
                <div className="drill-spec-tile">
                  <Users size={17} color="#c084fc" />
                  <div>
                    <div style={{ fontSize: '0.66rem', color: '#94a3b8', fontWeight: 800 }}>PLAYERS</div>
                    <div style={{ fontSize: '0.84rem', color: '#f8fafc', fontWeight: 900 }}>
                      {activeDrill.minPlayers}–{activeDrill.maxPlayers} Athletes
                    </div>
                  </div>
                </div>

                <div className="drill-spec-tile">
                  <Clock size={17} color="#60a5fa" />
                  <div>
                    <div style={{ fontSize: '0.66rem', color: '#94a3b8', fontWeight: 800 }}>DURATION</div>
                    <div style={{ fontSize: '0.84rem', color: '#f8fafc', fontWeight: 900 }}>
                      {activeDrill.durationMinutes} Minutes
                    </div>
                  </div>
                </div>

                <div className="drill-spec-tile">
                  <Target size={17} color="#34d399" />
                  <div>
                    <div style={{ fontSize: '0.66rem', color: '#94a3b8', fontWeight: 800 }}>COURT SPACE</div>
                    <div style={{ fontSize: '0.84rem', color: '#f8fafc', fontWeight: 900 }}>
                      {activeDrill.animationData?.courtType === 'full' ? 'Full Court' : 'Half Court'}
                    </div>
                  </div>
                </div>

                <div className="drill-spec-tile">
                  <Flame size={17} color="#fb923c" />
                  <div>
                    <div style={{ fontSize: '0.66rem', color: '#94a3b8', fontWeight: 800 }}>ANIMATION</div>
                    <div style={{ fontSize: '0.84rem', color: '#f8fafc', fontWeight: 900 }}>
                      {activeDrill.animationData?.phases?.length || 1} Live Phases
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* =========================================================================
                SIDE-BY-SIDE COURT + HOW-TO-DO-IT GUIDE GRID
               ========================================================================= */}
            <div
              className={`drill-studio-split-grid ${
                isSidebarCollapsed ? 'split-active' : 'auto-wide-split'
              }`}
            >
              {/* LEFT / TOP: 2D ANIMATED COURT DEMONSTRATION */}
              <DrillAnimationPlayer
                drill={activeDrill}
                controlledPhaseIndex={syncedPhaseIndex}
                onPhaseChange={(idx) => setSyncedPhaseIndex(idx)}
                onToggleHuddle={() => setIsHuddleMode(true)}
              />

              {/* RIGHT / BOTTOM: USER-FRIENDLY TABBED "HOW TO DO IT" GUIDE */}
              <div className="drill-guide-panel">
                <div className="drill-guide-tabs" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeGuideTab === 'howto'}
                    className={`drill-guide-tab ${activeGuideTab === 'howto' ? 'active' : ''}`}
                    onClick={() => setActiveGuideTab('howto')}
                  >
                    <ClipboardList size={15} />
                    <span>How To Do It</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeGuideTab === 'coaching'}
                    className={`drill-guide-tab ${activeGuideTab === 'coaching' ? 'active' : ''}`}
                    onClick={() => setActiveGuideTab('coaching')}
                  >
                    <CheckCircle2 size={15} />
                    <span>Coaching Keys</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeGuideTab === 'timer'}
                    className={`drill-guide-tab ${activeGuideTab === 'timer' ? 'active' : ''}`}
                    onClick={() => setActiveGuideTab('timer')}
                  >
                    <Timer size={15} />
                    <span>Timer &amp; Score</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeGuideTab === 'sheet'}
                    className={`drill-guide-tab ${activeGuideTab === 'sheet' ? 'active' : ''}`}
                    onClick={() => setActiveGuideTab('sheet')}
                  >
                    <FileText size={15} />
                    <span>Full Sheet</span>
                  </button>
                </div>

                {/* -------------------------------------------------------------
                    TAB 1: HOW TO DO IT (GOAL + COURT SETUP + INTERACTIVE STEPS)
                   ------------------------------------------------------------- */}
                {(activeGuideTab === 'howto' || activeGuideTab === 'sheet') && (
                  <>
                    {/* Purpose / Goal */}
                    <div
                      style={{
                        background: 'rgba(15, 23, 42, 0.9)',
                        border: '1px solid rgba(56, 189, 248, 0.3)',
                        borderRadius: '14px',
                        padding: '0.85rem 0.95rem'
                      }}
                    >
                      <div
                        style={{
                          fontSize: '0.73rem',
                          fontWeight: 900,
                          color: '#38bdf8',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                          marginBottom: '0.25rem'
                        }}
                      >
                        Why We Run This Drill
                      </div>
                      <p style={{ fontSize: '0.88rem', color: '#e2e8f0', lineHeight: 1.5, margin: 0 }}>
                        {activeDrill.overview}
                      </p>
                    </div>

                    {/* Where Everyone Starts (Court Setup + Equipment Chips) */}
                    <div
                      style={{
                        background: 'rgba(15, 23, 42, 0.9)',
                        border: '1px solid rgba(251, 191, 36, 0.32)',
                        borderRadius: '14px',
                        padding: '0.85rem 0.95rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.55rem'
                      }}
                    >
                      <div
                        style={{
                          fontSize: '0.73rem',
                          fontWeight: 900,
                          color: '#fbbf24',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px'
                        }}
                      >
                        1. Court Setup &amp; Gear
                      </div>
                      <p style={{ fontSize: '0.86rem', color: '#f1f5f9', lineHeight: 1.48, margin: 0 }}>
                        {activeDrill.setup}
                      </p>
                      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', paddingTop: '0.15rem' }}>
                        {activeDrill.equipment.map((eq, i) => (
                          <span
                            key={i}
                            style={{
                              fontSize: '0.73rem',
                              fontWeight: 800,
                              color: '#a7f3d0',
                              background: 'rgba(16, 185, 129, 0.14)',
                              border: '1px solid rgba(16, 185, 129, 0.3)',
                              padding: '0.18rem 0.55rem',
                              borderRadius: '999px'
                            }}
                          >
                            ✓ {eq}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Step-by-Step Execution */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '0 0.2rem'
                        }}
                      >
                        <span
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: 900,
                            color: '#60a5fa',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px'
                          }}
                        >
                          2. Step-by-Step How To Run It
                        </span>
                        <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
                          Tap a step to sync court
                        </span>
                      </div>

                      {activeDrill.instructions.map((inst, i) => {
                        const isHighlighted = activeStepHighlight === i;
                        const isDone = activeDrillChecked.includes(i);
                        return (
                          <div
                            key={i}
                            role="button"
                            tabIndex={0}
                            className={`drill-step-card ${isHighlighted ? 'is-active' : ''} ${
                              isDone ? 'is-checked' : ''
                            }`}
                            onClick={() => handleStepTap(i)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') handleStepTap(i);
                            }}
                          >
                            <button
                              type="button"
                              className="drill-step-badge"
                              onClick={(e) => handleToggleStepDone(i, e)}
                              title="Mark step explained/checked"
                              style={{ border: 'none', cursor: 'pointer' }}
                            >
                              {isDone ? '✓' : i + 1}
                            </button>
                            <div
                              style={{
                                fontSize: '0.88rem',
                                color: '#f8fafc',
                                lineHeight: 1.48,
                                flex: 1
                              }}
                            >
                              {inst}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}

                {/* -------------------------------------------------------------
                    TAB 2: COACHING KEYS & VARIATIONS
                   ------------------------------------------------------------- */}
                {(activeGuideTab === 'coaching' || activeGuideTab === 'sheet') && (
                  <>
                    <div
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(16, 185, 129, 0.16), rgba(15, 23, 42, 0.94))',
                        border: '1.5px solid rgba(16, 185, 129, 0.45)',
                        borderRadius: '14px',
                        padding: '0.95rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.55rem'
                      }}
                    >
                      <div
                        style={{
                          fontSize: '0.76rem',
                          fontWeight: 900,
                          color: '#34d399',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem'
                        }}
                      >
                        <CheckCircle2 size={16} color="#10b981" />
                        <span>Key Coaching Cues (What to Shout &amp; Watch)</span>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        {activeDrill.coachingKeys.map((cue, i) => (
                          <div
                            key={i}
                            style={{
                              background: 'rgba(6, 12, 24, 0.55)',
                              borderRadius: '10px',
                              padding: '0.6rem 0.75rem',
                              display: 'flex',
                              gap: '0.55rem',
                              alignItems: 'flex-start',
                              fontSize: '0.87rem',
                              color: '#f1f5f9',
                              lineHeight: 1.45
                            }}
                          >
                            <span style={{ color: '#34d399', fontWeight: 900 }}>★</span>
                            <span>{cue}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {activeDrill.variations && activeDrill.variations.length > 0 && (
                      <div
                        style={{
                          background: 'rgba(15, 23, 42, 0.9)',
                          border: '1px solid rgba(192, 132, 252, 0.35)',
                          borderRadius: '14px',
                          padding: '0.95rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.5rem'
                        }}
                      >
                        <div
                          style={{
                            fontSize: '0.76rem',
                            fontWeight: 900,
                            color: '#c084fc',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px'
                          }}
                        >
                          Make It Easier or Harder (Progressions)
                        </div>
                        {activeDrill.variations.map((v, i) => (
                          <div
                            key={i}
                            style={{
                              background: 'rgba(255, 255, 255, 0.04)',
                              borderRadius: '10px',
                              padding: '0.55rem 0.75rem',
                              fontSize: '0.85rem',
                              color: '#e2e8f0',
                              lineHeight: 1.45
                            }}
                          >
                            <strong style={{ color: '#d8b4fe' }}>Option {i + 1}:</strong> {v}
                          </div>
                        ))}
                      </div>
                    )}

                    {activeGuideTab === 'sheet' && (
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => window.print()}
                        style={{
                          minHeight: '42px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.45rem',
                          fontWeight: 800
                        }}
                      >
                        <Printer size={16} />
                        <span>Print Drill Sheet</span>
                      </button>
                    )}
                  </>
                )}

                {/* -------------------------------------------------------------
                    TAB 3: BUILT-IN SIDELINE GYM TIMER, WHISTLE & DRILL SCOREBOARD
                   ------------------------------------------------------------- */}
                {activeGuideTab === 'timer' && (
                  <div className="drill-timer-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span
                        style={{
                          fontSize: '0.76rem',
                          fontWeight: 900,
                          color: '#93c5fd',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px'
                        }}
                      >
                        Sideline Drill Timer
                      </span>
                      <button
                        type="button"
                        onClick={() => soundEffectsService.playTimeoutAlertSound('us')}
                        style={{
                          minHeight: '38px',
                          padding: '0.35rem 0.8rem',
                          borderRadius: '999px',
                          border: '1.5px solid #f59e0b',
                          background: 'rgba(245, 158, 11, 0.2)',
                          color: '#fef3c7',
                          fontSize: '0.78rem',
                          fontWeight: 900,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          cursor: 'pointer'
                        }}
                      >
                        <Volume2 size={15} />
                        <span>Blow Whistle</span>
                      </button>
                    </div>

                    <div
                      className={`drill-clock-readout ${isTimerRunning ? 'running' : ''} ${
                        timerSecondsLeft === 0 ? 'expired' : ''
                      }`}
                    >
                      {formatTimer(timerSecondsLeft)}
                    </div>

                    {/* Timer Controls */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '0.45rem',
                        flexWrap: 'wrap'
                      }}
                    >
                      <button
                        type="button"
                        className="drill-stepper-btn"
                        onClick={() => setTimerSecondsLeft((s) => Math.max(0, s - 60))}
                      >
                        -1m
                      </button>
                      <button
                        type="button"
                        className={`drill-play-btn ${isTimerRunning ? 'is-playing' : ''}`}
                        onClick={() => setIsTimerRunning(!isTimerRunning)}
                      >
                        {isTimerRunning ? (
                          <>
                            <Pause size={16} fill="currentColor" /> Pause Timer
                          </>
                        ) : (
                          <>
                            <Play size={16} fill="currentColor" /> Start Drill
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        className="drill-stepper-btn"
                        onClick={() => setTimerSecondsLeft((s) => s + 60)}
                      >
                        +1m
                      </button>
                      <button
                        type="button"
                        className="drill-stepper-btn"
                        onClick={() => {
                          setIsTimerRunning(false);
                          setTimerSecondsLeft((activeDrill.durationMinutes || 10) * 60);
                        }}
                      >
                        <RotateCcw size={14} /> Reset
                      </button>
                    </div>

                    {/* Quick Drill Scoreboard & Streak Tracker */}
                    <div
                      style={{
                        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                        paddingTop: '0.85rem',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '0.5rem'
                      }}
                    >
                      {/* Side A */}
                      <div
                        style={{
                          background: 'rgba(59, 130, 246, 0.14)',
                          border: '1px solid rgba(59, 130, 246, 0.4)',
                          borderRadius: '12px',
                          padding: '0.6rem',
                          textAlign: 'center'
                        }}
                      >
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#93c5fd' }}>
                          SIDE A / KINGS
                        </div>
                        <div style={{ fontSize: '1.85rem', fontWeight: 900, color: '#ffffff', margin: '0.2rem 0' }}>
                          {scoreTeamA}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.35rem' }}>
                          <button
                            type="button"
                            className="drill-stepper-btn"
                            onClick={() => setScoreTeamA((v) => Math.max(0, v - 1))}
                          >
                            <Minus size={14} />
                          </button>
                          <button
                            type="button"
                            className="drill-stepper-btn"
                            style={{ background: '#2563eb', borderColor: '#3b82f6' }}
                            onClick={() => setScoreTeamA((v) => v + 1)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>

                      {/* Side B */}
                      <div
                        style={{
                          background: 'rgba(236, 72, 153, 0.14)',
                          border: '1px solid rgba(236, 72, 153, 0.4)',
                          borderRadius: '12px',
                          padding: '0.6rem',
                          textAlign: 'center'
                        }}
                      >
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#f9a8d4' }}>
                          SIDE B / CHALL.
                        </div>
                        <div style={{ fontSize: '1.85rem', fontWeight: 900, color: '#ffffff', margin: '0.2rem 0' }}>
                          {scoreTeamB}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.35rem' }}>
                          <button
                            type="button"
                            className="drill-stepper-btn"
                            onClick={() => setScoreTeamB((v) => Math.max(0, v - 1))}
                          >
                            <Minus size={14} />
                          </button>
                          <button
                            type="button"
                            className="drill-stepper-btn"
                            style={{ background: '#db2777', borderColor: '#ec4899' }}
                            onClick={() => setScoreTeamB((v) => v + 1)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>

                      {/* Rep / Rally Streak */}
                      <div
                        style={{
                          background: 'rgba(16, 185, 129, 0.14)',
                          border: '1px solid rgba(16, 185, 129, 0.4)',
                          borderRadius: '12px',
                          padding: '0.6rem',
                          textAlign: 'center'
                        }}
                      >
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#6ee7b7' }}>
                          REP STREAK
                        </div>
                        <div style={{ fontSize: '1.85rem', fontWeight: 900, color: '#ffffff', margin: '0.2rem 0' }}>
                          {repStreak}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.35rem' }}>
                          <button
                            type="button"
                            className="drill-stepper-btn"
                            onClick={() => setRepStreak(0)}
                            title="Zero Streak"
                          >
                            0
                          </button>
                          <button
                            type="button"
                            className="drill-stepper-btn"
                            style={{ background: '#059669', borderColor: '#10b981' }}
                            onClick={() => setRepStreak((v) => v + 1)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setScoreTeamA(0);
                        setScoreTeamB(0);
                        setRepStreak(0);
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#94a3b8',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}
                    >
                      Reset All Scores
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* =========================================================================
          5. FULL-SCREEN IPAD MINI "SHOW TEAM / HUDDLE" PRESENTATION MODAL
         ========================================================================= */}
      {isHuddleMode && activeDrill && (
        <div className="drill-huddle-overlay" role="dialog" aria-modal="true" aria-label="Team Huddle Drill Presentation">
          <div className="drill-huddle-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', minWidth: 0 }}>
              <span
                style={{
                  background: '#f59e0b',
                  color: '#090e1a',
                  fontWeight: 900,
                  fontSize: '0.72rem',
                  padding: '0.2rem 0.55rem',
                  borderRadius: '6px',
                  flexShrink: 0
                }}
              >
                HUDDLE VIEW
              </span>
              <h2
                style={{
                  fontSize: '1.15rem',
                  fontWeight: 900,
                  color: '#ffffff',
                  margin: 0,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}
              >
                {activeDrill.title}
              </h2>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="drill-stepper-btn"
                onClick={() => setIsLargePrint(!isLargePrint)}
                style={{
                  borderColor: isLargePrint ? '#38bdf8' : undefined,
                  color: isLargePrint ? '#bae6fd' : undefined
                }}
              >
                <Type size={15} />
                <span>{isLargePrint ? 'Standard Text' : 'Large Huddle Text'}</span>
              </button>

              <button
                type="button"
                className="drill-stepper-btn"
                onClick={() => handleStepDrill(-1)}
                disabled={currentFilteredIdx <= 0}
              >
                <ChevronLeft size={15} /> Prev
              </button>
              <button
                type="button"
                className="drill-stepper-btn"
                onClick={() => handleStepDrill(1)}
                disabled={currentFilteredIdx < 0 || currentFilteredIdx >= filteredDrills.length - 1}
              >
                Next <ChevronRight size={15} />
              </button>

              <button
                type="button"
                onClick={() => setIsHuddleMode(false)}
                style={{
                  minHeight: '38px',
                  padding: '0.35rem 0.85rem',
                  borderRadius: '10px',
                  border: '1.5px solid #ef4444',
                  background: 'rgba(239, 68, 68, 0.22)',
                  color: '#fecaca',
                  fontSize: '0.8rem',
                  fontWeight: 900,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  cursor: 'pointer'
                }}
              >
                <X size={16} />
                <span>Done</span>
              </button>
            </div>
          </div>

          <div className="drill-huddle-grid">
            <DrillAnimationPlayer
              drill={activeDrill}
              controlledPhaseIndex={syncedPhaseIndex}
              onPhaseChange={(idx) => setSyncedPhaseIndex(idx)}
              onToggleHuddle={() => setIsHuddleMode(false)}
              isHuddleMode
            />

            <div className={`drill-huddle-steps-panel ${isLargePrint ? 'large-text' : ''}`}>
              <div
                style={{
                  background: 'rgba(251, 191, 36, 0.12)',
                  border: '1px solid rgba(251, 191, 36, 0.35)',
                  borderRadius: '12px',
                  padding: '0.75rem 0.85rem'
                }}
              >
                <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#fbbf24', marginBottom: '0.2rem' }}>
                  WHERE TO STAND (COURT SETUP) • {activeDrill.minPlayers}-{activeDrill.maxPlayers} PLAYERS
                </div>
                <div className="huddle-step-text" style={{ fontSize: '0.9rem', color: '#f8fafc', lineHeight: 1.45 }}>
                  {activeDrill.setup}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 900, color: '#60a5fa' }}>
                  HOW TO DO IT — STEP BY STEP (TAP TO SYNC COURT)
                </div>
                {activeDrill.instructions.map((inst, idx) => (
                  <div
                    key={idx}
                    role="button"
                    tabIndex={0}
                    className={`drill-step-card ${activeStepHighlight === idx ? 'is-active' : ''}`}
                    onClick={() => handleStepTap(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') handleStepTap(idx);
                    }}
                  >
                    <span className="drill-step-badge">{idx + 1}</span>
                    <span
                      className="huddle-step-text"
                      style={{ fontSize: '0.92rem', color: '#f8fafc', lineHeight: 1.45 }}
                    >
                      {inst}
                    </span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  background: 'rgba(16, 185, 129, 0.14)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  borderRadius: '12px',
                  padding: '0.75rem 0.85rem'
                }}
              >
                <div style={{ fontSize: '0.74rem', fontWeight: 900, color: '#34d399', marginBottom: '0.35rem' }}>
                  COACHING FOCUS CUES
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', color: '#e2e8f0' }}>
                  {activeDrill.coachingKeys.map((cue, idx) => (
                    <li
                      key={idx}
                      className="huddle-step-text"
                      style={{ fontSize: '0.88rem', marginBottom: '0.25rem', lineHeight: 1.42 }}
                    >
                      {cue}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          6. PERSISTED PRACTICE PLAN BUILDER & TEMPLATES DRAWER
         ========================================================================= */}
      {isPlanDrawerOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            background: '#080d19',
            borderTop: '2.5px solid #10b981',
            padding: '1.1rem 1.25rem calc(1.1rem + env(safe-area-inset-bottom, 0px))',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem',
            maxHeight: '62dvh',
            overflowY: 'auto',
            WebkitOverflowScrolling: 'touch',
            boxShadow: '0 -20px 50px rgba(0, 0, 0, 0.88)',
            zIndex: 1600
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: '1.02rem', fontWeight: 900, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                <ListOrdered size={18} color="#10b981" />
                <span>Practice Plan Builder</span>
                {user?.uid ? (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      padding: '0.16rem 0.55rem',
                      borderRadius: '999px',
                      background:
                        syncStatus === 'syncing'
                          ? 'rgba(59, 130, 246, 0.2)'
                          : syncStatus === 'error'
                          ? 'rgba(239, 68, 68, 0.2)'
                          : 'rgba(16, 185, 129, 0.18)',
                      border:
                        syncStatus === 'syncing'
                          ? '1px solid rgba(59, 130, 246, 0.45)'
                          : syncStatus === 'error'
                          ? '1px solid rgba(239, 68, 68, 0.45)'
                          : '1px solid rgba(16, 185, 129, 0.45)',
                      color:
                        syncStatus === 'syncing'
                          ? '#93c5fd'
                          : syncStatus === 'error'
                          ? '#fca5a5'
                          : '#6ee7b7'
                    }}
                  >
                    <Cloud size={12} />
                    <span>
                      {syncStatus === 'syncing'
                        ? 'Syncing across devices...'
                        : syncStatus === 'error'
                        ? 'Offline (Saved locally)'
                        : `Synced Across Devices${lastSyncTime ? ` • ${lastSyncTime}` : ''}`}
                    </span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenAuth && onOpenAuth()}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      padding: '0.18rem 0.6rem',
                      borderRadius: '999px',
                      background: 'rgba(245, 158, 11, 0.2)',
                      border: '1px solid rgba(245, 158, 11, 0.5)',
                      color: '#fde68a',
                      cursor: 'pointer'
                    }}
                  >
                    <Cloud size={12} />
                    <span>Sign in to sync across devices</span>
                  </button>
                )}
              </div>
              <div style={{ fontSize: '0.76rem', color: '#a7f3d0', marginTop: '0.1rem' }}>
                {planEntries.length} Drills • Total Session Time: <strong>{totalPlanMinutes} Minutes</strong>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              {planEntries.length > 0 ? (
                <button
                  type="button"
                  className="drill-stepper-btn"
                  onClick={() =>
                    setShareModalState({
                      items: practicePlan,
                      name: `${activeTeam?.teamName || 'Squad'} Practice Plan`
                    })
                  }
                  style={{
                    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(37, 99, 235, 0.4))',
                    borderColor: '#60a5fa',
                    color: '#ffffff'
                  }}
                  title="Share this practice plan to your other teams, another coach's VB-CODE, or AirDrop/Link"
                >
                  <Share2 size={14} />
                  <span>Share to Team</span>
                </button>
              ) : (
                <button
                  type="button"
                  className="drill-stepper-btn"
                  onClick={() => setShareModalState({ items: [], name: '' })}
                  style={{
                    background: 'rgba(245, 158, 11, 0.2)',
                    borderColor: '#f59e0b',
                    color: '#fde68a'
                  }}
                  title="Import a shared practice plan link from another coach"
                >
                  <Download size={14} />
                  <span>Import Shared Plan</span>
                </button>
              )}

              {user?.uid && onManualSync && (
                <button
                  type="button"
                  className="drill-stepper-btn"
                  onClick={() => onManualSync({ pullOnly: true })}
                  title="Pull latest practice plan from cloud"
                >
                  <RefreshCw size={14} className={syncStatus === 'syncing' ? 'animate-spin' : ''} />
                  <span>Refresh Cloud</span>
                </button>
              )}

              {planEntries.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setActivePlanStepIdx(0);
                    handleSelectDrill(planEntries[0].drill.id);
                    setIsPlanDrawerOpen(false);
                  }}
                  style={{
                    minHeight: '38px',
                    padding: '0.35rem 0.9rem',
                    borderRadius: '10px',
                    border: '1.5px solid #10b981',
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    color: '#ffffff',
                    fontSize: '0.8rem',
                    fontWeight: 900,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    cursor: 'pointer'
                  }}
                >
                  <Play size={14} fill="currentColor" />
                  <span>Run Practice Session</span>
                </button>
              )}

              {planEntries.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setPracticePlan([]);
                    setActivePlanStepIdx(null);
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#f87171',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    padding: '0.35rem 0.5rem'
                  }}
                >
                  Clear All
                </button>
              )}

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setIsPlanDrawerOpen(false)}
                style={{ minHeight: '38px', padding: '0.3rem 0.75rem' }}
              >
                Close
              </button>
            </div>
          </div>

          {/* Save Current Practice Plan as Named Cloud Preset + Saved Plans Strip */}
          {(planEntries.length > 0 || savedPracticePlans.length > 0) && (
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '0.65rem 0.8rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem'
              }}
            >
              {planEntries.length > 0 && (
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Save plan name (e.g. Tuesday Serve & Pass)..."
                    value={newPresetName}
                    onChange={(e) => setNewPresetName(e.target.value)}
                    style={{ flex: '1 1 200px', minHeight: '36px', fontSize: '0.8rem', padding: '0.3rem 0.65rem' }}
                  />
                  <button
                    type="button"
                    className="drill-stepper-btn"
                    onClick={() => {
                      const cleanTitle =
                        newPresetName.trim() ||
                        `Practice Plan (${new Date().toLocaleDateString([], { month: 'short', day: 'numeric' })})`;
                      const preset = {
                        id: `saved-plan-${Date.now()}`,
                        name: cleanTitle,
                        items: practicePlan,
                        totalMinutes: totalPlanMinutes,
                        createdAt: new Date().toISOString()
                      };
                      setSavedPracticePlans((prev) => [preset, ...prev]);
                      setNewPresetName('');
                    }}
                    style={{ background: 'rgba(59, 130, 246, 0.25)', borderColor: '#3b82f6', color: '#bfdbfe' }}
                  >
                    <Save size={14} />
                    <span>Save Named Plan</span>
                  </button>
                </div>
              )}

              {savedPracticePlans.length > 0 && (
                <div>
                  <div style={{ fontSize: '0.69rem', fontWeight: 800, color: '#93c5fd', marginBottom: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <FolderOpen size={12} />
                    <span>SAVED TEAM PRACTICE PLANS (SYNCED ACROSS DEVICES):</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    {savedPracticePlans.map((sp) => (
                      <div
                        key={sp.id}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          background: 'rgba(37, 99, 235, 0.18)',
                          border: '1px solid rgba(96, 165, 250, 0.45)',
                          borderRadius: '999px',
                          padding: '0.22rem 0.35rem 0.22rem 0.7rem'
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            const items = normalizePracticePlanItems(sp.items || []);
                            setPracticePlan(items);
                            if (items[0]) {
                              setSelectedDrillId(items[0].id);
                            }
                          }}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#f8fafc',
                            fontSize: '0.75rem',
                            fontWeight: 800,
                            cursor: 'pointer'
                          }}
                        >
                          {sp.name} ({sp.items?.length || 0})
                          {sp.sharedFromTeam ? ` • from ${sp.sharedFromTeam}` : ''}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setShareModalState({
                              items: sp.items || [],
                              name: sp.name || 'Saved Practice Plan'
                            })
                          }
                          style={{
                            background: 'rgba(59, 130, 246, 0.28)',
                            border: 'none',
                            borderRadius: '50%',
                            width: '22px',
                            height: '22px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#93c5fd',
                            cursor: 'pointer'
                          }}
                          title="Share this saved plan to another team"
                        >
                          <Share2 size={11} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setSavedPracticePlans((prev) => prev.filter((p) => p.id !== sp.id))
                          }
                          style={{
                            background: 'rgba(239, 68, 68, 0.2)',
                            border: 'none',
                            borderRadius: '50%',
                            width: '20px',
                            height: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#fca5a5',
                            cursor: 'pointer'
                          }}
                          title="Delete saved plan"
                        >
                          <X size={11} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 1-Tap Ready-to-Run Practice Templates */}
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', marginBottom: '0.35rem' }}>
              1-TAP QUICK-START PRACTICE TEMPLATES:
            </div>
            <div style={{ display: 'flex', gap: '0.45rem', overflowX: 'auto', paddingBottom: '0.2rem' }}>
              {PRACTICE_PLAN_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => handleLoadTemplate(tpl)}
                  style={{
                    minHeight: '40px',
                    padding: '0.4rem 0.75rem',
                    borderRadius: '10px',
                    border: '1px solid rgba(59, 130, 246, 0.35)',
                    background: 'rgba(30, 41, 59, 0.75)',
                    color: '#e2e8f0',
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    flexShrink: 0
                  }}
                  title={tpl.description}
                >
                  <Sparkles size={13} color="#fbbf24" />
                  <span>{tpl.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Selected Plan Drills List */}
          {planEntries.length === 0 ? (
            <div style={{ padding: '1.25rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.85rem' }}>
              Tap <strong>+ Add to Plan</strong> on any drill—or pick a 1-tap template above—to build today’s practice!
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {planEntries.map(({ drill: d, minutes }, index) => (
                <div
                  key={d.id}
                  style={{
                    background: 'rgba(30, 41, 59, 0.75)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    padding: '0.55rem 0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.6rem',
                    flexWrap: 'wrap'
                  }}
                >
                  <div
                    onClick={() => {
                      handleSelectDrill(d.id);
                      setIsPlanDrawerOpen(false);
                    }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', cursor: 'pointer', flex: 1, minWidth: '180px' }}
                  >
                    <span
                      style={{
                        background: '#10b981',
                        color: '#0f172a',
                        fontWeight: 900,
                        fontSize: '0.76rem',
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      {index + 1}
                    </span>
                    <div>
                      <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#ffffff' }}>
                        {d.title}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                        {d.categoryLabel} • {d.difficulty}
                      </div>
                    </div>
                  </div>

                  {/* Duration Stepper + Reorder + Delete */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <button
                      type="button"
                      className="drill-stepper-btn"
                      onClick={() => handleAdjustPlanMinutes(d.id, -5)}
                      title="-5 mins"
                    >
                      -5m
                    </button>
                    <span style={{ fontSize: '0.78rem', fontWeight: 900, color: '#a7f3d0', minWidth: '38px', textAlign: 'center' }}>
                      {minutes}m
                    </span>
                    <button
                      type="button"
                      className="drill-stepper-btn"
                      onClick={() => handleAdjustPlanMinutes(d.id, 5)}
                      title="+5 mins"
                    >
                      +5m
                    </button>

                    <button
                      type="button"
                      className="drill-stepper-btn"
                      disabled={index === 0}
                      onClick={() => handleMovePlanItem(index, -1)}
                      title="Move Up"
                    >
                      <ChevronUp size={14} />
                    </button>
                    <button
                      type="button"
                      className="drill-stepper-btn"
                      disabled={index === planEntries.length - 1}
                      onClick={() => handleMovePlanItem(index, 1)}
                      title="Move Down"
                    >
                      <ChevronDown size={14} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleTogglePlan(d.id)}
                      style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', padding: '0.35rem' }}
                      title="Remove from plan"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Share & Import Practice Plan Modal */}
      <SharePracticePlanModal
        isOpen={Boolean(shareModalState)}
        onClose={() => setShareModalState(null)}
        planItems={shareModalState?.items || []}
        initialPlanName={shareModalState?.name || ''}
        activeTeam={activeTeam}
        teams={teams}
        user={user}
        onOpenAuth={onOpenAuth}
        onImportPlan={(decoded, opts) => {
          if (onImportPlan) {
            onImportPlan(decoded, opts);
          } else if (decoded?.items) {
            setPracticePlan(decoded.items);
          }
        }}
      />
    </div>
  );
}
