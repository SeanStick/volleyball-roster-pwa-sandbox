/**
 * Smart 6-2 Lineup & Auto-Substitution Rules Engine
 *
 * Implements official USAV / NFHS / FIVB 6-2 offensive rules across all 6 rotations (R1–R6):
 * 1. Opposite Pairing:
 *    - S1 / RS1 opposite S2 / RS2 (Zones 1 <-> 4 in R1)
 *    - OH1 opposite OH2 (Zones 2 <-> 5 in R1)
 *    - MB1 opposite MB2 (Zones 3 <-> 6 in R1)
 * 2. Classic 6-2 Double-Sub (Setter <-> Right Side / Opposite):
 *    - Whenever a Setter rotates into the Front Row (Zone 4), their paired RS enters at Zone 4
 *      AND the other Setter enters at Zone 1 (Back Row) for the RS rotating out of Zone 2 -> 1.
 *    - Ensures 3 front-row attackers and 1 back-row setter in EVERY rotation (R1–R6).
 * 3. Official Libero Rules (Rule 19.3.1 & 19.3.1.3):
 *    - Libero NEVER enters Front Row (Zones 4, 3, 2). When rotating Zone 5 -> 4, original MB returns.
 *    - Libero covers MB1 & MB2 in Back Row (free exchange, does not count against set sub limit).
 *    - Libero may serve in ONE designated rotation (for either MB1 or MB2, or neither).
 * 4. Optional DS (Defensive Specialist) Auto-Sub (Rule 15.6):
 *    - DS enters when the designated OH rotates to Back Row (Zone 1); OH re-enters at Zone 4.
 */

import {
  ZONE_LABELS,
  ROTATION_MAPPING,
  FRONT_ROW_ZONES,
  BACK_ROW_ZONES,
  isPlayerPlayable
} from './volleyballRules.js';

const ALL_ZONES = ['pos1', 'pos2', 'pos3', 'pos4', 'pos5', 'pos6'];

function isPlayerAvailable(p) {
  return isPlayerPlayable(p);
}

function posLower(p) {
  return (p?.position || '').toLowerCase();
}

function secPosLower(p) {
  return (p?.secondaryPosition || '').toLowerCase();
}

function isLiberoPlayer(p) {
  return Boolean(p && (posLower(p).includes('libero') || p.isLibero));
}

function shortName(p) {
  if (!p) return 'Empty';
  const first = (p.name || '').trim().split(/\s+/)[0];
  return first || `Player #${p.number || ''}`;
}

export function formatPlayerTag(p) {
  if (!p) return '—';
  return `#${p.number ?? '?'} ${shortName(p)}`;
}

/**
 * Intelligently auto-assigns a squad's roster into official 6-2 roles.
 */
export function autoAssign62Roles(roster = [], options = {}) {
  // Strictly exclude injured and non-active players — they cannot play
  const pool = (roster || []).filter(isPlayerAvailable);
  const used = new Set();

  const pick = (predicate) => {
    const found = pool.find((p) => !used.has(p.id) && predicate(p));
    if (found) used.add(found.id);
    return found || null;
  };

  // Prefer starters first within each role
  const pickRole = (primaryCheck, secondaryCheck) => {
    return (
      pick((p) => p.isStarter && primaryCheck(p)) ||
      pick((p) => primaryCheck(p)) ||
      (secondaryCheck ? pick((p) => p.isStarter && secondaryCheck(p)) : null) ||
      (secondaryCheck ? pick((p) => secondaryCheck(p)) : null)
    );
  };

  const isSetter = (p) => posLower(p).includes('setter');
  const isSetterSec = (p) => secPosLower(p).includes('setter');
  const isRS = (p) => posLower(p).includes('opposite') || posLower(p).includes('right side');
  const isRSSec = (p) => secPosLower(p).includes('opposite') || secPosLower(p).includes('right side');
  const isOH = (p) => posLower(p).includes('outside');
  const isOHSec = (p) => secPosLower(p).includes('outside');
  const isMB = (p) => posLower(p).includes('middle');
  const isMBSec = (p) => secPosLower(p).includes('middle');
  const isDS = (p) => posLower(p).includes('defensive');
  const isDSSec = (p) => secPosLower(p).includes('defensive');
  const isLibSec = (p) => secPosLower(p).includes('libero');

  // 1. Libero (primary Libero first; fall back to secondaryPosition Libero only if needed)
  const libero = pick((p) => isLiberoPlayer(p)) || pick((p) => isLibSec(p));

  // 2. Two Setters (S1, S2) — uses primary Setters first, then secondaryPosition Setters, then RS
  let s1 = null;
  if (options.preferredServerId) {
    const pref = pool.find((p) => p.id === options.preferredServerId && !used.has(p.id) && !isLiberoPlayer(p));
    if (pref && (isSetter(pref) || isSetterSec(pref))) {
      s1 = pref;
      used.add(pref.id);
    }
  }
  if (!s1) {
    s1 = pickRole(isSetter, isSetterSec) || pick((p) => !isLiberoPlayer(p));
  }
  const s2 = pickRole(isSetter, isSetterSec) || pickRole(isRS, isRSSec) || pick((p) => !isLiberoPlayer(p));

  // 3. Two Outside Hitters (OH1, OH2) — primary OH first, then secondaryPosition OH, then RS
  const oh1 = pickRole(isOH, isOHSec) || pickRole(isRS, isRSSec) || pick((p) => !isLiberoPlayer(p));
  const oh2 = pickRole(isOH, isOHSec) || pickRole(isRS, isRSSec) || pick((p) => !isLiberoPlayer(p));

  // 4. Two Middle Blockers (MB1, MB2) — primary MB first, then secondaryPosition MB
  const mb1 = pickRole(isMB, isMBSec) || pick((p) => !isLiberoPlayer(p));
  const mb2 = pickRole(isMB, isMBSec) || pick((p) => !isLiberoPlayer(p));

  // 5. Right Side / Opposite Hitter sub pair for classic 6-2 double-subs (uses primary RS,
  //    secondaryPosition RS, or spare pin hitters so double-subs stay strong even with mixed rosters)
  const rsForS2 = pickRole(isRS, isRSSec) || pickRole(isOH, isOHSec) || null;
  const rsForS1 = pickRole(isRS, isRSSec) || pickRole(isOH, isOHSec) || null;

  // 6. Optional Defensive Specialist (DS) for back-row OH coverage (primary DS or secondary DS)
  const ds = pickRole(isDS, isDSSec) || null;

  const useDoubleSub = Boolean(rsForS2 && rsForS1);
  const useLibero = Boolean(libero && (mb1 || mb2));

  return {
    serveState: options.serveState === 'receive' ? 'receive' : 'serve',
    autoExecute: options.autoExecute !== undefined ? Boolean(options.autoExecute) : true,
    useDoubleSub,
    useLibero,
    liberoServesFor: useLibero ? (options.liberoServesFor || 'mb2') : 'none', // 'mb1' | 'mb2' | 'none'
    useDSSub: Boolean(ds && oh1),
    dsTarget: ds && oh1 ? 'oh1' : 'none', // 'oh1' | 'oh2' | 'none'
    roles: {
      s1: s1?.id || null,
      s2: s2?.id || null,
      rsForS2: rsForS2?.id || null, // Front-row Opposite paired with S2
      rsForS1: rsForS1?.id || null, // Front-row Opposite paired with S1
      oh1: oh1?.id || null,
      oh2: oh2?.id || null,
      mb1: mb1?.id || null,
      mb2: mb2?.id || null,
      libero: libero?.id || null,
      ds: ds?.id || null
    }
  };
}

/**
 * Helper: Rotate a 6-slot base rotational map clockwise by 1 step.
 * Zone 2 -> Zone 1, Zone 1 -> Zone 6, Zone 6 -> Zone 5, Zone 5 -> Zone 4, Zone 4 -> Zone 3, Zone 3 -> Zone 2
 */
function rotateSlotMapClockwise(slotMap) {
  const next = {};
  ALL_ZONES.forEach((zk) => {
    next[zk] = slotMap[ROTATION_MAPPING[zk]];
  });
  return next;
}

/**
 * Resolves which actual player is on the court for each of the 6 rotational slots
 * in a given rotation, applying official 6-2 double-sub, Libero, and DS rules.
 */
function resolveOnCourtForSlots(slotMap, config) {
  const { roles = {}, useDoubleSub, useLibero, liberoServesFor, useDSSub, dsTarget } = config;
  const lineup = {};
  const liberoExchanges = {};
  let liberoServingZone = false;

  // Determine which slot is currently in each zone
  ALL_ZONES.forEach((zoneKey) => {
    const slotRole = slotMap[zoneKey]; // 'S1_SLOT' | 'S2_SLOT' | 'OH1_SLOT' | 'OH2_SLOT' | 'MB1_SLOT' | 'MB2_SLOT'
    const isFront = FRONT_ROW_ZONES.includes(zoneKey);
    const isBack = BACK_ROW_ZONES.includes(zoneKey);

    if (slotRole === 'S1_SLOT') {
      if (useDoubleSub && isFront && roles.rsForS1) {
        lineup[zoneKey] = roles.rsForS1;
      } else {
        lineup[zoneKey] = roles.s1 || roles.rsForS1 || null;
      }
    } else if (slotRole === 'S2_SLOT') {
      if (useDoubleSub && isFront && roles.rsForS2) {
        lineup[zoneKey] = roles.rsForS2;
      } else {
        lineup[zoneKey] = roles.s2 || roles.rsForS2 || null;
      }
    } else if (slotRole === 'OH1_SLOT') {
      if (useDSSub && dsTarget === 'oh1' && isBack && roles.ds) {
        lineup[zoneKey] = roles.ds;
      } else {
        lineup[zoneKey] = roles.oh1 || null;
      }
    } else if (slotRole === 'OH2_SLOT') {
      if (useDSSub && dsTarget === 'oh2' && isBack && roles.ds) {
        lineup[zoneKey] = roles.ds;
      } else {
        lineup[zoneKey] = roles.oh2 || null;
      }
    } else if (slotRole === 'MB1_SLOT') {
      if (useLibero && roles.libero && isBack) {
        const shouldLiberoBeIn =
          zoneKey === 'pos6' ||
          zoneKey === 'pos5' ||
          (zoneKey === 'pos1' && liberoServesFor === 'mb1');
        if (shouldLiberoBeIn) {
          lineup[zoneKey] = roles.libero;
          if (roles.mb1) liberoExchanges[roles.libero] = roles.mb1;
          if (zoneKey === 'pos1') liberoServingZone = true;
        } else {
          lineup[zoneKey] = roles.mb1 || null;
        }
      } else {
        lineup[zoneKey] = roles.mb1 || null;
      }
    } else if (slotRole === 'MB2_SLOT') {
      if (useLibero && roles.libero && isBack) {
        const shouldLiberoBeIn =
          zoneKey === 'pos6' ||
          zoneKey === 'pos5' ||
          (zoneKey === 'pos1' && liberoServesFor === 'mb2');
        if (shouldLiberoBeIn) {
          lineup[zoneKey] = roles.libero;
          if (roles.mb2) liberoExchanges[roles.libero] = roles.mb2;
          if (zoneKey === 'pos1') liberoServingZone = true;
        } else {
          lineup[zoneKey] = roles.mb2 || null;
        }
      } else {
        lineup[zoneKey] = roles.mb2 || null;
      }
    }
  });

  // Safety guard: ensure the same player ID is never assigned to two zones simultaneously
  // (e.g. if Libero somehow matched both MB1 & MB2 in back row — impossible in standard 6-2 opposite pairs,
  // but guarded defensively).
  const seen = new Set();
  ALL_ZONES.forEach((zk) => {
    const id = lineup[zk];
    if (!id) return;
    if (seen.has(id)) {
      // Fallback to original slot owner
      const sr = slotMap[zk];
      if (sr === 'MB1_SLOT') lineup[zk] = roles.mb1 || null;
      else if (sr === 'MB2_SLOT') lineup[zk] = roles.mb2 || null;
      else lineup[zk] = null;
    } else {
      seen.add(id);
    }
  });

  return { lineup, liberoExchanges, liberoServingZone };
}

/**
 * Classifies a substitution transition in a specific zone between the rotated previous lineup
 * and the resolved target lineup for a rotation.
 */
function describeZoneSub(zoneKey, outPlayer, inPlayer, config, isLiberoExchange) {
  const zoneNum = ZONE_LABELS[zoneKey]?.num || zoneKey;
  const zoneName = ZONE_LABELS[zoneKey]?.name || '';
  const { roles = {} } = config;

  let category = 'sub';
  let badge = 'SUB';
  let reason = '6-2 tactical substitution';
  let whatTheyAreDoing = `Enters Zone ${zoneNum} (${zoneName}) to play ${inPlayer?.position || 'their assigned 6-2 role'}.`;

  if (isLiberoExchange) {
    if (isLiberoPlayer(outPlayer)) {
      category = 'libero_exit';
      badge = 'LIBERO OUT';
      reason = `Rule 19.3.1: Libero exits front row (Z${zoneNum}); Middle returns`;
      whatTheyAreDoing = `Returns to Front Row (Zone ${zoneNum}) to block middle and run quick attacks — Libero must exit the front row (Free Exchange).`;
    } else {
      category = 'libero_enter';
      badge = zoneKey === 'pos1' ? 'LIBERO SERVE' : 'LIBERO IN';
      reason = zoneKey === 'pos1'
        ? `Free Libero exchange to serve in Z1`
        : `Free Libero back-row defense exchange in Z${zoneNum}`;
      whatTheyAreDoing = zoneKey === 'pos1'
        ? `Enters Zone 1 (Right Back) to SERVE, then anchors back-row passing & defense (Free Libero Exchange).`
        : `Enters Zone ${zoneNum} (${zoneName}) to anchor back-row serve-receive and defense (Free Libero Exchange).`;
    }
  } else if (
    (inPlayer?.id === roles.rsForS1 || inPlayer?.id === roles.rsForS2) &&
    (outPlayer?.id === roles.s1 || outPlayer?.id === roles.s2)
  ) {
    category = 'double_sub_rs';
    badge = '6-2 RS IN';
    reason = `Setter rotated to front row (Z${zoneNum}) — Right Side hitter enters for 3-hitter attack`;
    whatTheyAreDoing = `Enters Front Row (Zone ${zoneNum}) as Right Side Hitter & Blocker — transitions to the right pin so you keep 3 front-row attackers.`;
  } else if (
    (inPlayer?.id === roles.s1 || inPlayer?.id === roles.s2) &&
    (outPlayer?.id === roles.rsForS1 || outPlayer?.id === roles.rsForS2)
  ) {
    category = 'double_sub_setter';
    badge = '6-2 SETTER IN';
    reason = `Fresh Setter enters back row (Z${zoneNum}) to run the 6-2 offense`;
    whatTheyAreDoing = zoneKey === 'pos1'
      ? `Enters Zone 1 (Right Back) as Back-Row Setter — takes the serve / penetrates to the net to set all 3 front-row hitters.`
      : `Enters Back Row (Zone ${zoneNum}) as Back-Row Setter — penetrates to the net to run the 6-2 offense.`;
  } else if (inPlayer?.id === roles.ds) {
    category = 'ds_in';
    badge = 'DS IN';
    reason = `Defensive Specialist enters back row (Z${zoneNum})`;
    whatTheyAreDoing = zoneKey === 'pos1'
      ? `Enters Zone 1 (Right Back) as Defensive Specialist — serves and covers back-row serve-receive & digging.`
      : `Enters Back Row (Zone ${zoneNum}) as Defensive Specialist — strengthens serve-receive and back-row defense.`;
  } else if (outPlayer?.id === roles.ds) {
    category = 'oh_reentry';
    badge = 'OH RETURNS';
    reason = `Outside Hitter re-enters for front row (Z${zoneNum})`;
    whatTheyAreDoing = `Re-enters Front Row (Zone ${zoneNum}) as Outside Hitter to attack the left pin and block at the net.`;
  }

  const writtenLine = `${formatPlayerTag(inPlayer)} IN for ${formatPlayerTag(outPlayer)} (Z${zoneNum})`;

  return {
    id: `auto-${zoneKey}-${inPlayer?.id || 'none'}-${outPlayer?.id || 'none'}`,
    zoneKey,
    zoneNum,
    zoneName,
    incomingPlayerId: inPlayer?.id || null,
    incomingPlayer: inPlayer || null,
    outgoingPlayerId: outPlayer?.id || null,
    outgoingPlayer: outPlayer || null,
    isLiberoExchange: Boolean(isLiberoExchange),
    category,
    badge,
    reason,
    whatTheyAreDoing,
    writtenLine
  };
}

/**
 * Builds the complete, rule-verified 6-rotation Smart 6-2 Plan (R1 through R6),
 * including every rotation's court lineup, active setter, server, front-row hitters,
 * written substitution call-outs, and per-zone visual badges.
 */
export function buildFull62RotationPlan(roster = [], rawConfig = null) {
  const playableRoster = (roster || []).filter(isPlayerAvailable);
  const playableIds = new Set(playableRoster.map((p) => p.id));

  let config;
  if (!rawConfig) {
    config = autoAssign62Roles(playableRoster);
  } else {
    // Strip any injured or non-active player IDs from roles before building R1–R6
    const cleanRoles = {};
    Object.entries(rawConfig.roles || {}).forEach(([roleKey, pid]) => {
      cleanRoles[roleKey] = pid && playableIds.has(pid) ? pid : null;
    });
    config = {
      ...rawConfig,
      roles: cleanRoles,
      useDoubleSub: Boolean(rawConfig.useDoubleSub && cleanRoles.rsForS1 && cleanRoles.rsForS2),
      useLibero: Boolean(rawConfig.useLibero && cleanRoles.libero && (cleanRoles.mb1 || cleanRoles.mb2)),
      useDSSub: Boolean(rawConfig.useDSSub && cleanRoles.ds && rawConfig.dsTarget && rawConfig.dsTarget !== 'none')
    };
  }

  const getPlayer = (id) => playableRoster.find((p) => p.id === id) || null;

  // Base R1 opposite-pair slot geometry:
  // If Serving 1st: S1 starts in Zone 1 (serves opening ball)
  // If Receiving 1st: S1 starts in Zone 2 (rotates to Zone 1 on 1st side-out, USAV 7.3.5.2)
  let r1Slots = {
    pos1: 'S1_SLOT',
    pos2: 'OH1_SLOT',
    pos3: 'MB1_SLOT',
    pos4: 'S2_SLOT',
    pos5: 'OH2_SLOT',
    pos6: 'MB2_SLOT'
  };

  if (config.serveState === 'receive') {
    // Rotate counter-clockwise by 1 so S1 starts in pos2 (and moves to pos1 on first side-out!)
    r1Slots = {
      pos2: 'S1_SLOT',
      pos3: 'OH1_SLOT',
      pos4: 'MB1_SLOT',
      pos5: 'S2_SLOT',
      pos6: 'OH2_SLOT',
      pos1: 'MB2_SLOT'
    };
  }

  // Generate slot maps and resolved lineups for all 6 rotations
  const slotMaps = [];
  const resolved = [];
  let currentSlots = { ...r1Slots };

  for (let i = 0; i < 6; i++) {
    slotMaps.push({ ...currentSlots });
    resolved.push(resolveOnCourtForSlots(currentSlots, config));
    currentSlots = rotateSlotMapClockwise(currentSlots);
  }

  let liberoServingRotation = null;
  let totalRegularSubsPerCycle = 0;
  let totalLiberoExchangesPerCycle = 0;

  // Compute transitions (R6->R1 for R1, R1->R2 for R2, ..., R5->R6 for R6)
  const rotations = [];
  for (let i = 0; i < 6; i++) {
    const rotNum = i + 1;
    const prevIdx = (i + 5) % 6;
    const prevLineup = resolved[prevIdx].lineup;
    const naturalRotated = {};
    ALL_ZONES.forEach((zk) => {
      naturalRotated[zk] = prevLineup[ROTATION_MAPPING[zk]];
    });

    const target = resolved[i];
    if (target.liberoServingZone && liberoServingRotation === null) {
      liberoServingRotation = rotNum;
    }

    const subs = [];
    const zoneChanges = {};

    ALL_ZONES.forEach((zk) => {
      const natId = naturalRotated[zk];
      const targetId = target.lineup[zk];
      if (natId && targetId && natId !== targetId) {
        const outPlayer = getPlayer(natId);
        const inPlayer = getPlayer(targetId);
        const isLibEx = isLiberoPlayer(outPlayer) || isLiberoPlayer(inPlayer);
        const subObj = describeZoneSub(zk, outPlayer, inPlayer, config, isLibEx);
        subs.push(subObj);
        zoneChanges[zk] = subObj;
      }
    });

    // Sort subs so regular 6-2 double-subs appear first, then Libero exits, then Libero entries
    const orderWeight = {
      double_sub_rs: 1,
      double_sub_setter: 2,
      oh_reentry: 3,
      ds_in: 4,
      libero_exit: 5,
      libero_enter: 6,
      sub: 7
    };
    subs.sort((a, b) => (orderWeight[a.category] || 9) - (orderWeight[b.category] || 9));

    const regularSubs = subs.filter((s) => !s.isLiberoExchange);
    const liberoSubs = subs.filter((s) => s.isLiberoExchange);

    totalRegularSubsPerCycle += regularSubs.length;
    totalLiberoExchangesPerCycle += liberoSubs.length;

    // Identify back-row setter, server, and front-row hitters for quick sideline glance
    const backRowIds = BACK_ROW_ZONES.map((zk) => target.lineup[zk]).filter(Boolean);
    const frontRowPlayers = FRONT_ROW_ZONES.map((zk) => ({
      zoneKey: zk,
      zoneNum: ZONE_LABELS[zk]?.num,
      player: getPlayer(target.lineup[zk])
    }));
    const backRowSetterId =
      backRowIds.find((id) => id === config.roles?.s1 || id === config.roles?.s2) ||
      backRowIds.find((id) => {
        const p = getPlayer(id);
        return p && (posLower(p).includes('setter') || secPosLower(p).includes('setter'));
      }) ||
      null;

    const serverPlayer = getPlayer(target.lineup.pos1);
    const activeSetterPlayer = getPlayer(backRowSetterId);

    // Build crisp written summary for sideline calling
    const hasDoubleSub =
      regularSubs.some((s) => s.category === 'double_sub_rs') &&
      regularSubs.some((s) => s.category === 'double_sub_setter');

    let headline = 'No Subs Needed — Clean Rotation';
    if (subs.length > 0) {
      const parts = [];
      if (hasDoubleSub) parts.push('6-2 Double Sub');
      else if (regularSubs.length > 0) parts.push(`${regularSubs.length} Regular Sub${regularSubs.length > 1 ? 's' : ''}`);
      if (liberoSubs.length > 0) parts.push(`${liberoSubs.length} Free Libero Exch`);
      headline = parts.join(' + ');
    }

    const writtenCallout =
      subs.length === 0
        ? `R${rotNum}: Hold court — no subs required.`
        : `R${rotNum}: ${subs.map((s) => s.writtenLine).join('  •  ')}`;

    rotations.push({
      rotation: rotNum,
      slotMap: slotMaps[i],
      lineup: target.lineup,
      liberoExchanges: target.liberoExchanges,
      liberoServingZone: target.liberoServingZone,
      subs,
      regularSubs,
      liberoSubs,
      hasDoubleSub,
      zoneChanges,
      headline,
      writtenCallout,
      serverPlayer,
      activeSetterPlayer,
      frontRowPlayers
    });
  }

  return {
    enabled: true,
    version: 1,
    createdAt: new Date().toISOString(),
    config,
    startingLineup: rotations[0]?.lineup || { pos1: null, pos2: null, pos3: null, pos4: null, pos5: null, pos6: null },
    initialLiberoExchanges: rotations[0]?.liberoExchanges || {},
    liberoServingRotation,
    totalRegularSubsPerCycle,
    totalLiberoExchangesPerCycle,
    rotations
  };
}

/**
 * Retrieves the rotation step data for a given rotation (1..6) from a saved smart62Plan,
 * hydrated with live player objects from the current roster.
 */
export function getSmart62RotationStep(plan, rotationNum, roster = []) {
  if (!plan || !plan.enabled || !Array.isArray(plan.rotations)) return null;
  const idx = ((rotationNum - 1) % 6 + 6) % 6;
  const step = plan.rotations[idx];
  if (!step) return null;

  const getPlayer = (id) => (roster || []).find((p) => p.id === id) || null;

  // Hydrate player objects from live roster in case names/numbers were edited
  const hydratedSubs = (step.subs || []).map((s) => {
    const inP = getPlayer(s.incomingPlayerId) || s.incomingPlayer;
    const outP = getPlayer(s.outgoingPlayerId) || s.outgoingPlayer;
    return {
      ...s,
      incomingPlayer: inP,
      outgoingPlayer: outP,
      writtenLine: `${formatPlayerTag(inP)} IN for ${formatPlayerTag(outP)} (Z${s.zoneNum})`
    };
  });

  const zoneChanges = {};
  hydratedSubs.forEach((s) => {
    zoneChanges[s.zoneKey] = s;
  });

  return {
    ...step,
    subs: hydratedSubs,
    regularSubs: hydratedSubs.filter((s) => !s.isLiberoExchange),
    liberoSubs: hydratedSubs.filter((s) => s.isLiberoExchange),
    zoneChanges,
    serverPlayer: getPlayer(step.lineup?.pos1) || step.serverPlayer,
    activeSetterPlayer:
      getPlayer(step.activeSetterPlayer?.id) || step.activeSetterPlayer,
    writtenCallout:
      hydratedSubs.length === 0
        ? `R${step.rotation}: Hold court — no subs required.`
        : `R${step.rotation}: ${hydratedSubs.map((s) => s.writtenLine).join('  •  ')}`
  };
}

/**
 * Computes the exact state transition when rotating into `targetRotation` with an active `smart62Plan`.
 * Respects `maxSubs` for regular substitutions while always allowing free Libero exchanges.
 */
export function computeSmart62Transition({
  plan,
  targetRotation,
  currentLineup,
  roster = [],
  subHistory = [],
  maxSubs = 12,
  matchStats = null,
  _reconciled = false
}) {
  const step = getSmart62RotationStep(plan, targetRotation, roster);
  if (!step) return null;

  // Verify every player in the target lineup still exists AND is Active (playable)
  const validIds = new Set((roster || []).filter(isPlayerAvailable).map((p) => p.id));
  const targetLineup = { ...step.lineup };
  const hasMissing = ALL_ZONES.some((zk) => targetLineup[zk] && !validIds.has(targetLineup[zk]));
  if (hasMissing && !_reconciled) {
    // Plan is stale or contains an injured/inactive player; rebuild cleanly ONCE without risking infinite recursion!
    const reconciled = reconcileSmart62PlanWithRoster(plan, roster);
    const repairedPlan =
      reconciled?.changed && reconciled.updatedPlan
        ? reconciled.updatedPlan
        : buildFull62RotationPlan(roster, autoAssign62Roles(roster, { serveState: plan?.config?.serveState || 'receive' }));

    const result = computeSmart62Transition({
      plan: repairedPlan,
      targetRotation,
      currentLineup,
      roster,
      subHistory,
      maxSubs,
      matchStats,
      _reconciled: true
    });
    if (result) {
      return { ...result, repairedPlan };
    }
    return null;
  }

  // Count how many regular subs have been used so far this set
  let regularSubsUsed = (subHistory || []).filter((s) => !s.isLiberoExchange).length;
  const appliedSubs = [];
  const skippedSubs = [];
  const newHistoryEntries = [];

  // Start from the naturally rotated lineup if we need to skip a regular sub due to maxSubs limit
  const effectiveLineup = { ...targetLineup };

  step.subs.forEach((sub, idx) => {
    if (!sub.isLiberoExchange && maxSubs > 0 && regularSubsUsed >= maxSubs) {
      skippedSubs.push({
        ...sub,
        skipReason: `Max set sub limit (${maxSubs}) reached`
      });
      // Keep outgoing player on court instead of violating sub limit
      if (sub.outgoingPlayerId) {
        effectiveLineup[sub.zoneKey] = sub.outgoingPlayerId;
      }
      return;
    }

    const subNum = sub.isLiberoExchange ? null : ++regularSubsUsed;
    appliedSubs.push(sub);
    newHistoryEntries.push({
      id: `auto62-${Date.now()}-${idx}-${sub.zoneKey}`,
      timestamp: new Date().toISOString(),
      setNumber: matchStats?.setNumber || 1,
      ourScore: matchStats?.ourScore || 0,
      opponentScore: matchStats?.opponentScore || 0,
      zoneKey: sub.zoneKey,
      outgoingPlayerId: sub.outgoingPlayerId,
      outgoingPlayerName: sub.outgoingPlayer?.name || 'Player',
      outgoingPlayerNumber: sub.outgoingPlayer?.number ?? '',
      incomingPlayerId: sub.incomingPlayerId,
      incomingPlayerName: sub.incomingPlayer?.name || 'Player',
      incomingPlayerNumber: sub.incomingPlayer?.number ?? '',
      isLiberoExchange: Boolean(sub.isLiberoExchange),
      isSmart62AutoSub: true,
      subNumber: subNum
    });
  });

  const nextRotNum = (targetRotation % 6) + 1;
  const nextStep = getSmart62RotationStep(plan, nextRotNum, roster);

  return {
    rotation: targetRotation,
    nextLineup: effectiveLineup,
    nextLiberoExchanges: step.liberoExchanges || {},
    nextLiberoServingRotation: step.liberoServingZone ? targetRotation : plan.liberoServingRotation,
    appliedSubs,
    skippedSubs,
    newHistoryEntries,
    step,
    nextStep
  };
}

/**
 * Reconciles an active Smart 6-2 Plan whenever the roster changes (e.g. a player is marked
 * Injured, Inactive, Absent, etc.). Automatically removes any non-active player, fills their
 * role with the best available Active player (or cleanly disables optional double-sub/Libero/DS
 * if no active replacement exists), and rebuilds all 6 rotations (R1–R6).
 */
export function reconcileSmart62PlanWithRoster(plan, roster = []) {
  if (!plan || !plan.enabled || !plan.config) {
    return { changed: false, removedPlayers: [], updatedPlan: plan };
  }

  const playable = (roster || []).filter(isPlayerAvailable);
  const playableIds = new Set(playable.map((p) => p.id));
  const prevRoles = plan.config.roles || {};

  const removedPlayers = [];
  const usedIds = new Set();
  const nextRoles = { ...prevRoles };

  // 1. Keep every currently assigned player who is STILL Active (playable)
  Object.entries(prevRoles).forEach(([roleKey, pid]) => {
    if (!pid) return;
    if (playableIds.has(pid)) {
      usedIds.add(pid);
    } else {
      const p = (roster || []).find((x) => x.id === pid);
      if (p) removedPlayers.push(p);
      nextRoles[roleKey] = null;
    }
  });

  if (removedPlayers.length === 0) {
    return { changed: false, removedPlayers: [], updatedPlan: plan };
  }

  // Helper to pick best unused active player: Primary Position -> Secondary Position -> Starter -> Any Active
  const pickReplacement = (preferredPositions = [], allowLibero = false) => {
    const candidates = playable.filter((p) => {
      if (usedIds.has(p.id)) return false;
      if (!allowLibero && isLiberoPlayer(p)) return false;
      return true;
    });
    if (candidates.length === 0) return null;

    const matchPrimary = (p, list) => list.some((kw) => posLower(p).includes(kw));
    const matchSecondary = (p, list) => list.some((kw) => secPosLower(p).includes(kw));

    const best =
      candidates.find((p) => p.isStarter && matchPrimary(p, preferredPositions)) ||
      candidates.find((p) => matchPrimary(p, preferredPositions)) ||
      candidates.find((p) => p.isStarter && matchSecondary(p, preferredPositions)) ||
      candidates.find((p) => matchSecondary(p, preferredPositions)) ||
      candidates.find((p) => p.isStarter) ||
      candidates[0];

    if (best) usedIds.add(best.id);
    return best || null;
  };

  // 2. Refill core 6-2 slots first (S1, S2, OH1, OH2, MB1, MB2)
  const coreRolePrefs = [
    ['s1', ['setter']],
    ['s2', ['setter', 'opposite', 'right side']],
    ['oh1', ['outside']],
    ['oh2', ['outside']],
    ['mb1', ['middle']],
    ['mb2', ['middle']]
  ];
  for (const [rk, prefs] of coreRolePrefs) {
    if (!nextRoles[rk]) {
      const rep = pickReplacement(prefs, false);
      if (rep) nextRoles[rk] = rep.id;
    }
  }

  // 3. Refill optional Libero if enabled
  let nextUseLibero = Boolean(plan.config.useLibero);
  if (nextUseLibero && !nextRoles.libero) {
    const repLib = playable.find((p) => !usedIds.has(p.id) && isLiberoPlayer(p));
    if (repLib) {
      usedIds.add(repLib.id);
      nextRoles.libero = repLib.id;
    } else {
      nextUseLibero = false;
    }
  }

  // 4. Refill optional RS double-sub slots if enabled
  let nextUseDoubleSub = Boolean(plan.config.useDoubleSub);
  if (nextUseDoubleSub) {
    if (!nextRoles.rsForS2) {
      const rep = pickReplacement(['opposite', 'right side', 'outside'], false);
      if (rep) nextRoles.rsForS2 = rep.id;
    }
    if (!nextRoles.rsForS1) {
      const rep = pickReplacement(['opposite', 'right side', 'outside'], false);
      if (rep) nextRoles.rsForS1 = rep.id;
    }
    if (!nextRoles.rsForS1 || !nextRoles.rsForS2) {
      nextUseDoubleSub = false;
    }
  }

  // 5. Refill optional DS slot if enabled
  let nextUseDSSub = Boolean(plan.config.useDSSub);
  if (nextUseDSSub && !nextRoles.ds) {
    const repDS = playable.find(
      (p) => !usedIds.has(p.id) && !isLiberoPlayer(p) && (posLower(p).includes('defensive') || secPosLower(p).includes('defensive'))
    );
    if (repDS) {
      usedIds.add(repDS.id);
      nextRoles.ds = repDS.id;
    } else {
      nextUseDSSub = false;
    }
  }

  const nextConfig = {
    ...plan.config,
    useDoubleSub: nextUseDoubleSub,
    useLibero: nextUseLibero,
    liberoServesFor: nextUseLibero ? plan.config.liberoServesFor : 'none',
    useDSSub: nextUseDSSub,
    dsTarget: nextUseDSSub ? plan.config.dsTarget : 'none',
    roles: nextRoles
  };

  const updatedPlan = buildFull62RotationPlan(playable, nextConfig);
  return { changed: true, removedPlayers, updatedPlan };
}

/**
 * Removes any injured or non-active players from a standard court lineup (pos1..pos6)
 * and replaces them with the best available Active bench player (respecting Libero front-row rules).
 */
export function reconcileLineupWithPlayableRoster(lineup = {}, roster = [], liberoExchanges = {}) {
  if (!lineup || typeof lineup !== 'object') {
    return { changed: false, removedPlayers: [], nextLineup: lineup, nextLiberoExchanges: liberoExchanges };
  }

  const playable = (roster || []).filter(isPlayerAvailable);
  const playableIds = new Set(playable.map((p) => p.id));
  const nextLineup = { ...lineup };
  const nextExchanges = { ...(liberoExchanges || {}) };
  const removedPlayers = [];

  // Clean liberoExchanges of any unavailable libero or replaced player
  Object.entries(nextExchanges).forEach(([libId, repId]) => {
    if (!playableIds.has(libId) || (repId && !playableIds.has(repId))) {
      delete nextExchanges[libId];
    }
  });

  const onCourtPlayable = new Set();
  ALL_ZONES.forEach((zk) => {
    const pid = nextLineup[zk];
    if (pid && playableIds.has(pid)) {
      onCourtPlayable.add(pid);
    }
  });

  let changed = false;
  ALL_ZONES.forEach((zk) => {
    const pid = nextLineup[zk];
    if (!pid || playableIds.has(pid)) return;

    changed = true;
    const removed = (roster || []).find((p) => p.id === pid);
    if (removed) removedPlayers.push(removed);

    const isFront = FRONT_ROW_ZONES.includes(zk);
    const benchCandidates = playable.filter((p) => {
      if (onCourtPlayable.has(p.id)) return false;
      if (isFront && isLiberoPlayer(p)) return false;
      return true;
    });

    // Prefer primary position match -> secondary position match -> starter -> any active bench player
    const targetPosLower = (removed?.position || '').toLowerCase();
    const samePrimaryPos = targetPosLower
      ? benchCandidates.find((p) => posLower(p) === targetPosLower)
      : null;
    const sameSecondaryPos = targetPosLower
      ? benchCandidates.find((p) => secPosLower(p) === targetPosLower || secPosLower(p).includes(targetPosLower))
      : null;
    const replacement =
      samePrimaryPos ||
      sameSecondaryPos ||
      benchCandidates.find((p) => p.isStarter) ||
      benchCandidates[0] ||
      null;

    if (replacement) {
      nextLineup[zk] = replacement.id;
      onCourtPlayable.add(replacement.id);
    } else {
      nextLineup[zk] = null;
    }
  });

  return {
    changed,
    removedPlayers,
    nextLineup,
    nextLiberoExchanges: nextExchanges
  };
}

