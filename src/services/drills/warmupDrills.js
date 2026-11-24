/**
 * Category 1: Warm-Up & Footwork Drills (17 Unique Drills: 6 Existing + 11 Brand-New)
 */

export const WARMUP_DRILLS = [
  {
    id: 'warmup-3step-approach',
    title: '3-Step & 4-Step Hitter Approach Acceleration',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Beginner',
    intensity: 'Moderate',
    minPlayers: 2,
    maxPlayers: 12,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Cones / Marker Lines', 'Net'],
    overview: 'Dynamic footwork drill focusing on penultimate step explosion, directional plant, and vertical jump biomechanics for outside and opposite hitters.',
    setup: 'Hitters line up at the 10ft line in Zone 4 (Left Front) and Zone 2 (Right Front). Cones mark the starting spot, penultimate step, and jump plant spot.',
    instructions: [
      'Right-handed hitters start with right foot forward at the 10ft line.',
      'Step 1 (Directional / Timing step): Smooth Left step toward the anticipated set point.',
      'Step 2 (Penultimate step): Long, explosive Right step driving arms back behind the torso.',
      'Step 3 (Block step): Quick Left heel-to-toe brake step turning feet 45° to the net to convert forward momentum into vertical height.',
      'Explosive double-arm swing lift to high-contact spike position, landing balanced on two feet.'
    ],
    coachingKeys: [
      'Explode on the last two steps (Slow to Fast rhythm: Step... Quick-Quick!).',
      'Drive both arms back at least parallel to the floor before swinging up.',
      'Land softly on two feet with knees bent to protect joints.'
    ],
    variations: [
      'Add a soft tossed ball from a coach for high-reach catch at peak jump.',
      'Transition footwork: Start at the net, block jump, transition off to 10ft line, then execute approach.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Starting Stance at 10ft Line',
          description: 'Hitter loaded in athletic stance behind the attack line.',
          duration: 2200,
          players: [
            { id: 'h1', label: 'OH', role: 'Hitter', action: '🏃 Ready Stance', x: 20, y: 70, color: '#f97316', path: [{ x: 20, y: 70 }, { x: 25, y: 35 }] },
            { id: 'c1', label: 'Coach', role: 'Toss', action: '🏐 High Toss', x: 50, y: 30, color: '#64748b' }
          ],
          ball: { x: 50, y: 30, visible: true, arc: false, height: 1 },
          annotations: [{ text: '10ft Attack Line Starting Spot', x: 28, y: 76 }]
        },
        {
          name: 'Phase 2: Penultimate & Plant Step',
          description: 'Hitter accelerates into explosive Right-Left plant at the attack zone.',
          duration: 2400,
          players: [
            { id: 'h1', label: 'OH', role: 'Hitter', action: '💥 Explosive Plant', x: 25, y: 35, color: '#f97316', path: [{ x: 25, y: 35 }, { x: 25, y: 28 }] },
            { id: 'c1', label: 'Coach', role: 'Toss', action: '👀 Tracking', x: 50, y: 30, color: '#64748b' }
          ],
          ball: { x: 25, y: 28, visible: true, arc: true, height: 3, from: { x: 50, y: 30 } },
          annotations: [{ text: 'Drive Arms Back! 🚀', x: 28, y: 42 }]
        },
        {
          name: 'Phase 3: Peak Contact & Soft Landing',
          description: 'Contact ball at maximum vertical reach and land balanced on two feet.',
          duration: 2500,
          players: [
            { id: 'h1', label: 'OH', role: 'Hitter', action: '🏐 Spike Contact', x: 25, y: 28, color: '#f97316' },
            { id: 'c1', label: 'Coach', role: 'Toss', action: '✅ Complete', x: 50, y: 30, color: '#64748b' }
          ],
          ball: { x: 75, y: 85, visible: true, arc: true, height: 2, from: { x: 25, y: 28 } },
          annotations: [{ text: 'Deep Cross-Court Hit 💥', x: 72, y: 80 }]
        }
      ]
    }
  },

  {
    id: 'warmup-butterfly-pepper',
    title: 'Continuous 3-Person Butterfly Pepper',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 6,
    maxPlayers: 12,
    durationMinutes: 12,
    equipment: ['4-6 Volleyballs', 'Net'],
    overview: 'High-repetition control drill emphasizing over-the-net ball control, tracking off-speed balls, and immediate follow-through rotation across the net.',
    setup: '3 players on Side A (Zone 5, Zone 3, Zone 4) and 3 players on Side B (Zone 5, Zone 3, Zone 4).',
    instructions: [
      'Player A1 in Zone 5 passes high over the net to Player B1 in Zone 5.',
      'Player B1 passes to Setter B2 in Zone 3.',
      'Setter B2 sets high ball to Player B3 in Zone 4, who hits a controlled downball over to Side A.',
      'Immediately after contacting the ball, each player follows their ball and transitions under the net to the opposite side.',
      'Continue rally continuously aiming for 20+ unbroken contacts.'
    ],
    coachingKeys: [
      'Call "MINE" loudly on every pass and set.',
      'Controlled wrist snap on downballs—keep the ball high and playable for the defender.',
      'Hustle under the net safely along the sideline poles.'
    ],
    variations: [
      'Add a rule: First 10 balls must be roll shots, next 10 must be tip recoveries.',
      'Speed round: 60-second timer to see which pair achieves the highest rally count.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Controlled Pass Across Net',
          description: 'Side A passes to Side B Passer in Zone 5.',
          duration: 2500,
          players: [
            { id: 'a1', label: 'A1', role: 'Passer', action: '🏐 High Pass', x: 25, y: 75, color: '#3b82f6', path: [{ x: 25, y: 75 }, { x: 50, y: 55 }] },
            { id: 'a2', label: 'A2', role: 'Setter', action: '👀 Ready', x: 50, y: 55, color: '#a855f7' },
            { id: 'b1', label: 'B1', role: 'Passer', action: '🛡️ Dig/Pass', x: 25, y: 25, color: '#10b981' },
            { id: 'b2', label: 'B2', role: 'Setter', action: '🏐 Setting', x: 50, y: 40, color: '#f59e0b' }
          ],
          ball: { x: 25, y: 25, visible: true, arc: true, height: 3, from: { x: 25, y: 75 } },
          annotations: [{ text: 'High Float Pass Over Net', x: 30, y: 50 }]
        },
        {
          name: 'Phase 2: Set to Antenna',
          description: 'Side B Setter sets high ball to Zone 4 hitter.',
          duration: 2500,
          players: [
            { id: 'a1', label: 'A1', role: 'Transition', action: '🏃 Rotating', x: 45, y: 60, color: '#3b82f6' },
            { id: 'a2', label: 'A2', role: 'Setter', action: '👀 Ready', x: 50, y: 55, color: '#a855f7' },
            { id: 'b1', label: 'B1', role: 'Passer', action: '🏃 Follow Ball', x: 25, y: 25, color: '#10b981' },
            { id: 'b2', label: 'B2', role: 'Setter', action: '🏐 High Set', x: 50, y: 38, color: '#f59e0b' }
          ],
          ball: { x: 20, y: 42, visible: true, arc: true, height: 2.5, from: { x: 50, y: 38 } },
          annotations: [{ text: 'High Set to Zone 4', x: 35, y: 38 }]
        },
        {
          name: 'Phase 3: Downball Return & Cross-Over',
          description: 'Hitter hits controlled downball back to Side A and sprints under net.',
          duration: 2500,
          players: [
            { id: 'a1', label: 'A1', role: 'Passer', action: '🛡️ Ready Dig', x: 30, y: 75, color: '#3b82f6' },
            { id: 'a2', label: 'A2', role: 'Setter', action: '👀 Setting', x: 50, y: 55, color: '#a855f7' },
            { id: 'b1', label: 'B1', role: 'Passer', action: '🏃 Under Net', x: 15, y: 50, color: '#10b981' },
            { id: 'b2', label: 'B2', role: 'Setter', action: '👀 Follow Ball', x: 50, y: 38, color: '#f59e0b' }
          ],
          ball: { x: 30, y: 75, visible: true, arc: true, height: 2.8, from: { x: 20, y: 40 } },
          annotations: [{ text: 'Continuous Cycle Across Net 🔄', x: 32, y: 60 }]
        }
      ]
    }
  },

  {
    id: 'warmup-figure-8-peppering',
    title: 'Figure-8 Speed Pepper & Lateral Movement',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 3,
    maxPlayers: 9,
    durationMinutes: 10,
    equipment: ['Volleyballs'],
    overview: 'High-speed pepper variation where two passers continuously weave in a Figure-8 pattern behind each other after every touch, keeping the rally alive with 1 setter.',
    setup: 'Setter stands at 10ft line facing two passers in back row. Passers start 10 feet apart.',
    instructions: [
      'Setter tosses to Passer 1 (Left). Passer 1 passes to Setter.',
      'Immediately after passing, Passer 1 sprints in a figure-8 loop behind Passer 2 (Right).',
      'Setter sets to Passer 2, who downballs back to Setter and runs the loop behind Passer 1.',
      'Maintain continuous rapid rally for 30 consecutive touches.'
    ],
    coachingKeys: [
      'Sprint through the crossover loop—do not jog.',
      'Square hips to setter before contacting the ball.',
      'Keep your platform out and ready before feet stop moving.'
    ],
    variations: [
      'Left-hand only setter contacts to increase touch difficulty.',
      'Add sprawl / dive before running the figure-8 loop.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Pass & Crossover Loop',
          description: 'Passer 1 passes and sprints behind Passer 2.',
          duration: 2400,
          players: [
            { id: 'p1', label: 'P1', role: 'Passer', action: '🏃 Weave Behind', x: 30, y: 75, color: '#3b82f6', path: [{ x: 30, y: 75 }, { x: 70, y: 80 }] },
            { id: 'p2', label: 'P2', role: 'Passer', action: '🛡️ Moving Left', x: 70, y: 75, color: '#10b981', path: [{ x: 70, y: 75 }, { x: 30, y: 75 }] },
            { id: 's', label: 'Setter', role: 'Setter', action: '🏐 Soft Set', x: 50, y: 35, color: '#a855f7' }
          ],
          ball: { x: 50, y: 35, visible: true, arc: true, height: 2, from: { x: 30, y: 75 } },
          annotations: [{ text: 'Figure-8 Weave Path ♾️', x: 50, y: 82 }]
        },
        {
          name: 'Phase 2: Next Touch & Continuous Cycle',
          description: 'Passer 2 takes the next ball while Passer 1 fills the vacated spot.',
          duration: 2400,
          players: [
            { id: 'p1', label: 'P1', role: 'Passer', action: '🛡️ Set to Dig', x: 70, y: 75, color: '#3b82f6' },
            { id: 'p2', label: 'P2', role: 'Passer', action: '🏃 Loop Back', x: 30, y: 75, color: '#10b981' },
            { id: 's', label: 'Setter', role: 'Setter', action: '🏐 Return Ball', x: 50, y: 35, color: '#a855f7' }
          ],
          ball: { x: 30, y: 75, visible: true, arc: true, height: 2, from: { x: 50, y: 35 } },
          annotations: [{ text: 'Fast Footwork Transition', x: 32, y: 68 }]
        }
      ]
    }
  },

  {
    id: 'warmup-shuttle-dive-recover',
    title: 'Floor Defense Shuttle: Pancake, Sprawl & Rapid Recovery',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Advanced',
    intensity: 'Maximum',
    minPlayers: 2,
    maxPlayers: 8,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Knee Pads'],
    overview: 'Emergency floor recovery conditioning drill training defenders to sprawl, slide, pancake dying balls, and pop up to athletic stance in under 1 second.',
    setup: 'Defenders start at baseline. Coach stands at 10ft line with ball cart.',
    instructions: [
      'Defender sprints forward from baseline toward 10ft line.',
      'Coach drops short ball 3 feet in front of defender.',
      'Defender executes full extension sprawl or pancake slide with flat hand under ball.',
      'Defender pops up immediately, backpedals 3 steps, and dives laterally to right for 2nd ball.',
      'Complete 4 rapid floor touches per turn.'
    ],
    coachingKeys: [
      'Slide on chest and hips—do not crash on knees.',
      'Hand must be completely flat on the floor for pancakes.',
      'Drive elbows forward to pop up instantly.'
    ],
    variations: [
      'Timed 30-second endurance burner.',
      'Add live setter who sets the popped pancake ball to a transition hitter.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Sprint to Short Ball',
          description: 'Defender accelerates from baseline toward campfire zone.',
          duration: 2000,
          players: [
            { id: 'def', label: 'LIB', role: 'Defender', action: '🏃 Sprinting', x: 50, y: 85, color: '#10b981', path: [{ x: 50, y: 85 }, { x: 50, y: 45 }] },
            { id: 'c', label: 'Coach', role: 'Toss', action: '🏐 Short Drop', x: 50, y: 25, color: '#64748b' }
          ],
          ball: { x: 50, y: 45, visible: true, arc: false, height: 0.5 },
          annotations: [{ text: 'Emergency Short Ball!', x: 50, y: 40 }]
        },
        {
          name: 'Phase 2: Full Extension Pancake',
          description: 'Defender executes flat-hand pancake slide to save ball.',
          duration: 2200,
          players: [
            { id: 'def', label: 'LIB', role: 'Defender', action: '🥞 Pancake Slide', x: 50, y: 45, color: '#10b981' },
            { id: 'c', label: 'Coach', role: 'Toss', action: '👀 Watching', x: 50, y: 25, color: '#64748b' }
          ],
          ball: { x: 50, y: 35, visible: true, arc: true, height: 2, from: { x: 50, y: 45 } },
          annotations: [{ text: 'PANCAKE SAVE! 🥞', x: 50, y: 52 }]
        }
      ]
    }
  },

  {
    id: 'warmup-pass-to-self-shuffle',
    title: 'Pass-to-Self & Lateral Line Shuffles',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Beginner',
    intensity: 'Low',
    minPlayers: 1,
    maxPlayers: 12,
    durationMinutes: 8,
    equipment: ['1 Volleyball per player'],
    overview: 'Essential beginner ball control drill teaching players to maintain soft, consistent forearm passes above forehead height while shuffling laterally along court lines.',
    setup: 'Players space out along the 10ft attack line or endline with one volleyball each.',
    instructions: [
      'Player tosses ball up gently to initiate continuous forearm passing to self.',
      'Maintain each pass at consistent height (3-4 feet above head).',
      'Shuffle laterally from sideline to sideline without crossing feet, keeping platform locked and level.',
      'Goal: 20 continuous self-passes while completing 2 full sideline-to-sideline trips.'
    ],
    coachingKeys: [
      'Thumbs pressed together side-by-side, wrists pointed downward toward floor.',
      'Absorb and lift with legs rather than swinging arms wildly from shoulders.',
      'Keep eyes locked on ball contact point on the flat forearm sweet-spot.'
    ],
    variations: [
      'Alternate 1 forearm pass, 1 overhead set to self.',
      'Kneel on floor and pass to self from knees to isolate upper body mechanics.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Self-Pass & Lateral Shuffle',
          description: 'Player passes ball up to self and shuffles laterally along the line.',
          duration: 2200,
          players: [
            { id: 'p1', label: 'P1', role: 'Player', action: '🏐 Soft Self-Pass', x: 25, y: 65, color: '#3b82f6', path: [{ x: 25, y: 65 }, { x: 55, y: 65 }] }
          ],
          ball: { x: 25, y: 52, visible: true, arc: true, height: 2, from: { x: 25, y: 65 } },
          annotations: [{ text: 'Lateral Shuffle Across Court ↔️', x: 40, y: 74 }]
        },
        {
          name: 'Phase 2: Continued Rhythm Along Line',
          description: 'Player maintains level platform and catches rhythm at mid-court.',
          duration: 2200,
          players: [
            { id: 'p1', label: 'P1', role: 'Player', action: '🛡️ Platform Locked', x: 55, y: 65, color: '#3b82f6', path: [{ x: 55, y: 65 }, { x: 80, y: 65 }] }
          ],
          ball: { x: 55, y: 52, visible: true, arc: true, height: 2, from: { x: 55, y: 65 } },
          annotations: [{ text: '20 Touches Target! 🎯', x: 65, y: 58 }]
        }
      ]
    }
  },

  {
    id: 'warmup-partner-triangle-pepper',
    title: 'Stationary 3-Player Triangle Pepper',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Beginner',
    intensity: 'Moderate',
    minPlayers: 3,
    maxPlayers: 12,
    durationMinutes: 10,
    equipment: ['1 Volleyball per trio'],
    overview: 'Foundational beginner/intermediate group drill reinforcing the standard 3-touch sequence (Pass ➔ Set ➔ Downball) in a controlled triangle format.',
    setup: '3 players form an equilateral triangle 12 feet apart (Passer, Setter, Hitter).',
    instructions: [
      'Player 1 passes to Player 2 (Setter).',
      'Player 2 sets high, controlled ball to Player 3 (Hitter).',
      'Player 3 executes a standing overhand downball with wrist snap to Player 1.',
      'Player 1 digs the ball back to Player 2, and the cycle continues.',
      'Rotate roles after 15 successful unbroken cycles.'
    ],
    coachingKeys: [
      'Call "MINE" clearly on every single touch.',
      'Downball hitter must aim directly at partner chest for easy reception.',
      'Setter establishes balanced base facing hitter before releasing set.'
    ],
    variations: [
      'Add a rule: Every player must touch the floor with one hand after hitting.',
      'Reverse rotation direction (Passer ➔ Setter ➔ Downball counter-clockwise).'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Pass to Setter in Triangle',
          description: 'Passer delivers ball to Setter at triangle apex.',
          duration: 2200,
          players: [
            { id: 'p1', label: 'P1', role: 'Passer', action: '🏐 Clean Pass', x: 30, y: 75, color: '#3b82f6' },
            { id: 'p2', label: 'P2', role: 'Setter', action: '👀 Hands Ready', x: 50, y: 40, color: '#a855f7' },
            { id: 'p3', label: 'P3', role: 'Hitter', action: '👀 Ready', x: 70, y: 75, color: '#f97316' }
          ],
          ball: { x: 50, y: 40, visible: true, arc: true, height: 2.2, from: { x: 30, y: 75 } },
          annotations: [{ text: 'Pass to Apex', x: 40, y: 55 }]
        },
        {
          name: 'Phase 2: Set to Hitter',
          description: 'Setter delivers high arching ball to Hitter.',
          duration: 2200,
          players: [
            { id: 'p1', label: 'P1', role: 'Passer', action: '🛡️ Base Defense', x: 30, y: 75, color: '#3b82f6' },
            { id: 'p2', label: 'P2', role: 'Setter', action: '🏐 High Set', x: 50, y: 40, color: '#a855f7' },
            { id: 'p3', label: 'P3', role: 'Hitter', action: '💥 Arm Loaded', x: 70, y: 75, color: '#f97316' }
          ],
          ball: { x: 70, y: 75, visible: true, arc: true, height: 2.5, from: { x: 50, y: 40 } },
          annotations: [{ text: 'High Set to Hitter', x: 60, y: 55 }]
        },
        {
          name: 'Phase 3: Controlled Downball',
          description: 'Hitter snaps wrist and hits controlled ball back to Passer.',
          duration: 2200,
          players: [
            { id: 'p1', label: 'P1', role: 'Passer', action: '🛡️ Ready Dig', x: 30, y: 75, color: '#3b82f6' },
            { id: 'p2', label: 'P2', role: 'Setter', action: '👀 Follow Ball', x: 50, y: 40, color: '#a855f7' },
            { id: 'p3', label: 'P3', role: 'Hitter', action: '💥 Downball Snap', x: 70, y: 75, color: '#f97316' }
          ],
          ball: { x: 30, y: 75, visible: true, arc: true, height: 1.8, from: { x: 70, y: 75 } },
          annotations: [{ text: 'Controlled Downball 🔄', x: 50, y: 82 }]
        }
      ]
    }
  },

  // =========================================================================
  // 11 BRAND-NEW WARM-UP & FOOTWORK DRILLS
  // =========================================================================
  {
    id: 'warmup-dynamic-court-lines',
    title: 'Dynamic Court-Line Mobility & Block-Jump Progression',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Beginner',
    intensity: 'Moderate',
    minPlayers: 4,
    maxPlayers: 18,
    durationMinutes: 8,
    equipment: ['Court Lines', 'Net'],
    overview: 'Structured full-team pre-practice dynamic warm-up activating hips, ankles, thoracic spine, and vertical jump mechanics from baseline to the net.',
    setup: 'Divide team into 3 or 4 parallel lines behind the baseline facing the net.',
    instructions: [
      'Wave 1 (Baseline to 10ft Line): Walking forward lunges with overhead thoracic twist, then accelerate jog to net and backpedal smoothly.',
      'Wave 2: Low defensive lateral slides facing left to 10ft line, pivot hips at 10ft line, slide facing right to net.',
      'Wave 3: Carioca hip-openers with high trail knee drive all the way to the net.',
      'Wave 4: Explosive 2-step block jump at the 10ft line, sprint to net for a second two-foot vertical jump without touching net, jog wide outside sidelines back to baseline.'
    ],
    coachingKeys: [
      'Keep hips low and chest proud during defensive slides—never click heels together.',
      'Stick every two-foot landing quietly like a ninja before jogging back outside the court.',
      'Maintain crisp spacing between waves so nobody crowds the net.'
    ],
    variations: [
      'Add a volleyball held overhead during walking lunges to engage core and shoulder stabilizers.',
      'Reaction whistle: When coach blows whistle mid-court, players drop into a 2-second defensive freeze.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Baseline Waves Launch',
          description: 'Three synchronized lines perform dynamic lunges and slides from endline.',
          duration: 2200,
          players: [
            { id: 'w1', label: 'L1', role: 'Line 1', action: '🏃 Dynamic Lunge', x: 25, y: 86, color: '#ef4444', path: [{ x: 25, y: 86 }, { x: 25, y: 45 }] },
            { id: 'w2', label: 'L2', role: 'Line 2', action: '🏃 Dynamic Lunge', x: 50, y: 86, color: '#f97316', path: [{ x: 50, y: 86 }, { x: 50, y: 45 }] },
            { id: 'w3', label: 'L3', role: 'Line 3', action: '🏃 Dynamic Lunge', x: 75, y: 86, color: '#3b82f6', path: [{ x: 75, y: 86 }, { x: 75, y: 45 }] }
          ],
          ball: { x: 50, y: 86, visible: false },
          annotations: [{ text: 'Synchronized Team Mobility Waves', x: 50, y: 74 }]
        },
        {
          name: 'Phase 2: 10ft Line Pivot & Acceleration',
          description: 'Players hit the 10ft attack line, pivot hips, and accelerate toward net.',
          duration: 2200,
          players: [
            { id: 'w1', label: 'L1', role: 'Line 1', action: '⚡ Hip Pivot', x: 25, y: 45, color: '#ef4444', path: [{ x: 25, y: 45 }, { x: 25, y: 22 }] },
            { id: 'w2', label: 'L2', role: 'Line 2', action: '⚡ Hip Pivot', x: 50, y: 45, color: '#f97316', path: [{ x: 50, y: 45 }, { x: 50, y: 22 }] },
            { id: 'w3', label: 'L3', role: 'Line 3', action: '⚡ Hip Pivot', x: 75, y: 45, color: '#3b82f6', path: [{ x: 75, y: 45 }, { x: 75, y: 22 }] }
          ],
          ball: { x: 50, y: 45, visible: false },
          annotations: [{ text: 'Pivot & Accelerate at 10ft Line', x: 50, y: 54 }]
        },
        {
          name: 'Phase 3: Net Block Jump & Sideline Return',
          description: 'Players execute balanced vertical jump at net and jog back outside sidelines.',
          duration: 2400,
          players: [
            { id: 'w1', label: 'L1', role: 'Line 1', action: '🧱 Soft Land', x: 25, y: 22, color: '#ef4444', path: [{ x: 25, y: 22 }, { x: 12, y: 80 }] },
            { id: 'w2', label: 'L2', role: 'Line 2', action: '🧱 Block Jump', x: 50, y: 22, color: '#f97316' },
            { id: 'w3', label: 'L3', role: 'Line 3', action: '🧱 Soft Land', x: 75, y: 22, color: '#3b82f6', path: [{ x: 75, y: 22 }, { x: 88, y: 80 }] }
          ],
          ball: { x: 50, y: 22, visible: false },
          annotations: [{ text: 'Balanced 2-Foot Landing & Return', x: 50, y: 32 }]
        }
      ]
    }
  },

  {
    id: 'warmup-four-corners-over-net',
    title: '4-Corners Diagonal Over-the-Net Pass & Sprint',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Beginner',
    intensity: 'High',
    minPlayers: 8,
    maxPlayers: 16,
    durationMinutes: 10,
    equipment: ['2 Volleyballs', 'Net', '4 Corner Cones'],
    overview: 'High-energy full-court warm-up teaching players to angle their platform cross-court over the net while immediately sprinting to rotate lines.',
    setup: 'Place equal lines in the 4 deep corners: Zone 1 & Zone 5 on Side A, and Zone 1 & Zone 5 on Side B.',
    instructions: [
      'Start a volleyball in Zone 1 on Side A. Player passes high diagonally over the net to Zone 1 on Side B.',
      'After passing, the player sprints along their sideline, ducks safely outside the net pole, and joins the back of the line they passed to (or rotates clockwise on own side).',
      'Receiving player in Zone 1 (Side B) passes straight across or diagonally to keep the 4-corner pattern flowing.',
      'Once rhythm is clean, introduce a second ball on the opposite diagonal for dual-ball chaos!',
      'Goal: 40 total over-the-net passes without a ball hitting the floor.'
    ],
    coachingKeys: [
      'Stop your feet and face your shoulders toward the diagonal corner BEFORE contacting the ball.',
      'Give a high, friendly rainbow trajectory (at least 6 feet above the net) so corners have time to get under it.',
      'Keep eyes up when running lines to avoid colliding with the second ball.'
    ],
    variations: [
      'Overhead set only across the diagonal.',
      'Pass to self once, turn hips, then set cross-court over the net.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Diagonal Corner Pass Over Net',
          description: 'Corner A1 angles platform and sends high diagonal ball across net.',
          duration: 2400,
          players: [
            { id: 'c1', label: 'A-Z1', role: 'Corner 1', action: '🏐 Diagonal Pass', x: 78, y: 82, color: '#3b82f6', path: [{ x: 78, y: 82 }, { x: 22, y: 82 }] },
            { id: 'c2', label: 'A-Z5', role: 'Corner 2', action: '👀 Ready', x: 22, y: 82, color: '#10b981' },
            { id: 'c3', label: 'B-Z1', role: 'Corner 3', action: '🛡️ Track Ball', x: 22, y: 18, color: '#f97316' },
            { id: 'c4', label: 'B-Z5', role: 'Corner 4', action: '👀 Ready', x: 78, y: 18, color: '#a855f7' }
          ],
          ball: { x: 22, y: 18, visible: true, arc: true, height: 3.4, from: { x: 78, y: 82 } },
          annotations: [{ text: 'Long Diagonal Rainbow Over Net', x: 50, y: 50 }]
        },
        {
          name: 'Phase 2: Cross-Court Return & Line Sprint',
          description: 'Side B corner returns ball to opposite corner while passers rotate.',
          duration: 2400,
          players: [
            { id: 'c1', label: 'A-Z1', role: 'Rotating', action: '🏃 Sprint Baseline', x: 30, y: 84, color: '#3b82f6' },
            { id: 'c2', label: 'A-Z5', role: 'Corner 2', action: '🛡️ Ready Receive', x: 22, y: 82, color: '#10b981' },
            { id: 'c3', label: 'B-Z1', role: 'Corner 3', action: '🏐 High Return', x: 22, y: 18, color: '#f97316', path: [{ x: 22, y: 18 }, { x: 78, y: 18 }] },
            { id: 'c4', label: 'B-Z5', role: 'Corner 4', action: '👀 Ready', x: 78, y: 18, color: '#a855f7' }
          ],
          ball: { x: 22, y: 82, visible: true, arc: true, height: 3.2, from: { x: 22, y: 18 } },
          annotations: [{ text: 'Pass & Immediately Sprint Corner! 🏃', x: 50, y: 72 }]
        }
      ]
    }
  },

  {
    id: 'warmup-mirror-shadow-agility',
    title: 'Partner Net-Line Mirror Shadow Footwork',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Beginner',
    intensity: 'High',
    minPlayers: 2,
    maxPlayers: 16,
    durationMinutes: 8,
    equipment: ['Net'],
    overview: 'Reactive partner agility warm-up across the net training instant visual reaction, lateral first-step quickness, and synchronized block jumps.',
    setup: 'Partners stand on opposite sides of the net in Zone 3 facing each other, hands up at shoulder height.',
    instructions: [
      'Designate Player A as the Leader and Player B as the Mirror for a 20-second burst.',
      'Leader uses shuffle steps, 3-step crossovers, fake jukes, and vertical block jumps anywhere between the two antennas.',
      'Mirror must react instantaneously, staying nose-to-nose across the net and matching every block jump hand-to-hand above the tape (no net contact!).',
      'Rest 20 seconds, then swap Leader and Mirror roles for 3 rounds each.'
    ],
    coachingKeys: [
      'Watch your partner’s hips and core—not their head fakes.',
      'Keep hands loaded at chest/chin height while moving laterally; never drop arms to your sides.',
      'Stay 12 inches off the net so vertical jumps never brush the net mesh.'
    ],
    variations: [
      'Back-Row Mirror: Move both players to the 10ft lines and add floor touches / sprawls.',
      'Coach holds a volleyball behind Leader and flashes it up randomly for a surprise joust jump.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Lateral Shuffle & Juke Read',
          description: 'Leader cuts toward Zone 4 antenna; Mirror matches step-for-step.',
          duration: 2100,
          players: [
            { id: 'l1', label: 'Lead', role: 'Leader', action: '⚡ Fast Cut Left', x: 50, y: 55, color: '#f97316', path: [{ x: 50, y: 55 }, { x: 24, y: 55 }] },
            { id: 'm1', label: 'Mirror', role: 'Mirror', action: '👀 Shadow Step', x: 50, y: 45, color: '#06b6d4', path: [{ x: 50, y: 45 }, { x: 24, y: 45 }] }
          ],
          ball: { x: 50, y: 50, visible: false },
          annotations: [{ text: 'Stay Nose-to-Nose Across Net!', x: 50, y: 34 }]
        },
        {
          name: 'Phase 2: Synchronized High-Ten Block Jump',
          description: 'Both players plant at antenna and jump together above net tape.',
          duration: 2200,
          players: [
            { id: 'l1', label: 'Lead', role: 'Leader', action: '🙌 Block Jump', x: 24, y: 54, color: '#f97316', path: [{ x: 24, y: 54 }, { x: 74, y: 54 }] },
            { id: 'm1', label: 'Mirror', role: 'Mirror', action: '🙌 Mirror Jump', x: 24, y: 46, color: '#06b6d4', path: [{ x: 24, y: 46 }, { x: 74, y: 46 }] }
          ],
          ball: { x: 24, y: 50, visible: false },
          annotations: [{ text: 'Match Jump at Left Pin! 🙌', x: 32, y: 64 }]
        },
        {
          name: 'Phase 3: Pin-to-Pin Crossover Sprint',
          description: 'Leader reverses across entire net to Right Pin with Mirror chasing.',
          duration: 2300,
          players: [
            { id: 'l1', label: 'Lead', role: 'Leader', action: '🏃 Crossover Right', x: 74, y: 54, color: '#f97316' },
            { id: 'm1', label: 'Mirror', role: 'Mirror', action: '⚡ Closing Fast', x: 74, y: 46, color: '#06b6d4' }
          ],
          ball: { x: 74, y: 50, visible: false },
          annotations: [{ text: '20-Second Max Effort Burst 🔥', x: 65, y: 35 }]
        }
      ]
    }
  },

  {
    id: 'warmup-russian-2ball-partner',
    title: '2-Ball Simultaneous Partner Rhythm Juggle',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Intermediate',
    intensity: 'Moderate',
    minPlayers: 2,
    maxPlayers: 16,
    durationMinutes: 8,
    equipment: ['2 Volleyballs per pair'],
    overview: 'Coordination and peripheral-vision warm-up where partners rally two volleyballs at the same time—one high overhead arc and one lower forearm pass.',
    setup: 'Partners face each other 14 feet apart across the court width, each holding one volleyball.',
    instructions: [
      'On "GO", Partner A sends a high rainbow overhead set while Partner B simultaneously sends a lower waist-level forearm pass.',
      'Because the two balls travel at different heights, they pass each other cleanly in mid-air without colliding.',
      'Stick to the rule: Partner A ALWAYS sets high; Partner B ALWAYS passes low for 60 seconds.',
      'Swap assignments after 60 seconds so both athletes train fast eye-shift from high ball to low ball.'
    ],
    coachingKeys: [
      'Distinct arcs prevent mid-air collisions: High ball 14ft peak, Low ball 7ft peak.',
      'Reset hands immediately from low platform to high forehead window.',
      'Keep feet active with tiny split-steps between every touch.'
    ],
    variations: [
      'One-hand control: High ball set with two hands, low ball poked softly with one knuckle/pancake palm.',
      'Side-step travel: Juggle two balls while both partners slowly travel from baseline to net.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Dual Launch (High Set + Low Bump)',
          description: 'Partner A sets high arc while Partner B bumps low flatter ball.',
          duration: 2200,
          players: [
            { id: 'pa', label: 'P1', role: 'High Setter', action: '👐 High Arc Set', x: 28, y: 60, color: '#a855f7' },
            { id: 'pb', label: 'P2', role: 'Low Passer', action: '🛡️ Low Flat Pass', x: 72, y: 60, color: '#3b82f6' }
          ],
          ball: { x: 72, y: 60, visible: true, arc: true, height: 3.4, from: { x: 28, y: 60 } },
          annotations: [{ text: '2 Balls Crossing at Split Heights!', x: 50, y: 48 }]
        },
        {
          name: 'Phase 2: Peripheral Vision Catch-up & Return',
          description: 'Both partners track incoming ball and keep continuous dual rhythm.',
          duration: 2200,
          players: [
            { id: 'pa', label: 'P1', role: 'High Setter', action: '👀 Rapid Eye Shift', x: 28, y: 60, color: '#a855f7' },
            { id: 'pb', label: 'P2', role: 'Low Passer', action: '🛡️ Quick Platform', x: 72, y: 60, color: '#3b82f6' }
          ],
          ball: { x: 28, y: 60, visible: true, arc: true, height: 1.6, from: { x: 72, y: 60 } },
          annotations: [{ text: 'High 14ft Arc vs Low 7ft Pass 🔄', x: 50, y: 70 }]
        }
      ]
    }
  },

  {
    id: 'warmup-star-agility-touch',
    title: '5-Cone Star Footwork & Drop-Step Pass',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 2,
    maxPlayers: 10,
    durationMinutes: 10,
    equipment: ['5 Colored Cones', 'Volleyballs'],
    overview: 'Multi-directional defensive footwork drill training sprint-forward, lateral shuffle, and 45° rear drop-steps around a 5-point star before passing a live toss.',
    setup: 'Place 1 home cone in Zone 6 surrounded by 4 outer cones (Front-Left, Front-Right, Deep-Left, Deep-Right) 10 feet away. Coach stands at 10ft line with balls.',
    instructions: [
      'Player starts in low ready stance over the center home cone.',
      'Coach calls two cone colors/numbers in sequence (e.g., "Front-Left, Deep-Right!").',
      'Player sprints forward to touch Cone 1, recovers to center, drop-steps at 45° to touch Cone 2, and snaps back to center.',
      'As player reaches center, coach tosses a surprise ball left, right, or short that player must pass cleanly to target.',
      'Perform 4 reps per turn, rotating rapidly through a 3-player group.'
    ],
    coachingKeys: [
      'Touch cones by bending knees and hips—never fold your chest at the waist with eyes on the floor!',
      'Keep eyes up on the coach’s hands throughout every cone touch.',
      'Execute a crisp split-step right before the coach releases the volleyball.'
    ],
    variations: [
      'Visual-only cues: Coach silently points left/right/back instead of shouting so players must keep eyes up.',
      'End with a hitting approach from the final back cone.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Forward Cone Sprint',
          description: 'Player explodes from center star cone to front-left cone keeping eyes up.',
          duration: 2100,
          players: [
            { id: 'ath', label: 'P1', role: 'Defender', action: '🏃 Touch Cone 1', x: 50, y: 70, color: '#10b981', path: [{ x: 50, y: 70 }, { x: 34, y: 54 }] },
            { id: 'c', label: 'Coach', role: 'Feeder', action: '👉 Visual Cue', x: 50, y: 28, color: '#64748b' }
          ],
          ball: { x: 50, y: 28, visible: true, arc: false, height: 1 },
          annotations: [{ text: '5-Cone Star Pattern ⭐', x: 50, y: 82 }]
        },
        {
          name: 'Phase 2: 45° Rear Drop-Step & Center Snap',
          description: 'Player opens hips to touch deep-right cone then recovers to home base.',
          duration: 2200,
          players: [
            { id: 'ath', label: 'P1', role: 'Defender', action: '⚡ Drop-Step Touch', x: 66, y: 84, color: '#10b981', path: [{ x: 66, y: 84 }, { x: 50, y: 70 }] },
            { id: 'c', label: 'Coach', role: 'Feeder', action: '🏐 Loading Toss', x: 50, y: 28, color: '#64748b' }
          ],
          ball: { x: 50, y: 28, visible: true, arc: false, height: 1.4 },
          annotations: [{ text: 'Open Hips—No Backpedaling!', x: 62, y: 76 }]
        },
        {
          name: 'Phase 3: Split-Step & Target Pass',
          description: 'Player split-steps at center and passes live toss back to coach.',
          duration: 2300,
          players: [
            { id: 'ath', label: 'P1', role: 'Defender', action: '🛡️ Target Pass', x: 50, y: 70, color: '#10b981' },
            { id: 'c', label: 'Coach', role: 'Target', action: '🎯 Clean Catch', x: 50, y: 28, color: '#64748b' }
          ],
          ball: { x: 50, y: 28, visible: true, arc: true, height: 2.6, from: { x: 50, y: 70 } },
          annotations: [{ text: 'Balanced Platform After Sprint ✅', x: 50, y: 60 }]
        }
      ]
    }
  },

  {
    id: 'warmup-over-net-2v2-short-court',
    title: 'Short-Court 2v2 Inside-the-10ft-Line Touch Game',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Intermediate',
    intensity: 'Moderate',
    minPlayers: 4,
    maxPlayers: 12,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Fun, ultra-popular pre-practice touch game played strictly inside the 10ft attack lines to sharpen soft hands, short roll shots, communication, and low posture.',
    setup: 'Split court lengthwise down the middle into two skinny courts if 8+ players. 2v2 on each half, bounded by the net and the 10ft attack lines.',
    instructions: [
      'Initiate rally with an underhand serve that must land inside the opponent 10ft attack zone.',
      'Any ball landing deeper than the 10ft line is OUT.',
      'Teams must use all 3 contacts (Pass ➔ Set ➔ Soft Tip / Roll Shot)—no power spikes allowed.',
      'Play rapid games to 7 points, then winners shift one mini-court right!'
    ],
    coachingKeys: [
      'Stay in a low bent-knee lunge the entire rally—short-court balls drop fast!',
      'Read your opponent’s shoulders and wrist angle to anticipate short tips vs corner pokes.',
      'Setters: Deliver tight, feathery sets right off the net tape so your partner can place shots.'
    ],
    variations: [
      'Setting-only 2v2: All 3 contacts must be clean overhead finger sets.',
      '1v1 skinny-quarter court challenge.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Short Serve Inside 10ft Box',
          description: 'Side A serves softly inside the 10ft zone to start 2v2 touch rally.',
          duration: 2200,
          players: [
            { id: 'a1', label: 'A1', role: 'Side A', action: '🏐 Short Serve', x: 35, y: 62, color: '#3b82f6' },
            { id: 'a2', label: 'A2', role: 'Side A', action: '🛡️ Low Stance', x: 65, y: 58, color: '#3b82f6' },
            { id: 'b1', label: 'B1', role: 'Side B', action: '🛡️ Receive', x: 38, y: 40, color: '#ec4899' },
            { id: 'b2', label: 'B2', role: 'Side B', action: '👐 Set Ready', x: 62, y: 42, color: '#ec4899' }
          ],
          ball: { x: 38, y: 40, visible: true, arc: true, height: 2.2, from: { x: 35, y: 62 } },
          annotations: [{ text: '10ft-Line Boundary Only!', x: 50, y: 28 }]
        },
        {
          name: 'Phase 2: 3-Touch Feathery Tip Placement',
          description: 'Side B passes, sets, and places a soft cut shot inside the 10ft corner.',
          duration: 2400,
          players: [
            { id: 'a1', label: 'A1', role: 'Side A', action: '🏃 Dive Save', x: 22, y: 56, color: '#3b82f6', path: [{ x: 35, y: 62 }, { x: 22, y: 56 }] },
            { id: 'a2', label: 'A2', role: 'Side A', action: '👀 Cover', x: 58, y: 58, color: '#3b82f6' },
            { id: 'b1', label: 'B1', role: 'Side B', action: '🏐 Soft Cut Shot', x: 42, y: 44, color: '#ec4899' },
            { id: 'b2', label: 'B2', role: 'Side B', action: '👐 Feathery Set', x: 60, y: 44, color: '#ec4899' }
          ],
          ball: { x: 20, y: 55, visible: true, arc: true, height: 1.8, from: { x: 42, y: 44 } },
          annotations: [{ text: 'Soft Touch Corner Placement 🎯', x: 32, y: 68 }]
        }
      ]
    }
  },

  {
    id: 'warmup-setter-hitter-ladder',
    title: 'Quick-Feet Agility Ladder to Split-Step Pass',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Beginner',
    intensity: 'High',
    minPlayers: 3,
    maxPlayers: 12,
    durationMinutes: 9,
    equipment: ['Agility Ladder (or Tape Rungs)', 'Volleyballs', 'Target Catcher'],
    overview: 'Combines fast neuromuscular foot speed through an agility ladder with an immediate quiet split-step and controlled forearm pass.',
    setup: 'Lay an agility ladder along Zone 5 sideline heading forward. Coach stands in Zone 2/3 with volleyballs and a target catcher.',
    instructions: [
      'Player works through the ladder using assigned footwork (Icky-Shuffle, In-In-Out-Out, or Single-Leg Hops).',
      'Exiting the final rung, player steps onto the court in Zone 5 and executes a balanced two-foot split-step.',
      'Coach tosses a ball slightly left or right; player freezes platform and passes a 3-point arc to Zone 2/3 target.',
      'Player jogs to replace target catcher, catcher brings ball to coach basket, next athlete enters ladder.'
    ],
    coachingKeys: [
      'Transition from frantic fast feet in the ladder to calm, quiet upper body on the pass!',
      'Stay on the balls of your feet through every rung—heels should barely kiss the floor.',
      'Hold platform finish for a 1-count toward the target.'
    ],
    variations: [
      'Setters exit the ladder and execute a jump-set to Zone 4 pin.',
      'Coach holds up 1, 2, or 3 fingers during the pass—player must shout the number before contacting the ball.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Fast-Feet Ladder Footwork',
          description: 'Athlete drives quick feet through ladder rungs along left sideline.',
          duration: 2100,
          players: [
            { id: 'p1', label: 'P1', role: 'Passer', action: '⚡ Icky-Shuffle', x: 14, y: 84, color: '#ef4444', path: [{ x: 14, y: 84 }, { x: 26, y: 64 }] },
            { id: 'c', label: 'Coach', role: 'Toss', action: '🏐 Ready Toss', x: 65, y: 30, color: '#64748b' }
          ],
          ball: { x: 65, y: 30, visible: true, arc: false, height: 1 },
          annotations: [{ text: 'Sideline Agility Ladder 🪜', x: 22, y: 88 }]
        },
        {
          name: 'Phase 2: Exit Ladder & Split-Step Freeze',
          description: 'Player steps into Zone 5 and sticks balanced split-step as coach tosses.',
          duration: 2200,
          players: [
            { id: 'p1', label: 'P1', role: 'Passer', action: '🛡️ Split-Step', x: 26, y: 64, color: '#ef4444' },
            { id: 'c', label: 'Coach', role: 'Toss', action: '🏐 Live Toss', x: 65, y: 30, color: '#64748b' }
          ],
          ball: { x: 26, y: 64, visible: true, arc: true, height: 2.4, from: { x: 65, y: 30 } },
          annotations: [{ text: 'Fast Feet ➔ Quiet Platform!', x: 34, y: 72 }]
        },
        {
          name: 'Phase 3: Controlled Target Delivery',
          description: 'Player delivers smooth arching pass right back to Zone 2/3 target.',
          duration: 2200,
          players: [
            { id: 'p1', label: 'P1', role: 'Passer', action: '✅ Hold Finish', x: 26, y: 64, color: '#ef4444' },
            { id: 'c', label: 'Coach', role: 'Target', action: '⭐ Catch', x: 65, y: 30, color: '#64748b' }
          ],
          ball: { x: 65, y: 30, visible: true, arc: true, height: 2.8, from: { x: 26, y: 64 } },
          annotations: [{ text: '3-Point Pass to Target 🎯', x: 58, y: 22 }]
        }
      ]
    }
  },

  {
    id: 'warmup-circle-keep-it-up',
    title: 'Team Circle Call-Name Pass & Replace Hub',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Beginner',
    intensity: 'Moderate',
    minPlayers: 6,
    maxPlayers: 14,
    durationMinutes: 8,
    equipment: ['1-2 Volleyballs'],
    overview: 'Loud communication and team-chemistry warm-up where a hub player in the center of a circle calls a teammate’s name, passes to them, and sprints to take their spot.',
    setup: '6–12 players form a 20ft circle around center court with 1 player starting inside the hub.',
    instructions: [
      'Outer player passes a high ball to the Hub player in the middle of the circle.',
      'Before contacting the ball, Hub player shouts an outer teammate’s name loudly ("MAYA!"), passes or sets to Maya, and sprints to fill Maya’s perimeter spot.',
      'Meanwhile, Maya passes the ball high to the center and sprints into the hub to become the new Hub player (or another outer player rotates in).',
      'Count consecutive loud name-calls and clean contacts—restart count if anyone forgets to shout a name!'
    ],
    coachingKeys: [
      'Early loud communication BEFORE the ball touches your arms builds game-day vocal habits.',
      'Pivot your hips inside the circle so you always pass facing your target—no blind backward flings.',
      'Keep every pass 12+ feet high so teammates have time to sprint in and out.'
    ],
    variations: [
      'Overhead set only for the center hub player.',
      'Clap behind your back once before every pass to test ball-tracking height.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Outer Ring Feeds Center Hub',
          description: 'Perimeter teammate passes high ball to Hub player at center circle.',
          duration: 2200,
          players: [
            { id: 'hub', label: 'HUB', role: 'Center', action: '🗣️ "CHLOE!"', x: 50, y: 58, color: '#f59e0b', path: [{ x: 50, y: 58 }, { x: 76, y: 58 }] },
            { id: 'p1', label: 'Maya', role: 'Ring', action: '🏐 Feed Center', x: 24, y: 58, color: '#3b82f6' },
            { id: 'p2', label: 'Chloe', role: 'Ring', action: '👀 Ready', x: 76, y: 58, color: '#10b981' },
            { id: 'p3', label: 'Avery', role: 'Ring', action: '👀 Ready', x: 50, y: 34, color: '#a855f7' },
            { id: 'p4', label: 'Piper', role: 'Ring', action: '👀 Ready', x: 50, y: 82, color: '#ec4899' }
          ],
          ball: { x: 50, y: 58, visible: true, arc: true, height: 2.8, from: { x: 24, y: 58 } },
          annotations: [{ text: 'Call Teammate Name Early! 🗣️', x: 50, y: 46 }]
        },
        {
          name: 'Phase 2: Hub Sets & Sprints to Perimeter',
          description: 'Hub sets to Chloe and sprints to replace her while Chloe attacks center.',
          duration: 2300,
          players: [
            { id: 'hub', label: 'HUB', role: 'Replacing', action: '🏃 Take Spot', x: 74, y: 62, color: '#f59e0b' },
            { id: 'p1', label: 'Maya', role: 'Ring', action: '🛡️ Ready', x: 24, y: 58, color: '#3b82f6' },
            { id: 'p2', label: 'Chloe', role: 'New Hub', action: '🏃 Enter Hub', x: 56, y: 58, color: '#10b981', path: [{ x: 76, y: 58 }, { x: 50, y: 58 }] },
            { id: 'p3', label: 'Avery', role: 'Ring', action: '👀 Ready', x: 50, y: 34, color: '#a855f7' },
            { id: 'p4', label: 'Piper', role: 'Ring', action: '👀 Ready', x: 50, y: 82, color: '#ec4899' }
          ],
          ball: { x: 74, y: 58, visible: true, arc: true, height: 2.5, from: { x: 50, y: 58 } },
          annotations: [{ text: 'Pass & Follow Your Ball! 🔄', x: 62, y: 72 }]
        }
      ]
    }
  },

  {
    id: 'warmup-baseball-diamond-rotation',
    title: '4-Base Diamond Pass-Set-Roll-Dig Flow',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 12,
    durationMinutes: 10,
    equipment: ['2 Volleyballs', '4 Base Cones'],
    overview: 'Continuous 4-station diamond drill on half court where every player cycles through Digging (Home), Setting (2nd Base), Roll-Shot Hitting (3rd Base), and Tip Coverage (1st Base).',
    setup: 'Place 4 stations on one side: Home (Zone 6), 2nd Base (Zone 3 net), 3rd Base (Zone 4 pin), and 1st Base (Zone 2 pin). Extra players wait behind Home.',
    instructions: [
      'Home (Zone 6) passes to Setter at 2nd Base (Zone 3).',
      '2nd Base sets outside to 3rd Base (Zone 4), who hits a diagonal roll-shot across to 1st Base (Zone 2/1).',
      '1st Base digs/passes cross-court to Home (Zone 6) to restart the continuous diamond loop.',
      'After every contact, sprint one base counter-clockwise (Home ➔ 1st ➔ 2nd ➔ 3rd ➔ Home line).'
    ],
    coachingKeys: [
      'Master all 4 volleyball skills in a single continuous flow.',
      '3rd Base hitter uses topspin wrist roll so 1st Base gets a realistic defensive read.',
      'Communicate handoffs cleanly as new runners arrive at each base.'
    ],
    variations: [
      'Reverse the diamond: Set back-set to 1st Base (Zone 2) who hits diagonal roll to 3rd Base.',
      'Goal: 25 clean diamond circuits in 4 minutes.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Home Pass to 2nd Base Setter',
          description: 'Zone 6 Home passes to Zone 3 Setter and sprints toward 1st Base.',
          duration: 2200,
          players: [
            { id: 'b0', label: 'Home', role: 'Passer', action: '🏐 Pass to Net', x: 50, y: 80, color: '#3b82f6', path: [{ x: 50, y: 80 }, { x: 76, y: 55 }] },
            { id: 'b2', label: '2nd', role: 'Setter', action: '👐 Set Zone 4', x: 50, y: 26, color: '#a855f7' },
            { id: 'b3', label: '3rd', role: 'Hitter', action: '💥 Approach', x: 22, y: 42, color: '#f97316' },
            { id: 'b1', label: '1st', role: 'Defender', action: '🛡️ Ready Dig', x: 76, y: 55, color: '#10b981' }
          ],
          ball: { x: 50, y: 26, visible: true, arc: true, height: 2.6, from: { x: 50, y: 80 } },
          annotations: [{ text: '4-Base Diamond Flow ♦️', x: 50, y: 55 }]
        },
        {
          name: 'Phase 2: Pin Set & Diagonal Roll Shot',
          description: 'Setter pushes to 3rd Base (Zone 4), who rolls shot across to 1st Base.',
          duration: 2400,
          players: [
            { id: 'b0', label: 'Home', role: 'Rotating', action: '🏃 To 1st Base', x: 68, y: 65, color: '#3b82f6' },
            { id: 'b2', label: '2nd', role: 'Rotating', action: '🏃 To 3rd Base', x: 36, y: 32, color: '#a855f7' },
            { id: 'b3', label: '3rd', role: 'Hitter', action: '🏐 Roll Shot', x: 22, y: 34, color: '#f97316' },
            { id: 'b1', label: '1st', role: 'Defender', action: '🛡️ Dig to Home', x: 76, y: 55, color: '#10b981', path: [{ x: 76, y: 55 }, { x: 50, y: 26 }] }
          ],
          ball: { x: 76, y: 55, visible: true, arc: true, height: 2.3, from: { x: 22, y: 34 } },
          annotations: [{ text: 'Controlled Cross Roll & Rotate Bases!', x: 48, y: 44 }]
        }
      ]
    }
  },

  {
    id: 'warmup-shoulder-band-throw-series',
    title: 'Progressive Partner Arm-Care Throw & Topspin Snap Series',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Beginner',
    intensity: 'Low',
    minPlayers: 2,
    maxPlayers: 20,
    durationMinutes: 8,
    equipment: ['1 Volleyball per pair'],
    overview: 'Essential shoulder-health hitting warm-up progressing through 2-hand overhead bounces, 1-arm bow-and-arrow throws, and standing topspin snaps before full spiking.',
    setup: 'Partners line up face-to-face across the court (sideline to sideline, 25–30 feet apart).',
    instructions: [
      'Stage 1 (2 mins): Two-hand overhead soccer-style bounce throws using full core crunch and tricep extension (10 reps each).',
      'Stage 2 (2 mins): One-arm "Archer" throw—lead hip pointed at partner, high elbow draw, throw off floor bounce to partner’s hands (10 reps each).',
      'Stage 3 (2 mins): Toss with non-dominant hand, reach to maximum height, and snap wrist down to bounce ball crisply at the midpoint line.',
      'Stage 4 (2 mins): Light pepper exchange integrating forearm dig ➔ self-set ➔ Controlled topspin snap.'
    ],
    coachingKeys: [
      'Never swing cold shoulders at 100%—build arm speed gradually from 50% to 85% across the 4 stages.',
      'Lead with hip and ribcage rotation before the elbow comes forward.',
      'Pronate wrist cleanly over top of the ball so you see smooth forward topspin.'
    ],
    variations: [
      'Perform Stage 1 & 2 from half-kneeling lunge position to isolate thoracic rotation.',
      'Non-dominant arm throws (5 reps) for balanced scapular health.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Two-Hand & Archer Bounce Throws',
          description: 'Partners warm up rotator cuffs with high-elbow bounce throws across court.',
          duration: 2200,
          players: [
            { id: 'p1', label: 'P1', role: 'Side Line', action: '🏹 Archer Throw', x: 18, y: 58, color: '#f97316' },
            { id: 'p2', label: 'P2', role: 'Partner', action: '🙌 Catch Ready', x: 82, y: 58, color: '#3b82f6' }
          ],
          ball: { x: 50, y: 58, visible: true, arc: true, height: 1.5, from: { x: 18, y: 58 } },
          annotations: [{ text: 'Mid-Court Bounce Point 💥', x: 50, y: 66 }]
        },
        {
          name: 'Phase 2: High-Reach Topspin Snap',
          description: 'Partner catches bounce and returns standing high-reach topspin snap.',
          duration: 2300,
          players: [
            { id: 'p1', label: 'P1', role: 'Side Line', action: '🛡️ Absorb Dig', x: 18, y: 58, color: '#f97316' },
            { id: 'p2', label: 'P2', role: 'Partner', action: '🏐 Topspin Snap', x: 82, y: 58, color: '#3b82f6' }
          ],
          ball: { x: 18, y: 58, visible: true, arc: true, height: 2.2, from: { x: 82, y: 58 } },
          annotations: [{ text: 'Gradual Shoulder Ramp-Up ✅', x: 50, y: 48 }]
        }
      ]
    }
  },

  {
    id: 'warmup-suicide-line-touch-dig',
    title: 'Court-Line Shuttle Sprint to Fatigued Free-Ball Pass',
    category: 'warmup',
    categoryLabel: 'Warm-Up & Footwork',
    difficulty: 'Advanced',
    intensity: 'Maximum',
    minPlayers: 3,
    maxPlayers: 12,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Target Basket'],
    overview: 'Game-conditioning footwork drill testing whether players can calm their breathing and pass a 3-point ball immediately after an explosive court shuttle sprint.',
    setup: 'Players line up in 2 lanes on the baseline. Coach stands at Zone 2/3 net target with ball cart.',
    instructions: [
      'On whistle, pair sprints from baseline (30ft) to 10ft attack line, touches line with outside hand, sprints back to baseline.',
      'Immediately sprint all the way to center net line (shadow jump), then retreat rapidly to Zone 5 & Zone 1 defensive bases.',
      'The instant players plant in base, coach tosses two simultaneous balls—both athletes must call and deliver 3-point target passes.',
      'Rest 45 seconds in line while next pairs go (work-to-rest ratio 1:3).'
    ],
    coachingKeys: [
      'Pivot low at every line touch—do not overrun lines with upright posture.',
      'Exhale sharply as you settle into defensive base to steady your platform.',
      'Fatigue never excuses silent court communication—scream "MINE!" loudly.'
    ],
    variations: [
      'Shorten shuttle to 10ft-line-and-back twice for younger age groups.',
      'Finish with a full transition approach swing instead of a free-ball pass.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Explosive Line-Touch Shuttle',
          description: 'Two lanes sprint baseline to 10ft line and net with low pivots.',
          duration: 2100,
          players: [
            { id: 'r1', label: 'P1', role: 'Left Lane', action: '🏃 Shuttle Sprint', x: 28, y: 86, color: '#ef4444', path: [{ x: 28, y: 86 }, { x: 28, y: 22 }] },
            { id: 'r2', label: 'P2', role: 'Right Lane', action: '🏃 Shuttle Sprint', x: 72, y: 86, color: '#ef4444', path: [{ x: 72, y: 86 }, { x: 72, y: 22 }] },
            { id: 'c', label: 'Coach', role: 'Target', action: '⏱️ Timing', x: 50, y: 26, color: '#64748b' }
          ],
          ball: { x: 50, y: 26, visible: false },
          annotations: [{ text: 'Sprint + Low Line Pivot 🔥', x: 50, y: 54 }]
        },
        {
          name: 'Phase 2: Retreat to Base & Calm Pass',
          description: 'Players retreat to Zones 5 & 1, brake hard, and nail fatigued target pass.',
          duration: 2400,
          players: [
            { id: 'r1', label: 'P1', role: 'Left Lane', action: '🛡️ Steady Pass', x: 28, y: 74, color: '#10b981' },
            { id: 'r2', label: 'P2', role: 'Right Lane', action: '🛡️ Ready Base', x: 72, y: 74, color: '#10b981' },
            { id: 'c', label: 'Coach', role: 'Target', action: '🎯 3-Pt Catch', x: 50, y: 26, color: '#64748b' }
          ],
          ball: { x: 50, y: 26, visible: true, arc: true, height: 2.9, from: { x: 28, y: 74 } },
          annotations: [{ text: 'Exhale & Freeze Platform Under Fatigue 🎯', x: 50, y: 66 }]
        }
      ]
    }
  }
];
