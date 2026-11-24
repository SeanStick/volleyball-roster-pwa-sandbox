/**
 * Category 2: Serving & Passing Drills (19 Unique Drills: 8 Existing + 11 Brand-New)
 */

export const SERVING_PASSING_DRILLS = [
  {
    id: 'serve-zone-targets',
    title: 'Zone 1 / 5 / 6 Deep & Short Target Serving',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Intermediate',
    intensity: 'Moderate',
    minPlayers: 4,
    maxPlayers: 14,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Floor Mats / Cones in Zones 1, 5, 6 and Short 2/4'],
    overview: 'High-pressure serving accuracy drill to develop float consistency, deep-corner drive, and tactical short serves in front of the 10ft line.',
    setup: 'Servers line up behind endline on Side A. Target mats/towels placed in deep corners (Zone 1 & 5) and short zones (Zone 2 & 4) on Side B.',
    instructions: [
      'Each server receives 5 designated target calls from coach (e.g., "Deep 5", "Short 4", "Deep 1").',
      'Server must execute consistent toss height (2-3 feet above hitting shoulder) and firm palm contact through center of ball.',
      'Scoring system: 3 points for hitting target mat directly, 2 points for target zone, 1 point for in-bounds in general, -1 for net/out error.',
      'First player or squad to 15 points wins the round.'
    ],
    coachingKeys: [
      'Keep wrist locked and flat hand to generate no-spin knuckleball float.',
      'Toss with non-dominant hand directly in front of hitting shoulder.',
      'Accelerate through contact on deep serves; abbreviate follow-through on short floaters.'
    ],
    variations: [
      'Put live passers on Side B who must grade the pass; servers only score if passers produce a 0 or 1 pass.',
      'Consecutive streak: Must hit 3 consecutive called zones before rotating.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Serve Toss & Float Trajectory',
          description: 'Server serves float ball aiming deep for corner Zone 5.',
          duration: 2500,
          players: [
            { id: 's1', label: 'Server', role: 'Server', action: '🏐 Float Serve', x: 80, y: 94, color: '#3b82f6', path: [{ x: 80, y: 94 }, { x: 80, y: 90 }] }
          ],
          ball: { x: 80, y: 92, visible: true, arc: false, height: 1 },
          annotations: [
            { text: 'Target Mat Zone 5', x: 24, y: 16 },
            { text: 'Target Mat Zone 1', x: 76, y: 16 }
          ]
        },
        {
          name: 'Phase 2: Ball Flight Across Net',
          description: 'Ball clears net with flat trajectory toward back corner.',
          duration: 2500,
          players: [
            { id: 's1', label: 'Server', role: 'Server', action: '👀 Follow Through', x: 80, y: 90, color: '#3b82f6' }
          ],
          ball: { x: 20, y: 15, visible: true, arc: true, height: 3.5, from: { x: 80, y: 90 } },
          annotations: [{ text: 'Direct Hit on Deep 5! 🎯 (+3 Pts)', x: 30, y: 22 }]
        }
      ]
    }
  },

  {
    id: 'pass-3man-receive-triangle',
    title: '3-Person Serve Receive Triangle & Seam Mastery',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 6,
    maxPlayers: 12,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Ball Cart', 'Target Ring / Setter Target Basket'],
    overview: 'Foundational receive system drill training Libero and two Outside Hitters to communicate seam boundaries, drop-step, and deliver 3-point passes to Zone 2/3 target.',
    setup: '3 primary passers on Side A in standard cup: Left Passer (Zone 5), Libero (Zone 6), Right Passer (Zone 1). Target setter in Zone 2/3. Live servers on Side B.',
    instructions: [
      'Server on Side B serves live float or top-spin serve.',
      'Passers must call "ME!" or "YOU!" before the ball crosses the net plane.',
      'Passer cuts behind the ball, drops hips, creates flat angled platform toward Zone 2/3 target.',
      'Passer must freeze platform on contact for 1 full second to confirm angle.',
      'Setter catches ball and grades pass: 3 (Perfect in target zone), 2 (Playable 5-8ft off net), 1 (Out of system high ball), 0 (Ace / Shank).'
    ],
    coachingKeys: [
      'Beat the ball to the spot with quick feet rather than reaching with swinging arms.',
      'Keep platform elbows locked and shrug shoulders to cushion hard serves.',
      'Libero takes full priority on middle seams (Zone 5/6 and Zone 6/1).'
    ],
    variations: [
      'Speed Receive: 10 serves in rapid succession without pause.',
      'Target Game: Passers must achieve 21 quality points (cumulative) before servers score 5 aces.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Serve Inbound & Ready Stance',
          description: 'Passers in athletic ready position as serve enters court.',
          duration: 2500,
          players: [
            { id: 'p5', label: 'OH1', role: 'Passer', action: '🛡️ Ready', x: 25, y: 80, color: '#f97316' },
            { id: 'p6', label: 'LIB', role: 'Libero', action: '🏃 Sliding Over', x: 50, y: 85, color: '#8b5cf6', path: [{ x: 50, y: 85 }, { x: 38, y: 72 }] },
            { id: 'p1', label: 'OH2', role: 'Passer', action: '🛡️ Ready', x: 75, y: 80, color: '#f97316' },
            { id: 'st', label: 'S Target', role: 'Target', action: '🎯 Target', x: 65, y: 30, color: '#3b82f6' }
          ],
          ball: { x: 38, y: 20, visible: true, arc: false, height: 3 },
          annotations: [{ text: 'Incoming Float Serve', x: 38, y: 25 }]
        },
        {
          name: 'Phase 2: Libero Calls Seam & Passes',
          description: 'Libero slides over to take seam ball, angling platform to target.',
          duration: 2500,
          players: [
            { id: 'p5', label: 'OH1', role: 'Passer', action: '👀 Cover', x: 22, y: 78, color: '#f97316' },
            { id: 'p6', label: 'LIB', role: 'Libero', action: '🏐 Angling Platform', x: 38, y: 72, color: '#8b5cf6' },
            { id: 'p1', label: 'OH2', role: 'Passer', action: '👀 Cover', x: 75, y: 80, color: '#f97316' },
            { id: 'st', label: 'S Target', role: 'Target', action: '🎯 Target', x: 65, y: 30, color: '#3b82f6' }
          ],
          ball: { x: 38, y: 72, visible: true, arc: true, height: 1.5, from: { x: 38, y: 20 } },
          annotations: [{ text: '"MINE! MINE!" 🗣️', x: 38, y: 80 }]
        },
        {
          name: 'Phase 3: Pinpoint Pass to Setter Target',
          description: 'Ball delivers high arching 3-point pass directly into target.',
          duration: 2500,
          players: [
            { id: 'p5', label: 'OH1', role: 'Passer', action: '🏃 Approach Prep', x: 22, y: 78, color: '#f97316' },
            { id: 'p6', label: 'LIB', role: 'Libero', action: '✅ Freeze Platform', x: 38, y: 72, color: '#8b5cf6' },
            { id: 'p1', label: 'OH2', role: 'Passer', action: '🏃 Approach Prep', x: 75, y: 80, color: '#f97316' },
            { id: 'st', label: 'S Target', role: 'Target', action: '⭐ Perfect Catch', x: 65, y: 30, color: '#3b82f6' }
          ],
          ball: { x: 65, y: 30, visible: true, arc: true, height: 2.8, from: { x: 38, y: 72 } },
          annotations: [{ text: '⭐ 3-Point Perfect Pass', x: 65, y: 22 }]
        }
      ]
    }
  },

  {
    id: 'serve-pressure-short-corners',
    title: 'Short Zone 2 / Zone 4 Drop Float Serves',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Advanced',
    intensity: 'Moderate',
    minPlayers: 4,
    maxPlayers: 12,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Cones 2ft Inside 10ft Line'],
    overview: 'Tactical serving drill targeting the short front corners of the opponent court to pull front-row hitters out of their attacking approach.',
    setup: 'Servers on Side A. Cones placed in front-row corners (Zone 2 and Zone 4, 2 feet inside attack line).',
    instructions: [
      'Server contacts under the equator of the ball with high wrist pop.',
      'Ball must crest the net tape by less than 1 foot and drop dead before the 10ft line.',
      'Target: 5 balls in Zone 4 short, 5 balls in Zone 2 short.',
      'Score 2 points for landing in short box, 0 points if past 10ft line.'
    ],
    coachingKeys: [
      'Use a shorter arm swing (bunt contact) to take pace off the ball.',
      'Target the opposing middle blocker or outside hitter pulling off the net.'
    ],
    variations: [
      'Live passer in front row who must dive forward to pass.',
      'Alternate 1 deep float, 1 short drop float.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Short Drop Serve Trajectory',
          description: 'Server executes short float skimming the net tape.',
          duration: 2500,
          players: [
            { id: 's', label: 'Server', role: 'Server', action: '🏐 Short Pop', x: 25, y: 94, color: '#3b82f6' },
            { id: 'p', label: 'OH', role: 'Passer', action: '🏃 Sprinting Forward', x: 20, y: 25, color: '#f97316', path: [{ x: 20, y: 25 }, { x: 20, y: 42 }] }
          ],
          ball: { x: 20, y: 42, visible: true, arc: true, height: 2, from: { x: 25, y: 94 } },
          annotations: [{ text: 'Dead Drop Inside 10ft Line! 🎯', x: 30, y: 44 }]
        }
      ]
    }
  },

  {
    id: 'pass-deep-over-shoulder',
    title: 'Deep Over-The-Shoulder Drop-Step Passing',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 3,
    maxPlayers: 8,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Ball Cart'],
    overview: 'Specialized passing drill training passers to drop-step on deep topspin or heavy float serves that travel over their head to avoid getting handcuffed.',
    setup: 'Passer starts at 15ft line. Coach standing on opposite baseline driving deep high balls.',
    instructions: [
      'Coach drives deep ball toward endline.',
      'Passer opens hips with 45° drop-step, runs with shoulders turned to track ball.',
      'Passer cuts behind ball, re-squares to setter target in Zone 2/3, and lifts pass with soft platform.',
      'Rotate after 5 reps.'
    ],
    coachingKeys: [
      'Do not backpedal! Turn and sprint back.',
      'Tilt platform back toward the net to create high arching trajectory.'
    ],
    variations: [
      'Hand-passing option: Setter hands above forehead for high deep balls.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Drop-Step & Sprint Back',
          description: 'Passer drop-steps and tracks deep ball to baseline.',
          duration: 2200,
          players: [
            { id: 'p', label: 'LIB', role: 'Passer', action: '🏃 Drop-Step Sprint', x: 50, y: 60, color: '#8b5cf6', path: [{ x: 50, y: 60 }, { x: 50, y: 88 }] },
            { id: 's', label: 'Setter', role: 'Target', action: '🎯 Target', x: 65, y: 30, color: '#3b82f6' }
          ],
          ball: { x: 50, y: 88, visible: true, arc: true, height: 3.5, from: { x: 50, y: 15 } },
          annotations: [{ text: 'Deep Driven Ball Over Head', x: 50, y: 50 }]
        },
        {
          name: 'Phase 2: Re-Square & High Target Pass',
          description: 'Passer plants, tilts platform, and delivers high pass to setter.',
          duration: 2400,
          players: [
            { id: 'p', label: 'LIB', role: 'Passer', action: '🏐 High Platform Lift', x: 50, y: 88, color: '#8b5cf6' },
            { id: 's', label: 'Setter', role: 'Target', action: '⭐ Perfect Catch', x: 65, y: 30, color: '#3b82f6' }
          ],
          ball: { x: 65, y: 30, visible: true, arc: true, height: 3, from: { x: 50, y: 88 } },
          annotations: [{ text: 'High Arc to Zone 2/3', x: 65, y: 22 }]
        }
      ]
    }
  },

  {
    id: 'serve-underhand-foundations',
    title: 'Underhand Serving Accuracy & Bowling Mechanics',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Beginner',
    intensity: 'Low',
    minPlayers: 2,
    maxPlayers: 12,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Target Cones across Net'],
    overview: 'Essential entry-level serving drill teaching young and beginner players proper foot placement, rigid fist/heel contact, and bowling follow-through to get serves consistently over the net.',
    setup: 'Servers stand behind baseline on Side A. Cones placed across the net on Side B at varying depths.',
    instructions: [
      'Stance: Right-handed server places left foot forward (heel-to-toe staggered stance) pointing at target.',
      'Hold ball in non-dominant hand at waist level directly in front of hitting hip.',
      'Draw dominant arm straight back like a pendulum with rigid flat fist or heel of open hand.',
      'Step forward with lead foot while swinging arm smoothly like a bowling ball.',
      'Contact ball off holding hand without tossing it in the air; follow through upward toward target.',
      'Goal: 8 out of 10 serves in-bounds over the net.'
    ],
    coachingKeys: [
      'Do not toss the ball high—let the swinging hand sweep it off the holding palm.',
      'Keep wrist locked rigid—do not let fingers flop on contact.',
      'Transfer weight smoothly from back foot to front foot.'
    ],
    variations: [
      'Start 10 feet inside the baseline (at 20ft line) and take one step back after every successful serve.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Pendulum Swing Stance',
          description: 'Server in staggered stance holding ball at waist height.',
          duration: 2200,
          players: [
            { id: 's', label: 'Server', role: 'Server', action: '🎳 Bowling Pendulum', x: 50, y: 94, color: '#3b82f6', path: [{ x: 50, y: 94 }, { x: 50, y: 90 }] }
          ],
          ball: { x: 50, y: 92, visible: true, arc: false, height: 1 },
          annotations: [{ text: 'Step & Sweep Swing', x: 50, y: 84 }]
        },
        {
          name: 'Phase 2: High Arching Flight Over Net',
          description: 'Ball clears net with high consistent trajectory into deep court.',
          duration: 2500,
          players: [
            { id: 's', label: 'Server', role: 'Server', action: '✅ Follow-Through', x: 50, y: 90, color: '#3b82f6' }
          ],
          ball: { x: 50, y: 25, visible: true, arc: true, height: 3.8, from: { x: 50, y: 90 } },
          annotations: [{ text: 'Clean Over-Net Serve! 🏐 (+1 Pt)', x: 50, y: 18 }]
        }
      ]
    }
  },

  {
    id: 'serve-overhand-toss-and-trap',
    title: 'Overhand Standing Float: Toss, Step & Catch Drill',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Beginner',
    intensity: 'Moderate',
    minPlayers: 2,
    maxPlayers: 12,
    durationMinutes: 10,
    equipment: ['Volleyballs'],
    overview: 'The number one fundamental drill to fix erratic overhand serves by isolating a consistent 2-foot toss in front of the hitting shoulder and matching bow-and-arrow arm loading.',
    setup: 'Servers stand behind baseline facing the net, or facing a wall 15 feet away.',
    instructions: [
      'Ready Stance: Left foot forward (for righties), holding ball in left hand out in front of right shoulder.',
      'Draw hitting arm back into "Bow-and-Arrow" posture with elbow high at ear level.',
      'Toss ball 2-3 feet straight up with no spin, stepping forward with left foot.',
      'Progression 1 (Toss & Trap): Reach up with hitting hand at peak height and TRAP/CATCH the ball against the non-dominant hand.',
      'Progression 2 (Live Float Serve): Step and strike the center of the ball with a flat, rigid palm.'
    ],
    coachingKeys: [
      'The toss determines 90% of the serve quality—keep it consistent!',
      'Contact the dead center of the ball to create knuckleball float.',
      'Freeze hand on contact for 1 second (abbreviated follow-through).'
    ],
    variations: [
      'Toss and let the ball bounce on floor to verify it lands 1 foot in front of lead toe.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Bow & Arrow Loading',
          description: 'Elbow high at ear level, toss straight up in front of shoulder.',
          duration: 2200,
          players: [
            { id: 's', label: 'Server', role: 'Server', action: '🏹 Bow & Arrow', x: 50, y: 85, color: '#3b82f6' }
          ],
          ball: { x: 50, y: 75, visible: true, arc: true, height: 2.2, from: { x: 50, y: 85 } },
          annotations: [{ text: 'Consistent 2ft Toss', x: 50, y: 68 }]
        },
        {
          name: 'Phase 2: High Palm Contact & Float Flight',
          description: 'Contact high with flat palm, driving ball across the net.',
          duration: 2500,
          players: [
            { id: 's', label: 'Server', role: 'Server', action: '💥 Firm Palm Pop', x: 50, y: 82, color: '#3b82f6' }
          ],
          ball: { x: 50, y: 15, visible: true, arc: true, height: 3, from: { x: 50, y: 75 } },
          annotations: [{ text: 'Knuckleball Float Across Net! 🎯', x: 50, y: 22 }]
        }
      ]
    }
  },

  {
    id: 'pass-wall-pass-platform-lock',
    title: 'Wall Bouncing Platform Lock & Angle Isolation',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Beginner',
    intensity: 'Low',
    minPlayers: 1,
    maxPlayers: 12,
    durationMinutes: 8,
    equipment: ['1 Volleyball per player', 'Gym Wall'],
    overview: 'Solo repetitive control drill to build muscle memory for locking elbows, tilting platform angle, and absorbing ball rebounds against a flat wall.',
    setup: 'Player stands 6 feet from gym wall with knees bent in ready athletic posture.',
    instructions: [
      'Toss ball against wall at a height of 8 feet.',
      'As ball rebounds off wall, move feet into path of ball, lock platform straight, and bump ball back against wall.',
      'Keep platform angle tilted at 45° to rebound ball upward.',
      'Goal: Complete 25 continuous wall passes without dropping the ball.'
    ],
    coachingKeys: [
      'Never swing arms toward wall—let the angle of your platform do the work.',
      'Shrug shoulders up toward ears to create a flat passing board across forearms.'
    ],
    variations: [
      'Alternate 1 high pass, 1 low pass.',
      'Add target square on wall with tape (e.g. 2ft x 2ft box).'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Wall Rebound & Platform Angle',
          description: 'Player passes ball against wall target and tracks rebound.',
          duration: 2200,
          players: [
            { id: 'p', label: 'Player', role: 'Passer', action: '🛡️ Platform Lock', x: 50, y: 65, color: '#3b82f6' }
          ],
          ball: { x: 50, y: 20, visible: true, arc: true, height: 2.5, from: { x: 50, y: 65 } },
          annotations: [{ text: 'Wall Target Rebound 🧱', x: 50, y: 24 }]
        },
        {
          name: 'Phase 2: Continuous Rebound Rhythm',
          description: 'Player stays low and catches rebound with frozen platform.',
          duration: 2200,
          players: [
            { id: 'p', label: 'Player', role: 'Passer', action: '✅ Freeze Angle', x: 50, y: 65, color: '#3b82f6' }
          ],
          ball: { x: 50, y: 65, visible: true, arc: true, height: 2, from: { x: 50, y: 20 } },
          annotations: [{ text: '25 Consecutive Target Reps!', x: 50, y: 74 }]
        }
      ]
    }
  },

  {
    id: 'pass-partner-target-bowling',
    title: 'Partner 10ft Deep-to-Short Passing Exchange',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Intermediate',
    intensity: 'Moderate',
    minPlayers: 2,
    maxPlayers: 12,
    durationMinutes: 10,
    equipment: ['Volleyballs'],
    overview: 'Partner drill training passers to adjust their platform depth for short drop balls versus deep float balls without losing target accuracy.',
    setup: 'Two partners face each other 15 feet apart.',
    instructions: [
      'Partner A passes high ball 3 feet deep behind Partner B.',
      'Partner B takes 2 drop-steps back, locks platform, and delivers high pass back to Partner A.',
      'Partner A passes short ball 3 feet in front of Partner B.',
      'Partner B sprints forward and pops short ball back to target.',
      'Switch roles after 10 deep/short cycles.'
    ],
    coachingKeys: [
      'Drop-step on deep balls; do not jump backward in mid-air.',
      'Get low on short balls by bending knees, not bending at waist.'
    ],
    variations: [
      'Add target hoop on floor between partners.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Deep Drop-Step Pass',
          description: 'Partner B drop-steps and passes deep ball back to target.',
          duration: 2400,
          players: [
            { id: 'pA', label: 'P1', role: 'Target', action: '🎯 Target', x: 50, y: 35, color: '#3b82f6' },
            { id: 'pB', label: 'P2', role: 'Passer', action: '🏃 Drop-Step', x: 50, y: 65, color: '#10b981', path: [{ x: 50, y: 65 }, { x: 50, y: 85 }] }
          ],
          ball: { x: 50, y: 85, visible: true, arc: true, height: 3, from: { x: 50, y: 35 } },
          annotations: [{ text: 'Deep Float Rebound', x: 50, y: 60 }]
        },
        {
          name: 'Phase 2: Short Sprint & Pop',
          description: 'Partner B sprints forward to pop short ball.',
          duration: 2400,
          players: [
            { id: 'pA', label: 'P1', role: 'Target', action: '🎯 Target', x: 50, y: 35, color: '#3b82f6' },
            { id: 'pB', label: 'P2', role: 'Passer', action: '🏃 Sprint Forward', x: 50, y: 85, color: '#10b981', path: [{ x: 50, y: 85 }, { x: 50, y: 55 }] }
          ],
          ball: { x: 50, y: 55, visible: true, arc: true, height: 2, from: { x: 50, y: 35 } },
          annotations: [{ text: 'Short Ball Sprint! 🏃', x: 50, y: 48 }]
        }
      ]
    }
  },

  // =========================================================================
  // 11 BRAND-NEW SERVING & PASSING DRILLS
  // =========================================================================
  {
    id: 'serve-jump-float-footwork',
    title: 'Walking 3-Step Jump Float Serve Rhythm',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Intermediate',
    intensity: 'Moderate',
    minPlayers: 2,
    maxPlayers: 14,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net', 'Endline Tape Marker'],
    overview: 'Teaches servers the smooth Left-Right-Left jump-float approach behind the baseline to contact the ball higher above the net plane for flatter, harder-diving knuckleballs.',
    setup: 'Servers start 8 feet behind the baseline holding the volleyball in two hands at chest height.',
    instructions: [
      'Step 1 (Left foot for righties): Smooth directional step toward the baseline holding ball steady.',
      'Step 2 (Right foot): Lift a quiet, zero-spin two-hand toss 2 feet forward and slightly right as right foot steps.',
      'Step 3 (Left plant): Quick plant behind the baseline, hop vertically off two feet, and draw elbow high.',
      'Strike dead center of the ball at peak jump with a stiff open palm, landing balanced inside or on the court.'
    ],
    coachingKeys: [
      'Think "Step — Lift/Right — Left — Pop!" in one unhurried rhythm.',
      'Two-hand lift toss eliminates unwanted rotation so the ball dances unpredictably.',
      'Never sacrifice firm center-palm contact just to jump higher.'
    ],
    variations: [
      'Dry-run toss & catch in mid-air before hitting live serves.',
      'Target challenge: Hit flat tape-skimming jump floats into deep Zone 6.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: 8ft Back Approach & Two-Hand Lift',
          description: 'Server initiates Left-Right-Left rhythm behind endline with quiet two-hand toss.',
          duration: 2200,
          players: [
            { id: 'jf', label: 'Server', role: 'Jump Float', action: '🏃 L-R-L Rhythm', x: 68, y: 96, color: '#3b82f6', path: [{ x: 68, y: 96 }, { x: 68, y: 90 }] }
          ],
          ball: { x: 68, y: 91, visible: true, arc: true, height: 2.2, from: { x: 68, y: 96 } },
          annotations: [{ text: 'Zero-Spin 2-Hand Toss', x: 65, y: 84 }]
        },
        {
          name: 'Phase 2: Peak Jump Flat-Palm Contact',
          description: 'Server elevates behind baseline and pops flat knuckleball across net.',
          duration: 2400,
          players: [
            { id: 'jf', label: 'Server', role: 'Jump Float', action: '💥 Jump Float Pop', x: 68, y: 89, color: '#3b82f6' }
          ],
          ball: { x: 35, y: 20, visible: true, arc: true, height: 2.8, from: { x: 68, y: 89 } },
          annotations: [{ text: 'Flat Dancing Knuckleball! 🎯', x: 40, y: 28 }]
        }
      ]
    }
  },

  {
    id: 'serve-topspin-jump-approach',
    title: 'Power Topspin Jump Serve Toss & Broad-Jump',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 2,
    maxPlayers: 12,
    durationMinutes: 14,
    equipment: ['Volleyballs', 'Net'],
    overview: 'High-velocity offensive serving drill teaching advanced attackers to toss heavy forward spin high into the court, broad-jump behind the endline, and rip topspin serves into seams.',
    setup: 'Servers stand 12–15 feet behind the baseline on Side A with clear runway space.',
    instructions: [
      'Hold ball in dominant hitting hand; flick wrist upward to launch a 12–15ft high forward-spinning toss that would land 3 feet inside the court.',
      'Wait for toss to reach peak, then explode into a 3-step hitting approach (Left-Right-Left), taking off strictly BEHIND the endline.',
      'Broad-jump forward into the court, contact high in front of hitting shoulder, and snap wrist aggressively for heavy downward dive.',
      'Land balanced on two feet inside the court and immediately assume Zone 1/6 defensive readiness.'
    ],
    coachingKeys: [
      'Toss into the court so your body momentum carries forward into the ball—never chase a toss drifting sideways.',
      'Heavy wrist snap is your safety net: more topspin = ball dives sharply inside the opponent endline.',
      'Check foot fault awareness—toes must clear the baseline stripe at takeoff.'
    ],
    variations: [
      'Toss-only accuracy check: Let toss bounce—it must hit a towel placed 3ft inside the baseline.',
      'Live seam target between Zone 5 and Zone 6 passers.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: High Topspin Toss & Explosive Runway',
          description: 'Server launches high spinning toss forward and accelerates toward baseline.',
          duration: 2300,
          players: [
            { id: 'ts', label: 'Server', role: 'Jump Spin', action: '🚀 Runway Sprint', x: 75, y: 97, color: '#f97316', path: [{ x: 75, y: 97 }, { x: 75, y: 86 }] }
          ],
          ball: { x: 75, y: 86, visible: true, arc: true, height: 3.8, from: { x: 75, y: 97 } },
          annotations: [{ text: 'High Spinning Toss Inside Court', x: 66, y: 82 }]
        },
        {
          name: 'Phase 2: Broad-Jump Takeoff & Heavy Snap',
          description: 'Server leaps from behind endline, rips heavy topspin, and lands inside.',
          duration: 2400,
          players: [
            { id: 'ts', label: 'Server', role: 'Jump Spin', action: '⚡ Topspin Bomb', x: 75, y: 86, color: '#f97316' }
          ],
          ball: { x: 28, y: 16, visible: true, arc: true, height: 2.6, from: { x: 75, y: 86 } },
          annotations: [{ text: 'Diving Topspin Heater! 🔥', x: 34, y: 24 }]
        }
      ]
    }
  },

  {
    id: 'serve-around-the-world',
    title: 'Around-the-World 6-Zone Team Serving Race',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Beginner',
    intensity: 'High',
    minPlayers: 6,
    maxPlayers: 18,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Zone Cones 1–6'],
    overview: 'Competitive, high-energy team serving race where squads must hit Zones 1 through 6 in sequential order across the net, finishing by rescuing a teammate sitting on the opposite court!',
    setup: 'Divide team into 2 equal squads (Side A servers vs Side B servers, or side-by-side lanes). Mark Zones 1, 2, 3, 4, 5, 6 clearly.',
    instructions: [
      'Squads start at Zone 1. Servers take turns trying to land a legal serve inside Zone 1.',
      'As soon as any teammate hits Zone 1, the entire squad advances to target Zone 2, then Zone 3 ➔ 4 ➔ 5 ➔ 6.',
      'Bonus Finale: Once Zone 6 is hit, one player sprints across to sit cross-legged in Zone 6; a teammate must serve accurately enough for the seated player to catch it without standing up!',
      'First squad to catch the finale ball wins.'
    ],
    coachingKeys: [
      'Communicate current target zone loudly after every make ("WE ARE ON ZONE 3!").',
      'Adjust serve pace—Zones 2, 3, and 4 require soft, high-clearing short serves.',
      'Sprint to shag your own miss immediately to keep ball supply full.'
    ],
    variations: [
      'Reverse order (Zone 6 down to Zone 1).',
      'Seated teammate must forearm-pass the finale ball straight up to themselves to clinch victory.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Sequential Zone Progression (1 ➔ 6)',
          description: 'Squad servers work around all 6 opponent court zones in order.',
          duration: 2300,
          players: [
            { id: 'sv1', label: 'S1', role: 'Blue Squad', action: '🏐 Aim Zone 3', x: 35, y: 94, color: '#3b82f6' },
            { id: 'sv2', label: 'S2', role: 'Gold Squad', action: '🏐 Aim Zone 4', x: 68, y: 94, color: '#f59e0b' }
          ],
          ball: { x: 50, y: 42, visible: true, arc: true, height: 2.8, from: { x: 35, y: 94 } },
          annotations: [
            { text: 'Zones 1 ➔ 2 ➔ 3 ➔ 4 ➔ 5 ➔ 6', x: 50, y: 20 }
          ]
        },
        {
          name: 'Phase 2: Seated Teammate Finale Catch!',
          description: 'Teammate sits in Zone 6 to catch the game-winning serve!',
          duration: 2400,
          players: [
            { id: 'sv1', label: 'S1', role: 'Blue Squad', action: '🎯 Clutch Serve', x: 35, y: 94, color: '#3b82f6' },
            { id: 'sit', label: 'Mate', role: 'Seated Target', action: '🙌 Seated Catch!', x: 50, y: 22, color: '#10b981' }
          ],
          ball: { x: 50, y: 22, visible: true, arc: true, height: 3.1, from: { x: 35, y: 94 } },
          annotations: [{ text: 'TEAM RACE WINNER! 🏆', x: 50, y: 14 }]
        }
      ]
    }
  },

  {
    id: 'serve-seam-splitter',
    title: 'Seam-Splitter Serving Between Live Passers',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 5,
    maxPlayers: 14,
    durationMinutes: 12,
    equipment: ['Volleyballs', '4 Floor Tape Strips / Cones'],
    overview: 'Precision tactical serving drill training servers to attack the narrow 4-foot seams of conflict between Zone 5/6 and Zone 6/1 passers.',
    setup: 'Place 3 passers on Side B in standard receive cup. Lay cones marking the two 4ft conflict corridors between passers.',
    instructions: [
      'Server declares either "Left Seam (5/6)" or "Right Seam (6/1)" to the coach before serving.',
      'Server drives a flat float serve right at shoulder-to-shoulder height into the seam corridor.',
      'Scoring: +3 points for an ace or seam miscommunication, +2 for forcing an out-of-system 1-pass, 0 if passed cleanly for a 3.',
      'Passers fight back—if passers string together five 3-point passes, servers owe 5 block jumps!'
    ],
    coachingKeys: [
      'Aim at the hip/shoulder gap between two passers—not directly at a passer’s chest.',
      'Passers: Define seam ownership BEFORE the whistle ("I own my left seam!").',
      'Flat serves 6 inches over the net reach the seam in under 0.9 seconds.'
    ],
    variations: [
      'Add front-row OH dropping back so servers target the transition path.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Server Targets Conflict Corridor',
          description: 'Server lines up flat float down the narrow Zone 5/6 seam.',
          duration: 2200,
          players: [
            { id: 'sv', label: 'Server', role: 'Server', action: '🎯 Seam Laser', x: 65, y: 94, color: '#3b82f6' },
            { id: 'p5', label: 'OH', role: 'Zone 5', action: '🛡️ Ready', x: 75, y: 22, color: '#f97316' },
            { id: 'p6', label: 'LIB', role: 'Zone 6', action: '🛡️ Ready', x: 50, y: 20, color: '#8b5cf6' },
            { id: 'p1', label: 'DS', role: 'Zone 1', action: '🛡️ Ready', x: 25, y: 22, color: '#10b981' }
          ],
          ball: { x: 63, y: 50, visible: true, arc: true, height: 2.5, from: { x: 65, y: 94 } },
          annotations: [{ text: '4ft Seam Conflict Zone ⚡', x: 63, y: 30 }]
        },
        {
          name: 'Phase 2: Seam Split Forces Decision',
          description: 'Ball slices directly between OH and Libero forcing urgent seam call.',
          duration: 2400,
          players: [
            { id: 'sv', label: 'Server', role: 'Server', action: '✅ Hold Finish', x: 65, y: 92, color: '#3b82f6' },
            { id: 'p5', label: 'OH', role: 'Zone 5', action: '👀 Peel Off', x: 77, y: 22, color: '#f97316' },
            { id: 'p6', label: 'LIB', role: 'Zone 6', action: '🗣️ "MINE!"', x: 62, y: 22, color: '#8b5cf6', path: [{ x: 50, y: 20 }, { x: 62, y: 22 }] },
            { id: 'p1', label: 'DS', role: 'Zone 1', action: '👀 Cover', x: 25, y: 22, color: '#10b981' }
          ],
          ball: { x: 62, y: 22, visible: true, arc: true, height: 1.6, from: { x: 63, y: 50 } },
          annotations: [{ text: 'Pinpoint Seam Pressure! 🎯', x: 62, y: 14 }]
        }
      ]
    }
  },

  {
    id: 'pass-2man-libero-oh-court',
    title: '2-Person Split-Court Serve Receive Range Expander',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Advanced',
    intensity: 'Maximum',
    minPlayers: 5,
    maxPlayers: 12,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Setter Target'],
    overview: 'Expands lateral range and decisive footwork by forcing just TWO passers (Libero + OH) to cover the entire 30×30ft court against live servers—making 3-person receive feel effortless afterward!',
    setup: '2 passers split the court at the 20ft depth (Left half & Right half). Setter target at Zone 2/3. 2–3 live servers rotate on opposite baseline.',
    instructions: [
      'Servers hit full-speed serves anywhere in bounds (short, deep, sidelines, middle seam).',
      'Two passers must cover all 900 sq ft, calling the middle seam early and tracking sidelines.',
      'Passers stay in for a 6-ball series, aiming to average 2.2+ on a 3-point passing scale.',
      'Rotate a fresh pair of passers in every 6 serves.'
    ],
    coachingKeys: [
      'Start 1 step deeper (21ft off net) because running forward is always faster than retreating.',
      'Use explosive 3-step lateral crossover + plant rather than lunging off balance with one arm.',
      'After running 2-person receive, 3-person receive feels like you have miles of overlap!'
    ],
    variations: [
      'Allow a front-row setter to call "SHORT!" and help only inside the 8ft zone.',
      'Pair competition: Highest 6-ball score out of 18 wins.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Wide 2-Passer Court Split',
          description: 'Libero and OH split the entire 30ft width against live serve.',
          duration: 2200,
          players: [
            { id: 'oh', label: 'OH', role: 'Left Half', action: '🏃 Wide Crossover', x: 32, y: 76, color: '#f97316', path: [{ x: 32, y: 76 }, { x: 16, y: 66 }] },
            { id: 'lib', label: 'LIB', role: 'Right Half', action: '🛡️ Cover Seam', x: 68, y: 76, color: '#8b5cf6' },
            { id: 'st', label: 'S', role: 'Target', action: '🎯 Target', x: 65, y: 28, color: '#3b82f6' }
          ],
          ball: { x: 16, y: 66, visible: true, arc: true, height: 2.2, from: { x: 55, y: 15 } },
          annotations: [{ text: '2 Passers Cover Full 30ft Width!', x: 50, y: 86 }]
        },
        {
          name: 'Phase 2: Sideline Cut & Angle Back Inside',
          description: 'OH beats ball to sideline, angles outside shoulder forward, and passes to target.',
          duration: 2400,
          players: [
            { id: 'oh', label: 'OH', role: 'Left Half', action: '🏐 Tilt Inside', x: 16, y: 66, color: '#f97316' },
            { id: 'lib', label: 'LIB', role: 'Right Half', action: '👀 Backup', x: 55, y: 74, color: '#8b5cf6' },
            { id: 'st', label: 'S', role: 'Target', action: '⭐ 3-Pt Catch', x: 65, y: 28, color: '#3b82f6' }
          ],
          ball: { x: 65, y: 28, visible: true, arc: true, height: 3, from: { x: 16, y: 66 } },
          annotations: [{ text: 'Elite Range & Outside-Shoulder Tilt ⭐', x: 48, y: 42 }]
        }
      ]
    }
  },

  {
    id: 'pass-midline-shuffle-shift',
    title: 'Belly-Button Midline Shuffle & Freeze Passing',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Beginner',
    intensity: 'Moderate',
    minPlayers: 2,
    maxPlayers: 12,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Cones'],
    overview: 'Fixes lazy side-reaching habits in young passers by challenging them to move their feet fast enough to keep every possible ball directly in front of their belly-button midline.',
    setup: 'Passer stands between two cones spaced 12 feet apart in Zone 6. Partner/Coach stands at net with 6 balls.',
    instructions: [
      'Coach tosses or serves balls 4–6 feet to the passer’s left or right.',
      'Passer shuffles rapidly to get both hips behind the ball so contact occurs squarely at their midline.',
      'Check rule: Immediately after passing, passer drops to one knee on the spot—if the ball wasn’t on their midline, they’ll feel off-balance!',
      'Complete 8 clean midline passes, then rotate.'
    ],
    coachingKeys: [
      'Feet first, platform second—don’t lock hands together until your last shuffle step plants.',
      'Point your belly button at where the ball came from, and tilt your forearms slightly toward target.',
      'Keep head level while shuffling—no bobbing up and down.'
    ],
    variations: [
      'Progression 1: Catch the ball right against your belly button before progressing to forearm passing.',
      'Widen cones to 18 feet so passers learn when to transition from midline to outside-hip angle.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Lateral Toss & Fast Shuffle',
          description: 'Passer shuffles horizontally to align belly button directly behind ball.',
          duration: 2100,
          players: [
            { id: 'p', label: 'Passer', role: 'Passer', action: '🏃 Midline Shuffle', x: 50, y: 74, color: '#3b82f6', path: [{ x: 50, y: 74 }, { x: 30, y: 74 }] },
            { id: 'c', label: 'Coach', role: 'Target', action: '🏐 Side Toss', x: 58, y: 28, color: '#64748b' }
          ],
          ball: { x: 30, y: 74, visible: true, arc: true, height: 2.4, from: { x: 58, y: 28 } },
          annotations: [{ text: 'Beat Ball to Spot—No Reaching!', x: 44, y: 83 }]
        },
        {
          name: 'Phase 2: Square Midline Pass & Balance Hold',
          description: 'Passer contacts squarely between hips and delivers smooth pass to target.',
          duration: 2300,
          players: [
            { id: 'p', label: 'Passer', role: 'Passer', action: '🛡️ Midline Lock', x: 30, y: 74, color: '#3b82f6' },
            { id: 'c', label: 'Coach', role: 'Target', action: '🎯 Target Catch', x: 58, y: 28, color: '#64748b' }
          ],
          ball: { x: 58, y: 28, visible: true, arc: true, height: 2.8, from: { x: 30, y: 74 } },
          annotations: [{ text: 'Centered Midline Contact ✅', x: 34, y: 64 }]
        }
      ]
    }
  },

  {
    id: 'pass-overhead-serve-receive',
    title: 'High-Velocity Overhead Hand-Receive Mastery',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Advanced',
    intensity: 'Moderate',
    minPlayers: 3,
    maxPlayers: 12,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Box at Baseline (Optional)'],
    overview: 'Trains Liberos and primary passers to take high chest-to-forehead driven float serves cleanly with stiff, strong overhead fingers rather than backing up awkwardly.',
    setup: 'Passers in Zones 5, 6, 1 at 18ft depth. Servers (or coach on box behind endline) drive flat, head-high serves.',
    instructions: [
      'Server drives flat serves aimed at the passer’s collarbone/forehead zone.',
      'Decision line: Below chest = step back & platform; Chest and above = step INTO the ball with strong overhead hands!',
      'Spread fingers wide, stiffen wrists (firmer than a normal soft set to avoid double-contact faults), and push high to Zone 2/3.',
      'Perform 8 reps per passer.'
    ],
    coachingKeys: [
      'On serve receive, first-ball double contact is legal ONLY if it is one single unified action—still train crisp, simultaneous 10-finger firm hands!',
      'Bring hands up early at chest level so elbows push forward through the heavy float.',
      'Step your right foot slightly forward on contact so momentum drives toward target.'
    ],
    variations: [
      'Random mix: Coach alternates ankle-low serves and forehead-high rockets to sharpen split-second choice.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Flat Forehead-High Float Rocket',
          description: 'Heavy float serve enters court fast at head height.',
          duration: 2100,
          players: [
            { id: 'lib', label: 'LIB', role: 'Passer', action: '👐 Hands High Early', x: 50, y: 68, color: '#8b5cf6' },
            { id: 'st', label: 'S', role: 'Target', action: '🎯 Target', x: 65, y: 28, color: '#3b82f6' }
          ],
          ball: { x: 50, y: 66, visible: true, arc: true, height: 2.8, from: { x: 50, y: 15 } },
          annotations: [{ text: 'High Driven Serve—Hold Ground!', x: 50, y: 48 }]
        },
        {
          name: 'Phase 2: Firm 10-Finger Overhead Receive',
          description: 'Libero steps forward and pushes clean overhead receive to Zone 2/3.',
          duration: 2300,
          players: [
            { id: 'lib', label: 'LIB', role: 'Passer', action: '⚡ Stiff Finger Push', x: 50, y: 65, color: '#8b5cf6' },
            { id: 'st', label: 'S', role: 'Target', action: '⭐ In-System', x: 65, y: 28, color: '#3b82f6' }
          ],
          ball: { x: 65, y: 28, visible: true, arc: true, height: 3, from: { x: 50, y: 65 } },
          annotations: [{ text: 'Clean Overhead Serve Receive! 👐', x: 58, y: 38 }]
        }
      ]
    }
  },

  {
    id: 'pass-blind-net-sheet-reaction',
    title: 'Turn-and-Find Delayed-Read Serve Receive',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 5,
    maxPlayers: 14,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Whistle'],
    overview: 'Accelerates visual tracking and trajectory reading by denying passers a view of the server’s toss—passers spin around on contact sound/whistle to locate and pass the ball.',
    setup: '3 passers stand in Zones 5, 6, 1 facing AWAY toward their own back wall. Live servers stand on Side B baseline.',
    instructions: [
      'Server tosses and contacts the serve; the instant the server’s hand hits the ball (loud pop or coach whistle), passers spin 180° to face the net.',
      'Passers must instantly locate the ball cresting the net, communicate seam responsibility, and pass to Zone 2/3.',
      'Score +1 for every playable 2- or 3-point pass out of 10 serves.'
    ],
    coachingKeys: [
      'Spin low in athletic stance—do not pop straight up tall when turning around!',
      'Eyes lock on the white net tape first to pick up ball speed and spin immediately.',
      'Eliminates over-thinking and forces pure athletic instinct.'
    ],
    variations: [
      'Drape a bedsheet/tarp over the top half of the net for true "Blind Volleyball" trajectory reading!',
      'Front-row blockers stand directly in passers’ line of sight to simulate crowded tournament screens.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Passers Facing Away Until Contact',
          description: 'Server strikes ball; passers hear contact pop and spin 180°.',
          duration: 2100,
          players: [
            { id: 'sv', label: 'Server', role: 'Server', action: '💥 Contact Pop!', x: 35, y: 10, color: '#3b82f6' },
            { id: 'p5', label: 'P5', role: 'Passer', action: '🔄 180° Spin', x: 25, y: 78, color: '#f97316' },
            { id: 'p6', label: 'LIB', role: 'Libero', action: '🔄 180° Spin', x: 50, y: 80, color: '#8b5cf6' },
            { id: 'p1', label: 'P1', role: 'Passer', action: '🔄 180° Spin', x: 75, y: 78, color: '#10b981' }
          ],
          ball: { x: 45, y: 48, visible: true, arc: true, height: 2.8, from: { x: 35, y: 10 } },
          annotations: [{ text: 'Spin & Locate Ball Over Tape! 👀', x: 50, y: 60 }]
        },
        {
          name: 'Phase 2: Rapid Read & Target Pass',
          description: 'Right-back passer tracks late flight and delivers clean pass to target.',
          duration: 2400,
          players: [
            { id: 'sv', label: 'Server', role: 'Server', action: '👀 Watch', x: 35, y: 12, color: '#3b82f6' },
            { id: 'p5', label: 'P5', role: 'Passer', action: '👀 Cover', x: 25, y: 78, color: '#f97316' },
            { id: 'p6', label: 'LIB', role: 'Libero', action: '🗣️ "YOURS!"', x: 54, y: 78, color: '#8b5cf6' },
            { id: 'p1', label: 'P1', role: 'Passer', action: '🏐 Quick Read Pass', x: 70, y: 74, color: '#10b981' }
          ],
          ball: { x: 64, y: 56, visible: true, arc: true, height: 2.6, from: { x: 70, y: 74 } },
          annotations: [{ text: 'Elite Visual Pickup Speed ⚡', x: 62, y: 66 }]
        }
      ]
    }
  },

  {
    id: 'serve-sideline-to-sideline',
    title: 'Flat Tape-Skimmer Serving Window (Ribbon Drill)',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Intermediate',
    intensity: 'Moderate',
    minPlayers: 3,
    maxPlayers: 16,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Elastic Cord / Ribbon Tied 24" Above Net'],
    overview: 'Eliminates lollipop high-arc serves by stretching an elastic cord 2 feet above the top net tape—forcing servers to drive laser-flat serves through the narrow window!',
    setup: 'Tie a bright elastic cord or caution ribbon between the antennas 24 inches (18" for advanced) above the net tape. Servers line up on Side A.',
    instructions: [
      'Servers strike standing or jump-float serves that must pass BETWEEN the white net tape and the upper ribbon.',
      'Any ball going over the upper ribbon counts as 0 points (lollipop penalty), even if it lands in!',
      'Any serve zipping cleanly through the window and landing in deep Zones 1, 6, or 5 earns +2 points.',
      'Goal: Hit 7 out of 10 serves cleanly through the tape-skimmer window.'
    ],
    coachingKeys: [
      'Contact behind the middle of the ball with your shoulder stacked forward—do not lean back!',
      'Flat trajectory cuts the opponent passer’s reaction time nearly in half.',
      'Aim at the back wall at chest height to visualize a laser line through the window.'
    ],
    variations: [
      'Lower the cord to 16 inches above the tape for varsity servers.',
      'Add diagonal cross-court serving from Zone 1 corner to Zone 1 corner.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Aim Through 24-Inch Net Window',
          description: 'Server aligns flat palm strike aimed between net tape and upper ribbon.',
          duration: 2200,
          players: [
            { id: 's1', label: 'S1', role: 'Server', action: '🎯 Laser Line', x: 28, y: 94, color: '#3b82f6' },
            { id: 's2', label: 'S2', role: 'Server', action: '🏹 Ready', x: 72, y: 94, color: '#06b6d4' }
          ],
          ball: { x: 42, y: 50, visible: true, arc: false, height: 1.8 },
          annotations: [{ text: '24" Ribbon Window Over Net 🎗️', x: 50, y: 42 }]
        },
        {
          name: 'Phase 2: Deep Flat Drive Lands Baseline',
          description: 'Serve zips flat through window and drops deep in Zone 1.',
          duration: 2300,
          players: [
            { id: 's1', label: 'S1', role: 'Server', action: '✅ Flat Follow', x: 28, y: 92, color: '#3b82f6' },
            { id: 's2', label: 'S2', role: 'Server', action: '🏐 Next Rep', x: 72, y: 94, color: '#06b6d4' }
          ],
          ball: { x: 74, y: 15, visible: true, arc: true, height: 1.8, from: { x: 42, y: 50 } },
          annotations: [{ text: 'Zero Lollipop—Pure Flat Laser! ⚡', x: 64, y: 22 }]
        }
      ]
    }
  },

  {
    id: 'pass-21-countdown-pressure',
    title: '21-Point 6-Rotation Serve Receive Countdown',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 8,
    maxPlayers: 16,
    durationMinutes: 18,
    equipment: ['Volleyballs', 'Score Flipper'],
    overview: 'Full-team rotation receive audit where the starting lineup begins at 21 points and subtracts pass grades (3, 2, 1) across all 6 rotations while aces add points back!',
    setup: 'Full 6-player lineup (plus Libero) on Side A starting in Rotation 1 receive formation. 3–4 live servers on Side B.',
    instructions: [
      'Scoreboard starts at 21. Servers serve live into Rotation 1 receive.',
      'Coach grades every pass: Perfect in-system pass = -3, Good 2-option pass = -2, Out-of-system playable = -1, Overpass/Ace = +2 penalty!',
      'Every time the team subtracts at least 4 points in a rotation, shout "ROTATE!" so all 6 rotations (including tricky overlap stacks) get tested.',
      'Goal: Reach exactly 0 or below within 12 minutes!'
    ],
    coachingKeys: [
      'Verify legal overlap rules in every rotation before the server contacts the ball.',
      'Front-row outside hitters in receive must pass FIRST, then transition wide to hit.',
      'Identify your weakest passing rotation immediately so you know where to spend extra reps.'
    ],
    variations: [
      'Play out the attack after every pass—add an extra -1 bonus for a first-ball kill!',
      'Start at 30 points for advanced varsity squads.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Legal Receive Stack & Setter Release',
          description: 'Full 6-player unit holds legal overlap, then setter releases on whistle.',
          duration: 2300,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '🏃 Release to Net', x: 78, y: 78, color: '#a855f7', path: [{ x: 78, y: 78 }, { x: 65, y: 28 }] },
            { id: 'p5', label: 'OH1', role: 'Passer', action: '🛡️ Cup Left', x: 24, y: 74, color: '#f97316' },
            { id: 'lib', label: 'LIB', role: 'Libero', action: '🛡️ Cup Mid', x: 48, y: 78, color: '#8b5cf6' },
            { id: 'p2', label: 'OH2', role: 'Passer', action: '🛡️ Dropped Back', x: 72, y: 68, color: '#f97316' }
          ],
          ball: { x: 48, y: 22, visible: true, arc: false, height: 2.8 },
          annotations: [{ text: 'Countdown Score: 21 ➔ 0 📊', x: 48, y: 40 }]
        },
        {
          name: 'Phase 2: 3-Point Pass Subtracts 3 & Rotate!',
          description: 'Dropped-back OH nails a 3-point pass to setter target!',
          duration: 2400,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '⭐ Catch (-3 Pts)', x: 65, y: 28, color: '#a855f7' },
            { id: 'p5', label: 'OH1', role: 'Passer', action: '👀 Cover', x: 24, y: 74, color: '#f97316' },
            { id: 'lib', label: 'LIB', role: 'Libero', action: '👀 Cover', x: 48, y: 78, color: '#8b5cf6' },
            { id: 'p2', label: 'OH2', role: 'Passer', action: '🏐 3-Pt Pass', x: 72, y: 68, color: '#f97316', path: [{ x: 72, y: 68 }, { x: 78, y: 32 }] }
          ],
          ball: { x: 65, y: 28, visible: true, arc: true, height: 2.9, from: { x: 72, y: 68 } },
          annotations: [{ text: '-3 Points! Next Rotation 🔄', x: 52, y: 22 }]
        }
      ]
    }
  },

  {
    id: 'serve-fatigue-sprint-clutch',
    title: 'Elevated Heart-Rate Routine & Clutch Serving',
    category: 'serving_passing',
    categoryLabel: 'Serving & Passing',
    difficulty: 'Advanced',
    intensity: 'Maximum',
    minPlayers: 2,
    maxPlayers: 16,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Target Mats'],
    overview: 'Simulates serving after an exhausting 45-second tournament rally by elevating heart rate with sprints/block jumps and training a 5-second breath routine to hit the called zone.',
    setup: 'Servers start at the net. Ball cart sits behind the baseline; target mats sit in Zones 1 & 5 on Side B.',
    instructions: [
      'Player performs 3 explosive block jumps at the net, turns, and sprints full speed back behind the baseline.',
      'Grab a ball immediately—you have exactly 8 seconds (official ref whistle window) to serve!',
      'Execute your personal pre-serve routine (e.g., 2 bounces, 1 deep belly breath, lock eyes on target) and serve to the coach’s called zone.',
      'Track team make percentage: Championship goal is 90%+ in-bounds at game heart rate!'
    ],
    coachingKeys: [
      'Never rush the toss when winded—use your full 8-second window to slow your exhale.',
      'Pick a tiny specific visual spot (antenna stripe or corner junction) rather than vaguely aiming "over".',
      'Routine builds composure at 23-24 in the 3rd set.'
    ],
    variations: [
      'Team FT-style closer at end of practice: Everyone watches one teammate hit a clutch corner serve to end practice on a win!'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: 3 Block Jumps & Baseline Sprint',
          description: 'Player finishes block jumps at net and sprints to baseline at 165 BPM.',
          duration: 2100,
          players: [
            { id: 'cl', label: 'Server', role: 'Clutch', action: '🏃 Sprint Back', x: 50, y: 54, color: '#ef4444', path: [{ x: 50, y: 54 }, { x: 65, y: 94 }] }
          ],
          ball: { x: 65, y: 94, visible: true, arc: false, height: 1 },
          annotations: [{ text: 'Heart Rate High ➔ 8s Whistle Clock ⏱️', x: 50, y: 74 }]
        },
        {
          name: 'Phase 2: Breath Routine & Ice-Cold Strike',
          description: 'Server takes calming breath, executes clean routine, and nails Deep Zone 5.',
          duration: 2500,
          players: [
            { id: 'cl', label: 'Server', role: 'Clutch', action: '🧊 Composed Serve', x: 65, y: 92, color: '#10b981' }
          ],
          ball: { x: 22, y: 16, visible: true, arc: true, height: 3.1, from: { x: 65, y: 92 } },
          annotations: [{ text: 'CLUTCH CORNER MAKE! 🧊🎯', x: 32, y: 22 }]
        }
      ]
    }
  }
];
