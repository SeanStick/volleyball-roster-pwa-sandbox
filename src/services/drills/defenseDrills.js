/**
 * Category 3: Defense & Digging Drills (15 Unique Drills: 4 Existing + 11 Brand-New)
 */

export const DEFENSE_DRILLS = [
  {
    id: 'def-coach-box-rapid-dig',
    title: 'Coach-on-Box Rapid Fire Perimeter Digging',
    category: 'defense',
    categoryLabel: 'Defense & Digging',
    difficulty: 'Advanced',
    intensity: 'Maximum',
    minPlayers: 3,
    maxPlayers: 8,
    durationMinutes: 12,
    equipment: ['Volleyballs (10+)', 'Sturdy Attack Box / Table', 'Ball Cart'],
    overview: 'High-speed reaction defense drill training back-row defenders to dig full-power spikes, absorb pace, and pop high balls to mid-court for counter-attack.',
    setup: 'Coach standing on box at Zone 4 hitting into Zone 5, Zone 6, and Zone 1.',
    instructions: [
      'Defender starts at base defense (12ft off net, balanced stance, chest forward).',
      'As coach takes arm back on box, defender stops and reads arm swing direction.',
      'Coach spikes hard-driven ball cross-court or down the line.',
      'Defender reacts, stays low, and digs ball high toward the 10ft line middle court.',
      'Defender immediately resets for 4 consecutive rapid balls.'
    ],
    coachingKeys: [
      'Be STOPPED and balanced on defense at the moment the hitter makes contact.',
      'Absorb heavy balls by relaxing platform and dropping shoulders slightly.',
      'Dig balls high (15+ feet) so transition hitters have time to open up.'
    ],
    variations: [
      'Add occasional off-speed tip/roll shot requiring a sprint and pancake/sprawl.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Base Position & Read',
          description: 'Defender reading coach arm-swing on attack box.',
          duration: 2000,
          players: [
            { id: 'box', label: 'Coach', role: 'Hitter', action: '💥 Arm Loaded', x: 20, y: 18, color: '#ef4444' },
            { id: 'd1', label: 'LIB', role: 'Defender', action: '🛡️ Base Defense', x: 75, y: 80, color: '#10b981' }
          ],
          ball: { x: 20, y: 18, visible: true, arc: false, height: 2 },
          annotations: [{ text: 'Attack Box (Zone 4)', x: 26, y: 24 }]
        },
        {
          name: 'Phase 2: Hard-Driven Spike Cross-Court',
          description: 'Coach spikes fast ball toward deep Right Back (Zone 1).',
          duration: 2000,
          players: [
            { id: 'box', label: 'Coach', role: 'Hitter', action: '⚡ Full Power Spike', x: 20, y: 18, color: '#ef4444' },
            { id: 'd1', label: 'LIB', role: 'Defender', action: '🛡️ Absorb Platform', x: 75, y: 80, color: '#10b981' }
          ],
          ball: { x: 75, y: 80, visible: true, arc: true, height: 1.5, from: { x: 20, y: 18 } },
          annotations: [{ text: 'Hard Driven Spike! ⚡', x: 48, y: 50 }]
        },
        {
          name: 'Phase 3: High Absorb Dig to 10ft Line',
          description: 'Defender digs ball high and center for transition offense.',
          duration: 2500,
          players: [
            { id: 'box', label: 'Coach', role: 'Hitter', action: '👀 Follow Ball', x: 20, y: 18, color: '#ef4444' },
            { id: 'd1', label: 'LIB', role: 'Defender', action: '✅ Recovery Stance', x: 75, y: 80, color: '#10b981' }
          ],
          ball: { x: 50, y: 40, visible: true, arc: true, height: 3.5, from: { x: 75, y: 80 } },
          annotations: [{ text: 'High Transition Dig 🛡️', x: 50, y: 34 }]
        }
      ]
    }
  },

  {
    id: 'def-tip-coverage-campfire',
    title: 'Campfire & Roll-Shot Coverage Pursuit',
    category: 'defense',
    categoryLabel: 'Defense & Digging',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 10,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Drill preventing the dreaded "campfire ball" where tips and roll shots fall untouched in the middle 10-foot donut hole between blockers and back-row defenders.',
    setup: '3 back-row defenders (Zones 5, 6, 1) and 2 front-row blockers (Zones 4, 3). Hitter on opposite side.',
    instructions: [
      'Opponent hitter shows power approach, then tips short into Zone 3/6 donut hole.',
      'Back-row defenders collapse forward with verbal call ("TIP! TIP!").',
      'Defender sprawls or uses low platform to pop ball high.',
      'Libero or Setter steps in to secondary-set the dug ball to the outside pin.'
    ],
    coachingKeys: [
      'Read hitter hand deceleration before they contact the ball.',
      'Front-row off-blocker peels off the net to assist tip coverage.'
    ],
    variations: [
      'Alternate between deep corners and short donut tips.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Opponent Hitter Tips Short',
          description: 'Hitter fakes hard spike and tips ball into campfire zone.',
          duration: 2200,
          players: [
            { id: 'opp', label: 'Opp', role: 'Attacker', action: '🏐 Soft Tip', x: 25, y: 18, color: '#ef4444' },
            { id: 'd5', label: 'OH', role: 'Defense', action: '🏃 Collapsing', x: 25, y: 75, color: '#3b82f6', path: [{ x: 25, y: 75 }, { x: 40, y: 48 }] },
            { id: 'lib', label: 'LIB', role: 'Defense', action: '🏃 Sprinting', x: 50, y: 80, color: '#8b5cf6', path: [{ x: 50, y: 80 }, { x: 48, y: 48 }] }
          ],
          ball: { x: 42, y: 48, visible: true, arc: true, height: 2, from: { x: 25, y: 18 } },
          annotations: [{ text: '"TIP! TIP!" 🗣️', x: 45, y: 40 }]
        },
        {
          name: 'Phase 2: Low Platform Pop & Set Transition',
          description: 'Defender pops ball high; Libero transitions to set outside.',
          duration: 2400,
          players: [
            { id: 'opp', label: 'Opp', role: 'Attacker', action: '👀 Recovering', x: 25, y: 18, color: '#ef4444' },
            { id: 'd5', label: 'OH', role: 'Defense', action: '🛡️ Low Dig', x: 40, y: 48, color: '#3b82f6' },
            { id: 'lib', label: 'LIB', role: 'Secondary Set', action: '🏐 Bump Set', x: 48, y: 46, color: '#8b5cf6' }
          ],
          ball: { x: 20, y: 35, visible: true, arc: true, height: 2.5, from: { x: 40, y: 48 } },
          annotations: [{ text: 'Secondary Set to Pin 🎯', x: 28, y: 28 }]
        }
      ]
    }
  },

  {
    id: 'def-3-man-perimeter-transition',
    title: 'Perimeter Defense to 3-Hitter Transition Swing',
    category: 'defense',
    categoryLabel: 'Defense & Digging',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 6,
    maxPlayers: 12,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net', 'Ball Cart'],
    overview: 'Full court defensive transition drill training 3 back-row defenders to dig live spikes, while 3 front-row hitters immediately transition off the net for a 3-option attack.',
    setup: 'Side A has full 6 players on court. Coach on Side B with ball cart.',
    instructions: [
      'Coach hits hard ball into Side A perimeter defense.',
      'Defender digs ball high to Zone 2/3 target.',
      'Outside (Zone 4), Middle (Zone 3), and Right Side (Zone 2) all call their approach tempos ("FOUR!", "ONE!", "TWO!").',
      'Setter distributes to best option; hitter executes transition kill.'
    ],
    coachingKeys: [
      'All 3 hitters must approach on every single dig, even if they do not get the ball (run decoys!).',
      'High dig gives time for all 3 hitters to transition.'
    ],
    variations: [
      'Add back-row pipe attacker as a 4th hitting option.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Perimeter Dig & Triple Transition',
          description: 'Defender digs while 3 front-row hitters transition off net.',
          duration: 2500,
          players: [
            { id: 'oh', label: 'OH', role: 'Hitter', action: '🏃 Transition', x: 20, y: 25, color: '#f97316', path: [{ x: 20, y: 25 }, { x: 15, y: 65 }] },
            { id: 'mb', label: 'MB', role: 'Hitter', action: '🏃 Quick Prep', x: 50, y: 25, color: '#f97316', path: [{ x: 50, y: 25 }, { x: 48, y: 45 }] },
            { id: 'rs', label: 'RS', role: 'Hitter', action: '🏃 Transition', x: 80, y: 25, color: '#f97316', path: [{ x: 80, y: 25 }, { x: 85, y: 65 }] },
            { id: 's', label: 'S', role: 'Setter', action: '🏐 Release', x: 65, y: 30, color: '#a855f7' },
            { id: 'lib', label: 'LIB', role: 'Defense', action: '🛡️ High Dig', x: 50, y: 80, color: '#10b981' }
          ],
          ball: { x: 65, y: 30, visible: true, arc: true, height: 3.5, from: { x: 50, y: 80 } },
          annotations: [{ text: '3 Hitters Live! (OH, MB, RS)', x: 50, y: 54 }]
        },
        {
          name: 'Phase 2: Quick Middle Set & Spike',
          description: 'Setter runs fast-tempo 51 quick set to Middle Blocker.',
          duration: 2500,
          players: [
            { id: 'oh', label: 'OH', role: 'Hitter', action: '👀 Decoy', x: 15, y: 65, color: '#f97316' },
            { id: 'mb', label: 'MB', role: 'Hitter', action: '💥 Quick Spike', x: 48, y: 28, color: '#f97316' },
            { id: 'rs', label: 'RS', role: 'Hitter', action: '👀 Decoy', x: 85, y: 65, color: '#f97316' },
            { id: 's', label: 'S', role: 'Setter', action: '🏐 Quick Push', x: 65, y: 30, color: '#a855f7' },
            { id: 'lib', label: 'LIB', role: 'Defense', action: '👀 Cover', x: 50, y: 80, color: '#10b981' }
          ],
          ball: { x: 48, y: 28, visible: true, arc: true, height: 1.8, from: { x: 65, y: 30 } },
          annotations: [{ text: 'FAST TEMPO KILL! ⚡', x: 48, y: 20 }]
        }
      ]
    }
  },

  {
    id: 'def-partner-knee-drop-digging',
    title: 'Knee-Drop & Low Athletic Posture Digging',
    category: 'defense',
    categoryLabel: 'Defense & Digging',
    difficulty: 'Beginner',
    intensity: 'Moderate',
    minPlayers: 2,
    maxPlayers: 10,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Knee Pads'],
    overview: 'Foundational defensive drill teaching defenders to drop hips, widen base, and absorb low balls without falling backward onto their heels.',
    setup: 'Defender starts in ready defensive posture (feet wider than shoulders, knees bent 90°, chest forward). Coach/Partner 10 feet away with ball.',
    instructions: [
      'Partner hits controlled low downballs to defender left and right.',
      'Defender drops inside knee close to floor (knee drop) to create flat angle.',
      'Absorb ball off forearms, popping it high (12+ feet) to mid-court.',
      'Defender immediately resets feet to base position before next ball.'
    ],
    coachingKeys: [
      'Weight on the balls of your feet, not your heels.',
      'Keep platform out in front of knees—do not let arms get pulled between legs.'
    ],
    variations: [
      'Rapid fire 10-ball endurance round.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Low Stance & Knee Drop',
          description: 'Defender drops knee to reach low ball off floor.',
          duration: 2200,
          players: [
            { id: 'c', label: 'Partner', role: 'Hitter', action: '💥 Low Hit', x: 50, y: 30, color: '#ef4444' },
            { id: 'd', label: 'Def', role: 'Defense', action: '🛡️ Knee Drop Dig', x: 50, y: 75, color: '#10b981' }
          ],
          ball: { x: 50, y: 75, visible: true, arc: true, height: 1.2, from: { x: 50, y: 30 } },
          annotations: [{ text: 'Low Dig Off Floor 🛡️', x: 50, y: 84 }]
        },
        {
          name: 'Phase 2: High Pop to Target',
          description: 'Ball pops high toward center court transition spot.',
          duration: 2400,
          players: [
            { id: 'c', label: 'Partner', role: 'Hitter', action: '👀 Tracking', x: 50, y: 30, color: '#ef4444' },
            { id: 'd', label: 'Def', role: 'Defense', action: '✅ Quick Reset', x: 50, y: 75, color: '#10b981' }
          ],
          ball: { x: 65, y: 40, visible: true, arc: true, height: 3.2, from: { x: 50, y: 75 } },
          annotations: [{ text: 'High Target Dig 🎯', x: 65, y: 34 }]
        }
      ]
    }
  },

  // =========================================================================
  // 11 BRAND-NEW DEFENSE & DIGGING DRILLS
  // =========================================================================
  {
    id: 'def-barrel-roll-side-extension',
    title: 'Lateral Lunge & Volleyball Shoulder Roll Recovery',
    category: 'defense',
    categoryLabel: 'Defense & Digging',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 2,
    maxPlayers: 12,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Knee Pads'],
    overview: 'Teaches defenders how to safely reach balls 8–10 feet to their side using a deep lateral lunge, upward dig, and smooth judo-style shoulder roll back onto their feet.',
    setup: 'Defenders line up in Zone 6. Coach stands in Zone 3 tossing balls low and wide toward the sidelines.',
    instructions: [
      'Take a long, low lateral step toward the ball until your outside glute/hip lowers within inches of the court.',
      'Slide your forearm or open J-stroke palm under the ball to pop it straight up into the center of your court.',
      'Instead of stopping dead and bruising elbows/knees, tuck your chin toward your opposite shoulder and roll smoothly across your upper back (never your spine or head).',
      'Carry momentum right back onto both feet in ready stance for a second ball!'
    ],
    coachingKeys: [
      'Lower your center of gravity BEFORE diving—falling from standing height causes floor burn and injuries!',
      'Pop the ball UP first, then dissipate sideways momentum with the roll.',
      'Practice slow-motion rolls from a kneeling lunge first so every athlete feels safe and confident.'
    ],
    variations: [
      'Left-side roll series (5 reps) followed by right-side roll series (5 reps).',
      'Roll into an immediate transition hitting approach!'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Wide Lateral Lunge Extension',
          description: 'Defender lunges low to the right sideline to get under dying ball.',
          duration: 2100,
          players: [
            { id: 'lib', label: 'LIB', role: 'Defender', action: '🏃 Low Lunge', x: 50, y: 74, color: '#10b981', path: [{ x: 50, y: 74 }, { x: 78, y: 72 }] },
            { id: 'c', label: 'Coach', role: 'Feeder', action: '🏐 Wide Toss', x: 45, y: 28, color: '#64748b' }
          ],
          ball: { x: 78, y: 72, visible: true, arc: true, height: 0.9, from: { x: 45, y: 28 } },
          annotations: [{ text: 'Get Low Before Extending!', x: 64, y: 82 }]
        },
        {
          name: 'Phase 2: Upward Pop & Safe Shoulder Roll',
          description: 'Defender pops ball high to center and rolls smoothly back to feet.',
          duration: 2400,
          players: [
            { id: 'lib', label: 'LIB', role: 'Defender', action: '🔄 Shoulder Roll Up', x: 82, y: 72, color: '#10b981', path: [{ x: 82, y: 72 }, { x: 68, y: 72 }] },
            { id: 'c', label: 'Coach', role: 'Target', action: '🎯 Catch Center', x: 50, y: 40, color: '#64748b' }
          ],
          ball: { x: 50, y: 40, visible: true, arc: true, height: 3.3, from: { x: 78, y: 72 } },
          annotations: [{ text: 'High Center Save + Instant Pop-Up! 🛡️', x: 54, y: 52 }]
        }
      ]
    }
  },

  {
    id: 'def-block-shadow-read',
    title: 'Stepping Out of the Block Shadow (Line vs Angle)',
    category: 'defense',
    categoryLabel: 'Defense & Digging',
    difficulty: 'Intermediate',
    intensity: 'Moderate',
    minPlayers: 5,
    maxPlayers: 12,
    durationMinutes: 14,
    equipment: ['Volleyballs', 'Attack Box or Live Hitter', 'Net'],
    overview: 'Crucial defensive IQ drill teaching back-row defenders NEVER to stand blindly behind their own blockers, adjusting into clear vision windows down the line and cross-court.',
    setup: 'Double block (Pin + Middle) sets up at Zone 2 (defending opponent Left-Side hitter). Back-row defenders in Zones 1 (Line), 6 (Deep Seam), and 5 (Cross).',
    instructions: [
      'Opponent hitter (or coach on box) sets up to swing from opponent Zone 4.',
      'Zone 1 line defender shifts 1 step INSIDE or OUTSIDE the pin blocker’s right shoulder so they have unobstructed vision of the hitter’s hand.',
      'Zone 5 cross defender steps clear of the middle blocker’s left hip into the sharp/mid cross-court lane.',
      'Freeze check: Coach yells "FREEZE!" before swinging—any defender who cannot see the ball around the block owes 1 sprawl! Then play out live swings.'
    ],
    coachingKeys: [
      'Rule #1 of back-row defense: "If you can’t see the hitter’s hitting shoulder, you are standing in the block shadow!"',
      'Trust your double block to own the dead-shadow wedge behind them; defend the open lanes around their hands.',
      'Stop your adjustment step BEFORE the hitter swings.'
    ],
    variations: [
      'Blockers secretly signal "Line" or "Cross" behind their backs, requiring defenders to adjust lanes on the fly.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Double Block Sets—Defenders Adjust Windows',
          description: 'Defenders slide out from behind block shadow to gain clear vision of hitter.',
          duration: 2300,
          players: [
            { id: 'b2', label: 'RS', role: 'Pin Block', action: '🧱 Block Line/Seam', x: 76, y: 20, color: '#06b6d4' },
            { id: 'b3', label: 'MB', role: 'Mid Block', action: '🧱 Close Seam', x: 68, y: 20, color: '#06b6d4' },
            { id: 'd1', label: 'Z1', role: 'Line Def', action: '👀 Clear Line View', x: 84, y: 64, color: '#10b981', path: [{ x: 76, y: 68 }, { x: 84, y: 64 }] },
            { id: 'd6', label: 'Z6', role: 'Deep Def', action: '🛡️ Seam/Touch', x: 52, y: 82, color: '#8b5cf6' },
            { id: 'd5', label: 'Z5', role: 'Cross Def', action: '👀 Open Cross Lane', x: 26, y: 66, color: '#3b82f6', path: [{ x: 35, y: 70 }, { x: 26, y: 66 }] }
          ],
          ball: { x: 76, y: 15, visible: true, arc: false, height: 2.6 },
          annotations: [{ text: 'Clear Vision Around Block Shadow! 👀', x: 50, y: 48 }]
        },
        {
          name: 'Phase 2: Clean Cross-Court Read & Dig',
          description: 'Hitter swings past block into cross lane; Z5 defender sees it early and digs.',
          duration: 2400,
          players: [
            { id: 'b2', label: 'RS', role: 'Pin Block', action: '🧱 Press', x: 76, y: 20, color: '#06b6d4' },
            { id: 'b3', label: 'MB', role: 'Mid Block', action: '🧱 Press', x: 68, y: 20, color: '#06b6d4' },
            { id: 'd1', label: 'Z1', role: 'Line Def', action: '👀 Cover', x: 84, y: 64, color: '#10b981' },
            { id: 'd6', label: 'Z6', role: 'Deep Def', action: '🏃 Support', x: 46, y: 78, color: '#8b5cf6' },
            { id: 'd5', label: 'Z5', role: 'Cross Def', action: '🛡️ Clean Dig!', x: 26, y: 66, color: '#3b82f6' }
          ],
          ball: { x: 56, y: 34, visible: true, arc: true, height: 3.2, from: { x: 26, y: 66 } },
          annotations: [{ text: 'Early Read = Effortless High Dig 🎯', x: 48, y: 32 }]
        }
      ]
    }
  },

  {
    id: 'def-ricochet-block-touch-pursuit',
    title: 'Out-of-Bounds Block-Ricochet & Bleacher Pursuit',
    category: 'defense',
    categoryLabel: 'Defense & Digging',
    difficulty: 'Advanced',
    intensity: 'Maximum',
    minPlayers: 4,
    maxPlayers: 12,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Clear Out-of-Bounds Runway'],
    overview: 'Championship hustle drill training teams to chase down high-tooled balls ricocheting off blocker hands way out of bounds and bump them high back onto the playable court.',
    setup: 'Place 3 defenders + 1 setter on court. Coach stands near Zone 2 or Zone 4 antenna and slaps/throws balls off blocker hands 15–20 feet out of bounds.',
    instructions: [
      'Coach deflects ball off the blocker’s outside hand flying deep past the sideline or endline.',
      'Closest defender turns and sprints ALL OUT off the court while a second teammate trails at the sideline screaming distance/obstructions ("YOU HAVE ROOM! TURN AND BUMP!").',
      'Pursuing player gets past the ball, turns back toward the court (or executes an over-the-shoulder J-hook bump), and sends a 25ft moonball inside the court.',
      'Teammates on court set and swing a live attack over the net to earn the point!'
    ],
    coachingKeys: [
      'Run around and PAST the ball if time allows so you bump facing the court—blind backward swings rarely make it back in bounds.',
      'Trail teammate MUST yell "ROOM!" or "STOP—BENCH!" to keep the runner safe.',
      'Remember antenna rule: Ball brought back from out of bounds must stay outside or return inside your court without crossing over the net outside the antenna.'
    ],
    variations: [
      'Timed 60-second "No Ball Hits Floor" challenge.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Block Wipe Flying Out of Bounds',
          description: 'Ball ricochets off Zone 2 block flying deep outside right sideline.',
          duration: 2200,
          players: [
            { id: 'blk', label: 'RS', role: 'Blocker', action: '🧱 Deflected!', x: 80, y: 20, color: '#06b6d4' },
            { id: 'd1', label: 'Z1', role: 'Pursuer', action: '🏃 All-Out Chase!', x: 76, y: 64, color: '#10b981', path: [{ x: 76, y: 64 }, { x: 95, y: 78 }] },
            { id: 'lib', label: 'LIB', role: 'Trail Voice', action: '🗣️ "ROOM!"', x: 52, y: 76, color: '#8b5cf6', path: [{ x: 52, y: 76 }, { x: 78, y: 72 }] },
            { id: 'oh', label: 'OH', role: 'Hitter', action: '👀 Transition', x: 22, y: 55, color: '#f97316' }
          ],
          ball: { x: 95, y: 78, visible: true, arc: true, height: 2.5, from: { x: 80, y: 20 } },
          annotations: [{ text: 'Tool Ricochet Off Court! 🚨', x: 76, y: 46 }]
        },
        {
          name: 'Phase 2: High Moonball Save Back Into Court',
          description: 'Defender sprints past sideline and bumps sky-high ball back to Zone 4.',
          duration: 2500,
          players: [
            { id: 'blk', label: 'RS', role: 'Blocker', action: '👀 Watch', x: 78, y: 30, color: '#06b6d4' },
            { id: 'd1', label: 'Z1', role: 'Pursuer', action: '🏐 Sky-High Save!', x: 95, y: 78, color: '#10b981' },
            { id: 'lib', label: 'LIB', role: 'Secondary Set', action: '👐 Set Outside', x: 60, y: 62, color: '#8b5cf6' },
            { id: 'oh', label: 'OH', role: 'Hitter', action: '💥 Ready Swing', x: 22, y: 42, color: '#f97316' }
          ],
          ball: { x: 60, y: 62, visible: true, arc: true, height: 3.8, from: { x: 95, y: 78 } },
          annotations: [{ text: 'NEVER LET A BALL DIE! 🔥', x: 62, y: 50 }]
        }
      ]
    }
  },

  {
    id: 'def-middle-back-deep-6-read',
    title: 'Middle-Back (6-Back) Deep Corner & High-Touch Read',
    category: 'defense',
    categoryLabel: 'Defense & Digging',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 12,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net', 'Coach on Box'],
    overview: 'Trains the Zone 6 middle-back defender in a 6-Back defensive system to own everything from sideline-to-sideline along the deep baseline (deep corners and high block deflections).',
    setup: 'Wing defenders (Zones 5 & 1) play shallow-mid (14ft) to take sharp angle/tips while Zone 6 defender starts 26ft deep near center baseline.',
    instructions: [
      'Coach on Side B hits high deep drives and off-the-block touches toward deep Zone 5, deep Zone 6, and deep Zone 1.',
      'Wing defenders let chest/head-high balls go ("OUT!" or "DEEP SIX!") while Zone 6 tracks laterally along the endline.',
      'Zone 6 defender reads whether the ball is staying in-bounds (dig high to middle) or sailing long out of bounds (loud "OUT! OUT!" call with arms tucked!).',
      'Score +1 for every correct dig or correct "OUT" leave; -2 for letting an in-bounds baseline ball drop.'
    ],
    coachingKeys: [
      'Start toes 3 feet INSIDE the baseline—never stand outside the court in base.',
      'Read hitter elbow: Low/lifting elbow means deep baseline drive—move laterally early!',
      'Decisive "IN!" vs "OUT!" spatial awareness wins tight tournament sets.'
    ],
    variations: [
      'Add live double block so Zone 6 reads real deflections off fingers.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: 6-Back Formation & Deep Corner Drive',
          description: 'Wings hold mid-depth while Zone 6 owns the entire deep baseline.',
          duration: 2200,
          players: [
            { id: 'w5', label: 'Z5', role: 'Left Wing', action: '🗣️ "DEEP!"', x: 22, y: 54, color: '#3b82f6' },
            { id: 'w1', label: 'Z1', role: 'Right Wing', action: '🛡️ Hold Short', x: 78, y: 54, color: '#3b82f6' },
            { id: 'z6', label: 'Z6', role: 'Deep 6', action: '🏃 Baseline Run', x: 50, y: 84, color: '#10b981', path: [{ x: 50, y: 84 }, { x: 20, y: 86 }] }
          ],
          ball: { x: 20, y: 86, visible: true, arc: true, height: 2.9, from: { x: 72, y: 16 } },
          annotations: [{ text: 'Zone 6 Owns Deep Corner-to-Corner', x: 50, y: 72 }]
        },
        {
          name: 'Phase 2: Endline Judgement & High Dig',
          description: 'Z6 cuts inside deep corner and digs high ball cleanly inside court.',
          duration: 2400,
          players: [
            { id: 'w5', label: 'Z5', role: 'Left Wing', action: '🏃 Transition', x: 18, y: 60, color: '#3b82f6' },
            { id: 'w1', label: 'Z1', role: 'Right Wing', action: '👐 Backup Set', x: 68, y: 42, color: '#3b82f6' },
            { id: 'z6', label: 'Z6', role: 'Deep 6', action: '🛡️ Baseline Save!', x: 20, y: 86, color: '#10b981' }
          ],
          ball: { x: 60, y: 34, visible: true, arc: true, height: 3.4, from: { x: 20, y: 86 } },
          annotations: [{ text: 'Saved 6 Inches Inside Endline! ⭐', x: 38, y: 80 }]
        }
      ]
    }
  },

  {
    id: 'def-hitter-self-coverage',
    title: 'Attack Coverage Umbrella (2-3 Stuff-Block Rescue)',
    category: 'defense',
    categoryLabel: 'Defense & Digging',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 6,
    maxPlayers: 12,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Blocking Pad / 2 Tall Blockers on Boxes', 'Net'],
    overview: 'Eliminates flat-footed watching while a teammate attacks! Trains the 5 non-hitting players to swarm into a tight 2-layer coverage umbrella to dig stuff blocks and swing again.',
    setup: '6 offensive players on Side A. On Side B, place 2 coaches/blockers standing on sturdy boxes holding wide hands/blocking pads at Zone 4 to guarantee frequent stuff blocks!',
    instructions: [
      'Coach tosses free ball to Side A; Setter sets Outside Hitter in Zone 4.',
      'As OH jumps to swing into the giant block wall, Middle, Setter, and Libero form the tight inner ring (6–8ft from hitter) with knees bent low; RS and back-right form the outer ring.',
      'When the ball roofs straight down off the block, inner-ring coverers pancake or knee-drop to pop it up!',
      'Reset IMMEDIATELY and swing a second time (tooling or tipping around the box block) to win the point!'
    ],
    coachingKeys: [
      'Assume EVERY swing is coming right back off the block—if your knees are straight when your hitter swings, you’re spectating!',
      'Inner ring stays 7 feet away from the hitter’s landing feet with palms/forearms 6 inches off the floor.',
      'Re-covering a stuff block demoralizes opponents and wins huge momentum rallies.'
    ],
    variations: [
      'Run coverage umbrella for Right-Side (Zone 2) and Middle quick attacks.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Hitter Swings—5 Teammates Form Coverage Ring',
          description: 'Every non-hitter collapses into low 2-3 coverage umbrella around Zone 4.',
          duration: 2200,
          players: [
            { id: 'oh', label: 'OH', role: 'Hitter', action: '💥 Attack Swing', x: 20, y: 24, color: '#f97316' },
            { id: 'mb', label: 'MB', role: 'Inner Cover', action: '🛡️ Low Ring', x: 34, y: 28, color: '#10b981', path: [{ x: 50, y: 26 }, { x: 34, y: 28 }] },
            { id: 'lib', label: 'LIB', role: 'Inner Cover', action: '🛡️ Low Ring', x: 24, y: 44, color: '#8b5cf6', path: [{ x: 38, y: 74 }, { x: 24, y: 44 }] },
            { id: 's', label: 'S', role: 'Inner Cover', action: '🛡️ Low Ring', x: 42, y: 40, color: '#a855f7', path: [{ x: 64, y: 28 }, { x: 42, y: 40 }] },
            { id: 'ds', label: 'DS', role: 'Outer Cover', action: '🛡️ Deep Ring', x: 54, y: 66, color: '#3b82f6' }
          ],
          ball: { x: 20, y: 16, visible: true, arc: false, height: 2.5 },
          annotations: [{ text: 'Tight 2-Layer Coverage Umbrella ☂️', x: 48, y: 54 }]
        },
        {
          name: 'Phase 2: Stuff Block Rescued & Re-Set!',
          description: 'Ball roofs straight down; Libero digs it off floor so Setter can re-set.',
          duration: 2400,
          players: [
            { id: 'oh', label: 'OH', role: 'Hitter', action: '🏃 Reload Approach', x: 16, y: 58, color: '#f97316' },
            { id: 'mb', label: 'MB', role: 'Inner Cover', action: '👀 Ready Quick', x: 46, y: 32, color: '#10b981' },
            { id: 'lib', label: 'LIB', role: 'Inner Cover', action: '🥞 Coverage Save!', x: 24, y: 40, color: '#8b5cf6' },
            { id: 's', label: 'S', role: 'Setter', action: '👐 Re-Set Pin', x: 48, y: 34, color: '#a855f7' },
            { id: 'ds', label: 'DS', role: 'Outer Cover', action: '👀 Cover', x: 54, y: 66, color: '#3b82f6' }
          ],
          ball: { x: 48, y: 34, visible: true, arc: true, height: 2.8, from: { x: 24, y: 40 } },
          annotations: [{ text: 'STUFF BLOCK SAVED! Reset Offense 🔥', x: 52, y: 22 }]
        }
      ]
    }
  },

  {
    id: 'def-setter-right-back-release-hold',
    title: 'Right-Back Setter "Defend First, Release Second" Discipline',
    category: 'defense',
    categoryLabel: 'Defense & Digging',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 5,
    maxPlayers: 12,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Stops 6-2 and back-row setters from cheating toward the net too early and leaving Zone 1 wide open! Trains setters to hold defensive base until contact, digging if hit at them and sprinting if not.',
    setup: 'Back-row Setter in Zone 1 base, Libero in Zone 5, Mid-Back in Zone 6. Coach/Hitter on opposite Zone 4.',
    instructions: [
      'Coach attacks from opponent Left Front (directly across from our Zone 1 Setter!).',
      'Setter MUST stay frozen and balanced in Zone 1 base until the ball leaves the hitter’s hand.',
      'Scenario A (Coach rips down the line at Zone 1): Setter digs high to mid-court, yells "HELP!", and Libero steps into the 10ft zone to bump-set outside!',
      'Scenario B (Coach hits cross-court to Libero in Zone 5): The microsecond the ball passes Zone 1, Setter sprints to Zone 2/3 target and sets transition!'
    ],
    coachingKeys: [
      'A setter who cheats early gives away effortless down-the-line kills and tips.',
      'Defense is EVERYONE’S first job when the opponent is swinging.',
      'When Setter digs Ball 1, Libero instantly becomes Setter #2!'
    ],
    variations: [
      'Coach mixes sneaky short Zone 2 tips right in front of the setter.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Hold Zone 1 Base Until Contact',
          description: 'Setter stays disciplined in Zone 1 base—no early drifting to net!',
          duration: 2100,
          players: [
            { id: 'opp', label: 'Opp', role: 'Hitter', action: '💥 Line or Cross?', x: 78, y: 16, color: '#ef4444' },
            { id: 's', label: 'S', role: 'Z1 Setter', action: '🛡️ Hold Base!', x: 78, y: 66, color: '#a855f7' },
            { id: 'lib', label: 'LIB', role: 'Z5 Libero', action: '🛡️ Base Read', x: 24, y: 68, color: '#8b5cf6' },
            { id: 'oh', label: 'OH', role: 'Hitter', action: '👀 Block/Trans', x: 22, y: 24, color: '#f97316' }
          ],
          ball: { x: 78, y: 16, visible: true, arc: false, height: 2.4 },
          annotations: [{ text: 'Setter Holds Zone 1 Until Swing!', x: 64, y: 54 }]
        },
        {
          name: 'Phase 2: Setter Digs Line—Libero Takes 2nd Ball',
          description: 'Setter digs hard line shot and calls "HELP!"; Libero sprints in to set OH.',
          duration: 2500,
          players: [
            { id: 'opp', label: 'Opp', role: 'Hitter', action: '👀 Watch', x: 78, y: 16, color: '#ef4444' },
            { id: 's', label: 'S', role: 'Z1 Setter', action: '🗣️ "HELP!" Dig', x: 78, y: 66, color: '#a855f7' },
            { id: 'lib', label: 'LIB', role: '2nd Contact', action: '🏃 Bump-Set OH', x: 46, y: 50, color: '#8b5cf6', path: [{ x: 24, y: 68 }, { x: 46, y: 50 }] },
            { id: 'oh', label: 'OH', role: 'Hitter', action: '🚀 Transition Approach', x: 18, y: 52, color: '#f97316' }
          ],
          ball: { x: 46, y: 50, visible: true, arc: true, height: 3.1, from: { x: 78, y: 66 } },
          annotations: [{ text: 'Seamless Setter-Dig ➔ Libero-Set! ⭐', x: 48, y: 38 }]
        }
      ]
    }
  },

  {
    id: 'def-one-arm-stab-ceiling-save',
    title: 'Emergency One-Arm Stab & High-Fist Reaction Digging',
    category: 'defense',
    categoryLabel: 'Defense & Digging',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 2,
    maxPlayers: 10,
    durationMinutes: 8,
    equipment: ['Volleyballs'],
    overview: 'Trains fast single-arm reflexes when a close-range bullet is hit outside body reach or above shoulder height where there is zero time to clasp two hands together.',
    setup: 'Defender stands 14 feet from coach. Coach fires rapid half-speed/three-quarter-speed balls slightly outside left shoulder, right shoulder, and over head.',
    instructions: [
      'Rule: Defender keeps hands WIDE apart in ready stance and may ONLY dig using a rigid single forearm/closed fist!',
      'On wide waist-high balls, lock wrist/fist tight and punch-angle your single forearm upward toward the ceiling.',
      'On sudden head-high rockets, drive a closed J-hook fist or stiff heel of palm upward under the ball ("Tomahawk" or upward punch).',
      'Goal: Pop 8 of 10 emergency balls 15+ feet straight up inside the court.'
    ],
    coachingKeys: [
      'A locked fist tightens the forearm muscles so the ball rebounds cleanly instead of shanking off a limp wrist.',
      'Always angle your thumb/forearm UP toward the center ceiling—height buys time for teammates!',
      'Use two hands whenever possible in games, but trust your 1-arm reflex when reaction time is under 0.3s.'
    ],
    variations: [
      'Partner follows every high 1-arm pop to keep the ball in play.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Sudden Wide Rocket Outside Reach',
          description: 'Coach drives quick ball outside defender’s left hip.',
          duration: 1900,
          players: [
            { id: 'c', label: 'Coach', role: 'Attacker', action: '⚡ Fast Rip', x: 50, y: 26, color: '#ef4444' },
            { id: 'd', label: 'LIB', role: 'Defender', action: '💪 1-Arm Reach', x: 42, y: 70, color: '#10b981', path: [{ x: 50, y: 70 }, { x: 42, y: 70 }] }
          ],
          ball: { x: 38, y: 70, visible: true, arc: true, height: 1.4, from: { x: 50, y: 26 } },
          annotations: [{ text: '0.3s Reflex—Lock Single Arm!', x: 46, y: 80 }]
        },
        {
          name: 'Phase 2: Sky-High Ceiling Pop',
          description: 'Rigid single forearm redirects ball 18ft straight up to middle court.',
          duration: 2300,
          players: [
            { id: 'c', label: 'Coach', role: 'Attacker', action: '👀 Watch', x: 50, y: 26, color: '#ef4444' },
            { id: 'd', label: 'LIB', role: 'Defender', action: '✅ Reset Stance', x: 46, y: 70, color: '#10b981' }
          ],
          ball: { x: 50, y: 48, visible: true, arc: true, height: 3.7, from: { x: 38, y: 70 } },
          annotations: [{ text: '18ft High Emergency Save! 🚀', x: 52, y: 42 }]
        }
      ]
    }
  },

  {
    id: 'def-3ball-gauntlet-libero',
    title: 'The 3-Ball Defender Gauntlet: Hard, Tip, Deep Chase',
    category: 'defense',
    categoryLabel: 'Defense & Digging',
    difficulty: 'Advanced',
    intensity: 'Maximum',
    minPlayers: 3,
    maxPlayers: 12,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Target Catcher'],
    overview: 'Classic collegiate defensive test: every defender faces a rapid 3-ball sequence—(1) Hard-driven cross spike, (2) Short campfire tip, (3) Deep corner chase—all in 10 seconds!',
    setup: 'Defender starts in Zone 5 base. Coach stands at Zone 2/3 with 3 balls ready in arms/cart; Target player stands at setter home.',
    instructions: [
      'Ball 1 (Hard): Coach slaps ball and rips a hard spike at Zone 5—defender holds ground and digs high to target.',
      'Ball 2 (Short Tip): Immediately on release, coach lofts a dying tip inside the 10ft line—defender explodes forward, sprawls/digs, and pops to target.',
      'Ball 3 (Deep Chase): While defender pops off the floor, coach chucks a high ball toward the deep Zone 1/6 baseline—defender turns, sprints, and bumps high playable ball back to center!',
      'To "Graduate" the gauntlet, all 3 balls must be playable by the target!'
    ],
    coachingKeys: [
      'Do not cheat forward before Ball 1—earn the dig from honest base depth first!',
      'Pop off the floor from Ball 2 by driving knees under hips rather than pushing slowly off knees.',
      'Teammates cheer loudly around the court—great team energy builder!'
    ],
    variations: [
      'Run from Right-Back (Zone 1) starting spot to balance both sides.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Ball 1 — Hard Driven Base Dig',
          description: 'Defender absorbs hard cross-court spike from Zone 5 base.',
          duration: 2000,
          players: [
            { id: 'c', label: 'Coach', role: 'Feeder', action: '💥 Ball 1: Hard', x: 65, y: 24, color: '#ef4444' },
            { id: 'd', label: 'DEF', role: 'Gauntlet', action: '🛡️ Absorb Hard', x: 24, y: 72, color: '#10b981', path: [{ x: 24, y: 72 }, { x: 40, y: 42 }] }
          ],
          ball: { x: 24, y: 72, visible: true, arc: true, height: 1.4, from: { x: 65, y: 24 } },
          annotations: [{ text: '1/3: Hard Driven Dig ⚡', x: 28, y: 80 }]
        },
        {
          name: 'Phase 2: Ball 2 — Sprint Forward Short Tip',
          description: 'Defender sprints inside 10ft line to save dying short tip.',
          duration: 2100,
          players: [
            { id: 'c', label: 'Coach', role: 'Feeder', action: '🏐 Ball 2: Short', x: 65, y: 24, color: '#ef4444' },
            { id: 'd', label: 'DEF', role: 'Gauntlet', action: '🥞 Dive Tip!', x: 40, y: 42, color: '#10b981', path: [{ x: 40, y: 42 }, { x: 74, y: 86 }] }
          ],
          ball: { x: 40, y: 42, visible: true, arc: true, height: 0.8, from: { x: 65, y: 24 } },
          annotations: [{ text: '2/3: Short Campfire Save! 🔥', x: 42, y: 34 }]
        },
        {
          name: 'Phase 3: Ball 3 — Deep Baseline Chase',
          description: 'Defender pops up, sprints diagonal to deep Zone 1, and saves 3rd ball!',
          duration: 2400,
          players: [
            { id: 'c', label: 'Coach', role: 'Target', action: '⭐ 3/3 Saved!', x: 58, y: 32, color: '#ef4444' },
            { id: 'd', label: 'DEF', role: 'Gauntlet', action: '🏃 Deep Save!', x: 74, y: 86, color: '#10b981' }
          ],
          ball: { x: 58, y: 32, visible: true, arc: true, height: 3.4, from: { x: 74, y: 86 } },
          annotations: [{ text: 'GAUNTLET CLEARED 3/3! 🏆', x: 56, y: 66 }]
        }
      ]
    }
  },

  {
    id: 'def-down-line-lockdown',
    title: 'Sideline "Outside-Shoulder Tilt" Line Defense',
    category: 'defense',
    categoryLabel: 'Defense & Digging',
    difficulty: 'Beginner',
    intensity: 'Moderate',
    minPlayers: 3,
    maxPlayers: 12,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Sideline Cones'],
    overview: 'Stops line defenders from shanking down-the-line attacks into the bleachers by teaching "Outside Foot Slightly Forward + Outside Shoulder Dropped" platform tilt.',
    setup: 'Place defenders on both sidelines (Zone 5 left line and Zone 1 right line) with outside foot 18 inches inside the boundary stripe.',
    instructions: [
      'Coach stands at the antenna on the same sideline and hits downballs/spikes straight down the line.',
      'Left-Back (Zone 5) steps left foot slightly ahead of right and shrugs left shoulder forward—naturally angling the platform 35° into the middle of the court!',
      'Right-Back (Zone 1) steps right foot slightly ahead and shrugs right shoulder forward.',
      'Hold platform angle after contact—every dig should funnel cleanly to Zone 2/3 setter target, never straight back over the net or into the stands.'
    ],
    coachingKeys: [
      'Think "Wall the sideline!"—your outside hip and shoulder form a backboard facing center court.',
      'If a ball is wider than your outside shoulder while your foot is on the sideline, it is OUT—let it go!',
      'Keep chin tucked down to keep the dig inside your side of the net.'
    ],
    variations: [
      'Coach mixes in high line roll shots over the blocker’s fingertips.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Down-the-Line Attack Along Stripe',
          description: 'Hitter drives ball straight down left sideline toward Zone 5.',
          duration: 2100,
          players: [
            { id: 'h', label: 'Coach', role: 'Line Hit', action: '⚡ Rip Line', x: 16, y: 18, color: '#ef4444' },
            { id: 'z5', label: 'Z5', role: 'Line Def', action: '📐 Left Foot Up', x: 16, y: 68, color: '#10b981' },
            { id: 'st', label: 'S', role: 'Target', action: '🎯 Target', x: 64, y: 30, color: '#3b82f6' }
          ],
          ball: { x: 16, y: 68, visible: true, arc: true, height: 1.5, from: { x: 16, y: 18 } },
          annotations: [{ text: 'Outside Shoulder Tilted Inward!', x: 34, y: 68 }]
        },
        {
          name: 'Phase 2: Funnel Dig Cleanly to Setter Target',
          description: 'Angled platform channels line shot right to Zone 2/3 target!',
          duration: 2300,
          players: [
            { id: 'h', label: 'Coach', role: 'Line Hit', action: '👀 Watch', x: 16, y: 18, color: '#ef4444' },
            { id: 'z5', label: 'Z5', role: 'Line Def', action: '✅ Hold Angle', x: 16, y: 68, color: '#10b981' },
            { id: 'st', label: 'S', role: 'Target', action: '⭐ Easy Set!', x: 64, y: 30, color: '#3b82f6' }
          ],
          ball: { x: 64, y: 30, visible: true, arc: true, height: 3.1, from: { x: 16, y: 68 } },
          annotations: [{ text: 'Zero Bleacher Shanks—Pure Funnel! 🎯', x: 48, y: 44 }]
        }
      ]
    }
  },

  {
    id: 'def-freeball-v-formation-reset',
    title: 'Instant "Base vs Free-Ball V" Team Defensive Shift',
    category: 'defense',
    categoryLabel: 'Defense & Digging',
    difficulty: 'Beginner',
    intensity: 'Moderate',
    minPlayers: 6,
    maxPlayers: 12,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Builds razor-sharp 6-player defensive habits so young/intermediate teams instantly shift between Perimeter Defense ("HARD!") and 3-Passer Free-Ball V ("FREE!") with early setter release.',
    setup: 'Full 6-player lineup on Side A. Coach stands on Side B with ball cart.',
    instructions: [
      'Start in Perimeter Base Defense (3 blockers at net, 3 defenders back).',
      'If Coach slaps the ball low/overhead to send a high rainbow, ALL 6 players yell "FREE BALL!", Setter sprints to Zone 2/3 target, front-row hitters pull off to 10ft approach spots, and 3 passers form a clean V-bowl!',
      'If Coach raises one arm to swing hard, ALL 6 yell "HARD / UP!", blockers jump, and defenders lock into low perimeter base!',
      'Run 12 randomized balls—award +1 for synchronized movement + 3-option transition swing.'
    ],
    coachingKeys: [
      'Read the opponent BEFORE the ball crosses the net—if their back-row player bumps with their back to the net, yell "FREE!" immediately!',
      'Front-row Middle Blocker pulls off to the 12ft line facing the setter on every free ball so quick tempo is ready.',
      'Free balls should convert into kills 70%+ of the time!'
    ],
    variations: [
      'Add a 3rd cue: "DOWNBALL!" (opponent standing swing—no block jump, setter holds briefly then releases).'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Read Opponent & Shout "FREE BALL!"',
          description: 'Team spots easy ball; blockers pull off net while Setter sprints to target.',
          duration: 2200,
          players: [
            { id: 'oh', label: 'OH', role: 'Left Hitter', action: '🏃 Pull to 10ft', x: 22, y: 20, color: '#f97316', path: [{ x: 22, y: 20 }, { x: 14, y: 52 }] },
            { id: 'mb', label: 'MB', role: 'Middle', action: '🏃 Pull for Quick', x: 50, y: 20, color: '#f97316', path: [{ x: 50, y: 20 }, { x: 46, y: 44 }] },
            { id: 's', label: 'S', role: 'Setter', action: '⚡ Sprint Target', x: 76, y: 66, color: '#a855f7', path: [{ x: 76, y: 66 }, { x: 66, y: 26 }] },
            { id: 'lib', label: 'LIB', role: 'Center V', action: '🗣️ "FREE!"', x: 50, y: 78, color: '#8b5cf6' },
            { id: 'ds', label: 'DS', role: 'Left V', action: '🛡️ V-Bowl', x: 26, y: 68, color: '#10b981' }
          ],
          ball: { x: 50, y: 40, visible: true, arc: true, height: 3.6, from: { x: 50, y: 15 } },
          annotations: [{ text: '"FREE BALL!" ➔ Instant Team Shift 🗣️', x: 50, y: 58 }]
        },
        {
          name: 'Phase 2: 3-Point Pass to Quick Middle Kill',
          description: 'Libero passes dime; transitioned Middle hammers quick set.',
          duration: 2400,
          players: [
            { id: 'oh', label: 'OH', role: 'Left Hitter', action: '🚀 Approach', x: 18, y: 38, color: '#f97316' },
            { id: 'mb', label: 'MB', role: 'Middle', action: '💥 Quick 1 Kill!', x: 48, y: 24, color: '#f97316' },
            { id: 's', label: 'S', role: 'Setter', action: '👐 Fast Dish', x: 66, y: 26, color: '#a855f7' },
            { id: 'lib', label: 'LIB', role: 'Center V', action: '✅ 3-Pt Pass', x: 50, y: 74, color: '#8b5cf6' },
            { id: 'ds', label: 'DS', role: 'Left V', action: '👀 Cover', x: 26, y: 68, color: '#10b981' }
          ],
          ball: { x: 48, y: 24, visible: true, arc: true, height: 2.1, from: { x: 66, y: 26 } },
          annotations: [{ text: 'Free Ball = Automatic Offense! 💥', x: 48, y: 18 }]
        }
      ]
    }
  },

  {
    id: 'def-two-touch-partner-control',
    title: '2-Defender Half-Court Dig & Partner Set Challenge',
    category: 'defense',
    categoryLabel: 'Defense & Digging',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 12,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net', 'Cones Splitting Court Lengthwise'],
    overview: 'Builds defensive grit and partner chemistry by having 2 defenders defend an entire half-court cross-court lane against live swings—Dig Ball 1, Partner Sets Ball 2 to basket!',
    setup: 'Place cones splitting the court from Zone 4 to Zone 1 diagonally. 2 defenders guard the cross-court half while live hitters (or coach) swing from opposite Zone 4.',
    instructions: [
      'Hitter attacks cross-court (hard swings, roll shots, or short tips).',
      'Defender A digs the first contact high into the middle of the lane.',
      'Defender B immediately transitions to set the 2nd contact cleanly into a target hoop/catcher at the net!',
      'Pairs must collect 5 completed "Dig + Set" conversions before rotating out.'
    ],
    coachingKeys: [
      'Split responsibility dynamically: One plays deeper angle while the partner shades shorter/inside—talk before every swing!',
      'Digging to the middle of your partner’s forehead makes the 2nd contact effortless.',
      'Builds relentless 2-person beach-style defensive IQ indoors.'
    ],
    variations: [
      'Add a 3rd contact: Player who dug Ball 1 gets up and swings a back-row attack over the net!'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Cross-Court Swing Into 2-Defender Lane',
          description: 'Live hitter swings cross; deep defender reads and digs high.',
          duration: 2200,
          players: [
            { id: 'hit', label: 'Opp', role: 'Attacker', action: '💥 Cross Swing', x: 78, y: 16, color: '#ef4444' },
            { id: 'da', label: 'D1', role: 'Deep Def', action: '🛡️ High Dig', x: 26, y: 76, color: '#10b981' },
            { id: 'db', label: 'D2', role: 'Short/Mid', action: '🏃 Shift to Set', x: 46, y: 58, color: '#3b82f6', path: [{ x: 46, y: 58 }, { x: 42, y: 42 }] }
          ],
          ball: { x: 26, y: 76, visible: true, arc: true, height: 1.6, from: { x: 78, y: 16 } },
          annotations: [{ text: '2 Defenders Guard Cross-Court Alley', x: 42, y: 84 }]
        },
        {
          name: 'Phase 2: Partner Transition Set to Target',
          description: 'Partner D2 tracks the dig and sets clean ball into net target.',
          duration: 2300,
          players: [
            { id: 'hit', label: 'Opp', role: 'Attacker', action: '👀 Watch', x: 78, y: 16, color: '#ef4444' },
            { id: 'da', label: 'D1', role: 'Deep Def', action: '🏃 Ready 3rd', x: 30, y: 66, color: '#10b981' },
            { id: 'db', label: 'D2', role: 'Partner Set', action: '👐 Target Set!', x: 42, y: 42, color: '#3b82f6' }
          ],
          ball: { x: 64, y: 26, visible: true, arc: true, height: 2.9, from: { x: 42, y: 42 } },
          annotations: [{ text: 'Dig + Partner Set Point Earned! ⭐', x: 56, y: 32 }]
        }
      ]
    }
  }
];
