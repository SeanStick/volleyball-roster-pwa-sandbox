import React, { useState, useMemo, useEffect } from 'react';
import {
  X,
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
  ArrowLeft,
  CheckCircle2,
  ListOrdered,
  Trash2,
  ChevronRight,
  ChevronLeft,
  Dumbbell,
  Star
} from 'lucide-react';
import {
  DRILL_CATEGORIES,
  VOLLEYBALL_DRILLS,
  drillStorage,
  normalizePracticePlanItems
} from '../services/drillsData';
import DrillAnimationPlayer from './DrillAnimationPlayer';
import '../styles/drills.css';

export default function DrillCenterModal({
  isOpen,
  onClose,
  practicePlan: externalPracticePlan,
  onUpdatePracticePlan,
  favoriteIds: externalFavoriteIds,
  onUpdateFavorites
}) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [selectedDrillId, setSelectedDrillId] = useState(null);
  const [syncedPhaseIndex, setSyncedPhaseIndex] = useState(0);
  const [localPracticePlan, setLocalPracticePlan] = useState(() => drillStorage.getPracticePlan());
  const [localFavoriteIds, setLocalFavoriteIds] = useState(() => drillStorage.getFavorites());
  const [isPlanDrawerOpen, setIsPlanDrawerOpen] = useState(false);

  const practicePlan = Array.isArray(externalPracticePlan)
    ? externalPracticePlan
    : localPracticePlan;
  const favoriteIds = Array.isArray(externalFavoriteIds)
    ? externalFavoriteIds
    : localFavoriteIds;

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

  const filteredDrills = useMemo(() => {
    return VOLLEYBALL_DRILLS.filter((d) => {
      const matchesCat = activeCategory === 'all' || d.category === activeCategory;
      const matchesDiff =
        difficultyFilter === 'all' ||
        d.difficulty.toLowerCase() === difficultyFilter.toLowerCase();
      const q = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.overview.toLowerCase().includes(q) ||
        d.categoryLabel.toLowerCase().includes(q) ||
        d.equipment.some((eq) => eq.toLowerCase().includes(q));

      return matchesCat && matchesDiff && matchesSearch;
    });
  }, [activeCategory, difficultyFilter, searchTerm]);

  const selectedDrill = useMemo(
    () => VOLLEYBALL_DRILLS.find((d) => d.id === selectedDrillId) || null,
    [selectedDrillId]
  );

  const selectedIdx = useMemo(
    () => (selectedDrill ? filteredDrills.findIndex((d) => d.id === selectedDrill.id) : -1),
    [filteredDrills, selectedDrill]
  );

  useEffect(() => {
    setSyncedPhaseIndex(0);
  }, [selectedDrillId]);

  if (!isOpen) return null;

  const isDrillInPlan = (drillId) => practicePlan.some((item) => item.id === drillId);

  const handleTogglePlan = (drillId, e) => {
    if (e) e.stopPropagation();
    setPracticePlan((prev) =>
      prev.some((item) => item.id === drillId)
        ? prev.filter((item) => item.id !== drillId)
        : [...prev, { id: drillId, customMinutes: null }]
    );
  };

  const handleToggleFavorite = (drillId, e) => {
    if (e) e.stopPropagation();
    setFavoriteIds((prev) =>
      prev.includes(drillId) ? prev.filter((id) => id !== drillId) : [...prev, drillId]
    );
  };

  const planDrills = practicePlan
    .map((item) => VOLLEYBALL_DRILLS.find((d) => d.id === item.id))
    .filter(Boolean);
  const totalPlanMinutes = planDrills.reduce((sum, d) => sum + (d.durationMinutes || 12), 0);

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

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      style={{
        zIndex: 1400,
        padding: '0.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '960px',
          maxHeight: '94dvh',
          background: 'linear-gradient(180deg, #131d36 0%, #090e1a 100%)',
          border: '1.5px solid rgba(59, 130, 246, 0.45)',
          borderRadius: '22px',
          padding: 0,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.85)'
        }}
      >
        {/* TOP HEADER */}
        <div
          style={{
            padding: '0.85rem 1.15rem',
            background: 'linear-gradient(90deg, rgba(59, 130, 246, 0.25), rgba(168, 85, 247, 0.3))',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
            flexShrink: 0
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff'
              }}
            >
              <Dumbbell size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#f8fafc', margin: 0 }}>
                Volleyball Drill Lab ({VOLLEYBALL_DRILLS.length} Drills)
              </h3>
              <p style={{ fontSize: '0.73rem', color: '#93c5fd', margin: 0, fontWeight: 700 }}>
                iPad-ready 2D court animations &amp; step-by-step execution
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <button
              type="button"
              onClick={() => setIsPlanDrawerOpen(!isPlanDrawerOpen)}
              style={{
                minHeight: '36px',
                background:
                  planDrills.length > 0
                    ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(5, 150, 105, 0.4))'
                    : 'rgba(255, 255, 255, 0.06)',
                border:
                  planDrills.length > 0
                    ? '1.5px solid #10b981'
                    : '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '999px',
                padding: '0.3rem 0.75rem',
                color: planDrills.length > 0 ? '#a7f3d0' : '#cbd5e1',
                fontSize: '0.76rem',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                cursor: 'pointer'
              }}
            >
              <ListOrdered size={14} color={planDrills.length > 0 ? '#34d399' : '#94a3b8'} />
              <span>Plan ({planDrills.length})</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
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
              <X size={17} />
            </button>
          </div>
        </div>

        {/* CATEGORY HORIZONTAL TABS */}
        {!selectedDrill && (
          <div
            style={{
              display: 'flex',
              gap: '0.4rem',
              padding: '0.55rem 1rem',
              background: 'rgba(15, 23, 42, 0.85)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
              overflowX: 'auto',
              WebkitOverflowScrolling: 'touch',
              flexShrink: 0
            }}
          >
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
                  onClick={() => setActiveCategory(cat.id)}
                  style={{
                    minHeight: '36px',
                    padding: '0.35rem 0.75rem',
                    borderRadius: '999px',
                    border: isSel
                      ? `1.5px solid ${cat.color}`
                      : '1px solid rgba(255, 255, 255, 0.08)',
                    background: isSel ? `${cat.color}28` : 'rgba(255, 255, 255, 0.03)',
                    color: isSel ? '#ffffff' : '#94a3b8',
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    flexShrink: 0
                  }}
                >
                  <span style={{ color: cat.color }}>{getCategoryIcon(cat.icon)}</span>
                  <span>{cat.label}</span>
                  <span style={{ opacity: 0.75, fontSize: '0.68rem' }}>({count})</span>
                </button>
              );
            })}
          </div>
        )}

        {/* SCROLLABLE BODY */}
        <div
          style={{
            padding: '1rem 1.15rem',
            overflowY: 'auto',
            WebkitOverflowScrolling: 'touch',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.9rem'
          }}
        >
          {selectedDrill ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setSelectedDrillId(null)}
                  style={{ minHeight: '38px', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  <ArrowLeft size={15} />
                  <span>All Drills</span>
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <button
                    type="button"
                    className="drill-stepper-btn"
                    disabled={selectedIdx <= 0}
                    onClick={() =>
                      selectedIdx > 0 && setSelectedDrillId(filteredDrills[selectedIdx - 1].id)
                    }
                  >
                    <ChevronLeft size={15} /> Prev
                  </button>
                  <button
                    type="button"
                    className="drill-stepper-btn"
                    disabled={selectedIdx < 0 || selectedIdx >= filteredDrills.length - 1}
                    onClick={() =>
                      selectedIdx >= 0 &&
                      selectedIdx < filteredDrills.length - 1 &&
                      setSelectedDrillId(filteredDrills[selectedIdx + 1].id)
                    }
                  >
                    Next <ChevronRight size={15} />
                  </button>
                  <button
                    type="button"
                    className="drill-stepper-btn"
                    onClick={() => handleTogglePlan(selectedDrill.id)}
                    style={{
                      borderColor: isDrillInPlan(selectedDrill.id) ? '#10b981' : undefined,
                      color: isDrillInPlan(selectedDrill.id) ? '#6ee7b7' : undefined
                    }}
                  >
                    {isDrillInPlan(selectedDrill.id) ? (
                      <>
                        <BookmarkCheck size={15} color="#10b981" /> In Plan
                      </>
                    ) : (
                      <>
                        <Bookmark size={15} /> + Plan
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.3rem' }}>
                  <span style={{ background: 'rgba(59, 130, 246, 0.2)', color: '#93c5fd', padding: '0.15rem 0.5rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 800 }}>
                    {selectedDrill.categoryLabel}
                  </span>
                  <span style={{ background: 'rgba(245, 158, 11, 0.2)', color: '#fbbf24', padding: '0.15rem 0.5rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 800 }}>
                    {selectedDrill.difficulty}
                  </span>
                  <span style={{ background: 'rgba(255, 255, 255, 0.06)', color: '#cbd5e1', padding: '0.15rem 0.5rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 800 }}>
                    {selectedDrill.durationMinutes}m • {selectedDrill.minPlayers}-{selectedDrill.maxPlayers} Players
                  </span>
                </div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#f8fafc', margin: 0 }}>
                  {selectedDrill.title}
                </h2>
              </div>

              <DrillAnimationPlayer
                drill={selectedDrill}
                controlledPhaseIndex={syncedPhaseIndex}
                onPhaseChange={(idx) => setSyncedPhaseIndex(idx)}
              />

              <div style={{ background: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(251, 191, 36, 0.3)', borderRadius: '12px', padding: '0.85rem' }}>
                <div style={{ fontSize: '0.74rem', fontWeight: 900, color: '#fbbf24', marginBottom: '0.25rem' }}>
                  COURT SETUP &amp; EQUIPMENT
                </div>
                <p style={{ fontSize: '0.85rem', color: '#e2e8f0', margin: '0 0 0.45rem 0', lineHeight: 1.45 }}>
                  {selectedDrill.setup}
                </p>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                  {selectedDrill.equipment.map((eq, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: '#a7f3d0',
                        background: 'rgba(16, 185, 129, 0.14)',
                        padding: '0.15rem 0.5rem',
                        borderRadius: '999px'
                      }}
                    >
                      ✓ {eq}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 900, color: '#60a5fa' }}>
                  HOW TO DO IT (TAP STEP TO SYNC COURT)
                </div>
                {selectedDrill.instructions.map((inst, i) => {
                  const phaseCount = selectedDrill.animationData?.phases?.length || 1;
                  return (
                    <div
                      key={i}
                      className="drill-step-card"
                      onClick={() =>
                        setSyncedPhaseIndex(
                          Math.min(
                            phaseCount - 1,
                            Math.floor((i / Math.max(1, selectedDrill.instructions.length)) * phaseCount)
                          )
                        )
                      }
                    >
                      <span className="drill-step-badge">{i + 1}</span>
                      <span style={{ fontSize: '0.86rem', color: '#f1f5f9', lineHeight: 1.45 }}>
                        {inst}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(15, 23, 42, 0.9))', border: '1.5px solid rgba(16, 185, 129, 0.4)', borderRadius: '12px', padding: '0.85rem' }}>
                <div style={{ fontSize: '0.76rem', fontWeight: 900, color: '#34d399', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <CheckCircle2 size={16} color="#10b981" />
                  <span>KEY COACHING POINTS</span>
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.85rem', color: '#e2e8f0', lineHeight: 1.48 }}>
                  {selectedDrill.coachingKeys.map((cue, i) => (
                    <li key={i} style={{ marginBottom: '0.25rem' }}>
                      {cue}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.5rem' }}>
                <div style={{ position: 'relative' }}>
                  <Search size={16} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search drill name, skill, or equipment..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ paddingLeft: '2.2rem', fontSize: '0.86rem', minHeight: '40px' }}
                  />
                </div>

                <select
                  className="form-control"
                  value={difficultyFilter}
                  onChange={(e) => setDifficultyFilter(e.target.value)}
                  style={{ fontSize: '0.82rem', padding: '0.4rem 0.65rem', minHeight: '40px' }}
                >
                  <option value="all">All Levels</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.76rem', color: '#94a3b8' }}>
                <span>
                  Showing <strong>{filteredDrills.length}</strong> Drills
                </span>
                {planDrills.length > 0 && (
                  <span style={{ color: '#6ee7b7' }}>
                    {planDrills.length} in Plan ({totalPlanMinutes}m)
                  </span>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '0.7rem' }}>
                {filteredDrills.map((drill) => {
                  const inPlan = isDrillInPlan(drill.id);
                  const isFav = favoriteIds.includes(drill.id);

                  return (
                    <div
                      key={drill.id}
                      className={`drill-browser-card ${inPlan ? 'in-plan' : ''}`}
                      onClick={() => setSelectedDrillId(drill.id)}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#38bdf8', background: 'rgba(56, 189, 248, 0.15)', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
                          {drill.categoryLabel}
                        </span>

                        <div style={{ display: 'flex', gap: '0.2rem' }}>
                          <button
                            type="button"
                            onClick={(e) => handleToggleFavorite(drill.id, e)}
                            style={{ background: 'none', border: 'none', padding: '0.2rem', cursor: 'pointer' }}
                          >
                            <Star size={16} color={isFav ? '#f59e0b' : '#64748b'} fill={isFav ? '#f59e0b' : 'none'} />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleTogglePlan(drill.id, e)}
                            style={{ background: 'none', border: 'none', padding: '0.2rem', cursor: 'pointer' }}
                          >
                            {inPlan ? <BookmarkCheck size={17} color="#10b981" /> : <Bookmark size={17} color="#64748b" />}
                          </button>
                        </div>
                      </div>

                      <h4 style={{ fontSize: '0.92rem', fontWeight: 900, color: '#f8fafc', margin: 0, lineHeight: 1.3 }}>
                        {drill.title}
                      </h4>

                      <p style={{ fontSize: '0.76rem', color: '#94a3b8', margin: 0, lineHeight: 1.38, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {drill.overview}
                      </p>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.35rem', borderTop: '1px solid rgba(255, 255, 255, 0.06)', fontSize: '0.72rem', color: '#cbd5e1' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                          <Clock size={12} color="#60a5fa" /> {drill.durationMinutes}m •{' '}
                          <Users size={12} color="#c084fc" /> {drill.minPlayers}-{drill.maxPlayers}
                        </span>
                        <span style={{ color: '#34d399', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '0.15rem' }}>
                          <span>Animate</span>
                          <ChevronRight size={13} />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* PRACTICE PLAN DRAWER */}
        {isPlanDrawerOpen && (
          <div
            style={{
              background: '#090e1a',
              borderTop: '2px solid #10b981',
              padding: '0.95rem 1.15rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem',
              maxHeight: '40vh',
              overflowY: 'auto'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 900, color: '#f8fafc' }}>
                Practice Plan ({planDrills.length} Drills • {totalPlanMinutes}m)
              </div>
              <button
                type="button"
                onClick={() => setPracticePlan([])}
                style={{ background: 'none', border: 'none', color: '#f87171', fontSize: '0.75rem', fontWeight: 800, cursor: 'pointer' }}
              >
                Clear
              </button>
            </div>

            {planDrills.map((d, index) => (
              <div
                key={d.id}
                onClick={() => {
                  setSelectedDrillId(d.id);
                  setIsPlanDrawerOpen(false);
                }}
                style={{
                  background: 'rgba(30, 41, 59, 0.65)',
                  borderRadius: '8px',
                  padding: '0.5rem 0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer'
                }}
              >
                <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#ffffff' }}>
                  {index + 1}. {d.title} ({d.durationMinutes}m)
                </span>
                <button
                  type="button"
                  onClick={(e) => handleTogglePlan(d.id, e)}
                  style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer' }}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
