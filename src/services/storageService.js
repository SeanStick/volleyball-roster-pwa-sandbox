import { drillStorage, normalizePracticePlanItems } from './drillsData.js';

const ROSTER_STORAGE_KEY = 'gostandoverthere_volleyball_roster_v1';
const TEAM_SETTINGS_KEY = 'gostandoverthere_team_settings_v1';
const MATCH_STATE_KEY = 'gostandoverthere_match_state_v1';
const MATCH_STATS_KEY = 'gostandoverthere_match_stats_v1';
const MATCH_HISTORY_KEY = 'gostandoverthere_match_history_v1';
const ACTIVE_TAB_KEY = 'gostandoverthere_active_tab_v1';
const TEAMS_LIST_KEY = 'gostandoverthere_teams_list_v1';
const ACTIVE_TEAM_ID_KEY = 'gostandoverthere_active_team_id_v1';
const TEAM_BUNDLES_CACHE_KEY = 'gostandoverthere_team_bundles_cache_v1';
const CACHED_USER_KEY = 'gostandoverthere_cached_user_v1';
const DAY_SCHEDULE_KEY = 'gostandoverthere_day_schedule_v1';
const SAVED_LINEUPS_KEY = 'gostandoverthere_saved_lineups_v1';
const LEGACY_ROSTER_KEY = 'spikesync_volleyball_roster_v1';
const LEGACY_TEAM_KEY = 'spikesync_team_settings_v1';
const DEFAULT_MATCH_SETTINGS_KEY = 'gostandoverthere_default_match_settings_v1';
const GEMINI_API_KEY = 'gostandoverthere_gemini_api_key_v1';
export const DEFAULT_TEAM_ID = 'team-default';

export const DEFAULT_SAVED_LINEUPS = [
  {
    id: 'preset-default-62',
    name: 'Tournament Starting 6-2',
    description: 'Textbook 6-2 rotation: S1 serving first in Zone 1, S2 in Zone 4, and Libero replacing Middle 2.',
    lineup: {
      pos1: 'p-1', // Maya Lin (Setter 1)
      pos2: 'p-2', // Chloe Rivera (OH 1)
      pos3: 'p-3', // Avery Chen (Middle 1)
      pos4: 'p-6', // Brooke Bennett (Setter 2 / Opposite)
      pos5: 'p-7', // Hailey Cooper (OH 2)
      pos6: 'p-4'  // Kendall Scott (Middle 2 / DS)
    },
    liberoId: 'p-5', // Piper Reed (Libero)
    createdAt: '2026-08-20T12:00:00.000Z'
  },
  {
    id: 'preset-defense-heavy',
    name: 'Defensive Boost (DS Back-Row)',
    description: 'Defensive configuration with DS Kendall Scott covering back-row receive alongside Libero Piper Reed.',
    lineup: {
      pos1: 'p-1',
      pos2: 'p-2',
      pos3: 'p-3',
      pos4: 'p-6',
      pos5: 'p-4',
      pos6: 'p-7'
    },
    liberoId: 'p-5',
    createdAt: '2026-08-20T12:00:00.000Z'
  }
];

export const DEFAULT_DAY_SCHEDULE = [
  { id: 'sched-1', matchStage: 'Match 1', opponentName: 'Thunderbolts VC', courtNumber: 'Court 1', time: '08:00 AM', format: 'Best of 3 (25, 25, 15)', status: 'completed' },
  { id: 'sched-2', matchStage: 'Match 2', opponentName: 'Apex Volleyball', courtNumber: 'Court 1', time: '10:00 AM', format: 'Best of 3 (25, 25, 15)', status: 'ready' },
  { id: 'sched-3', matchStage: 'Match 3', opponentName: 'Skyline Elite', courtNumber: 'Court 1', time: '12:00 PM', format: 'Best of 3 (25, 25, 15)', status: 'upcoming' },
  { id: 'sched-4', matchStage: 'Playoffs', opponentName: 'Gold Bracket', courtNumber: 'Court 2', time: '02:00 PM', format: 'Best of 3 (25, 25, 15)', status: 'upcoming' }
];

export const INITIAL_MATCH_STATS = {
  tournamentName: 'Midwest Qualifier 2026',
  courtNumber: 'Court 1',
  opponentName: 'Opponent',
  matchStage: 'Pool Play - Match 1',
  matchFormat: 'Best of 3 (25, 25, 15)',
  targetPoints: 25,
  ourScore: 0,
  opponentScore: 0,
  setNumber: 1,
  ourSetsWon: 0,
  opponentSetsWon: 0,
  isTrackingEnabled: true,
  // Official Timeout tracking (2 per team per set)
  ourTimeoutsRemaining: 2,
  opponentTimeoutsRemaining: 2,
  timeoutHistory: [],
  // Substitution tracking
  maxSubs: 12,
  subHistory: [],
  pointHistory: [],
  setHistory: []
};

export const SAMPLE_MATCH_HISTORY = [
  {
    id: 'match-past-1',
    tournamentName: 'Midwest Qualifier 2026',
    courtNumber: 'Court 4',
    matchStage: 'Pool Play - Match 1',
    matchFormat: 'Best of 3 (25, 25, 15)',
    opponentName: 'Thunderbolts VC',
    date: '2026-08-22T18:30:00.000Z',
    result: 'WON',
    ourSetsWon: 2,
    opponentSetsWon: 1,
    finalScore: '25-21, 22-25, 15-11',
    setScores: [
      { setNumber: 1, ourScore: 25, opponentScore: 21 },
      { setNumber: 2, ourScore: 22, opponentScore: 25 },
      { setNumber: 3, ourScore: 15, opponentScore: 11 }
    ],
    pointHistory: [
      { id: 'pt-1', setNumber: 1, rotation: 1, phase: 'serve', pointWonBy: 'us', earnedType: 'ace', earnedPlayerId: 'p-1', timestamp: '2026-08-22T18:31:00.000Z' },
      { id: 'pt-2', setNumber: 1, rotation: 1, phase: 'serve', pointWonBy: 'opponent', errorTypeId: 'missed_serve_net', errorPlayerId: 'p-1', errorCategory: 'Service Errors', timestamp: '2026-08-22T18:32:00.000Z' },
      { id: 'pt-3', setNumber: 1, rotation: 2, phase: 'receive', pointWonBy: 'us', earnedType: 'kill', earnedPlayerId: 'p-2', timestamp: '2026-08-22T18:33:00.000Z' },
      { id: 'pt-4', setNumber: 1, rotation: 3, phase: 'serve', pointWonBy: 'opponent', errorTypeId: 'attack_net', errorPlayerId: 'p-2', errorCategory: 'Attack Errors', timestamp: '2026-08-22T18:34:00.000Z' },
      { id: 'pt-5', setNumber: 1, rotation: 4, phase: 'receive', pointWonBy: 'opponent', errorTypeId: 'receive_ace_against', errorPlayerId: 'p-7', errorCategory: 'Passing & Receive Errors', timestamp: '2026-08-22T18:35:00.000Z' },
      { id: 'pt-6', setNumber: 2, rotation: 3, phase: 'receive', pointWonBy: 'opponent', errorTypeId: 'attack_net', errorPlayerId: 'p-2', errorCategory: 'Attack Errors', timestamp: '2026-08-22T18:50:00.000Z' },
      { id: 'pt-7', setNumber: 2, rotation: 4, phase: 'receive', pointWonBy: 'opponent', errorTypeId: 'receive_ace_against', errorPlayerId: 'p-7', errorCategory: 'Passing & Receive Errors', timestamp: '2026-08-22T18:52:00.000Z' },
      { id: 'pt-8', setNumber: 2, rotation: 1, phase: 'serve', pointWonBy: 'opponent', errorTypeId: 'missed_serve_out', errorPlayerId: 'p-4', errorCategory: 'Service Errors', timestamp: '2026-08-22T18:55:00.000Z' },
      { id: 'pt-9', setNumber: 3, rotation: 1, phase: 'serve', pointWonBy: 'us', earnedType: 'ace', earnedPlayerId: 'p-1', timestamp: '2026-08-22T19:10:00.000Z' },
      { id: 'pt-10', setNumber: 3, rotation: 2, phase: 'receive', pointWonBy: 'us', earnedType: 'kill', earnedPlayerId: 'p-3', timestamp: '2026-08-22T19:12:00.000Z' }
    ]
  },
  {
    id: 'match-past-2',
    opponentName: 'Metro Stars 16U',
    date: '2026-08-15T14:00:00.000Z',
    result: 'LOST',
    ourSetsWon: 1,
    opponentSetsWon: 2,
    finalScore: '25-23, 19-25, 13-15',
    setScores: [
      { setNumber: 1, ourScore: 25, opponentScore: 23 },
      { setNumber: 2, ourScore: 19, opponentScore: 25 },
      { setNumber: 3, ourScore: 13, opponentScore: 15 }
    ],
    pointHistory: [
      { id: 'pt-20', setNumber: 1, rotation: 1, phase: 'serve', pointWonBy: 'us', earnedType: 'kill', earnedPlayerId: 'p-2', timestamp: '2026-08-15T14:02:00.000Z' },
      { id: 'pt-21', setNumber: 2, rotation: 4, phase: 'receive', pointWonBy: 'opponent', errorTypeId: 'attack_blocked', errorPlayerId: 'p-6', errorCategory: 'Attack Errors', timestamp: '2026-08-15T14:25:00.000Z' },
      { id: 'pt-22', setNumber: 2, rotation: 4, phase: 'receive', pointWonBy: 'opponent', errorTypeId: 'attack_net', errorPlayerId: 'p-2', errorCategory: 'Attack Errors', timestamp: '2026-08-15T14:26:00.000Z' },
      { id: 'pt-23', setNumber: 2, rotation: 1, phase: 'serve', pointWonBy: 'opponent', errorTypeId: 'missed_serve_net', errorPlayerId: 'p-1', errorCategory: 'Service Errors', timestamp: '2026-08-15T14:30:00.000Z' },
      { id: 'pt-24', setNumber: 3, rotation: 3, phase: 'receive', pointWonBy: 'opponent', errorTypeId: 'receive_ace_against', errorPlayerId: 'p-7', errorCategory: 'Passing & Receive Errors', timestamp: '2026-08-15T14:45:00.000Z' }
    ]
  }
];

// Default sample roster removed — new squads start with a clean empty roster
export const INITIAL_SAMPLE_ROSTER = [];

export const INITIAL_TEAM_SETTINGS = {
  teamName: 'Apex Elite - 16U',
  season: '2026 - 2027',
  primaryColor: '#ff6b35',
  secondaryColor: '#1e3a8a',
  liberoColor: '#8b5cf6',
  userRole: 'head_coach', // 'head_coach' | 'assistant_coach' | 'player' | 'parent'
  defaultMatchFormat: 'Best of 3 (25, 25, 15)',
  defaultTargetPoints: 25,
  defaultMaxSubs: 12
};

/**
 * Sanitize & deduplicate a squad's roster:
 * - Drops null/invalid entries and any player tagged with a foreign teamId
 * - Deduplicates by player.id (keeping the entry with the newest updatedAt)
 * - Optionally stamps teamId onto every player so players never bleed across squads
 */
export function sanitizeRosterForTeam(
  rosterList,
  targetTeamId = null,
  { stampTeamId = false } = {}
) {
  if (!Array.isArray(rosterList)) return [];
  const byId = new Map();

  for (const rawPlayer of rosterList) {
    if (!rawPlayer || typeof rawPlayer !== 'object' || !rawPlayer.id) continue;
    if (targetTeamId && rawPlayer.teamId && rawPlayer.teamId !== targetTeamId) {
      continue;
    }

    const cleanPlayer =
      stampTeamId && targetTeamId && rawPlayer.teamId !== targetTeamId
        ? { ...rawPlayer, teamId: targetTeamId }
        : rawPlayer;

    const existing = byId.get(cleanPlayer.id);
    if (!existing) {
      byId.set(cleanPlayer.id, cleanPlayer);
    } else {
      const existingTime = existing.updatedAt ? new Date(existing.updatedAt).getTime() : 0;
      const incomingTime = cleanPlayer.updatedAt ? new Date(cleanPlayer.updatedAt).getTime() : 0;
      if (incomingTime >= existingTime) {
        byId.set(cleanPlayer.id, cleanPlayer);
      }
    }
  }

  return Array.from(byId.values());
}

/**
 * Clone a roster for a brand-new or duplicated squad with fresh unique player IDs
 * so two squads NEVER share underlying player IDs.
 */
export function cloneRosterWithFreshIds(sourceRoster, newTeamId) {
  const idMap = {};
  if (!Array.isArray(sourceRoster)) return { clonedRoster: [], idMap };

  const now = new Date().toISOString();
  const clonedRoster = sourceRoster
    .filter((p) => p && typeof p === 'object')
    .map((p, idx) => {
      const freshId = `p-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`;
      if (p.id) idMap[p.id] = freshId;
      return {
        ...p,
        id: freshId,
        teamId: newTeamId,
        updatedAt: now
      };
    });

  return { clonedRoster, idMap };
}

const VALID_PLAYER_STATUSES = new Set(['Active', 'Injured', 'Inactive', 'Absent', 'Bench', 'Reserve']);

/**
 * Validates a roster before saving locally or to Firestore to prevent cross-team bleed,
 * duplicate IDs, malformed entries, and cross-squad player ID collisions.
 */
export function validateRosterForSave(rosterList, targetTeamId, options = {}) {
  const { skipCacheCrossCheck = false } = options;
  const errors = [];
  const warnings = [];
  const foreignPlayers = [];
  const crossTeamIdConflicts = [];
  const duplicateIds = [];
  const duplicateIdentities = [];

  if (!targetTeamId || typeof targetTeamId !== 'string') {
    errors.push('Missing targetTeamId — cannot save roster without explicit squad ownership.');
    return {
      valid: false,
      blocked: true,
      sanitizedRoster: [],
      errors,
      warnings,
      foreignPlayers,
      crossTeamIdConflicts,
      duplicateIds,
      duplicateIdentities
    };
  }

  if (!Array.isArray(rosterList)) {
    errors.push('Roster must be an array.');
    return {
      valid: false,
      blocked: true,
      sanitizedRoster: [],
      errors,
      warnings,
      foreignPlayers,
      crossTeamIdConflicts,
      duplicateIds,
      duplicateIdentities
    };
  }

  // Build map of player IDs known to belong to OTHER squads in local per-team cache
  const otherTeamPlayerIds = new Map(); // playerId -> otherTeamId
  if (!skipCacheCrossCheck && typeof localStorage !== 'undefined') {
    try {
      const rawCache = localStorage.getItem(TEAM_BUNDLES_CACHE_KEY);
      if (rawCache) {
        const cacheMap = JSON.parse(rawCache);
        if (cacheMap && typeof cacheMap === 'object') {
          Object.entries(cacheMap).forEach(([otherTid, bundle]) => {
            if (otherTid === targetTeamId || !Array.isArray(bundle?.roster)) return;
            bundle.roster.forEach((p) => {
              if (p?.id && p.teamId === otherTid) {
                otherTeamPlayerIds.set(p.id, otherTid);
              }
            });
          });
        }
      }
    } catch {
      // ignore storage read issues
    }
  }

  const byId = new Map();
  const seenIdentity = new Set();

  for (const rawPlayer of rosterList) {
    if (!rawPlayer || typeof rawPlayer !== 'object') {
      warnings.push('Skipped null or non-object player entry.');
      continue;
    }
    const id = String(rawPlayer.id || '').trim();
    const name = String(rawPlayer.name || '').trim();
    if (!id || !name) {
      warnings.push(`Skipped malformed player entry (missing id or name).`);
      continue;
    }

    // 1. Strict foreign teamId check
    if (rawPlayer.teamId && rawPlayer.teamId !== targetTeamId) {
      foreignPlayers.push({ id, name, foundTeamId: rawPlayer.teamId, expectedTeamId: targetTeamId });
      errors.push(`Blocked foreign player "${name}" (${id}) belonging to squad "${rawPlayer.teamId}" from saving into "${targetTeamId}".`);
      continue;
    }

    // 2. Cross-squad ID collision check (catches unstamped players leaking from another squad)
    if (!rawPlayer.teamId && otherTeamPlayerIds.has(id)) {
      const ownerTid = otherTeamPlayerIds.get(id);
      crossTeamIdConflicts.push({ id, name, ownerTeamId: ownerTid });
      errors.push(`Blocked unstamped player "${name}" (${id}) whose ID belongs to squad "${ownerTid}".`);
      continue;
    }

    const normalizedStatus = VALID_PLAYER_STATUSES.has(rawPlayer.status) ? rawPlayer.status : 'Active';
    const normalizedPlayer = {
      ...rawPlayer,
      id,
      name,
      status: normalizedStatus,
      teamId: targetTeamId
    };

    // 3. Deduplicate by player.id (keep newest updatedAt)
    const existing = byId.get(id);
    if (existing) {
      duplicateIds.push(id);
      warnings.push(`Deduplicated duplicate player ID "${id}" (${name}).`);
      const prevTime = existing.updatedAt ? new Date(existing.updatedAt).getTime() : 0;
      const nextTime = normalizedPlayer.updatedAt ? new Date(normalizedPlayer.updatedAt).getTime() : 0;
      if (nextTime >= prevTime) {
        byId.set(id, normalizedPlayer);
      }
      continue;
    }

    // 4. Track duplicate (number + name) identity warning within the same squad
    const numKey = String(normalizedPlayer.number ?? '').trim().toLowerCase();
    const identityKey = `${numKey}::${name.toLowerCase()}`;
    if (seenIdentity.has(identityKey)) {
      duplicateIdentities.push({ id, name, number: normalizedPlayer.number });
      warnings.push(`Duplicate player identity detected in squad "${targetTeamId}": #${normalizedPlayer.number ?? '?'} ${name}.`);
    } else {
      seenIdentity.add(identityKey);
    }

    byId.set(id, normalizedPlayer);
  }

  return {
    valid: errors.length === 0,
    blocked: foreignPlayers.length > 0 || crossTeamIdConflicts.length > 0,
    sanitizedRoster: Array.from(byId.values()),
    errors,
    warnings,
    foreignPlayers,
    crossTeamIdConflicts,
    duplicateIds,
    duplicateIdentities
  };
}

export const storageService = {
  getRoster() {
    try {
      let data = localStorage.getItem(ROSTER_STORAGE_KEY);
      if (!data) {
        // Fallback check for legacy storage key to preserve existing user data
        const legacyData = localStorage.getItem(LEGACY_ROSTER_KEY);
        if (legacyData) {
          localStorage.setItem(ROSTER_STORAGE_KEY, legacyData);
          data = legacyData;
        }
      }
      if (!data) {
        return [];
      }
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error('Error reading roster from localStorage:', e);
      return [];
    }
  },

  saveRoster(players, targetTeamId = null) {
    try {
      const teamId = targetTeamId || this.getActiveTeamId();
      const validation = validateRosterForSave(players, teamId);
      if (!validation.valid) {
        console.warn('Roster save validation filtered cross-team/invalid entries:', validation.errors);
      }
      localStorage.setItem(ROSTER_STORAGE_KEY, JSON.stringify(validation.sanitizedRoster));
      return validation;
    } catch (e) {
      console.error('Error saving roster to localStorage:', e);
      return { valid: false, blocked: true, sanitizedRoster: [], errors: [e.message], warnings: [] };
    }
  },

  getTeamSettings() {
    try {
      let data = localStorage.getItem(TEAM_SETTINGS_KEY);
      if (!data) {
        const legacyData = localStorage.getItem(LEGACY_TEAM_KEY);
        if (legacyData) {
          localStorage.setItem(TEAM_SETTINGS_KEY, legacyData);
          data = legacyData;
        }
      }
      if (!data) {
        this.saveTeamSettings(INITIAL_TEAM_SETTINGS);
        return INITIAL_TEAM_SETTINGS;
      }
      const parsed = JSON.parse(data);
      if (parsed && parsed.teamName === 'CVA Black - 9th') {
        parsed.teamName = 'Apex Elite - 16U';
        this.saveTeamSettings(parsed);
      }
      if (!parsed.userRole) {
        parsed.userRole = 'head_coach';
      }
      return parsed;
    } catch (e) {
      console.error('Error reading team settings:', e);
      return INITIAL_TEAM_SETTINGS;
    }
  },

  saveTeamSettings(settings) {
    try {
      localStorage.setItem(TEAM_SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
      console.error('Error saving team settings:', e);
    }
  },

  getUserRole() {
    const settings = this.getTeamSettings();
    return settings?.userRole || 'head_coach';
  },

  setUserRole(role) {
    const settings = this.getTeamSettings();
    const updated = { ...settings, userRole: role };
    this.saveTeamSettings(updated);
    return updated;
  },

  getDefaultMatchSettings() {
    try {
      const data = localStorage.getItem(DEFAULT_MATCH_SETTINGS_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        const format = parsed.matchFormat || parsed.defaultMatchFormat || 'Best of 3 (25, 25, 15)';
        const targetPts = parsed.targetPoints !== undefined ? parsed.targetPoints : (parsed.defaultTargetPoints !== undefined ? parsed.defaultTargetPoints : (format.includes('21') ? 21 : 25));
        const subs = parsed.maxSubs !== undefined ? Number(parsed.maxSubs) : (parsed.defaultMaxSubs !== undefined ? Number(parsed.defaultMaxSubs) : 12);
        return {
          matchFormat: format,
          targetPoints: targetPts,
          maxSubs: subs,
          defaultMatchFormat: format,
          defaultTargetPoints: targetPts,
          defaultMaxSubs: subs
        };
      }
      const teamSettings = this.getTeamSettings();
      if (teamSettings?.defaultMatchFormat) {
        const format = teamSettings.defaultMatchFormat || 'Best of 3 (25, 25, 15)';
        const targetPts = teamSettings.defaultTargetPoints || (format.includes('21') ? 21 : 25);
        const subs = teamSettings.defaultMaxSubs !== undefined ? Number(teamSettings.defaultMaxSubs) : 12;
        return {
          matchFormat: format,
          targetPoints: targetPts,
          maxSubs: subs,
          defaultMatchFormat: format,
          defaultTargetPoints: targetPts,
          defaultMaxSubs: subs
        };
      }
    } catch (e) {
      console.error('Error reading default match settings:', e);
    }
    return {
      matchFormat: 'Best of 3 (25, 25, 15)',
      targetPoints: 25,
      maxSubs: 12,
      defaultMatchFormat: 'Best of 3 (25, 25, 15)',
      defaultTargetPoints: 25,
      defaultMaxSubs: 12
    };
  },

  saveDefaultMatchSettings(settings) {
    try {
      const current = this.getDefaultMatchSettings();
      const format = settings.matchFormat || settings.defaultMatchFormat || current.matchFormat;
      const targetPts = settings.targetPoints !== undefined
        ? settings.targetPoints
        : (settings.defaultTargetPoints !== undefined ? settings.defaultTargetPoints : (format.includes('21') ? 21 : 25));
      const subs = settings.maxSubs !== undefined
        ? Number(settings.maxSubs)
        : (settings.defaultMaxSubs !== undefined ? Number(settings.defaultMaxSubs) : current.maxSubs);

      const normalized = {
        matchFormat: format,
        targetPoints: targetPts,
        maxSubs: subs,
        defaultMatchFormat: format,
        defaultTargetPoints: targetPts,
        defaultMaxSubs: subs,
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem(DEFAULT_MATCH_SETTINGS_KEY, JSON.stringify(normalized));

      // Also sync to team settings if available
      try {
        const teamSettings = this.getTeamSettings();
        if (teamSettings) {
          this.saveTeamSettings({
            ...teamSettings,
            defaultMatchFormat: format,
            defaultTargetPoints: targetPts,
            defaultMaxSubs: subs
          });
        }
      } catch (err) {
        console.warn('Could not sync to teamSettings:', err);
      }

      return normalized;
    } catch (e) {
      console.error('Error saving default match settings:', e);
      return settings;
    }
  },

  getMatchState() {
    try {
      const data = localStorage.getItem(MATCH_STATE_KEY);
      if (!data) return null;
      return JSON.parse(data);
    } catch (e) {
      console.error('Error reading match state from localStorage:', e);
      return null;
    }
  },

  saveMatchState(matchState) {
    try {
      localStorage.setItem(MATCH_STATE_KEY, JSON.stringify(matchState));
    } catch (e) {
      console.error('Error saving match state to localStorage:', e);
    }
  },

  getActiveTab() {
    try {
      const tab = localStorage.getItem(ACTIVE_TAB_KEY);
      const validTabs = ['roster', 'court', 'formations', 'stats', 'official-sheet', 'drills', 'whiteboard'];
      if (tab && validTabs.includes(tab)) {
        return tab;
      }
      return 'roster';
    } catch (e) {
      console.error('Error reading active tab from localStorage:', e);
      return 'roster';
    }
  },

  saveActiveTab(tab) {
    try {
      const validTabs = ['roster', 'court', 'formations', 'stats', 'official-sheet', 'drills', 'whiteboard'];
      if (tab && validTabs.includes(tab)) {
        localStorage.setItem(ACTIVE_TAB_KEY, tab);
      }
    } catch (e) {
      console.error('Error saving active tab to localStorage:', e);
    }
  },

  getMatchStats() {
    try {
      const defaults = this.getDefaultMatchSettings();
      const data = localStorage.getItem(MATCH_STATS_KEY);
      if (!data) {
        return {
          ...INITIAL_MATCH_STATS,
          matchFormat: defaults.defaultMatchFormat,
          targetPoints: defaults.defaultTargetPoints,
          maxSubs: defaults.defaultMaxSubs
        };
      }
      return {
        ...INITIAL_MATCH_STATS,
        matchFormat: defaults.defaultMatchFormat,
        targetPoints: defaults.defaultTargetPoints,
        maxSubs: defaults.defaultMaxSubs,
        ...JSON.parse(data)
      };
    } catch (e) {
      console.error('Error reading match stats from localStorage:', e);
      return { ...INITIAL_MATCH_STATS };
    }
  },

  saveMatchStats(stats) {
    try {
      localStorage.setItem(MATCH_STATS_KEY, JSON.stringify(stats));
    } catch (e) {
      console.error('Error saving match stats to localStorage:', e);
    }
  },

  resetMatchScore() {
    try {
      const current = this.getMatchStats();
      const updated = {
        ...current,
        ourScore: 0,
        opponentScore: 0
      };
      this.saveMatchStats(updated);
      return updated;
    } catch (e) {
      console.error('Error resetting score:', e);
      return { ...INITIAL_MATCH_STATS };
    }
  },

  resetFullMatch() {
    try {
      const defaults = this.getDefaultMatchSettings();
      const fresh = {
        ...INITIAL_MATCH_STATS,
        matchFormat: defaults.defaultMatchFormat,
        targetPoints: defaults.defaultTargetPoints,
        maxSubs: defaults.defaultMaxSubs
      };
      this.saveMatchStats(fresh);
      return fresh;
    } catch (e) {
      console.error('Error resetting full match stats:', e);
      return { ...INITIAL_MATCH_STATS };
    }
  },

  getMatchHistory() {
    try {
      const data = localStorage.getItem(MATCH_HISTORY_KEY);
      if (!data) {
        this.saveMatchHistory(SAMPLE_MATCH_HISTORY);
        return SAMPLE_MATCH_HISTORY;
      }
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
      return SAMPLE_MATCH_HISTORY;
    } catch (e) {
      console.error('Error reading match history:', e);
      return SAMPLE_MATCH_HISTORY;
    }
  },

  saveMatchHistory(historyList) {
    try {
      localStorage.setItem(MATCH_HISTORY_KEY, JSON.stringify(historyList));
    } catch (e) {
      console.error('Error saving match history:', e);
    }
  },

  archiveCurrentMatch(currentMatchStats, opponentNameParam = null, tournamentOverrides = {}) {
    try {
      if (!currentMatchStats || (currentMatchStats.ourScore === 0 && currentMatchStats.opponentScore === 0 && (!currentMatchStats.pointHistory || currentMatchStats.pointHistory.length === 0) && (!currentMatchStats.setHistory || currentMatchStats.setHistory.length === 0))) {
        return null;
      }

      const oppName = opponentNameParam || currentMatchStats.opponentName || 'Opponent';
      const setsWon = currentMatchStats.ourSetsWon || (currentMatchStats.ourScore > currentMatchStats.opponentScore ? 1 : 0);
      const oppSetsWon = currentMatchStats.opponentSetsWon || (currentMatchStats.opponentScore > currentMatchStats.ourScore ? 1 : 0);
      const isWon = setsWon > oppSetsWon || (setsWon === oppSetsWon && currentMatchStats.ourScore >= currentMatchStats.opponentScore);

      const archivedMatch = {
        id: `match-${Date.now()}`,
        tournamentName: tournamentOverrides.tournamentName || currentMatchStats.tournamentName || 'Tournament',
        courtNumber: tournamentOverrides.courtNumber || currentMatchStats.courtNumber || 'Court 1',
        matchStage: tournamentOverrides.matchStage || currentMatchStats.matchStage || 'Match',
        matchFormat: tournamentOverrides.matchFormat || currentMatchStats.matchFormat || 'Best of 3',
        opponentName: oppName,
        date: new Date().toISOString(),
        result: isWon ? 'WON' : 'LOST',
        ourSetsWon: setsWon,
        opponentSetsWon: oppSetsWon,
        finalScore: currentMatchStats.setHistory?.length > 0
          ? currentMatchStats.setHistory.map(s => `${s.ourScore}-${s.opponentScore}`).join(', ')
          : `${currentMatchStats.ourScore}-${currentMatchStats.opponentScore}`,
        setScores: currentMatchStats.setHistory?.length > 0 ? currentMatchStats.setHistory : [
          { setNumber: currentMatchStats.setNumber || 1, ourScore: currentMatchStats.ourScore, opponentScore: currentMatchStats.opponentScore, winner: currentMatchStats.ourScore > currentMatchStats.opponentScore ? 'us' : 'opponent' }
        ],
        pointHistory: [...(currentMatchStats.pointHistory || [])],
        timeoutHistory: [...(currentMatchStats.timeoutHistory || [])],
        subHistory: [...(currentMatchStats.subHistory || [])]
      };

      const existingHistory = this.getMatchHistory();
      const updatedHistory = [archivedMatch, ...existingHistory];
      this.saveMatchHistory(updatedHistory);
      return archivedMatch;
    } catch (e) {
      console.error('Error archiving match:', e);
      return null;
    }
  },

  deleteMatchFromHistory(matchId) {
    try {
      const existing = this.getMatchHistory();
      const filtered = existing.filter(m => m.id !== matchId);
      this.saveMatchHistory(filtered);
      return filtered;
    } catch (e) {
      console.error('Error deleting match from history:', e);
      return [];
    }
  },

  exportJSON() {
    const data = {
      roster: this.getRoster(),
      teamSettings: this.getTeamSettings(),
      exportedAt: new Date().toISOString(),
      app: 'Where Do I Go? PWA'
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `volleyball-roster-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  exportCSV() {
    const roster = this.getRoster();
    const headers = ['Number', 'Name', 'Position', 'Secondary Position', 'Captain', 'Starter', 'Height', 'Status', 'Notes'];
    
    // Security: Neutralize formula injection (CWE-1236) by escaping formula prefixes
    const sanitizeCsvCell = (val) => {
      const str = String(val ?? '');
      const safeStr = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
      return `"${safeStr.replace(/"/g, '""')}"`;
    };

    const rows = roster.map(p => [
      p.number,
      sanitizeCsvCell(p.name),
      sanitizeCsvCell(p.position),
      sanitizeCsvCell(p.secondaryPosition),
      p.isCaptain ? 'Yes' : 'No',
      p.isStarter ? 'Yes' : 'No',
      sanitizeCsvCell(p.height),
      sanitizeCsvCell(p.status),
      sanitizeCsvCell(p.notes)
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `volleyball-roster-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  },

  importJSON(jsonText) {
    try {
      if (!jsonText || typeof jsonText !== 'string') throw new Error('Invalid JSON input');
      const parsed = JSON.parse(jsonText);
      
      const cleanPlayer = (raw, idx) => {
        if (!raw || typeof raw !== 'object') return null;
        let num = parseInt(raw.number, 10);
        if (isNaN(num) || num < 0 || num > 99) num = 0;
        const cleanStr = (val, maxLen) => typeof val === 'string' ? val.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim().slice(0, maxLen) : '';
        const validStatuses = ['Active', 'Injured', 'Bench', 'Absent'];
        return {
          id: typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : `p-${Date.now()}-${idx}`,
          number: num,
          name: cleanStr(raw.name, 60) || 'Player',
          position: cleanStr(raw.position, 40) || 'Outside Hitter',
          secondaryPosition: cleanStr(raw.secondaryPosition, 40) || '',
          isCaptain: Boolean(raw.isCaptain),
          isStarter: Boolean(raw.isStarter),
          isFirstServer: Boolean(raw.isFirstServer),
          height: cleanStr(raw.height, 20),
          status: validStatuses.includes(raw.status) ? raw.status : 'Active',
          notes: cleanStr(raw.notes, 500)
        };
      };

      if (Array.isArray(parsed)) {
        const sanitized = parsed.map(cleanPlayer).filter(Boolean);
        this.saveRoster(sanitized);
        return { success: true, roster: sanitized };
      } else if (parsed && Array.isArray(parsed.roster)) {
        const sanitized = parsed.roster.map(cleanPlayer).filter(Boolean);
        this.saveRoster(sanitized);
        if (parsed.teamSettings && typeof parsed.teamSettings === 'object') {
          this.saveTeamSettings(parsed.teamSettings);
        }
        return { success: true, roster: sanitized, settings: parsed.teamSettings };
      }
      throw new Error('Invalid JSON format for roster');
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  importCSV(csvText) {
    try {
      if (!csvText || typeof csvText !== 'string') throw new Error('Invalid CSV input');
      const lines = csvText.trim().split('\n');
      if (lines.length < 2) throw new Error('CSV is empty or missing data rows');

      const cleanStr = (val, maxLen) => typeof val === 'string' ? val.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim().slice(0, maxLen) : '';
      const newPlayers = [];
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i];
        if (!line.trim()) continue;

        // Simple CSV parser handling quotes
        const match = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g) || line.split(',');
        const cols = match.map(c => c.replace(/^"|"$/g, '').trim());

        if (cols.length >= 2) {
          let num = parseInt(cols[0], 10);
          if (isNaN(num) || num < 0 || num > 99) num = 0;
          newPlayers.push({
            id: `p-${Date.now()}-${i}`,
            number: num,
            name: cleanStr(cols[1], 60) || 'Unknown Player',
            position: cleanStr(cols[2], 40) || 'Outside Hitter',
            secondaryPosition: cleanStr(cols[3], 40) || '',
            isCaptain: (cols[4] || '').toLowerCase().startsWith('y'),
            isStarter: (cols[5] || '').toLowerCase().startsWith('y'),
            height: cleanStr(cols[6], 20) || '',
            status: ['Active', 'Injured', 'Bench', 'Absent'].includes(cols[7]) ? cols[7] : 'Active',
            notes: cleanStr(cols[8], 500) || ''
          });
        }
      }

      if (newPlayers.length > 0) {
        this.saveRoster(newPlayers);
        return { success: true, roster: newPlayers };
      }
      throw new Error('No valid players could be parsed from CSV');
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  // -------------------------------------------------------------
  // User Session Cache
  // -------------------------------------------------------------
  getCachedUser() {
    try {
      const data = localStorage.getItem(CACHED_USER_KEY);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Error reading cached user:', e);
      return null;
    }
  },

  setCachedUser(user) {
    try {
      if (!user) {
        localStorage.removeItem(CACHED_USER_KEY);
      } else {
        localStorage.setItem(CACHED_USER_KEY, JSON.stringify(user));
      }
    } catch (e) {
      console.error('Error saving cached user:', e);
    }
  },

  clearCachedUser() {
    try {
      localStorage.removeItem(CACHED_USER_KEY);
    } catch (e) {
      console.warn('Error clearing cached user:', e);
    }
  },

  // -------------------------------------------------------------
  // Multi-Team Management
  // -------------------------------------------------------------
  getActiveTeamId() {
    try {
      const activeId = localStorage.getItem(ACTIVE_TEAM_ID_KEY);
      return activeId || DEFAULT_TEAM_ID;
    } catch (e) {
      return DEFAULT_TEAM_ID;
    }
  },

  setActiveTeamId(teamId) {
    try {
      localStorage.setItem(ACTIVE_TEAM_ID_KEY, teamId);
    } catch (e) {
      console.error('Error saving active team ID:', e);
    }
  },

  getTeamsList() {
    try {
      const data = localStorage.getItem(TEAMS_LIST_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) {
          let updated = false;
          const migrated = parsed.map(t => {
            if (t && t.teamName === 'CVA Black - 9th') {
              updated = true;
              return { ...t, teamName: 'Apex Elite - 16U' };
            }
            return t;
          });
          if (updated) {
            this.saveTeamsList(migrated);
            return migrated;
          }
          return parsed;
        }
      }
      // Initialize with default team if list is empty
      const defaultSettings = this.getTeamSettings();
      const initialTeams = [
        {
          id: DEFAULT_TEAM_ID,
          teamName: defaultSettings.teamName || 'Apex Elite - 16U',
          season: defaultSettings.season || '2026 - 2027',
          primaryColor: defaultSettings.primaryColor || '#ff6b35',
          secondaryColor: defaultSettings.secondaryColor || '#1e3a8a',
          liberoColor: defaultSettings.liberoColor || '#8b5cf6',
          updatedAt: new Date().toISOString()
        }
      ];
      this.saveTeamsList(initialTeams);
      return initialTeams;
    } catch (e) {
      console.error('Error reading teams list:', e);
      return [{ id: DEFAULT_TEAM_ID, teamName: 'Apex Elite - 16U', season: '2026' }];
    }
  },

  saveTeamsList(teams) {
    try {
      localStorage.setItem(TEAMS_LIST_KEY, JSON.stringify(teams));
    } catch (e) {
      console.error('Error saving teams list:', e);
    }
  },

  getDaySchedule() {
    try {
      const data = localStorage.getItem(DAY_SCHEDULE_KEY);
      if (!data) {
        this.saveDaySchedule(DEFAULT_DAY_SCHEDULE);
        return DEFAULT_DAY_SCHEDULE;
      }
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
      return DEFAULT_DAY_SCHEDULE;
    } catch (e) {
      console.error('Error reading day schedule:', e);
      return DEFAULT_DAY_SCHEDULE;
    }
  },

  saveDaySchedule(scheduleList) {
    try {
      localStorage.setItem(DAY_SCHEDULE_KEY, JSON.stringify(scheduleList));
    } catch (e) {
      console.error('Error saving day schedule:', e);
    }
  },

  getSavedLineups() {
    try {
      const data = localStorage.getItem(SAVED_LINEUPS_KEY);
      if (!data) {
        this.saveSavedLineups(DEFAULT_SAVED_LINEUPS);
        return DEFAULT_SAVED_LINEUPS;
      }
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        let updated = false;
        const migrated = parsed.map(preset => {
          if (preset?.description?.includes('Tierney Hicks') || preset?.description?.includes('Lucy Wetrich')) {
            updated = true;
            return {
              ...preset,
              description: preset.description
                .replace(/Tierney Hicks/g, 'Kendall Scott')
                .replace(/Lucy Wetrich/g, 'Piper Reed')
            };
          }
          return preset;
        });
        if (updated) {
          this.saveSavedLineups(migrated);
          return migrated;
        }
        return parsed;
      }
      return DEFAULT_SAVED_LINEUPS;
    } catch (e) {
      console.error('Error reading saved lineups:', e);
      return DEFAULT_SAVED_LINEUPS;
    }
  },

  saveSavedLineups(lineupsList) {
    try {
      localStorage.setItem(SAVED_LINEUPS_KEY, JSON.stringify(lineupsList));
    } catch (e) {
      console.error('Error saving saved lineups:', e);
    }
  },

  saveLineupPreset(name, lineupObj, liberoId = null, description = '') {
    try {
      const existing = this.getSavedLineups();
      const newPreset = {
        id: `preset-${Date.now()}`,
        name: name.trim() || `Lineup Preset ${existing.length + 1}`,
        description: description.trim() || 'Custom 6-2 configuration',
        lineup: { ...lineupObj },
        liberoId: liberoId || null,
        createdAt: new Date().toISOString()
      };
      const updated = [newPreset, ...existing];
      this.saveSavedLineups(updated);
      return newPreset;
    } catch (e) {
      console.error('Error creating lineup preset:', e);
      return null;
    }
  },

  deleteLineupPreset(presetId) {
    try {
      const existing = this.getSavedLineups();
      const filtered = existing.filter(p => p.id !== presetId);
      this.saveSavedLineups(filtered);
      return filtered;
    } catch (e) {
      console.error('Error deleting lineup preset:', e);
      return [];
    }
  },

  getPracticePlan() {
    return drillStorage.getPracticePlan();
  },

  savePracticePlan(planItems) {
    drillStorage.savePracticePlan(normalizePracticePlanItems(planItems));
  },

  getSavedPracticePlans() {
    return drillStorage.getSavedPracticePlans();
  },

  saveSavedPracticePlans(plans) {
    drillStorage.saveSavedPracticePlans(plans);
  },

  getFavoriteDrills() {
    return drillStorage.getFavorites();
  },

  saveFavoriteDrills(ids) {
    drillStorage.saveFavorites(ids);
  },

  getTeamBundleCache(teamId) {
    if (!teamId) return null;
    try {
      const raw = localStorage.getItem(TEAM_BUNDLES_CACHE_KEY);
      if (!raw) return null;
      const map = JSON.parse(raw);
      return map && typeof map === 'object' ? map[teamId] || null : null;
    } catch {
      return null;
    }
  },

  saveTeamBundleCache(teamId, bundle) {
    if (!teamId || !bundle) return;
    try {
      let map = {};
      const raw = localStorage.getItem(TEAM_BUNDLES_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') map = parsed;
      }
      const validation = validateRosterForSave(bundle.roster || [], teamId);
      if (!validation.valid) {
        console.warn(`Per-team cache validation filtered entries for "${teamId}":`, validation.errors);
      }
      map[teamId] = {
        ...bundle,
        teamId,
        roster: validation.sanitizedRoster,
        updatedAt: bundle.updatedAt || new Date().toISOString()
      };
      localStorage.setItem(TEAM_BUNDLES_CACHE_KEY, JSON.stringify(map));
    } catch (e) {
      console.warn('Could not write per-team bundle cache:', e);
    }
  },

  deleteTeamBundleCache(teamId) {
    if (!teamId) return;
    try {
      const raw = localStorage.getItem(TEAM_BUNDLES_CACHE_KEY);
      if (!raw) return;
      const map = JSON.parse(raw);
      if (map && typeof map === 'object' && map[teamId]) {
        delete map[teamId];
        localStorage.setItem(TEAM_BUNDLES_CACHE_KEY, JSON.stringify(map));
      }
    } catch {
      // ignore
    }
  },

  getFullTeamBundle(teamId = null) {
    const activeId = this.getActiveTeamId();
    const targetId = teamId || activeId;

    // CRITICAL ISOLATION RULE:
    // If requesting a NON-ACTIVE teamId, NEVER fall through to global active localStorage keys!
    // Doing so would copy the active squad's roster and stamp it with the other squad's teamId.
    if (teamId && teamId !== activeId) {
      const cached = this.getTeamBundleCache(teamId);
      if (cached) {
        return {
          ...cached,
          teamId: targetId,
          roster: sanitizeRosterForTeam(cached.roster || [], targetId, { stampTeamId: true })
        };
      }
      return {
        teamId: targetId,
        teamSettings: {},
        roster: [],
        matchState: null,
        matchStats: { ...INITIAL_MATCH_STATS },
        matchHistory: [],
        daySchedule: DEFAULT_DAY_SCHEDULE,
        savedLineups: [],
        practicePlan: [],
        savedPracticePlans: [],
        favoriteDrills: this.getFavoriteDrills(),
        updatedAt: new Date().toISOString()
      };
    }

    return {
      teamId: targetId,
      teamSettings: this.getTeamSettings(),
      roster: sanitizeRosterForTeam(this.getRoster(), targetId, { stampTeamId: true }),
      matchState: this.getMatchState(),
      matchStats: this.getMatchStats(),
      matchHistory: this.getMatchHistory(),
      daySchedule: this.getDaySchedule(),
      savedLineups: this.getSavedLineups(),
      practicePlan: this.getPracticePlan(),
      savedPracticePlans: this.getSavedPracticePlans(),
      favoriteDrills: this.getFavoriteDrills(),
      updatedAt: new Date().toISOString()
    };
  },

  loadFullTeamBundle(bundle) {
    if (!bundle) return;
    if (bundle.teamSettings) this.saveTeamSettings(bundle.teamSettings);
    if (Array.isArray(bundle.roster)) this.saveRoster(bundle.roster);
    if (bundle.matchState) this.saveMatchState(bundle.matchState);
    if (bundle.matchStats) this.saveMatchStats(bundle.matchStats);
    if (Array.isArray(bundle.matchHistory)) this.saveMatchHistory(bundle.matchHistory);
    if (Array.isArray(bundle.daySchedule)) this.saveDaySchedule(bundle.daySchedule);
    if (Array.isArray(bundle.savedLineups)) this.saveSavedLineups(bundle.savedLineups);
    if (Array.isArray(bundle.practicePlan)) this.savePracticePlan(bundle.practicePlan);
    if (Array.isArray(bundle.savedPracticePlans)) this.saveSavedPracticePlans(bundle.savedPracticePlans);
    if (Array.isArray(bundle.favoriteDrills)) this.saveFavoriteDrills(bundle.favoriteDrills);
    if (bundle.teamId) this.setActiveTeamId(bundle.teamId);
  },

  getGeminiApiKey() {
    try {
      const stored = localStorage.getItem(GEMINI_API_KEY);
      if (stored) return stored;
      return (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GEMINI_API_KEY) || '';
    } catch {
      return '';
    }
  },

  saveGeminiApiKey(apiKey) {
    try {
      if (typeof apiKey !== 'string' || !apiKey.trim()) {
        localStorage.removeItem(GEMINI_API_KEY);
      } else {
        localStorage.setItem(GEMINI_API_KEY, apiKey.trim());
      }
    } catch (e) {
      console.error('Error saving Gemini API key:', e);
    }
  }
};
