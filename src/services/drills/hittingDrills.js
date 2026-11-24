/**
 * Category 5: Attacking & Hitting Drills (16 Unique Drills: 5 Existing + 11 Brand-New)
 */

export const HITTING_DRILLS = [
  {
    id: 'hit-transition-off-net',
    title: 'Blocker Transition Off-The-Net to Fast Counter-Attack',
    category: 'hitting',
    categoryLabel: 'Attacking & Hitting',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 12,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net', 'Ball Cart'],
    overview: 'Game-realistic transition drill training front-row hitters to land from a block jump, turn and sprint off the net to the 10ft line, and immediately accelerate into an approach.',
    setup: 'Outside Hitter (Zone 4) and Middle Blocker (Zone 3) start in ready blocking position at the net. Setter in Zone 2/3. Coach on opposite side.',
    instructions: [
      'Coach taps ball on Side B to trigger block jump by OH and MB.',
      'Hitters execute block jump with hands penetrating over net.',
      'Upon landing, hitters turn toward the court interior, take 2-3 explosive transition steps off the net past the 10ft line.',
      'Coach free-balls or passes to Setter, who sets high ball to OH or quick to MB.',
      'Hitter accelerates into standard 3-step approach and spikes into designated court target.'
    ],
    coachingKeys: [
      'Never backpedal off the net! Turn your hips and sprint forward to the 10ft line.',
      'Get fully behind the 10ft line before initiating your attacking approach.',
      'Keep eyes on the setter while transitioning.'
    ],
    variations: [
      'Live Block: Place a live blocker on the opposite side to contest the spike.',
      'Opposite Side: Run for Right-Side / Opposite hitter in Zone 2.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Block Jump at Net',
          description: 'Outside hitter executes block jump at Zone 4 net.',
          duration: 2000,
          players: [
            { id: 'h4', label: 'OH', role: 'Blocker', action: '🧱 Block Jump', x: 20, y: 22, color: '#f97316' },
            { id: 's1', label: 'S', role: 'Setter', action: '👀 Ready', x: 65, y: 30, color: '#a855f7' }
          ],
          ball: { x: 20, y: 15, visible: false },
          annotations: [{ text: 'Block Jump at Net 🧱', x: 26, y: 28 }]
        },
        {
          name: 'Phase 2: Sprint Transition to 10ft Line',
          description: 'Hitter lands, opens hips, and sprints to 10ft line.',
          duration: 2500,
          players: [
            { id: 'h4', label: 'OH', role: 'Transition', action: '🏃 Sprint Back', x: 15, y: 65, color: '#f97316', path: [{ x: 20, y: 22 }, { x: 15, y: 65 }] },
            { id: 's1', label: 'S', role: 'Setter', action: '🏐 Setting Outside', x: 65, y: 30, color: '#a855f7' }
          ],
          ball: { x: 65, y: 30, visible: true, arc: true, height: 2.5, from: { x: 50, y: 80 } },
          annotations: [{ text: 'Open Hips & Transition Back 🏃', x: 30, y: 72 }]
        },
        {
          name: 'Phase 3: High Set & Spike Across Court',
          description: 'Setter delivers high ball to Zone 4; hitter approaches and spikes.',
          duration: 2500,
          players: [
            { id: 'h4', label: 'OH', role: 'Hitter', action: '💥 Spike Approach', x: 20, y: 28, color: '#f97316' },
            { id: 's1', label: 'S', role: 'Setter', action: '👀 Cover', x: 65, y: 30, color: '#a855f7' }
          ],
          ball: { x: 80, y: 80, visible: true, arc: true, height: 2, from: { x: 20, y: 28 } },
          annotations: [{ text: 'Spike Deep Cross-Court 💥', x: 72, y: 74 }]
        }
      ]
    }
  },

  {
    id: 'hit-tooling-block-wipes',
    title: 'Tooling the Block & Outside Hand Wipes',
    category: 'hitting',
    categoryLabel: 'Attacking & Hitting',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 10,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net', 'Blocker Board or Live Blockers'],
    overview: 'High-IQ attacking drill teaching hitters how to score off tight or out-of-system sets by wiping the ball off the outside hand of the opposing blocker out of bounds.',
    setup: 'Hitter in Zone 4 (Left Front). Two live blockers on opposite side sealing the cross-court angle.',
    instructions: [
      'Setter pushes tight set toward antenna.',
      'Hitter approaches, sees the double block closing the angle.',
      'Hitter reaches high, contacts the outside half of the ball, and wipes sideways off the right blocker’s pinky finger out of bounds.',
      'Score 2 points for successful tool out-of-bounds, 0 points for hitting into court defense, -1 for hitting into block roof.'
    ],
    coachingKeys: [
      'Hit the ball high off the top 2 inches of blocker fingers.',
      'Swipe hand laterally from inside to outside across the body.'
    ],
    variations: [
      'Right-side hitter wiping off opposing left blocker.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Tight Set & Double Block Formed',
          description: 'Setter pushes set close to antenna as double block goes up.',
          duration: 2200,
          players: [
            { id: 'h', label: 'OH', role: 'Hitter', action: '💥 Approach', x: 20, y: 65, color: '#f97316', path: [{ x: 20, y: 65 }, { x: 18, y: 54 }] },
            { id: 'b1', label: 'B1', role: 'Blocker', action: '🧱 Sealing Angle', x: 18, y: 46, color: '#06b6d4' },
            { id: 'b2', label: 'B2', role: 'Blocker', action: '🧱 Middle Seal', x: 28, y: 46, color: '#06b6d4' }
          ],
          ball: { x: 18, y: 52, visible: true, arc: true, height: 2.8, from: { x: 50, y: 65 } },
          annotations: [{ text: 'Double Block Set', x: 28, y: 38 }]
        },
        {
          name: 'Phase 2: Wipe Off Outside Hand Out of Bounds',
          description: 'Hitter swipes ball off outside blocker hand off the sideline.',
          duration: 2500,
          players: [
            { id: 'h', label: 'OH', role: 'Hitter', action: '🖐️ Lateral Wipe', x: 18, y: 54, color: '#f97316' },
            { id: 'b1', label: 'B1', role: 'Blocker', action: '🧱 Hand Deflection', x: 18, y: 46, color: '#06b6d4' },
            { id: 'b2', label: 'B2', role: 'Blocker', action: '🧱 Land', x: 28, y: 46, color: '#06b6d4' }
          ],
          ball: { x: 4, y: 35, visible: true, arc: true, height: 1.5, from: { x: 18, y: 50 } },
          annotations: [{ text: 'TOOLED OFF HANDS! 💥 (Point Us)', x: 28, y: 26 }]
        }
      ]
    }
  },

  {
    id: 'hit-cross-vs-line-shotmaking',
    title: 'Sharp Cross-Court vs Line Attack Target Challenge',
    category: 'hitting',
    categoryLabel: 'Attacking & Hitting',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 12,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net', 'Target Mats in Deep Line and Sharp Angle'],
    overview: 'Trains hitters to read the opposing blocker positioning during their approach and make the split-second decision to rip line or cut sharp cross-court.',
    setup: 'Hitter in Zone 4. Blocker on opposite side randomly taking away line or cross. Target mats placed in sharp angle (10ft sideline) and deep line corner.',
    instructions: [
      'Setter sets medium-tempo ball to Zone 4.',
      'Hitter approaches with eyes up watching blocker.',
      'If blocker shades cross-court, hitter rotates wrist and hits hard down the line.',
      'If blocker sets line, hitter drops thumb down and cuts sharp cross-court into 10ft box.'
    ],
    coachingKeys: [
      'Do not telegraph your shot with your approach angle—approach the same every time.',
      'Wrist snap determines final ball direction.'
    ],
    variations: [
      'Coach calls "LINE!" or "CROSS!" during hitter approach.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Approach & Read Line Blocker',
          description: 'Hitter sees blocker set on the line.',
          duration: 2200,
          players: [
            { id: 'h', label: 'OH', role: 'Hitter', action: '💥 Approach Plant', x: 20, y: 30, color: '#f97316' }
          ],
          ball: { x: 20, y: 24, visible: true, arc: false, height: 2.5 },
          annotations: [
            { text: 'Target Mat Sharp Cut', x: 76, y: 45 },
            { text: 'Target Mat Deep Line', x: 24, y: 85 }
          ]
        },
        {
          name: 'Phase 2: Sharp Cut Across 10ft Box',
          description: 'Hitter turns wrist and hits sharp cut into open angle.',
          duration: 2500,
          players: [
            { id: 'h', label: 'OH', role: 'Hitter', action: '🏐 Wrist Snap', x: 20, y: 24, color: '#f97316' }
          ],
          ball: { x: 80, y: 45, visible: true, arc: true, height: 1.5, from: { x: 20, y: 24 } },
          annotations: [{ text: 'SHARP ANGLE KILL! 🎯 (+Point)', x: 72, y: 54 }]
        }
      ]
    }
  },

  {
    id: 'hit-out-of-system-high-ball',
    title: 'Out-of-System Deep Corner High Balls',
    category: 'hitting',
    categoryLabel: 'Attacking & Hitting',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 12,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Trains hitters to manage chaotic, out-of-system high sets pushed 8 feet off the net, avoiding unforced net errors and targeting deep corners.',
    setup: 'Coach tosses high out-of-system balls from deep Zone 6 to Zone 4 and Zone 2.',
    instructions: [
      'Hitter stays patient behind the 10ft line, timing the slow-falling ball.',
      'Wait until ball reaches peak height before initiating penultimate step.',
      'Contact high and drive ball with heavy topspin to deep corners (Zone 5 or Zone 1 baseline).'
    ],
    coachingKeys: [
      'Patience on out-of-system sets—do not run under the ball too early.',
      'High-risk balls: aim for back corners or deep roll shots.'
    ],
    variations: [
      'Add 3 transition defenders on opposite side.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: High Rainbow Set',
          description: 'Pass is pushed high and 8ft off the net.',
          duration: 2500,
          players: [
            { id: 'h', label: 'OH', role: 'Hitter', action: '⏳ Patient Timing', x: 15, y: 70, color: '#f97316' },
            { id: 's', label: 'Setter', role: 'Setter', action: '🏐 High Moonball', x: 50, y: 60, color: '#a855f7' }
          ],
          ball: { x: 20, y: 45, visible: true, arc: true, height: 4, from: { x: 50, y: 60 } },
          annotations: [{ text: 'High Moonball Set (15ft High)', x: 34, y: 40 }]
        },
        {
          name: 'Phase 2: Deep Corner Topspin Attack',
          description: 'Hitter contacts high and drives ball deep into Zone 1 corner.',
          duration: 2500,
          players: [
            { id: 'h', label: 'OH', role: 'Hitter', action: '💥 High Reach Hit', x: 20, y: 45, color: '#f97316' },
            { id: 's', label: 'Setter', role: 'Setter', action: '👀 Watch', x: 50, y: 60, color: '#a855f7' }
          ],
          ball: { x: 80, y: 88, visible: true, arc: true, height: 2, from: { x: 20, y: 45 } },
          annotations: [{ text: 'Deep Baseline Topspin! 🏐', x: 72, y: 82 }]
        }
      ]
    }
  },

  {
    id: 'hit-standing-bow-and-arrow-arm-swing',
    title: 'Standing Bow-and-Arrow Arm Swing & Torso Rotation',
    category: 'hitting',
    categoryLabel: 'Attacking & Hitting',
    difficulty: 'Beginner',
    intensity: 'Low',
    minPlayers: 2,
    maxPlayers: 12,
    durationMinutes: 8,
    equipment: ['Volleyballs'],
    overview: 'Teaches beginner hitters how to rotate their torso, raise hitting elbow high, reach at peak extension, and snap wrist for topspin without jump timing complexity.',
    setup: 'Partners stand 20 feet apart on court, or hitters face net 5 feet back.',
    instructions: [
      'Stance: Non-hitting shoulder faces target (staggered stance).',
      'Draw hitting arm back into bow-and-arrow posture with high elbow.',
      'Guide hand points at ball in mid-air.',
      'Rotate hips and torso forward, swing arm up to full vertical reach, and snap wrist over top hemisphere of ball.',
      'Hit down into floor so ball bounces up to partner.'
    ],
    coachingKeys: [
      'Reach HIGH! Do not contact ball at shoulder height.',
      'Snap wrist down like throwing a ball over a fence to create topspin.'
    ],
    variations: [
      'Stand on a sturdy box at the net to practice hitting over net tape.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: High Contact & Floor Bounce',
          description: 'Hitter executes standing arm swing snapping wrist down.',
          duration: 2200,
          players: [
            { id: 'h', label: 'Hitter', role: 'Hitter', action: '🏹 High Reach Swing', x: 35, y: 65, color: '#f97316' },
            { id: 'p', label: 'Partner', role: 'Catch', action: '👀 Catch Rebound', x: 65, y: 65, color: '#3b82f6' }
          ],
          ball: { x: 50, y: 65, visible: true, arc: true, height: 1.8, from: { x: 35, y: 65 } },
          annotations: [{ text: 'Floor Bounce to Partner 💥', x: 50, y: 74 }]
        }
      ]
    }
  },

  // =========================================================================
  // 11 BRAND-NEW ATTACKING & HITTING DRILLS
  // =========================================================================
  {
    id: 'hit-roll-shot-cobra-placement',
    title: 'Disguised Off-Speed Roll Shot & Cobra Placement',
    category: 'hitting',
    categoryLabel: 'Attacking & Hitting',
    difficulty: 'Intermediate',
    intensity: 'Moderate',
    minPlayers: 4,
    maxPlayers: 12,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net', '3 Hula Hoops / Corner Mats'],
    overview: 'Trains attackers to sell a 100% full-speed power approach and arm load, then decelerate at the last millisecond to roll a topspin shot or stiff-finger "Cobra" poke over the double block into open grass.',
    setup: 'Place target hoops in Short Zone 4 (behind block), Deep Line Corner (Zone 1), and Center Donut (Zone 3/6). Blockers stand on Side B.',
    instructions: [
      'Approach with full speed and cock hitting elbow high—never tip off the defense by slowing your feet!',
      'Option A (Roll Shot): Contact the back-bottom half of the ball and brush fingers aggressively UP and OVER the top to drop a diving rainbow right over blocker fingertips.',
      'Option B (Cobra Shot): Lock all 5 fingers together into a rigid "cobra hood" and poke high off peak reach to clear a tall block into the deep corner.',
      'Score +2 for landing untouched in any of the 3 target hoops!'
    ],
    coachingKeys: [
      'A great roll shot looks identical to a 60mph spike until 6 inches before contact!',
      'Brush UP the back of the ball so topspin pulls it sharply down behind the blockers.',
      'Use Cobra/Roll shots when set 6+ feet off the net against a set double block.'
    ],
    variations: [
      'Add 2 back-row defenders who start deep—hitter reads whether they creep in (hit deep corner) or hold deep (drop short roll).'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Full-Speed Approach Sells Power Spike',
          description: 'Hitter explodes into approach, freezing opponent defenders deep.',
          duration: 2100,
          players: [
            { id: 'oh', label: 'OH', role: 'Attacker', action: '🚀 Sell Full Swing', x: 20, y: 62, color: '#f97316', path: [{ x: 20, y: 62 }, { x: 20, y: 54 }] },
            { id: 'blk', label: 'Block', role: 'Double Block', action: '🧱 Jump High', x: 22, y: 46, color: '#06b6d4' },
            { id: 'def', label: 'Def', role: 'Deep Def', action: '🛡️ Locked Deep', x: 68, y: 18, color: '#ec4899' }
          ],
          ball: { x: 20, y: 53, visible: true, arc: true, height: 2.8, from: { x: 62, y: 58 } },
          annotations: [{ text: 'Defenders Expect Power Bomb!', x: 52, y: 26 }]
        },
        {
          name: 'Phase 2: Diving Topspin Roll Behind Block',
          description: 'Hitter brushes over ball, dropping soft roll into empty short zone!',
          duration: 2400,
          players: [
            { id: 'oh', label: 'OH', role: 'Attacker', action: '🐍 Soft Roll Shot', x: 20, y: 54, color: '#f97316' },
            { id: 'blk', label: 'Block', role: 'Double Block', action: '😮 Over Hands!', x: 22, y: 46, color: '#06b6d4' },
            { id: 'def', label: 'Def', role: 'Deep Def', action: '🏃 Too Late!', x: 46, y: 30, color: '#ec4899', path: [{ x: 68, y: 18 }, { x: 46, y: 30 }] }
          ],
          ball: { x: 24, y: 36, visible: true, arc: true, height: 2.5, from: { x: 20, y: 54 } },
          annotations: [{ text: 'UNTOUCHED ROLL SHOT KILL! 🎯', x: 42, y: 38 }]
        }
      ]
    }
  },

  {
    id: 'hit-right-side-opposite-lefty-angle',
    title: 'Opposite / Right-Side (Zone 2) Approach & Line Rip',
    category: 'hitting',
    categoryLabel: 'Attacking & Hitting',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 10,
    durationMinutes: 14,
    equipment: ['Volleyballs', 'Net', 'Cones on Right Sideline'],
    overview: 'Dedicated Right-Side / Opposite hitting clinic! Fixes right-handed opposites who let the back-set cross behind their head by teaching an inside-out vs straight-in approach.',
    setup: 'Opposite Hitters line up at the 10ft line on the RIGHT sideline (Zone 2). Setter at Zone 2/3 pushing back-sets.',
    instructions: [
      'For Right-Handed Opposites: Start ON or just inside the right sideline (do not swing wide outside the court like Zone 4, or the ball will cross your face!).',
      'Take Step 1 slightly inside, then angle Right-Left plant 30° toward center court—keeping the back-set strictly on your RIGHT hitting shoulder!',
      'For Left-Handed Opposites: Start 2 feet outside the right sideline to open hips naturally to the whole court!',
      'Alternate 5 swings down the right line and 5 sharp cross-court cuts into Zone 4/5.'
    ],
    coachingKeys: [
      'Right-handers on the right side: NEVER let the ball drift outside your right ear—keep it in front of your right shoulder so you can crush line AND angle!',
      'Wait an extra fraction of a second on back-sets since the setter is only 10 feet away.',
      'A terminal Right-Side attack makes a 6-2 offense impossible to double-block!'
    ],
    variations: [
      'Transition off blocking opponent OH first, then hit the back-set.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Setter Back-Set & Zone 2 Approach Path',
          description: 'Opposite stays inside right stripe to keep ball on hitting shoulder.',
          duration: 2200,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '👐 Back-Set', x: 64, y: 26, color: '#a855f7' },
            { id: 'rs', label: 'OPP', role: 'Right Side', action: '🏃 Keep Ball Right', x: 84, y: 52, color: '#f97316', path: [{ x: 84, y: 52 }, { x: 80, y: 26 }] }
          ],
          ball: { x: 80, y: 26, visible: true, arc: true, height: 2.9, from: { x: 64, y: 26 } },
          annotations: [{ text: 'Zone 2 Opposite Footwork Path', x: 68, y: 44 }]
        },
        {
          name: 'Phase 2: High Contact Down-the-Line Laser',
          description: 'Opposite rotates wrist thumb-up to hammer right sideline.',
          duration: 2300,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '👀 Cover', x: 64, y: 30, color: '#a855f7' },
            { id: 'rs', label: 'OPP', role: 'Right Side', action: '💥 Rip Right Line!', x: 80, y: 26, color: '#f97316' }
          ],
          ball: { x: 84, y: 86, visible: true, arc: true, height: 1.9, from: { x: 80, y: 26 } },
          annotations: [{ text: 'RIGHT-SIDE LINE THUNDER! ⚡', x: 68, y: 80 }]
        }
      ]
    }
  },

  {
    id: 'hit-middle-quick-1ball-wrist-away',
    title: 'Middle Hitter "Arm-Up Early" & Wrist-Away Zone 1/5 Cuts',
    category: 'hitting',
    categoryLabel: 'Attacking & Hitting',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 10,
    durationMinutes: 14,
    equipment: ['Volleyballs', 'Net', '2 Deep Corner Targets'],
    overview: 'Stops middle hitters from hitting straight into the opposing middle’s chest by training fast "Arm Already Cocked in Air" quick swings snapped sharply left (Zone 1) or right (Zone 5).',
    setup: 'Middle Hitter in Zone 3, Setter in Zone 2/3. One live or stationary blocker across the net in Zone 3.',
    instructions: [
      'Middle approaches at a 45° angle toward the setter so hips stay open to Zone 5.',
      'Jump with your hitting elbow ALREADY cocked high—no big slow windup on a 1-ball!',
      'Shot 1 (5 reps): Keep hips open and snap wrist straight ahead into deep opponent Zone 5.',
      'Shot 2 (5 reps): Cut thumb down ("Cut Back") across your body to snap past the blocker’s right ear into opponent Zone 1!'
    ],
    coachingKeys: [
      'Short, lightning-fast forearm/wrist whip beats a slow full-shoulder windup in the middle!',
      'Present a high target hand to your setter ("Show the setter your palm!").',
      'Being able to hit BOTH corners off one approach makes a middle unguardable.'
    ],
    variations: [
      'Blocker shifts left or right at last second; middle hits away from blocker’s hands.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: 45° Approach With Arm Loaded High',
          description: 'Middle leaps early with arm already up as setter dishes 1-ball.',
          duration: 2000,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '👐 Quick 1', x: 62, y: 56, color: '#a855f7' },
            { id: 'mb', label: 'MB', role: 'Middle', action: '🚀 Arm Cocked!', x: 46, y: 64, color: '#f97316', path: [{ x: 46, y: 64 }, { x: 52, y: 54 }] },
            { id: 'opp', label: 'Opp MB', role: 'Blocker', action: '🧱 Center Block', x: 52, y: 46, color: '#06b6d4' }
          ],
          ball: { x: 52, y: 53, visible: true, arc: true, height: 2.2, from: { x: 62, y: 56 } },
          annotations: [{ text: 'Show Target Hand Early!', x: 48, y: 72 }]
        },
        {
          name: 'Phase 2: Sharp Wrist-Away Cut Past Blocker',
          description: 'Middle snaps wrist around solo block into deep corner.',
          duration: 2300,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '👀 Cover', x: 62, y: 56, color: '#a855f7' },
            { id: 'mb', label: 'MB', role: 'Middle', action: '💥 Wrist Cut!', x: 52, y: 54, color: '#f97316' },
            { id: 'opp', label: 'Opp MB', role: 'Blocker', action: '😮 Beaten Seam!', x: 52, y: 46, color: '#06b6d4' }
          ],
          ball: { x: 82, y: 16, visible: true, arc: true, height: 1.8, from: { x: 52, y: 54 } },
          annotations: [{ text: 'CUT AROUND SOLO BLOCK! 🎯', x: 70, y: 24 }]
        }
      ]
    }
  },

  {
    id: 'hit-backrow-d-ball-zone1',
    title: 'Back-Row Right-Side "D-Ball" Broad-Jump Attack',
    category: 'hitting',
    categoryLabel: 'Attacking & Hitting',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 12,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net', 'Flat Floor Strip on 10ft Line'],
    overview: 'Adds a lethal right-side back-row weapon ("D-Ball" / "Red Back") when your Setter is front-row or an Opposite/OH is playing Zone 1 defense.',
    setup: 'Back-row attacker starts in Zone 1 defense (18ft deep). Setter at Zone 2/3.',
    instructions: [
      'Passer delivers pass to Setter.',
      'Zone 1 attacker takes an explosive 3-step runway, planting strictly BEHIND the 10ft attack line and broad-jumping 3–4 feet forward into the air!',
      'Setter pushes a medium-fast back-set peaking 1 foot behind the 10ft line so the attacker contacts it while soaring forward.',
      'Drive heavy topspin down the right line or deep cross into Zone 5, landing inside the 10ft zone!'
    ],
    coachingKeys: [
      'Takeoff toes behind the 10ft line, landing feet well IN FRONT of the 10ft line—maximize horizontal + vertical flight!',
      'Contact slightly higher and deeper with heavy topspin so the ball clears the net by 1–2 feet and dives inside the 30ft endline.',
      'Especially deadly in 5-1 rotations when the setter is front-row and you only have 2 front-row hitters!'
    ],
    variations: [
      'Combine with a Middle slide or quick decoy to leave Zero blockers on the D-ball!'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Zone 1 Runway & Behind-10ft Takeoff',
          description: 'Back-row right-side attacker explodes toward the 10ft attack stripe.',
          duration: 2200,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '👐 Set D-Ball', x: 62, y: 26, color: '#a855f7' },
            { id: 'd1', label: 'Z1 Hit', role: 'D-Ball', action: '🚀 Takeoff >10ft', x: 80, y: 68, color: '#3b82f6', path: [{ x: 80, y: 68 }, { x: 80, y: 47 }] },
            { id: 'mb', label: 'MB', role: 'Decoy', action: '💥 Quick Decoy', x: 46, y: 24, color: '#f97316' }
          ],
          ball: { x: 80, y: 44, visible: true, arc: true, height: 3, from: { x: 62, y: 26 } },
          annotations: [{ text: 'Toes Clear 10ft Line at Takeoff!', x: 66, y: 54 }]
        },
        {
          name: 'Phase 2: Soaring Broad-Jump Termination',
          description: 'Attacker contacts in mid-air ahead of line and hammers cross-court.',
          duration: 2400,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '👀 Cover', x: 62, y: 28, color: '#a855f7' },
            { id: 'd1', label: 'Z1 Hit', role: 'D-Ball', action: '💥 D-BALL BOMB!', x: 80, y: 40, color: '#3b82f6' },
            { id: 'mb', label: 'MB', role: 'Decoy', action: '👀 Land', x: 46, y: 24, color: '#f97316' }
          ],
          ball: { x: 22, y: 84, visible: true, arc: true, height: 2.1, from: { x: 80, y: 40 } },
          annotations: [{ text: 'BACK-ROW D-BALL KILL! 🚀', x: 36, y: 76 }]
        }
      ]
    }
  },

  {
    id: 'hit-tandem-x-play-combo',
    title: 'Crossing "X-Play" Combination Attack',
    category: 'hitting',
    categoryLabel: 'Attacking & Hitting',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 10,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Classic crowd-pleasing combination play! Middle Blocker jumps for a 1st-tempo quick 1-ball while the Right-Side / Outside hitter crosses directly behind into the vacated middle seam for a wide-open 2nd-tempo swing!',
    setup: 'Setter at Zone 2/3, Middle in Zone 3, Opposite/Second Hitter starting near Zone 2/3 behind the middle.',
    instructions: [
      'Pass arrives in-system to Setter.',
      '1st Tempo: Middle attacks the quick 1-ball aggressively, forcing the opposing middle blocker to jump with them.',
      '2nd Tempo (0.4 seconds later): Second hitter loops behind the jumping Middle’s heels and takes off in the exact seam the opposing blocker just vacated!',
      'Setter sets a 5ft medium-low "2-ball" right behind the middle’s jump; crossing hitter hammers into an open net!'
    ],
    coachingKeys: [
      'Safe spacing rule: Crossing hitter ALWAYS loops 2 feet BEHIND the middle’s takeoff spot so feet never tangle on landing!',
      'Middle must land balanced straight down—never drift backward.',
      'Run the X-Play off free balls and perfect 3-point serve-receive passes for an instant momentum spark!'
    ],
    variations: [
      'Setter occasionally feeds the 1st-tempo Middle to keep the defense honest!'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Middle Quick Pulls Blocker Up',
          description: 'MB leaps on 1st-tempo quick while OPP crosses behind in X-pattern.',
          duration: 2100,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '👐 Hold for X', x: 66, y: 56, color: '#a855f7' },
            { id: 'mb', label: 'MB', role: '1st Tempo', action: '💥 Quick Fake!', x: 52, y: 54, color: '#f97316' },
            { id: 'x', label: 'OPP', role: 'X-Hitter', action: '🏃 Loop Behind X!', x: 76, y: 66, color: '#10b981', path: [{ x: 76, y: 66 }, { x: 44, y: 55 }] },
            { id: 'oblk', label: 'Opp MB', role: 'Blocker', action: '🧱 Bites on MB!', x: 52, y: 46, color: '#ef4444' }
          ],
          ball: { x: 66, y: 55, visible: true, arc: false, height: 2.5 },
          annotations: [{ text: 'X-Play Crossing Path ✖️', x: 56, y: 68 }]
        },
        {
          name: 'Phase 2: 2nd-Tempo X-Hitter Hammers Open Seam!',
          description: 'Opposing blocker is falling down as X-hitter elevates uncontested!',
          duration: 2400,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '👐 2-Ball Dish', x: 66, y: 56, color: '#a855f7' },
            { id: 'mb', label: 'MB', role: '1st Tempo', action: '✅ Safe Land', x: 54, y: 54, color: '#f97316' },
            { id: 'x', label: 'OPP', role: 'X-Hitter', action: '💥 WIDE OPEN X!', x: 42, y: 54, color: '#10b981' },
            { id: 'oblk', label: 'Opp MB', role: 'Blocker', action: '😵 On Floor!', x: 52, y: 46, color: '#ef4444' }
          ],
          ball: { x: 35, y: 18, visible: true, arc: true, height: 2, from: { x: 42, y: 54 } },
          annotations: [{ text: 'UNCONTESTED X-PLAY KILL! 🔥', x: 40, y: 26 }]
        }
      ]
    }
  },

  {
    id: 'hit-recycle-off-solid-block',
    title: 'Smart "Recycle Off the Block" Reset Drill',
    category: 'hitting',
    categoryLabel: 'Attacking & Hitting',
    difficulty: 'Advanced',
    intensity: 'Moderate',
    minPlayers: 6,
    maxPlayers: 12,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net', '2 Blockers on Boxes (or Tall Double Block)'],
    overview: 'High-volleyball-IQ skill used by Olympic and collegiate hitters: when trapped on a bad tight set facing a massive sealed block, intentionally push/rebound the ball softly off the top half of the blocker’s hands back to your own coverage to run an in-system play!',
    setup: 'Hitter + Setter + Coverage unit on Side A. Tight double block set up on Side B.',
    instructions: [
      'Coach/Setter intentionally delivers an ugly, tight, trapped set 1 foot off the net directly into a waiting double block.',
      'Instead of swinging straight down into a stuff block, hitter punches/pushes with controlled medium pace into the TOP HALF of the blocker’s palms.',
      'Ball rebounds upward back onto Side A; coverage players pass a 3-point ball to Setter, who immediately sets a clean in-system ball for a full-power kill!',
      'Award +2 points for a successful Recycle ➔ Reset Kill; -2 for getting stuffed straight down!'
    ],
    coachingKeys: [
      'Never swing recklessly at a 10% low-percentage trap set—recycle it into a 60% in-system swing!',
      'Aim at the upper fingertips/palms with upward follow-through so the rebound pops UP, not straight down.',
      'Yell "COVER / RECYCLE!" so your teammates expect the rebound.'
    ],
    variations: [
      'Mix good sets (swing to score!) and trap sets (recycle & reset!) randomly.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Trapped Set Into Sealed Double Block',
          description: 'Hitter recognizes trap set and intentionally rebounds off upper block hands.',
          duration: 2200,
          players: [
            { id: 'oh', label: 'OH', role: 'Smart Hitter', action: '🧠 Push to Recycle', x: 20, y: 53, color: '#f97316' },
            { id: 'b1', label: 'B1', role: 'Wall Block', action: '🧱 Sealed Tight', x: 20, y: 47, color: '#06b6d4' },
            { id: 'lib', label: 'LIB', role: 'Coverage', action: '🛡️ Ready Rebound', x: 30, y: 66, color: '#8b5cf6' },
            { id: 's', label: 'S', role: 'Setter', action: '👀 Ready Reset', x: 62, y: 58, color: '#a855f7' }
          ],
          ball: { x: 30, y: 66, visible: true, arc: true, height: 2.8, from: { x: 20, y: 50 } },
          annotations: [{ text: 'Smart Rebound Back to Coverage! ♻️', x: 38, y: 74 }]
        },
        {
          name: 'Phase 2: Coverage Pass ➔ Fresh In-System Kill!',
          description: 'Libero passes recycled ball to Setter, who sets wide-open opposite pin!',
          duration: 2400,
          players: [
            { id: 'oh', label: 'OH', role: 'Smart Hitter', action: '🏃 Reload', x: 16, y: 64, color: '#f97316' },
            { id: 'b1', label: 'B1', role: 'Wall Block', action: '😮 Late Shift!', x: 36, y: 47, color: '#06b6d4' },
            { id: 'lib', label: 'LIB', role: 'Coverage', action: '✅ Easy Pass', x: 30, y: 66, color: '#8b5cf6' },
            { id: 's', label: 'S', role: 'Setter', action: '👐 Set Right Pin!', x: 64, y: 56, color: '#a855f7' }
          ],
          ball: { x: 78, y: 20, visible: true, arc: true, height: 2.5, from: { x: 64, y: 56 } },
          annotations: [{ text: 'RECYCLE ➔ RESET ➔ KILL! 🏆', x: 64, y: 28 }]
        }
      ]
    }
  },

  {
    id: 'hit-fast-go-hut-shoot-pin',
    title: 'Fast-Tempo "Go / Hut" Pin Beat-the-Block Connection',
    category: 'hitting',
    categoryLabel: 'Attacking & Hitting',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 10,
    durationMinutes: 14,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Speeds up your outside offense from predictable high moonballs to crisp 2nd-tempo "Go / Hut" sets so your outside hitter swings against a solo block before the opposing middle arrives!',
    setup: 'Outside Hitter at Zone 4 (starting 12ft back, outside court sideline). Setter at Zone 2/3; Opposing Middle + Pin Blocker on Side B.',
    instructions: [
      'Timing cue: Instead of waiting for the setter to touch the ball, OH takes Step 1 AS THE PASS IS DROPPING toward the setter’s forehead!',
      'When the ball touches the setter’s hands, OH is already exploding into their Right-Left penultimate plant!',
      'Setter shoots a fast, lower-arc set (peaking only 4–5ft above net tape) out to the antenna.',
      'OH terminates through the wide-open cross-court seam before the opposing middle can close!'
    ],
    coachingKeys: [
      'If the pass is off-net (out of system), hitter yells "HIGH!" and delays timing automatically; only run "GO!" on in-system 2- and 3-passes.',
      'Stay outside the court on Step 1 so your hips stay wide open to see the fast incoming ball.',
      'Speed kills—cutting set flight from 1.4s to 0.85s leaves solo blocks all match long!'
    ],
    variations: [
      'Run matching fast-tempo "Red" back-sets to the Right Side.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Early First Step While Pass Drops',
          description: 'OH initiates approach BEFORE setter release to beat opposing middle.',
          duration: 2000,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '⚡ Whip "GO" Set', x: 64, y: 56, color: '#a855f7' },
            { id: 'oh', label: 'OH', role: 'Fast Pin', action: '🏃 Early Step 1!', x: 14, y: 66, color: '#f97316', path: [{ x: 14, y: 66 }, { x: 20, y: 54 }] },
            { id: 'b_pin', label: 'Pin B', role: 'Solo Block', x: 20, y: 46, action: '🧱 Solo!', color: '#06b6d4' },
            { id: 'b_mid', label: 'Mid B', role: 'Late Mid', x: 50, y: 46, action: '🏃 Late!', color: '#ef4444', path: [{ x: 50, y: 46 }, { x: 34, y: 46 }] }
          ],
          ball: { x: 20, y: 54, visible: true, arc: true, height: 1.9, from: { x: 64, y: 56 } },
          annotations: [{ text: '0.85s Fast Shoot Beats Middle!', x: 44, y: 64 }]
        },
        {
          name: 'Phase 2: Rip Through Open Seam Past Late Middle',
          description: 'OH crushes cross-court through huge gap before middle closes.',
          duration: 2300,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '👀 Cover', x: 64, y: 56, color: '#a855f7' },
            { id: 'oh', label: 'OH', role: 'Fast Pin', action: '💥 SEAM RIP!', x: 20, y: 54, color: '#f97316' },
            { id: 'b_pin', label: 'Pin B', role: 'Solo Block', x: 18, y: 46, action: '🧱 Line Only', color: '#06b6d4' },
            { id: 'b_mid', label: 'Mid B', role: 'Late Mid', x: 34, y: 46, action: '😮 Gap Open!', color: '#ef4444' }
          ],
          ball: { x: 68, y: 20, visible: true, arc: true, height: 1.8, from: { x: 20, y: 54 } },
          annotations: [{ text: 'FAST-TEMPO SEAM KILL! ⚡', x: 58, y: 26 }]
        }
      ]
    }
  },

  {
    id: 'hit-pass-to-attack-oh-isolation',
    title: '6-Rotation Outside Hitter "Pass-Flare-Terminate"',
    category: 'hitting',
    categoryLabel: 'Attacking & Hitting',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 12,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net', 'Sideline Flare Cone'],
    overview: 'The signature 6-rotation Outside Hitter drill! Trains front-row OHs dropped back into serve receive to nail a calm pass FIRST, flare wide around an outside cone, and still terminate the set!',
    setup: 'Place a cone 3 feet OUTSIDE the left sideline at the 12ft mark. OH starts in serve-receive cup (Zone 5/4); Setter at target; Live server across net.',
    instructions: [
      'Server hits live jump-float directly at the Outside Hitter.',
      'Job #1: OH holds balanced platform for a full half-second—NEVER bail out toward the sideline mid-pass!',
      'Job #2: Immediately after passing, OH flares left around the outside cone to establish a wide approach angle.',
      'Job #3: Setter sets Zone 4 (even if pass was a 2-ball!) and OH explodes in to terminate!'
    ],
    coachingKeys: [
      'Pass FIRST, hit SECOND—pulling your left shoulder out early shanks the pass into the stands.',
      'Flaring outside the sideline cone gives you full cross-court and line vision instead of running straight into the antenna.',
      'Track "Pass + Kill" combo percentage!'
    ],
    variations: [
      'Server serves short Zone 4 forcing OH to pass on one knee, pop up, and hit a fast 2nd-tempo adjustment!'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Calm Serve-Receive Pass First',
          description: 'OH absorbs live serve in Zone 5 and delivers high pass to setter.',
          duration: 2200,
          players: [
            { id: 'oh', label: 'OH', role: 'Pass & Hit', action: '🛡️ Pass First!', x: 26, y: 68, color: '#f97316', path: [{ x: 26, y: 68 }, { x: 10, y: 52 }] },
            { id: 'lib', label: 'LIB', role: 'Libero', action: '👀 Cover Seam', x: 54, y: 76, color: '#8b5cf6' },
            { id: 's', label: 'S', role: 'Setter', action: '👐 Track Pass', x: 65, y: 28, color: '#a855f7' }
          ],
          ball: { x: 65, y: 28, visible: true, arc: true, height: 3, from: { x: 26, y: 68 } },
          annotations: [{ text: '1. Pass Calmly ➔ 2. Flare Outside Cone!', x: 34, y: 80 }]
        },
        {
          name: 'Phase 2: Wide Sideline Flare Into Approach Kill',
          description: 'OH loops outside sideline cone and explodes into Zone 4 set.',
          duration: 2400,
          players: [
            { id: 'oh', label: 'OH', role: 'Pass & Hit', action: '💥 Approach & Kill!', x: 20, y: 28, color: '#f97316', path: [{ x: 10, y: 52 }, { x: 20, y: 28 }] },
            { id: 'lib', label: 'LIB', role: 'Libero', action: '🛡️ Coverage', x: 32, y: 52, color: '#8b5cf6' },
            { id: 's', label: 'S', role: 'Setter', action: '👐 High Pin Set', x: 65, y: 28, color: '#a855f7' }
          ],
          ball: { x: 76, y: 82, visible: true, arc: true, height: 2, from: { x: 20, y: 28 } },
          annotations: [{ text: 'PASS + KILL COMBO! ⭐', x: 58, y: 74 }]
        }
      ]
    }
  },

  {
    id: 'hit-high-seam-deep-zone6',
    title: 'High-Hands Deep Baseline Zone 6 Drive',
    category: 'hitting',
    categoryLabel: 'Attacking & Hitting',
    difficulty: 'Intermediate',
    intensity: 'Moderate',
    minPlayers: 4,
    maxPlayers: 12,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net', 'Mats Along Back 4ft of Baseline'],
    overview: 'Stops young hitters from trying to bounce balls straight down into the 10ft line (and hitting the net!)—teaching the highest-scoring shot in volleyball: high-contact deep drives to the back 4 feet of the court!',
    setup: 'Lay colorful mats or tape along the back 4 feet of the opponent baseline (Zones 5, 6, 1). Hitters attack from Zone 4 & Zone 2.',
    instructions: [
      'Contact the ball at peak reach aiming through the blocker’s fingertips toward the back 4ft carpet strip.',
      'Snap wrist at the top of your reach for heavy topspin that sails flat at 9ft height and drops just inside the 30ft endline.',
      'Scoring: +3 points for hitting the back-4ft baseline zone, +1 for mid-court, -2 for ANY net error!',
      'First hitter to 18 points wins.'
    ],
    coachingKeys: [
      '"Deep is cheap!"—hitting high and deep clears blocks, forces chest-high awkward digs, and eliminates net errors.',
      'Never pull your elbow down to hit steeper; reach higher and let topspin bring the ball down inside 30 feet.'
    ],
    variations: [
      'Add a 2-person block so hitters target the seam between the two blockers to reach deep Zone 6.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Peak Reach Aimed High Through Seam',
          description: 'Hitter elevates high at Zone 4 aiming flat toward deep baseline.',
          duration: 2100,
          players: [
            { id: 'h', label: 'OH', role: 'Hitter', action: '🚀 Max Reach', x: 22, y: 55, color: '#f97316' },
            { id: 's', label: 'S', role: 'Setter', action: '👐 Pin Set', x: 64, y: 56, color: '#a855f7' }
          ],
          ball: { x: 22, y: 53, visible: true, arc: true, height: 3, from: { x: 64, y: 56 } },
          annotations: [{ text: 'Back-4ft Baseline Target Strip 🎯', x: 50, y: 14 }]
        },
        {
          name: 'Phase 2: Heavy Topspin Drops Inside 30ft Stripe',
          description: 'Ball clears net cleanly and dives onto the deep Zone 6 mat!',
          duration: 2400,
          players: [
            { id: 'h', label: 'OH', role: 'Hitter', action: '💥 High-Deep Drive', x: 22, y: 55, color: '#f97316' },
            { id: 's', label: 'S', role: 'Setter', action: '✅ +3 Pts!', x: 64, y: 56, color: '#a855f7' }
          ],
          ball: { x: 54, y: 13, visible: true, arc: true, height: 2.2, from: { x: 22, y: 53 } },
          annotations: [{ text: 'Zero Net Errors—Deep Baseline Bomb! 💥', x: 54, y: 22 }]
        }
      ]
    }
  },

  {
    id: 'hit-tennis-ball-reach-catch',
    title: 'Guide-Hand Tracking & Peak-Jump Timing Progression',
    category: 'hitting',
    categoryLabel: 'Attacking & Hitting',
    difficulty: 'Beginner',
    intensity: 'Moderate',
    minPlayers: 2,
    maxPlayers: 14,
    durationMinutes: 10,
    equipment: ['Volleyballs (or Tennis Balls for Step 1)', 'Net'],
    overview: 'Fixes beginner hitters who jump too early (hitting on the way down) or overrun the ball (arching backward) by training non-hitting guide-hand tracking and peak-jump catches.',
    setup: 'Hitters line up at Zone 4 10ft line; Coach tosses consistent medium-high sets.',
    instructions: [
      'Round 1 (Catch at Peak): Approach and catch the set at your absolute highest reach with BOTH arms fully straight in front of your hitting shoulder—if elbows are bent, you overran it!',
      'Round 2 (Left-Hand Point + Right-Hand Tap): Point left guide hand at the ball like a radar dish, then tap ball lightly over net at peak jump.',
      'Round 3 (Full Snap): Combine the exact same patient timing with a full wrist-snap swing!'
    ],
    coachingKeys: [
      'Keep the ball 12 inches IN FRONT of your hitting shoulder ("See the ball AND the court in the same frame!").',
      'Wait for the ball to reach the top of its arc before taking your big penultimate step.',
      'Your non-hitting left arm pulls down to your ribs as your right arm whips through—generating core torque!'
    ],
    variations: [
      'Use tennis balls thrown over the net into opponent hoops for effortless beginner wrist-snap feel!'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Wait for Set Peak & Point Guide Hand',
          description: 'Beginner hitter stays behind ball pointing left guide arm high.',
          duration: 2200,
          players: [
            { id: 'h', label: 'Hitter', role: 'Learner', action: '☝️ Guide Hand Up', x: 20, y: 58, color: '#f97316', path: [{ x: 20, y: 58 }, { x: 22, y: 30 }] },
            { id: 'c', label: 'Coach', role: 'Toss', action: '🏐 Consistent Arc', x: 56, y: 28, color: '#64748b' }
          ],
          ball: { x: 22, y: 28, visible: true, arc: true, height: 3, from: { x: 56, y: 28 } },
          annotations: [{ text: 'Keep Ball IN FRONT of Shoulder!', x: 38, y: 44 }]
        },
        {
          name: 'Phase 2: Straight-Arm Peak Contact',
          description: 'Hitter contacts at full vertical extension and lands balanced.',
          duration: 2300,
          players: [
            { id: 'h', label: 'Hitter', role: 'Learner', action: '⭐ Peak Contact!', x: 22, y: 30, color: '#f97316' },
            { id: 'c', label: 'Coach', role: 'Toss', action: '👏 Great Timing!', x: 56, y: 28, color: '#64748b' }
          ],
          ball: { x: 68, y: 78, visible: true, arc: true, height: 2, from: { x: 22, y: 30 } },
          annotations: [{ text: 'Full Extension—Zero Overrunning! ✅', x: 54, y: 68 }]
        }
      ]
    }
  },

  {
    id: 'hit-three-spot-gauntlet',
    title: '3-Ball Attacker Gauntlet: In-System, Tight Wipe, OOS Bomb',
    category: 'hitting',
    categoryLabel: 'Attacking & Hitting',
    difficulty: 'Advanced',
    intensity: 'Maximum',
    minPlayers: 3,
    maxPlayers: 10,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net', 'Setter + Coach'],
    overview: 'Ultimate attacker versatility & conditioning test: one hitter attacks 3 completely different sets in 12 seconds—(1) Fast In-System Pin, (2) Tight Net Tool/Tip, and (3) Deep Out-of-System High Ball!',
    setup: 'Hitter starts at Zone 4. Setter at net has Ball 1 & Ball 2; Coach at 15ft line has Ball 3.',
    instructions: [
      'Ball 1 (In-System Rip): Setter sets clean pin ball—hitter rips full-power cross or line, lands, and opens hips to transition!',
      'Ball 2 (Tight Trap): Immediately, Setter tosses a tight ball 6 inches off the tape—hitter adjusts approach and wipes off block hands or Cobra-tips deep!',
      'Ball 3 (Out-of-System Moonball): Hitter sprints back behind the 10ft line as Coach lofts a high OOS ball from mid-court—hitter reloads and hammers deep corner topspin!',
      'Score out of 3 kills—3/3 earns "Terminator" honors!'
    ],
    coachingKeys: [
      'Every set demands a different tool from your toolbox: Power on good sets, Smart Craft on tight sets, Heavy Deep Topspin on OOS sets!',
      'Explosive transition footwork between Ball 2 and Ball 3 separates varsity starters.'
    ],
    variations: [
      'Run the same 3-ball gauntlet on the Right Side (Zone 2) and Middle (Quick ➔ Joust ➔ Slide).'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Ball 1 — In-System Power Swing',
          description: 'Hitter crushes clean in-system set at Zone 4.',
          duration: 2000,
          players: [
            { id: 'h', label: 'OH', role: 'Gauntlet', action: '💥 1: Power Rip', x: 20, y: 28, color: '#f97316', path: [{ x: 20, y: 28 }, { x: 22, y: 19 }] },
            { id: 's', label: 'S', role: 'Setter', action: '🏐 Ready Tight', x: 60, y: 24, color: '#a855f7' },
            { id: 'c', label: 'Coach', role: 'OOS Toss', action: '🏐 Ready OOS', x: 50, y: 64, color: '#64748b' }
          ],
          ball: { x: 20, y: 28, visible: true, arc: false, height: 2.8 },
          annotations: [{ text: '1/3: In-System Power Kill ⚡', x: 34, y: 36 }]
        },
        {
          name: 'Phase 2: Ball 2 — Tight Net Wipe / Tip',
          description: 'Hitter adjusts immediately to tight net ball and tools high.',
          duration: 2100,
          players: [
            { id: 'h', label: 'OH', role: 'Gauntlet', action: '🖐️ 2: Tight Wipe', x: 22, y: 19, color: '#f97316', path: [{ x: 22, y: 19 }, { x: 16, y: 62 }] },
            { id: 's', label: 'S', role: 'Setter', action: '🏐 Tight Feed', x: 60, y: 24, color: '#a855f7' },
            { id: 'c', label: 'Coach', role: 'OOS Toss', action: '🚀 Launch OOS!', x: 50, y: 64, color: '#64748b' }
          ],
          ball: { x: 22, y: 18, visible: true, arc: true, height: 2.4, from: { x: 60, y: 24 } },
          annotations: [{ text: '2/3: Smart Tight-Net Craft 🧠', x: 40, y: 22 }]
        },
        {
          name: 'Phase 3: Ball 3 — Retreat & Crush OOS High Ball',
          description: 'Hitter transitions behind 10ft line and hammers high OOS ball deep!',
          duration: 2400,
          players: [
            { id: 'h', label: 'OH', role: 'Gauntlet', action: '🚀 3: OOS Bomb!', x: 22, y: 42, color: '#f97316' },
            { id: 's', label: 'S', role: 'Setter', action: '👏 3/3!', x: 60, y: 24, color: '#a855f7' },
            { id: 'c', label: 'Coach', role: 'OOS Toss', action: '🎯 Deep Corner!', x: 50, y: 64, color: '#64748b' }
          ],
          ball: { x: 78, y: 86, visible: true, arc: true, height: 2.2, from: { x: 22, y: 42 } },
          annotations: [{ text: '3/3 TERMINATOR COMPLETE! 🏆', x: 56, y: 78 }]
        }
      ]
    }
  }
];
