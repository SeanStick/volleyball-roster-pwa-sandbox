/**
 * Comprehensive Volleyball Drills & Practice Library (114 Unique In-Depth Drills)
 * Modularized across all 7 categories with multi-phase 2D court animations,
 * step-by-step execution cues, variations, and ready-to-run practice templates.
 */

import { WARMUP_DRILLS } from './drills/warmupDrills.js';
import { SERVING_PASSING_DRILLS } from './drills/servingPassingDrills.js';
import { DEFENSE_DRILLS } from './drills/defenseDrills.js';
import { SETTING_DRILLS } from './drills/settingDrills.js';
import { HITTING_DRILLS } from './drills/hittingDrills.js';
import { BLOCKING_DRILLS } from './drills/blockingDrills.js';
import { WASH_GAMES_DRILLS } from './drills/washGamesDrills.js';

export const DRILL_CATEGORIES = [
  { id: 'all', label: 'All Drills', shortLabel: 'All', icon: 'Sparkles', color: '#f59e0b' },
  { id: 'warmup', label: 'Warm-Up & Footwork', shortLabel: 'Warm-Up', icon: 'Flame', color: '#ef4444' },
  { id: 'serving_passing', label: 'Serving & Passing', shortLabel: 'Serve & Pass', icon: 'Target', color: '#3b82f6' },
  { id: 'defense', label: 'Defense & Digging', shortLabel: 'Defense', icon: 'Shield', color: '#10b981' },
  { id: 'setting', label: 'Setting & Transition', shortLabel: 'Setting', icon: 'Layers', color: '#a855f7' },
  { id: 'hitting', label: 'Attacking & Hitting', shortLabel: 'Hitting', icon: 'Zap', color: '#f97316' },
  { id: 'blocking', label: 'Blocking & Net Play', shortLabel: 'Blocking', icon: 'ShieldAlert', color: '#06b6d4' },
  { id: 'wash_games', label: 'Wash & Scrimmage', shortLabel: 'Wash Games', icon: 'Trophy', color: '#ec4899' }
];

export const VOLLEYBALL_DRILLS = [
  ...WARMUP_DRILLS,
  ...SERVING_PASSING_DRILLS,
  ...DEFENSE_DRILLS,
  ...SETTING_DRILLS,
  ...HITTING_DRILLS,
  ...BLOCKING_DRILLS,
  ...WASH_GAMES_DRILLS
];

/**
 * Curated 1-Tap Practice Plan Templates for iPad Mini Sideline Quick-Start
 */
export const PRACTICE_PLAN_TEMPLATES = [
  {
    id: 'tpl-90m-complete',
    name: '90-Min Complete Team Practice',
    badge: '90m Balanced',
    description: 'Dynamic warm-up, serve-receive seam mastery, pin-middle connection, and competitive wash closer.',
    drillIds: [
      'warmup-dynamic-court-lines',
      'warmup-butterfly-pepper',
      'pass-3man-receive-triangle',
      'def-3-man-perimeter-transition',
      'set-62-backrow-penetration',
      'hit-pass-to-attack-oh-isolation',
      'wash-bingo-bango-bongo'
    ]
  },
  {
    id: 'tpl-60m-ball-control',
    name: '60-Min Serve & Pass Clinic',
    badge: '60m Control',
    description: 'High-rep platform mechanics, flat tape-skimmer serving, seam communication, and 21-countdown.',
    drillIds: [
      'warmup-pass-to-self-shuffle',
      'pass-midline-shuffle-shift',
      'serve-sideline-to-sideline',
      'serve-seam-splitter',
      'pass-21-countdown-pressure'
    ]
  },
  {
    id: 'tpl-75m-offense-block',
    name: '75-Min Net Play, Tempo & Blocking',
    badge: '75m Net Battle',
    description: 'Pin-to-pin blocking footwork, fast Go/31 offensive tempo, tooling wipes, and Block Party scrimmage.',
    drillIds: [
      'warmup-mirror-shadow-agility',
      'block-3step-crossover-pin-to-pin',
      'set-quick-1-31-gap-connection',
      'hit-fast-go-hut-shoot-pin',
      'hit-tooling-block-wipes',
      'wash-block-party-bonus'
    ]
  },
  {
    id: 'tpl-30m-pregame',
    name: '30-Min Pre-Match Warm-Up',
    badge: '30m Match Day',
    description: 'Crisp tournament warm-up sequence to wake up feet, shoulders, serve-receive, and hitting timing.',
    drillIds: [
      'warmup-dynamic-court-lines',
      'warmup-shoulder-band-throw-series',
      'warmup-3step-approach',
      'serve-zone-targets'
    ]
  }
];

const PRACTICE_PLAN_STORAGE_KEY = 'gostandoverthere_practice_plan_v2';
const SAVED_PRACTICE_PLANS_STORAGE_KEY = 'gostandoverthere_saved_practice_plans_v1';
const FAVORITE_DRILLS_STORAGE_KEY = 'gostandoverthere_favorite_drills_v1';

export const normalizePracticePlanItems = (parsed) => {
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((item) =>
      typeof item === 'string'
        ? { id: item, customMinutes: null }
        : item && item.id
        ? { id: item.id, customMinutes: item.customMinutes || null }
        : null
    )
    .filter(Boolean);
};

export const drillStorage = {
  getPracticePlan() {
    try {
      const raw = localStorage.getItem(PRACTICE_PLAN_STORAGE_KEY);
      if (!raw) return [];
      return normalizePracticePlanItems(JSON.parse(raw));
    } catch {
      return [];
    }
  },

  savePracticePlan(items) {
    try {
      localStorage.setItem(
        PRACTICE_PLAN_STORAGE_KEY,
        JSON.stringify(normalizePracticePlanItems(items))
      );
    } catch {
      // Ignore storage quota errors
    }
  },

  getSavedPracticePlans() {
    try {
      const raw = localStorage.getItem(SAVED_PRACTICE_PLANS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  saveSavedPracticePlans(plans) {
    try {
      localStorage.setItem(
        SAVED_PRACTICE_PLANS_STORAGE_KEY,
        JSON.stringify(Array.isArray(plans) ? plans : [])
      );
    } catch {
      // Ignore storage quota errors
    }
  },

  getFavorites() {
    try {
      const raw = localStorage.getItem(FAVORITE_DRILLS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  saveFavorites(ids) {
    try {
      localStorage.setItem(
        FAVORITE_DRILLS_STORAGE_KEY,
        JSON.stringify(Array.isArray(ids) ? ids : [])
      );
    } catch {
      // Ignore storage quota errors
    }
  }
};

/**
 * Encode a practice plan into a compact URL-safe token for ?plan=... sharing via AirDrop, iMessage, or link.
 */
export function encodePracticePlanShareToken({
  name = 'Shared Practice Plan',
  senderTeam = '',
  senderCoach = '',
  items = []
}) {
  try {
    const normalized = normalizePracticePlanItems(items);
    const compactPayload = {
      v: 1,
      n: String(name || 'Shared Practice Plan').slice(0, 80),
      t: String(senderTeam || '').slice(0, 60),
      c: String(senderCoach || '').slice(0, 50),
      d: normalized.map((it) =>
        it.customMinutes ? [it.id, Number(it.customMinutes)] : [it.id]
      )
    };
    const json = JSON.stringify(compactPayload);
    const base64 = btoa(unescape(encodeURIComponent(json)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
    return base64;
  } catch (e) {
    console.error('Failed to encode practice plan token:', e);
    return '';
  }
}

/**
 * Decode a ?plan=... URL or raw share token back into a validated practice plan object.
 */
export function decodePracticePlanShareToken(input) {
  if (!input || typeof input !== 'string') return null;
  try {
    let rawToken = input.trim();
    if (rawToken.includes('plan=')) {
      try {
        const urlObj = new URL(rawToken);
        rawToken = urlObj.searchParams.get('plan') || rawToken;
      } catch {
        const match = rawToken.match(/[?&]plan=([^&#\s]+)/);
        if (match && match[1]) rawToken = decodeURIComponent(match[1]);
      }
    }

    let b64 = rawToken.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4 !== 0) {
      b64 += '=';
    }

    const json = decodeURIComponent(escape(atob(b64)));
    const parsed = JSON.parse(json);
    if (!parsed || !Array.isArray(parsed.d)) return null;

    const validDrillMap = new Map(VOLLEYBALL_DRILLS.map((d) => [d.id, d]));
    const items = parsed.d
      .map((entry) => {
        if (!Array.isArray(entry) || !entry[0]) return null;
        const id = String(entry[0]);
        if (!validDrillMap.has(id)) return null;
        const customMinutes = entry[1] ? Number(entry[1]) : null;
        return { id, customMinutes };
      })
      .filter(Boolean);

    if (items.length === 0) return null;

    const resolvedDrills = items.map((it) => {
      const drill = validDrillMap.get(it.id);
      const minutes = it.customMinutes || drill?.durationMinutes || 12;
      return { drill, minutes, customMinutes: it.customMinutes };
    });

    const totalMinutes = resolvedDrills.reduce((sum, r) => sum + r.minutes, 0);

    return {
      name: parsed.n || 'Shared Practice Plan',
      senderTeam: parsed.t || '',
      senderCoach: parsed.c || '',
      items,
      resolvedDrills,
      totalMinutes
    };
  } catch (e) {
    console.warn('Invalid practice plan share token:', e);
    return null;
  }
}

/**
 * Format a clean plain-text practice agenda for iMessage / Email / Group Chats.
 */
export function formatPracticePlanTextSummary({
  name = 'Practice Plan',
  senderTeam = '',
  items = [],
  shareUrl = ''
}) {
  const validDrillMap = new Map(VOLLEYBALL_DRILLS.map((d) => [d.id, d]));
  const normalized = normalizePracticePlanItems(items);
  let totalMinutes = 0;
  const lines = normalized
    .map((it, idx) => {
      const d = validDrillMap.get(it.id);
      if (!d) return null;
      const mins = it.customMinutes || d.durationMinutes || 12;
      totalMinutes += mins;
      return `${idx + 1}. ${d.title} (${mins}m • ${d.categoryLabel})`;
    })
    .filter(Boolean);

  const header = `🏐 ${name}${senderTeam ? ` — Shared by ${senderTeam}` : ''} (${totalMinutes} mins)`;
  const body = lines.join('\n');
  const footer = shareUrl ? `\n\nOpen interactive 2D animations & import to your team:\n${shareUrl}` : '';
  return `${header}\n${body}${footer}`;
}
