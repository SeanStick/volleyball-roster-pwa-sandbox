/**
 * Category 7: Wash & Scrimmage Games (17 Unique Drills: 6 Existing + 11 Brand-New)
 */

export const WASH_GAMES_DRILLS = [
  {
    id: 'wash-6v6-transition-2in-a-row',
    title: '6v6 Free-Ball Transition Wash (2-in-a-Row)',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Advanced',
    intensity: 'Maximum',
    minPlayers: 12,
    maxPlayers: 16,
    durationMinutes: 20,
    equipment: ['Volleyballs', 'Net', 'Scoreboard / Flip Chart'],
    overview: 'High-intensity full 6v6 scrimmage wash drill where a team must win both a serve rally AND a coach-entered free ball rally to score 1 big point.',
    setup: 'Full 6v6 on court (Side A vs Side B) in standard rotation formations with Libero and starting lineups.',
    instructions: [
      'Rally 1 starts with a live serve from Side A.',
      'Teams play out the point to completion.',
      'If the serving team (Side A) wins the serve rally, coach immediately bowls/tosses a high Free Ball into Side B to start Rally 2.',
      'Side A must transition and win Rally 2 to earn 1 "Big Point".',
      'If Side B wins either rally, the game is "WASHED" (no point awarded), and Side B takes the serve.',
      'First team to reach 5 Big Points wins the game.'
    ],
    coachingKeys: [
      'Value every touch—do not give away unforced errors during the wash bonus ball.',
      'Immediate verbal call on free balls: "FREE BALL! FREE BALL!" with setter releasing early.',
      'High-tempo offense off transition free balls.'
    ],
    variations: [
      '3-in-a-row Wash: For elite varsity squads (Serve ➔ Free Ball ➔ Downball).',
      'Back-Row Attack Bonus: Earning a point on a back-row pipe spike counts as 2 big points.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Serve & First Rally',
          description: 'Side A serves to Side B to start Rally 1.',
          duration: 2500,
          players: [
            { id: 'sa_s', label: 'S1', role: 'Server', action: '🏐 Live Serve', x: 80, y: 92, color: '#3b82f6' },
            { id: 'sa_f', label: 'A Front', role: 'Blockers', action: '🧱 Front Wall', x: 50, y: 55, color: '#3b82f6' },
            { id: 'sb_p', label: 'B Pass', role: 'Passers', action: '🛡️ Serve Receive', x: 50, y: 25, color: '#ec4899' },
            { id: 'sb_f', label: 'B Front', role: 'Hitters', action: '💥 Approach Prep', x: 50, y: 40, color: '#ec4899' }
          ],
          ball: { x: 50, y: 25, visible: true, arc: true, height: 3.5, from: { x: 80, y: 92 } },
          annotations: [{ text: 'Rally 1: Live Serve', x: 50, y: 50 }]
        },
        {
          name: 'Phase 2: Side A Wins Rally 1 & Coach Enters Free Ball',
          description: 'Coach throws Free Ball into Side B; Side A sets up counter-attack.',
          duration: 2500,
          players: [
            { id: 'sa_s', label: 'A Back', role: 'Defense', action: '🛡️ Base Defense', x: 50, y: 80, color: '#3b82f6' },
            { id: 'sa_f', label: 'A Front', role: 'Blockers', action: '🧱 Read Block', x: 50, y: 55, color: '#3b82f6' },
            { id: 'sb_p', label: 'B Back', role: 'Defense', action: '🏃 Free Ball Pass', x: 50, y: 20, color: '#ec4899' },
            { id: 'sb_f', label: 'B Front', role: 'Hitters', action: '👀 Transition', x: 50, y: 40, color: '#ec4899' }
          ],
          ball: { x: 50, y: 20, visible: true, arc: true, height: 3.2, from: { x: 10, y: 50 } },
          annotations: [{ text: 'Coach Bonus Free Ball 🏐', x: 28, y: 34 }]
        },
        {
          name: 'Phase 3: Side A Counter-Attack Kills for Big Point',
          description: 'Side A digs, sets outside, and scores to win the 2-in-a-row wash!',
          duration: 2500,
          players: [
            { id: 'sa_s', label: 'A Back', role: 'Defense', action: '🎉 Celebrate', x: 50, y: 80, color: '#3b82f6' },
            { id: 'sa_f', label: 'A Hit', role: 'Hitter', action: '💥 SPIKE KILL', x: 25, y: 55, color: '#3b82f6' },
            { id: 'sb_p', label: 'B Back', role: 'Defense', action: '🛡️ Dig Attempt', x: 50, y: 25, color: '#ec4899' },
            { id: 'sb_f', label: 'B Front', role: 'Blockers', action: '🧱 Block Attempt', x: 25, y: 45, color: '#ec4899' }
          ],
          ball: { x: 75, y: 20, visible: true, arc: true, height: 1.8, from: { x: 25, y: 55 } },
          annotations: [{ text: '⭐ BIG POINT EARNED! (2-in-a-Row)', x: 66, y: 15 }]
        }
      ]
    }
  },

  {
    id: 'wash-22-22-pressure-game',
    title: '22-22 Crunch-Time Pressure Scrimmage',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Advanced',
    intensity: 'Maximum',
    minPlayers: 12,
    maxPlayers: 16,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net', 'Scoreboard'],
    overview: 'End-of-set pressure simulation starting at 22-22 to train aggressive serving, side-out execution, timeout management, and mental toughness when the game is on the line.',
    setup: 'Set up two teams of 6. Set score is manually set to 22 - 22 (playing to 25, win by 2). Each team is granted exactly 1 timeout.',
    instructions: [
      'Coin toss determines starting serve.',
      'Teams must play under official tournament rules (substitutions and 1 timeout per team).',
      'Focus on high-percentage attacking: avoid hitting into the block or serving into the net on game points.',
      'Team that reaches 25 (with 2-point lead) wins the set.',
      'Rotate starting rotations and repeat with reverse servers.'
    ],
    coachingKeys: [
      'Communicate trust and positive body language under pressure.',
      'Setters must know their "go-to" hot hitter on 23-23 and 24-24 points.',
      'Aggressive serving to seams—do not give away lollipop free serves.'
    ],
    variations: [
      'Sudden Death 14-14: Simulate a deciding 3rd or 5th set tiebreak to 15.',
      'Minus-Point Penalty: Any missed serve on game point gives the opponent 2 points.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Score 24-24 Deciding Rally',
          description: 'Side A serves with match on the line at deuce (24-24).',
          duration: 2500,
          players: [
            { id: 'sa_s', label: 'S1', role: 'Server', action: '🏐 Clutch Serve', x: 80, y: 92, color: '#3b82f6' },
            { id: 'sa_f', label: 'A Front', role: 'Blockers', action: '🧱 Wall Ready', x: 50, y: 55, color: '#3b82f6' },
            { id: 'sb_p', label: 'B Pass', role: 'Passers', action: '🛡️ Perfect Pass', x: 50, y: 25, color: '#ec4899' },
            { id: 'sb_f', label: 'B Front', role: 'Hitters', action: '💥 Attack Prep', x: 50, y: 40, color: '#ec4899' }
          ],
          ball: { x: 50, y: 25, visible: true, arc: true, height: 3.5, from: { x: 80, y: 92 } },
          annotations: [{ text: 'Match Point at 24-24! 💥', x: 50, y: 50 }]
        },
        {
          name: 'Phase 2: Side B Perfect Side-Out Kill',
          description: 'Side B executes side-out kill off pin to reach game point.',
          duration: 2500,
          players: [
            { id: 'sa_s', label: 'A Def', role: 'Defense', action: '🛡️ Dig Attempt', x: 50, y: 80, color: '#3b82f6' },
            { id: 'sa_f', label: 'A Blk', role: 'Blockers', action: '🧱 Block Jump', x: 25, y: 55, color: '#3b82f6' },
            { id: 'sb_p', label: 'B Back', role: 'Defense', action: '👀 Cover', x: 50, y: 25, color: '#ec4899' },
            { id: 'sb_f', label: 'B Hit', role: 'Hitter', action: '💥 CLUTCH SPIKE', x: 25, y: 42, color: '#ec4899' }
          ],
          ball: { x: 75, y: 85, visible: true, arc: true, height: 2, from: { x: 25, y: 42 } },
          annotations: [{ text: 'CLUTCH KILL! 🏐 25-24', x: 72, y: 78 }]
        }
      ]
    }
  },

  {
    id: 'wash-speed-4s-continuous',
    title: 'Speed 4s Continuous Short-Court Wash',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Intermediate',
    intensity: 'Maximum',
    minPlayers: 8,
    maxPlayers: 16,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net'],
    overview: 'High-speed 4v4 continuous wash game playing on a shortened court (10ft line to baseline), forcing fast transitions, communication, and all-around skills.',
    setup: '4 players on Side A (1 Setter, 2 Hitters, 1 Libero) vs 4 players on Side B. New team rotates on after each 3-point wash.',
    instructions: [
      'Coach enters free ball to start rally.',
      'Team must make 3 contacts (Pass ➔ Set ➔ Attack).',
      'Winning team stays on court; losing team runs off and a new group of 4 sprints on.',
      'First quad to stay on for 4 consecutive washes wins.'
    ],
    coachingKeys: [
      'Sprint onto the court immediately when rotating on—be in ready position before the coach tosses!',
      'Secondary setting: If setter digs first ball, Libero must take 2nd ball with clean hands.'
    ],
    variations: [
      'Queens of the Court speed ladder.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: 4v4 High-Pace Transition',
          description: 'Side A and Side B battle in 4v4 fast-paced wash.',
          duration: 2500,
          players: [
            { id: 'a1', label: 'A1', role: 'Setter', action: '🏐 Fast Set', x: 65, y: 65, color: '#3b82f6' },
            { id: 'a2', label: 'A2', role: 'Hitter', action: '💥 Attack', x: 30, y: 65, color: '#3b82f6' },
            { id: 'b1', label: 'B1', role: 'Defense', action: '🛡️ Low Dig', x: 50, y: 25, color: '#ec4899' },
            { id: 'b2', label: 'B2', role: 'Setter', action: '🏃 Release', x: 65, y: 35, color: '#ec4899' }
          ],
          ball: { x: 30, y: 65, visible: true, arc: true, height: 2, from: { x: 65, y: 65 } },
          annotations: [{ text: 'Fast 4v4 Transition ⚡', x: 50, y: 50 }]
        }
      ]
    }
  },

  {
    id: 'wash-downball-chaos',
    title: 'Downball Chaos & Scramble Coverage Scrimmage',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Advanced',
    intensity: 'Maximum',
    minPlayers: 10,
    maxPlayers: 14,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net', 'Ball Cart'],
    overview: 'Unpredictable scramble defense scrimmage where coach enters rapid alternating downballs to unexpected zones, forcing loud communication and high-out-of-system setting.',
    setup: 'Full 5v5 or 6v6 on court. Coach stands on elevated platform at mid-court with ball cart.',
    instructions: [
      'Coach enters hard downball to random corner (e.g. deep Zone 1).',
      'Team must dig, set out-of-system, and attack over.',
      'As soon as ball lands or point ends, coach immediately fires the next downball into the opposite court.',
      'No rest between rallies—play 10 continuous balls before rotating.'
    ],
    coachingKeys: [
      'Never give up on a ball—commit to pursuing every shank off the court.',
      'Loud calling: "HELP! SET HIGH OUTSIDE!"'
    ],
    variations: [
      'Bonus point for any one-handed pancake recovery.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Rapid Coach Downball',
          description: 'Coach drives unexpected downball into deep corner.',
          duration: 2200,
          players: [
            { id: 'c', label: 'Coach', role: 'Toss', action: '💥 Downball', x: 12, y: 50, color: '#ef4444' },
            { id: 'd1', label: 'A1', role: 'Defense', action: '🏃 Sprinting', x: 50, y: 75, color: '#3b82f6', path: [{ x: 50, y: 75 }, { x: 80, y: 86 }] }
          ],
          ball: { x: 80, y: 86, visible: true, arc: true, height: 2, from: { x: 12, y: 50 } },
          annotations: [{ text: 'Deep Scramble Corner! 🏃', x: 68, y: 80 }]
        },
        {
          name: 'Phase 2: High Emergency Dig to Center',
          description: 'Defender makes emergency dig high into mid-court.',
          duration: 2400,
          players: [
            { id: 'c', label: 'Coach', role: 'Toss', action: '👀 Loading Next', x: 12, y: 50, color: '#ef4444' },
            { id: 'd1', label: 'A1', role: 'Defense', action: '🛡️ High Pop Dig', x: 80, y: 86, color: '#3b82f6' }
          ],
          ball: { x: 50, y: 60, visible: true, arc: true, height: 3.5, from: { x: 80, y: 86 } },
          annotations: [{ text: 'High Out-Of-System Pop 🏐', x: 50, y: 55 }]
        }
      ]
    }
  },

  {
    id: 'wash-king-of-the-court-3v3',
    title: '3v3 King of the Court Continuous Mini-Game',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 6,
    maxPlayers: 15,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Fast-paced, high-energy 3v3 mini-scrimmage game where the "King" side scores points by winning rallies while challenging teams sprint on from the challenger side.',
    setup: '3 players on "King" side (Side A). 3 challengers on Side B. Remaining players in line off court.',
    instructions: [
      'Challengers serve or enter free ball to King side.',
      'Play out rally with mandatory 3-touch rule.',
      'If King side wins: they earn 1 point and stay on King side.',
      'If Challenger side wins: they sprint under net to become new Kings! Defeated Kings run to end of challenger line.',
      'First team to reach 7 King points wins.'
    ],
    coachingKeys: [
      'Fast transitions—new challengers must enter court immediately.',
      'Communicate every ball—3 players must cover all 900 square feet!'
    ],
    variations: [
      'Queen of the Court (All hits must be back-row attacks).'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Challenger Serve to King Side',
          description: 'Challengers serve to King team to start fast mini-rally.',
          duration: 2400,
          players: [
            { id: 'k1', label: 'K1', role: 'Kings', action: '👑 Pass', x: 30, y: 75, color: '#f59e0b' },
            { id: 'k2', label: 'K2', role: 'Kings', action: '👑 Set', x: 50, y: 60, color: '#f59e0b' },
            { id: 'k3', label: 'K3', role: 'Kings', action: '👑 Hit', x: 70, y: 75, color: '#f59e0b' },
            { id: 'c1', label: 'Chall', role: 'Challenger', action: '🏐 Serve', x: 50, y: 15, color: '#3b82f6' }
          ],
          ball: { x: 30, y: 75, visible: true, arc: true, height: 3, from: { x: 50, y: 15 } },
          annotations: [{ text: 'King of the Court Rally! 👑', x: 50, y: 50 }]
        },
        {
          name: 'Phase 2: King Kill & Point Scored',
          description: 'King side sets outside, scores kill, and retains King side.',
          duration: 2400,
          players: [
            { id: 'k1', label: 'K1', role: 'Kings', action: '👀 Cover', x: 30, y: 75, color: '#f59e0b' },
            { id: 'k2', label: 'K2', role: 'Kings', action: '🏐 High Set', x: 50, y: 60, color: '#f59e0b' },
            { id: 'k3', label: 'K3', role: 'Kings', action: '💥 SPIKE KILL', x: 70, y: 55, color: '#f59e0b' },
            { id: 'c1', label: 'Chall', role: 'Challenger', action: '🛡️ Dig Attempt', x: 50, y: 25, color: '#3b82f6' }
          ],
          ball: { x: 30, y: 25, visible: true, arc: true, height: 1.8, from: { x: 70, y: 55 } },
          annotations: [{ text: '👑 POINT KINGS! (+1 Pt)', x: 34, y: 18 }]
        }
      ]
    }
  },

  {
    id: 'wash-free-ball-3touch-relay',
    title: '3-Touch Mandatory Cooperative Free Ball Relay',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Beginner',
    intensity: 'Moderate',
    minPlayers: 6,
    maxPlayers: 12,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Cooperative beginner scrimmage drill where both teams work together to achieve high rally records, enforcing a mandatory 3-touch sequence (Pass ➔ Set ➔ Attack over net).',
    setup: '3 to 6 players on each side of the net in base rotation.',
    instructions: [
      'Coach enters easy free ball to Side A.',
      'Side A MUST execute 3 distinct contacts: Forearm Pass ➔ Overhead Set ➔ Controlled Downball over net.',
      'Side B receives, executes 3 contacts, and sends it back to Side A.',
      'Team earns 1 milestone point for every successful 10-touch rally.',
      'Goal: Achieve a 30-touch unbroken cooperative rally record as a squad.'
    ],
    coachingKeys: [
      'No one-touch panic returns—trust your teammates to make 3 touches.',
      'Call "MINE" loudly before touching every single ball.'
    ],
    variations: [
      'Add a rule: Ball sent over net must be an overhead tip or roll shot.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Side A 3-Touch Progression',
          description: 'Side A executes Pass, Set, and Downball over net.',
          duration: 2500,
          players: [
            { id: 'a1', label: 'A1', role: 'Passer', action: '🏐 Pass', x: 30, y: 75, color: '#3b82f6' },
            { id: 'a2', label: 'A2', role: 'Setter', action: '🏐 Set', x: 50, y: 58, color: '#a855f7' },
            { id: 'a3', label: 'A3', role: 'Hitter', action: '💥 Downball', x: 70, y: 58, color: '#f97316' }
          ],
          ball: { x: 50, y: 25, visible: true, arc: true, height: 3, from: { x: 70, y: 58 } },
          annotations: [{ text: 'Pass ➔ Set ➔ Attack! 3 Touches', x: 50, y: 50 }]
        },
        {
          name: 'Phase 2: Side B 3-Touch Return',
          description: 'Side B digs, sets, and returns ball to continue rally record.',
          duration: 2500,
          players: [
            { id: 'b1', label: 'B1', role: 'Passer', action: '🛡️ Dig', x: 50, y: 25, color: '#10b981' },
            { id: 'b2', label: 'B2', role: 'Setter', action: '🏐 Set', x: 50, y: 40, color: '#f59e0b' },
            { id: 'b3', label: 'B3', role: 'Hitter', action: '💥 Return', x: 30, y: 40, color: '#ec4899' }
          ],
          ball: { x: 30, y: 75, visible: true, arc: true, height: 2.8, from: { x: 30, y: 40 } },
          annotations: [{ text: 'RALLY COUNT: 20 Touches! 🎯', x: 50, y: 50 }]
        }
      ]
    }
  },

  // =========================================================================
  // 11 BRAND-NEW WASH & SCRIMMAGE GAMES
  // =========================================================================
  {
    id: 'wash-sideout-plus-one-rotate',
    title: '6-Rotation "Side-Out + Bonus Ball" Gauntlet',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 10,
    maxPlayers: 16,
    durationMinutes: 20,
    equipment: ['Volleyballs', 'Net', 'Score Flipper'],
    overview: 'The ultimate pre-tournament rotation diagnostic! Your starting 6-player lineup in serve receive cannot advance to the next rotation until they side-out a live serve AND convert an immediate coach bonus ball!',
    setup: 'Starting 6 + Libero on Side A in Rotation 1 Receive. Opponent 6 on Side B serving continuously.',
    instructions: [
      'Side B serves live into Side A’s Rotation 1.',
      'Step 1: Side A must win the live serve-receive point (First-Ball Side-Out or rally win).',
      'Step 2: Immediately upon Side A winning, Coach slaps a Downball into Side A—Side A must dig and win that 2nd point too!',
      'Once BOTH balls are won back-to-back, shout "ROTATE TO ROTATION 2!"—first lineup to clear all 6 rotations wins!'
    ],
    coachingKeys: [
      'Instantly exposes any rotation where hitters get confused on overlap or setter penetration.',
      'If stuck in one rotation for 5+ serves, call a 20-second huddle right on the spot to fix spacing!',
      'Builds relentless focus so players never relax right after siding out.'
    ],
    variations: [
      'Require a clean First-Ball Side-Out (kill on the very first swing off receive) to unlock the bonus ball!'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Win Live Serve-Receive Rally',
          description: 'Side A receives live serve in Rotation 1 and terminates side-out swing.',
          duration: 2300,
          players: [
            { id: 'sv', label: 'Opp S', role: 'Server', action: '🏐 Live Serve', x: 25, y: 10, color: '#ec4899' },
            { id: 'lib', label: 'LIB', role: 'Receive', action: '🛡️ 3-Pt Pass', x: 50, y: 78, color: '#8b5cf6' },
            { id: 's', label: 'S', role: 'Setter', action: '👐 Set Pin', x: 65, y: 56, color: '#a855f7' },
            { id: 'oh', label: 'OH', role: 'Hitter', action: '💥 Side-Out Kill!', x: 20, y: 55, color: '#3b82f6' }
          ],
          ball: { x: 74, y: 20, visible: true, arc: true, height: 2.1, from: { x: 20, y: 55 } },
          annotations: [{ text: '1/2: Side-Out Won! Bonus Incoming...', x: 50, y: 40 }]
        },
        {
          name: 'Phase 2: Convert Coach Bonus Ball to Rotate!',
          description: 'Coach fires bonus downball into Side A—Side A converts to clear Rotation 1!',
          duration: 2400,
          players: [
            { id: 'sv', label: 'Opp D', role: 'Defense', action: '🛡️ Defend', x: 50, y: 22, color: '#ec4899' },
            { id: 'lib', label: 'LIB', role: 'Defense', action: '🛡️ Bonus Dig!', x: 36, y: 76, color: '#8b5cf6' },
            { id: 's', label: 'S', role: 'Setter', action: '👐 Quick Set', x: 64, y: 56, color: '#a855f7' },
            { id: 'oh', label: 'MB', role: 'Middle', action: '💥 UNLOCK ROT 2!', x: 48, y: 54, color: '#10b981' }
          ],
          ball: { x: 28, y: 18, visible: true, arc: true, height: 1.8, from: { x: 48, y: 54 } },
          annotations: [{ text: 'ROTATION CLEARED! Rotate Clockwise 🔄', x: 50, y: 34 }]
        }
      ]
    }
  },

  {
    id: 'wash-bingo-bango-bongo',
    title: 'Bingo-Bango-Bongo 3-Ball Progressive Wash',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Advanced',
    intensity: 'Maximum',
    minPlayers: 10,
    maxPlayers: 16,
    durationMinutes: 18,
    equipment: ['Volleyballs', 'Net', 'Ball Cart'],
    overview: 'Fan-favorite collegiate 3-ball wash! Every sequence features 3 escalating balls: (1) BINGO = Live Serve, (2) BANGO = Free Ball to Loser of Rally 1, (3) BONGO = Hard Downball to Winner of Rally 2! Win 2 of 3 for 1 pt, or sweep 3-0 for 2 pts!',
    setup: '6v6 full teams on Side A and Side B. Coach stands sideline at the net with a full cart.',
    instructions: [
      'Ball 1 ("BINGO!"): Live serve starts the 3-ball mini-series.',
      'Ball 2 ("BANGO!"): Zero pause—Coach tosses a high Free Ball to whichever side LOST Bingo so they get an offensive chance to tie 1-1!',
      'Ball 3 ("BONGO!"): Zero pause—Coach rips a tough Downball into whichever side is currently ahead (or alternating), testing grit on tired legs!',
      'Scoring: Win 2 of 3 rallies = +1 Big Point; Sweep all 3 rallies ("BINGO-BANGO-BONGO!") = +2 Big Points and opponent rotates! Play to 7 Big Points.'
    ],
    coachingKeys: [
      'Instant amnesia after losing Ball 1—hustle back to base before Bango hits the floor!',
      'Non-stop 3-rally bursts replicate intense tournament rallies better than single-ball stop-and-start drills.'
    ],
    variations: [
      'Beginner/JV adaptation: All 3 balls are Free Balls (Left, Middle, Right).'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: BINGO (Serve) ➔ BANGO (Free Ball)',
          description: 'After Serve rally ends, Coach immediately lofts Bango Free Ball!',
          duration: 2300,
          players: [
            { id: 'c', label: 'Coach', role: 'Feeder', action: '🏐 "BANGO!"', x: 8, y: 50, color: '#f59e0b' },
            { id: 'a1', label: 'Side A', role: '1-0 Lead', action: '🧱 Defend Lead', x: 50, y: 66, color: '#3b82f6' },
            { id: 'b1', label: 'Side B', role: '0-1 Trail', action: '🏃 Attack Free!', x: 50, y: 26, color: '#ec4899' }
          ],
          ball: { x: 50, y: 26, visible: true, arc: true, height: 3.4, from: { x: 8, y: 50 } },
          annotations: [{ text: 'Ball 2/3: BANGO Free Ball! ⚡', x: 46, y: 40 }]
        },
        {
          name: 'Phase 2: BONGO Decider for 3-0 Sweep!',
          description: 'Coach fires fast Bongo downball; Side A digs and sweeps 3-0 (+2 Big Pts)!',
          duration: 2400,
          players: [
            { id: 'c', label: 'Coach', role: 'Feeder', action: '💥 "BONGO!"', x: 8, y: 50, color: '#f59e0b' },
            { id: 'a1', label: 'Side A', role: '2-0 Lead', action: '💥 SWEEP KILL!', x: 26, y: 56, color: '#3b82f6' },
            { id: 'b1', label: 'Side B', role: 'Defense', action: '🛡️ Dive!', x: 68, y: 22, color: '#ec4899' }
          ],
          ball: { x: 72, y: 18, visible: true, arc: true, height: 1.9, from: { x: 26, y: 56 } },
          annotations: [{ text: 'BINGO-BANGO-BONGO SWEEP! (+2 Pts) 🏆', x: 50, y: 34 }]
        }
      ]
    }
  },

  {
    id: 'wash-out-of-system-only',
    title: 'Setter-First-Touch "Out-of-System Chaos" Scrimmage',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 8,
    maxPlayers: 14,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Eliminates fear of broken plays by making EVERY rally start out-of-system: Coach hits Ball 1 directly at each team’s primary Setter, forcing Liberos and Hitters to set every opening play!',
    setup: 'Full 6v6 on both sides. Primary setters start in Zone 1 defense.',
    instructions: [
      'Coach initiates every rally by hitting a firm downball directly at Side A’s or Side B’s primary Setter in Zone 1!',
      'Setter digs Ball 1 high to center court and yells "HELP!"',
      'Libero (or closest non-setter) steps in to set a high 4-by-4 ball to Outside, Opposite, or Pipe!',
      'After the opening OOS swing crosses the net, play out normal rally rules—any kill off a non-setter assist counts DOUBLE (2 pts)!'
    ],
    coachingKeys: [
      'Teams that score at 35%+ when their setter digs Ball 1 win championships!',
      'Hitters: Stay patient, approach late, and swing fearless high-hands deep rather than tipping timidly.'
    ],
    variations: [
      'Ban the primary setter from touching Ball 2 for the ENTIRE rally!'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Coach Forces Setter First Contact',
          description: 'Coach drives opening ball right at Side A’s Zone 1 Setter.',
          duration: 2200,
          players: [
            { id: 'c', label: 'Coach', role: 'Initiator', action: '💥 Hit at Setter', x: 88, y: 50, color: '#ef4444' },
            { id: 's', label: 'Setter', role: 'Forced Dig', action: '🗣️ "HELP!"', x: 76, y: 76, color: '#a855f7' },
            { id: 'lib', label: 'LIB', role: 'OOS Setter', action: '🏃 Take 2nd!', x: 34, y: 76, color: '#8b5cf6', path: [{ x: 34, y: 76 }, { x: 48, y: 62 }] },
            { id: 'oh', label: 'OH', role: 'Attacker', action: '⏳ Load Pin', x: 18, y: 66, color: '#f97316' }
          ],
          ball: { x: 48, y: 62, visible: true, arc: true, height: 3.1, from: { x: 76, y: 76 } },
          annotations: [{ text: 'Setter Digs 1st ➔ Libero Runs Offense!', x: 50, y: 86 }]
        },
        {
          name: 'Phase 2: Libero Assists Double-Point Pin Kill!',
          description: 'Libero bump-sets clean high ball to Zone 4 for a 2-point OOS kill!',
          duration: 2400,
          players: [
            { id: 'c', label: 'Coach', role: 'Initiator', action: '👏 Nice OOS!', x: 88, y: 50, color: '#ef4444' },
            { id: 's', label: 'Setter', role: 'Cover', action: '👀 Cover', x: 68, y: 68, color: '#a855f7' },
            { id: 'lib', label: 'LIB', role: 'OOS Setter', action: '🏐 High 4-Ball', x: 48, y: 62, color: '#8b5cf6' },
            { id: 'oh', label: 'OH', role: 'Attacker', action: '💥 +2 OOS KILL!', x: 20, y: 54, color: '#f97316' }
          ],
          ball: { x: 74, y: 18, visible: true, arc: true, height: 2.2, from: { x: 20, y: 54 } },
          annotations: [{ text: 'NON-SETTER ASSIST = +2 POINTS! ⭐', x: 52, y: 30 }]
        }
      ]
    }
  },

  {
    id: 'wash-backrow-attack-bonus-6v6',
    title: 'Pipe & D-Ball 3-Point Bonus 6v6 Scrimmage',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 10,
    maxPlayers: 16,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net', 'Scoreboard'],
    overview: 'Incentivizes setters and back-row attackers to weaponize the Pipe (Zone 6) and D-Ball (Zone 1) in live 6v6 play by awarding 3 points for every clean back-row kill!',
    setup: 'Standard 6v6 rotations on Side A and Side B playing sets to 25.',
    instructions: [
      'Normal rally scoring applies (+1 point for any rally win).',
      'Bonus Rule: Any clean kill scored by a back-row player taking off legally behind the 10ft line (Pipe, Bic, D-Ball, or Zone 5 A-ball) earns THREE POINTS (+3)!',
      'Penalty check: Stepping on the 10ft line at takeoff is an automatic -1 fault.',
      'Watch how quickly opposing middle blockers freeze once setters start feeding the Pipe!'
    ],
    coachingKeys: [
      'Back-row hitters must call "PIPE!" or "D-BALL!" on EVERY single pass and transition dig so the setter knows they are ready.',
      'Once the opponent starts respecting the Pipe, your front-row pins suddenly get 1-on-1 blocks!'
    ],
    variations: [
      'Award +2 for Middle Quick kills and +3 for Back-Row kills to encourage non-outside distribution.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: 4-Hitter Spread Stretches Defense',
          description: 'Front-row pins + quick + back-row Pipe all approach together.',
          duration: 2200,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '👐 Push Pipe!', x: 64, y: 55, color: '#a855f7' },
            { id: 'mb', label: 'MB', role: 'Front Mid', action: '💥 Freeze Block', x: 48, y: 53, color: '#f97316' },
            { id: 'pipe', label: 'OH-Bk', role: 'Pipe', action: '🚀 10ft Launch!', x: 50, y: 74, color: '#3b82f6', path: [{ x: 50, y: 74 }, { x: 50, y: 65 }] },
            { id: 'opp', label: 'Opp B', role: 'Blockers', action: '😮 Split Wide!', x: 50, y: 45, color: '#ec4899' }
          ],
          ball: { x: 50, y: 64, visible: true, arc: true, height: 2.8, from: { x: 64, y: 55 } },
          annotations: [{ text: 'Back-Row Kill Worth +3 Points! 🔥', x: 50, y: 84 }]
        },
        {
          name: 'Phase 2: Thunderous Pipe Kill Earns 3 Points!',
          description: 'Back-row hitter elevates behind 65-line and hammers for +3!',
          duration: 2400,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '🙌 +3 Pts!', x: 64, y: 55, color: '#a855f7' },
            { id: 'mb', label: 'MB', role: 'Front Mid', action: '👀 Land', x: 48, y: 53, color: '#f97316' },
            { id: 'pipe', label: 'OH-Bk', role: 'Pipe', action: '💥 +3 PIPE BOMB!', x: 50, y: 63, color: '#3b82f6' },
            { id: 'opp', label: 'Opp B', role: 'Defense', action: '🛡️ Too Fast!', x: 32, y: 22, color: '#ec4899' }
          ],
          ball: { x: 24, y: 18, visible: true, arc: true, height: 2, from: { x: 50, y: 63 } },
          annotations: [{ text: '+3 POINTS! 4-Hitter Offense Unlocked 🏆', x: 46, y: 28 }]
        }
      ]
    }
  },

  {
    id: 'wash-usa-scoring-15pt-sprint',
    title: 'First-Ball Side-Out (FBSO) Differential Sprint',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Advanced',
    intensity: 'Maximum',
    minPlayers: 10,
    maxPlayers: 16,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net', 'Scoreboard'],
    overview: 'USA National Team inspired analytics scrimmage rewarding crisp First-Ball Side-Out execution (+2 pts) while punishing unforced serve/net giveaways (-1 pt)!',
    setup: '6v6 full rotations playing rapid sets to 15 points.',
    instructions: [
      'Receiving team earns +2 points if they terminate a kill on their VERY FIRST attack swing off serve receive (FBSO)!',
      'Winning any multi-rally transition point earns +1 point as normal.',
      'Error Accountability: Missing a serve into the net or hitting an uncontested attack into the net subtracts -1 from your own team’s score (plus gives opponent +1)!',
      'First squad to 15 wins!'
    ],
    coachingKeys: [
      'Teaches players what truly wins matches statistically: clean first-ball side-outs and eliminating cheap net errors!',
      'Notice how serving misses out-of-bounds deep (aggressive miss) can be treated differently than mid-net errors if desired.'
    ],
    variations: [
      'Track each rotation’s FBSO% right on the iPad Mini!'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Serve Receive Pass Into 1st-Ball Swing',
          description: 'Side A passes dime off live serve to hunt the +2 FBSO bonus.',
          duration: 2200,
          players: [
            { id: 'sv', label: 'B Srv', role: 'Server', action: '🏐 Live Serve', x: 75, y: 10, color: '#ec4899' },
            { id: 'lib', label: 'LIB', role: 'Passer', action: '⭐ 3-Pt Dime', x: 50, y: 78, color: '#8b5cf6' },
            { id: 's', label: 'S', role: 'Setter', action: '👐 In-System', x: 65, y: 56, color: '#a855f7' },
            { id: 'rs', label: 'OPP', role: 'Right Pin', action: '🚀 FBSO Swing', x: 80, y: 60, color: '#10b981' }
          ],
          ball: { x: 65, y: 56, visible: true, arc: true, height: 2.9, from: { x: 50, y: 78 } },
          annotations: [{ text: 'First-Ball Kill = +2 Points! 📊', x: 46, y: 66 }]
        },
        {
          name: 'Phase 2: Immediate First-Swing Termination (+2)',
          description: 'Opposite crushes first-ball side-out before rally extends!',
          duration: 2300,
          players: [
            { id: 'sv', label: 'B Srv', role: 'Defense', action: '🛡️ Base', x: 75, y: 22, color: '#ec4899' },
            { id: 'lib', label: 'LIB', role: 'Passer', action: '🙌 +2 FBSO!', x: 50, y: 74, color: '#8b5cf6' },
            { id: 's', label: 'S', role: 'Setter', action: '👐 Back-Set', x: 65, y: 56, color: '#a855f7' },
            { id: 'rs', label: 'OPP', role: 'Right Pin', action: '💥 +2 KILL!', x: 80, y: 54, color: '#10b981' }
          ],
          ball: { x: 24, y: 18, visible: true, arc: true, height: 1.9, from: { x: 80, y: 54 } },
          annotations: [{ text: 'FIRST-BALL SIDE-OUT! (+2 Pts) ⚡', x: 42, y: 26 }]
        }
      ]
    }
  },

  {
    id: 'wash-no-jump-tactical-chess',
    title: '"Feet-on-Floor" Tactical Shot-Making Chess Scrimmage',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Beginner',
    intensity: 'Moderate',
    minPlayers: 8,
    maxPlayers: 16,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Low-impact, sky-high-IQ 6v6 game (great before tournaments to save legs OR to teach court vision!): ZERO jumping is allowed on either side—players must score purely by spotting open grass, deep corners, seams, and short drops!',
    setup: '6v6 on court. Strict rule: If both feet leave the floor on an attack, set, or block, the other team wins the point!',
    instructions: [
      'Start rallies with a standing serve or free ball.',
      'Teams MUST use all 3 contacts (Pass ➔ Set ➔ Standing Downball / Roll / Two-Hand Deep Push).',
      'Hitters scan the opponent defense BEFORE contacting Ball 3, placing deep corner drives to Zones 1 & 5 or disguised short tips into the campfire!',
      'Defenders read shoulders and talk constantly—rallies become epic 10-to-15 touch tactical chess matches!'
    ],
    coachingKeys: [
      'When you take away jumping power, players suddenly discover that 40% of the opponent’s 900 sq ft court is wide open!',
      'Ideal day-before-tournament tune-up to sharpen communication and vision with zero joint fatigue.'
    ],
    variations: [
      'Allow ONLY back-row jumps while front-row stays grounded!'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Grounded 3-Touch Vision Scan',
          description: 'Grounded attacker scans Side B defense and spots deep corner open.',
          duration: 2300,
          players: [
            { id: 'a_p', label: 'LIB', role: 'Pass', action: '🏐 Pass', x: 50, y: 78, color: '#8b5cf6' },
            { id: 'a_s', label: 'S', role: 'Set', action: '👐 Set Pin', x: 64, y: 56, color: '#a855f7' },
            { id: 'a_h', label: 'OH', role: 'Grounded', action: '👀 Scan Court!', x: 22, y: 56, color: '#f97316' },
            { id: 'b_d', label: 'B Def', role: 'Creeping Up', action: '🏃 Too Shallow!', x: 48, y: 34, color: '#ec4899' }
          ],
          ball: { x: 22, y: 56, visible: true, arc: true, height: 2.6, from: { x: 64, y: 56 } },
          annotations: [{ text: 'Zero Jumping—Win With Court Vision! ♟️', x: 50, y: 66 }]
        },
        {
          name: 'Phase 2: Standing Topspin Placement Into Empty Corner',
          description: 'OH snaps standing topspin drive over shallow defense into Zone 1 corner!',
          duration: 2400,
          players: [
            { id: 'a_p', label: 'LIB', role: 'Pass', action: '👏 Smart Shot!', x: 50, y: 78, color: '#8b5cf6' },
            { id: 'a_s', label: 'S', role: 'Set', action: '👀 Watch', x: 64, y: 56, color: '#a855f7' },
            { id: 'a_h', label: 'OH', role: 'Grounded', action: '🎯 Corner Drive', x: 22, y: 56, color: '#f97316' },
            { id: 'b_d', label: 'B Def', role: 'Caught Up', action: '😮 Open Corner!', x: 62, y: 24, color: '#ec4899' }
          ],
          ball: { x: 82, y: 14, visible: true, arc: true, height: 2.3, from: { x: 22, y: 56 } },
          annotations: [{ text: 'CHESS CHECKMATE IN DEEP 1! 🎯', x: 62, y: 16 }]
        }
      ]
    }
  },

  {
    id: 'wash-monarch-2v2-doubles-ladder',
    title: '2v2 Skinny-Court Beach-Style Doubles Ladder',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Intermediate',
    intensity: 'Maximum',
    minPlayers: 8,
    maxPlayers: 16,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net', 'Center-Court Cone Line'],
    overview: 'Splits the indoor court lengthwise into two narrow 15×30ft doubles courts—forcing every athlete (including Middles and Setters!) to pass, set, read, and place shots like beach pros!',
    setup: 'Drop 4 cones down the center line from endline to endline, creating Left Court ("Gold Court") and Right Court ("Challenger Court"). 2v2 on each half!',
    instructions: [
      'Play 3-minute timed games (or quick sprints to 5 points) simultaneously on both skinny courts.',
      'Beach-inspired skill rule: No open-hand dink tips—shots must be clean swings, roll shots, or crisp pokes!',
      'When whistle blows, winners move UP toward Gold Court (and split partners if desired!) while challengers rotate on.',
      'Builds unmatched all-around ball control and endurance.'
    ],
    coachingKeys: [
      'With only 2 players covering 30 feet deep, one partner peels to block/short while the other reads deep!',
      'Set your partner slightly toward the middle of your skinny lane so they don’t get trapped on the boundary.'
    ],
    variations: [
      'Randomly pair a Middle Blocker with a Libero for hilarious, high-skill position cross-training!'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Dual Skinny-Court 2v2 Action',
          description: 'Two parallel 15x30ft doubles games run simultaneously across the net!',
          duration: 2300,
          players: [
            { id: 'l_a', label: 'Gold A', role: 'Court 1', action: '🏐 Pass-Set-Roll', x: 28, y: 72, color: '#f59e0b' },
            { id: 'l_b', label: 'Gold B', role: 'Court 1', action: '🛡️ Read Deep', x: 28, y: 24, color: '#3b82f6' },
            { id: 'r_a', label: 'Silv A', role: 'Court 2', action: '💥 Line Swing', x: 72, y: 64, color: '#10b981' },
            { id: 'r_b', label: 'Silv B', role: 'Court 2', action: '🧱 Solo Block', x: 72, y: 44, color: '#ec4899' }
          ],
          ball: { x: 28, y: 24, visible: true, arc: true, height: 2.8, from: { x: 28, y: 72 } },
          annotations: [{ text: '2 Simultaneous 15x30ft Doubles Courts! ⚡', x: 50, y: 50 }]
        },
        {
          name: 'Phase 2: High-IQ Deep Line Shot Wins Gold Court',
          description: 'Doubles pair works 3 touches and drops roll shot behind blocker!',
          duration: 2300,
          players: [
            { id: 'l_a', label: 'Gold A', role: 'Court 1', action: '🎯 Cut Shot!', x: 32, y: 58, color: '#f59e0b' },
            { id: 'l_b', label: 'Gold B', role: 'Court 1', action: '🏃 Dive!', x: 18, y: 34, color: '#3b82f6' },
            { id: 'r_a', label: 'Silv A', role: 'Court 2', action: '🛡️ Dig', x: 72, y: 76, color: '#10b981' },
            { id: 'r_b', label: 'Silv B', role: 'Court 2', action: '👐 Set', x: 74, y: 28, color: '#ec4899' }
          ],
          ball: { x: 16, y: 16, visible: true, arc: true, height: 2.1, from: { x: 32, y: 58 } },
          annotations: [{ text: 'All-Around Beach IQ Indoors! 🏖️🏆', x: 36, y: 16 }]
        }
      ]
    }
  },

  {
    id: 'wash-block-party-bonus',
    title: '"Block Party" Stuff & Positive-Touch Bonus Scrimmage',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 10,
    maxPlayers: 16,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net', 'Scoreboard'],
    overview: 'Turns passive net play into an electric defensive wall! In live 6v6 scrimmage, clean Stuff Blocks earn 3 points, and any Block Touch converted into a transition kill earns 2 points!',
    setup: 'Full 6v6 rotations playing to 25.',
    instructions: [
      'Play live 6v6 starting from serve (or alternating coach downballs).',
      'Scoring Multiplier 1: Direct Stuff Block for a point = +3 POINTS ("ROOF!").',
      'Scoring Multiplier 2: Controlled Block Touch ("ONE TOUCH!") that your defense digs and converts into a counter-attack kill = +2 POINTS!',
      'Getting wiped out of bounds off sloppy reaching hands gives the hitter +2 points—so keep outside hands angled INWARD!'
    ],
    coachingKeys: [
      'Rewards middles for sprinting pin-to-pin on EVERY set because block touches double your scoreboard output!',
      'Hitters simultaneously learn to hit smarter high-hands and recycle rather than swinging blind into double blocks.'
    ],
    variations: [
      'Add +1 bonus whenever a team successfully digs their own stuff-block via attack coverage!'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Pin + Middle Close Seam Early',
          description: 'Side A blockers sprint to seal Zone 4 seam hunting the +3 Stuff Bonus.',
          duration: 2200,
          players: [
            { id: 'b1', label: 'RS', role: 'Pin Blk', action: '🧱 Angle Hand In', x: 78, y: 54, color: '#06b6d4' },
            { id: 'b2', label: 'MB', role: 'Mid Blk', action: '🏃 Close Tight!', x: 70, y: 54, color: '#06b6d4' },
            { id: 'lib', label: 'LIB', role: 'Defense', action: '🛡️ Ready Touch', x: 46, y: 78, color: '#8b5cf6' },
            { id: 'oh', label: 'Opp OH', role: 'Attacker', action: '💥 Swing!', x: 76, y: 44, color: '#ec4899' }
          ],
          ball: { x: 75, y: 48, visible: true, arc: false, height: 2.3 },
          annotations: [{ text: 'Stuff = +3 Pts | Touch+Kill = +2 Pts! 🧱', x: 48, y: 64 }]
        },
        {
          name: 'Phase 2: Monster Stuff Block Ignites Bench (+3)!',
          description: 'Double block roofs the attack straight down for a 3-point swing!',
          duration: 2300,
          players: [
            { id: 'b1', label: 'RS', role: 'Pin Blk', action: '🎉 +3 ROOF!', x: 78, y: 53, color: '#06b6d4' },
            { id: 'b2', label: 'MB', role: 'Mid Blk', action: '🎉 +3 ROOF!', x: 70, y: 53, color: '#06b6d4' },
            { id: 'lib', label: 'LIB', role: 'Defense', action: '🙌 Hype!', x: 46, y: 78, color: '#8b5cf6' },
            { id: 'oh', label: 'Opp OH', role: 'Attacker', action: '😵 Blocked!', x: 76, y: 44, color: '#ec4899' }
          ],
          ball: { x: 74, y: 32, visible: true, arc: true, height: 1.1, from: { x: 74, y: 50 } },
          annotations: [{ text: 'BLOCK PARTY! +3 POINTS! 🎉🧱', x: 52, y: 28 }]
        }
      ]
    }
  },

  {
    id: 'wash-serve-streak-survival',
    title: '"Break-Point Run of 3" Serving Team Grind',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Advanced',
    intensity: 'Maximum',
    minPlayers: 10,
    maxPlayers: 16,
    durationMinutes: 16,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Statistically, volleyball sets are won by 3-to-4 point serving runs! This asymmetrical pressure scrimmage challenges the Serving Team to string together 3 break points before the Receiving Team sides out twice.',
    setup: 'Serving 6 on Side A vs Receiving 6 on Side B.',
    instructions: [
      'One designated server stays back to serve an entire mini-battle.',
      'Goal for Serving Team (Side A): Score 3 break points (via aces, blocks, or dig-transition kills) BEFORE Side B earns 2 side-outs!',
      'Crucial Rule: A missed serve immediately counts as 1 free side-out for Side B—so serve tough AND smart!',
      'Rotate servers after each mini-battle until all 6 servers have attempted a 3-point run!'
    ],
    coachingKeys: [
      'Break points require tough seam serving + disciplined block-defense funneling + fearless transition swings!',
      'Receiving team practices immediate "Stop the Bleeding!" side-out focus after giving up 1 break point.'
    ],
    variations: [
      'Adjust ratio to "2 Break Points before 2 Side-Outs" for evenly matched varsity units.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Tough Seam Serve Creates Overpass / Free Ball',
          description: 'Server hits tough seam float forcing Side B out of system.',
          duration: 2200,
          players: [
            { id: 'sv', label: 'Server', role: 'Streak 2/3', action: '🎯 Seam Float', x: 78, y: 92, color: '#3b82f6' },
            { id: 'af', label: 'A Block', role: 'Front Wall', action: '🧱 Press Net', x: 50, y: 54, color: '#3b82f6' },
            { id: 'bp', label: 'B Recv', role: 'Troubled', action: '😮 1-Pt Pass', x: 64, y: 20, color: '#ec4899' }
          ],
          ball: { x: 64, y: 20, visible: true, arc: true, height: 3.1, from: { x: 78, y: 92 } },
          annotations: [{ text: 'Hunt Break Point #3 in a Row! 🔥', x: 50, y: 68 }]
        },
        {
          name: 'Phase 2: Dig & Transition Swing Clinches 3-Point Run!',
          description: 'Side A digs predictable OOS swing and buries transition ball for Break #3!',
          duration: 2400,
          players: [
            { id: 'sv', label: 'Server', role: 'Z1 Defense', action: '🛡️ Clutch Dig!', x: 76, y: 76, color: '#3b82f6' },
            { id: 'af', label: 'A OH', role: 'Counter Hit', action: '💥 BREAK PT #3!', x: 22, y: 55, color: '#10b981' },
            { id: 'bp', label: 'B Def', role: 'Scramble', action: '🏃 Late!', x: 50, y: 24, color: '#ec4899' }
          ],
          ball: { x: 74, y: 18, visible: true, arc: true, height: 2, from: { x: 22, y: 55 } },
          annotations: [{ text: '3-POINT SERVING RUN COMPLETE! 🏆', x: 50, y: 34 }]
        }
      ]
    }
  },

  {
    id: 'wash-5-minute-timed-comeback',
    title: '"Down 18-22" Championship Comeback Simulation',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Advanced',
    intensity: 'Maximum',
    minPlayers: 12,
    maxPlayers: 16,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net', 'Scoreboard'],
    overview: 'Trains poise and comeback belief when trailing late in a tournament set! Starting lineup begins DOWN 18-22 in receive and must engineer a comeback victory to 25 (win by 2)!',
    setup: 'Scoreboard set to 18 (Side A — Comeback Squad) vs 22 (Side B — Front-Runners). Side B starts with serve! Both teams get 1 timeout.',
    instructions: [
      'Side B serves up 22-18—they only need 3 points to close the set, while Side A must side-out nearly at 100% AND generate break-point runs!',
      'Side A captains lead vocal huddles between every single point, calling serving targets and blocker assignments.',
      'Play full official set rules to 25 (win by 2).',
      'Swap roles afterward so both squads practice closing a 4-point lead AND erasing a 4-point deficit!'
    ],
    coachingKeys: [
      'How do you erase a 4-point deficit at 18-22? NEVER try to score 4 points at once—just win THIS 1-0 side-out, then serve tough!',
      'Front-runners (22-18) learn not to play timid "hope they miss" volleyball—swing aggressively to close the door!'
    ],
    variations: [
      'Deciding 3rd-set version: Start down 10-13 playing to 15!'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Trailing 18-22 — Must Side-Out First',
          description: 'Comeback squad stays composed in receive down 4 points late.',
          duration: 2300,
          players: [
            { id: 'b_sv', label: 'Lead 22', role: 'Server', action: '🏐 Closeout Try', x: 28, y: 10, color: '#ec4899' },
            { id: 'a_lib', label: 'Trail 18', role: 'Libero', action: '🧊 Calm 3-Pass', x: 50, y: 78, color: '#3b82f6' },
            { id: 'a_hit', label: 'A Capt', role: 'Captain OH', action: '💥 Side-Out 19-22!', x: 22, y: 55, color: '#10b981' }
          ],
          ball: { x: 72, y: 20, visible: true, arc: true, height: 2.1, from: { x: 22, y: 55 } },
          annotations: [{ text: 'Score 18-22: Win 1 Point at a Time! 🧊', x: 50, y: 40 }]
        },
        {
          name: 'Phase 2: Serve & Block Streak Steals Set 26-24!',
          description: 'Relentless serving and block touches fuel dramatic late rally!',
          duration: 2400,
          players: [
            { id: 'b_sv', label: 'B OH', role: 'Rattled', action: '😵 Stuffed!', x: 76, y: 45, color: '#ec4899' },
            { id: 'a_lib', label: 'A Srv', role: 'Clutch Run', action: '🔥 4th Straight!', x: 76, y: 82, color: '#3b82f6' },
            { id: 'a_hit', label: 'A Block', role: 'Double Wall', action: '🧱 26-24 WIN!', x: 76, y: 53, color: '#10b981' }
          ],
          ball: { x: 72, y: 32, visible: true, arc: true, height: 1.3, from: { x: 76, y: 50 } },
          annotations: [{ text: 'COMEBACK COMPLETE 26-24! 🔥🏆', x: 48, y: 28 }]
        }
      ]
    }
  },

  {
    id: 'wash-golden-ball-elimination-waves',
    title: '6v6 Fast-Wave "Challenger Tsunami" Scrimmage',
    category: 'wash_games',
    categoryLabel: 'Wash & Scrimmage',
    difficulty: 'Beginner',
    intensity: 'High',
    minPlayers: 9,
    maxPlayers: 18,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Keeps large rosters (12–18 players) moving at lightning speed with zero bench standing! Three waves of 4–6 players rotate continuously onto Challenger Side while Champions defend Crown Side.',
    setup: 'Wave 1 starts on Crown Side (Side A). Wave 2 starts on Challenger Side (Side B). Wave 3 waits poised on Side B baseline.',
    instructions: [
      'Coach enters a rapid free ball or downball to Challenger Side (Wave 2).',
      'If Crown Side (Wave 1) wins the rally: They score +1 Crown Point, Wave 2 sprints off sidelines, and Wave 3 sprints into base in under 3 seconds before Coach’s next ball flies!',
      'If Challenger Side wins the rally: They scream "CROWN!", duck safely around/under net poles to take Crown Side, and former Champs join the baseline wave!',
      'First wave to collect 10 Crown Points wins!'
    ],
    coachingKeys: [
      'Waiting baseline wave MUST mirror-watch the rally and sprint onto the court the instant the ball hits the floor!',
      'Coach feeds the next ball in 3 seconds—if the incoming wave isn’t talking and ready, automatic free point for Crown Side!'
    ],
    variations: [
      'Golden Ball Finale: At 9 points, Crown Side must win a live-serve point to clinch #10!'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Wave 2 Challenges Crown Side',
          description: 'Challenger Wave attacks Crown Side while Wave 3 waits ready on endline.',
          duration: 2200,
          players: [
            { id: 'cr1', label: 'Crown', role: 'Champs', action: '👑 Defend Crown', x: 50, y: 68, color: '#f59e0b' },
            { id: 'w2', label: 'Wave 2', role: 'Challenger', action: '💥 Challenge!', x: 50, y: 32, color: '#3b82f6' },
            { id: 'w3', label: 'Wave 3', role: 'On Deck', action: '⚡ Ready Sprint!', x: 50, y: 8, color: '#10b981' }
          ],
          ball: { x: 50, y: 68, visible: true, arc: true, height: 2.5, from: { x: 50, y: 32 } },
          annotations: [{ text: '3-Second Wave Rotation Rule! ⏱️', x: 50, y: 50 }]
        },
        {
          name: 'Phase 2: Crown Wins—Wave 3 Sprints On Instantly!',
          description: 'Crown scores (+1); Wave 2 exits sidelines as Wave 3 floods into base!',
          duration: 2400,
          players: [
            { id: 'cr1', label: 'Crown', role: 'Champs (+1)', action: '💥 Crown Kill!', x: 28, y: 56, color: '#f59e0b' },
            { id: 'w2', label: 'Wave 2', role: 'Exiting', action: '🏃 Exit Wide', x: 88, y: 28, color: '#3b82f6' },
            { id: 'w3', label: 'Wave 3', role: 'Entering!', action: '🏃 Flood Court!', x: 50, y: 26, color: '#10b981', path: [{ x: 50, y: 8 }, { x: 50, y: 26 }] }
          ],
          ball: { x: 50, y: 26, visible: true, arc: true, height: 3.2, from: { x: 10, y: 50 } },
          annotations: [{ text: 'Non-Stop High-Energy Gym! 🌊🏆', x: 48, y: 40 }]
        }
      ]
    }
  }
];
