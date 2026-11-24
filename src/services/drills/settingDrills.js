/**
 * Category 4: Setting & Transition Drills (16 Unique Drills: 5 Existing + 11 Brand-New)
 */

export const SETTING_DRILLS = [
  {
    id: 'set-out-of-system-wheel',
    title: 'Setter Out-of-System Wheel & Back-Set Accuracy',
    category: 'setting',
    categoryLabel: 'Setting & Transition',
    difficulty: 'Advanced',
    intensity: 'Moderate',
    minPlayers: 4,
    maxPlayers: 10,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Target Hoops / Antennas', 'Ball Cart'],
    overview: 'Specialized setting drill training setters to sprint off the net to retrieve imperfect passes (Zones 5, 6, 1) and deliver clean, hittable sets to both pins (Zone 4 and Zone 2).',
    setup: 'Setter starts at home base (Zone 2/3). Coach tosses balls to various off-net locations: 10ft off, deep Zone 6, and tight to Zone 4 antenna.',
    instructions: [
      'Coach tosses varied passes away from the target spot.',
      'Setter tracks ball with fast footwork (Right-Left-Right), squares shoulders to the Left Front antenna.',
      'Setter makes contact above forehead, using strong wrist and leg extension to push high-ball to Zone 4 (Outside) or back-set to Zone 2 (Opposite).',
      'Hitters at the pins catch or hit the sets to verify tempo and distance from net (3 feet off net).',
      'Setter must complete 10 consecutive accurate sets to both pins.'
    ],
    coachingKeys: [
      'Always square hips and shoulders to the left antenna, even when setting backward.',
      'Contact ball with soft, dish-shaped hands directly above hairline.',
      'Use legs to power long sets across the court rather than pushing with elbows.'
    ],
    variations: [
      'Jump Setting: Setter must jump set all balls within 10ft of the net.',
      'Blind Call: Coach shouts "FOUR!" or "TWO!" in mid-air to test reactionary setting.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Off-Net Toss to 12ft Line',
          description: 'Pass is pushed 12ft off net into Zone 6.',
          duration: 2000,
          players: [
            { id: 's1', label: 'Setter', role: 'Setter', action: '🏃 Sprint Off Net', x: 65, y: 30, color: '#a855f7', path: [{ x: 65, y: 30 }, { x: 45, y: 55 }] },
            { id: 'c1', label: 'Coach', role: 'Toss', action: '🏐 Off-Net Toss', x: 50, y: 80, color: '#64748b' },
            { id: 'opp', label: 'OPP', role: 'Hitter', action: '👀 Ready Pin', x: 82, y: 42, color: '#f97316' }
          ],
          ball: { x: 45, y: 55, visible: true, arc: true, height: 2.5, from: { x: 50, y: 80 } },
          annotations: [{ text: 'Off-Net Pass (12ft Off)', x: 45, y: 63 }]
        },
        {
          name: 'Phase 2: Setter Sprint & Square Up',
          description: 'Setter sprints to ball, establishes base, and squares to Zone 4.',
          duration: 2500,
          players: [
            { id: 's1', label: 'Setter', role: 'Setter', action: '📐 Square Base', x: 45, y: 55, color: '#a855f7' },
            { id: 'c1', label: 'Coach', role: 'Toss', action: '👀 Watching', x: 50, y: 80, color: '#64748b' },
            { id: 'opp', label: 'OPP', role: 'Hitter', action: '🏃 Approach', x: 82, y: 36, color: '#f97316' }
          ],
          ball: { x: 45, y: 52, visible: true, arc: false, height: 1.5 },
          annotations: [{ text: 'Hands Above Hairline 🏐', x: 45, y: 46 }]
        },
        {
          name: 'Phase 3: Back-Set Delivery to Right Side',
          description: 'Setter pushes high back-set to Zone 2 antenna.',
          duration: 2500,
          players: [
            { id: 's1', label: 'Setter', role: 'Setter', action: '🏐 Back-Set Push', x: 45, y: 55, color: '#a855f7' },
            { id: 'c1', label: 'Coach', role: 'Toss', action: '✅ Good Set', x: 50, y: 80, color: '#64748b' },
            { id: 'opp', label: 'OPP', role: 'Hitter', action: '💥 Attack Swing', x: 80, y: 28, color: '#f97316' }
          ],
          ball: { x: 80, y: 25, visible: true, arc: true, height: 3, from: { x: 45, y: 52 } },
          annotations: [{ text: 'Pinpoint Back-Set to Zone 2 🏐', x: 72, y: 20 }]
        }
      ]
    }
  },

  {
    id: 'set-middle-slide-tempo',
    title: 'Setter-Middle Slide Connection (Zone 2 Antenna Cut)',
    category: 'setting',
    categoryLabel: 'Setting & Transition',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 8,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net', 'Target Ring'],
    overview: 'High-level offensive connection drill training Middle Blockers to run a fast slide approach behind the setter to the right antenna, hitting off one foot.',
    setup: 'Setter in Zone 2/3. Middle Blocker starts in Zone 3. Passer/Coach in Zone 6.',
    instructions: [
      'Passer passes ball to Setter in Zone 2/3.',
      'As ball leaves passer hands, Middle Blocker cuts behind setter toward Zone 2 right antenna.',
      'Middle takes off explosively from Left foot (one-foot takeoff), drifting laterally along the net.',
      'Setter pushes flat, fast back-set right into Middle hitting window.',
      'Middle spikes sharp cross-court or down the line.'
    ],
    coachingKeys: [
      'Middle must take off on the LEFT foot like a basketball layup.',
      'Setter sets the ball with a flat arc that meets the middle at peak jump.'
    ],
    variations: [
      'Add a live blocker who must read whether middle is running slide or quick 51.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Pass & Middle Slide Cut',
          description: 'Middle cuts behind setter as pass enters Zone 2/3.',
          duration: 2200,
          players: [
            { id: 'mb', label: 'MB', role: 'Hitter', action: '🏃 Cut Behind', x: 45, y: 30, color: '#f97316', path: [{ x: 45, y: 30 }, { x: 82, y: 25 }] },
            { id: 's', label: 'Setter', role: 'Setter', action: '🏐 Jump Setting', x: 65, y: 28, color: '#a855f7' }
          ],
          ball: { x: 65, y: 28, visible: true, arc: true, height: 2.2, from: { x: 50, y: 75 } },
          annotations: [{ text: 'Slide Cut Behind Setter 🏃', x: 60, y: 38 }]
        },
        {
          name: 'Phase 2: One-Foot Takeoff & Slide Spike',
          description: 'Middle leaps off one foot at right antenna and spikes.',
          duration: 2500,
          players: [
            { id: 'mb', label: 'MB', role: 'Hitter', action: '💥 1-Foot Spike', x: 82, y: 25, color: '#f97316' },
            { id: 's', label: 'Setter', role: 'Setter', action: '👀 Follow Ball', x: 65, y: 28, color: '#a855f7' }
          ],
          ball: { x: 25, y: 80, visible: true, arc: true, height: 2, from: { x: 82, y: 25 } },
          annotations: [{ text: 'UNSTOPPABLE SLIDE KILL! ⚡', x: 34, y: 75 }]
        }
      ]
    }
  },

  {
    id: 'set-pipe-backrow-tempo',
    title: 'Back-Row Pipe Attack & Middle Decoy Timing',
    category: 'setting',
    categoryLabel: 'Setting & Transition',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 5,
    maxPlayers: 12,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Trains offensive synchronization where Middle Blocker jumps for a quick decoy while the back-row Outside Hitter leaps from behind the 10ft line in Zone 8 for a high-speed pipe kill.',
    setup: 'Setter in Zone 2/3, Middle in Zone 3, Pipe Hitter in Zone 6/8 (Middle Back behind 10ft line).',
    instructions: [
      'Pass delivered to Setter.',
      'Middle blocker leaps for quick 51 set, drawing the opposing middle blocker.',
      'Setter pushes fast 2nd-tempo set into middle back (3 feet behind 10ft line).',
      'Pipe hitter leaps from behind 10ft line, contacts ball at peak height, and spikes down into deep corners.'
    ],
    coachingKeys: [
      'Middle must jump with full intent to sell the fake block.',
      'Pipe hitter must not step on the 10ft line before takeoff.'
    ],
    variations: [
      'Bic Set: Super-fast 1st tempo pipe set where back-row hitter jumps simultaneously with middle.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Middle Decoy Jump & Pipe Approach',
          description: 'Middle jumps on quick set while pipe hitter approaches Zone 6.',
          duration: 2400,
          players: [
            { id: 'mb', label: 'MB', role: 'Decoy', action: '💥 Decoy Jump', x: 48, y: 22, color: '#f97316' },
            { id: 'pipe', label: 'OH', role: 'Pipe Hitter', action: '🚀 10ft Takeoff', x: 50, y: 55, color: '#3b82f6', path: [{ x: 50, y: 75 }, { x: 50, y: 48 }] },
            { id: 's', label: 'Setter', role: 'Setter', action: '🏐 Push Pipe', x: 65, y: 28, color: '#a855f7' }
          ],
          ball: { x: 50, y: 46, visible: true, arc: true, height: 2.8, from: { x: 65, y: 28 } },
          annotations: [{ text: 'Middle Draws Blockers! 🎯', x: 46, y: 32 }]
        },
        {
          name: 'Phase 2: Pipe Spike Over Net',
          description: 'Pipe hitter contacts at peak height and hits past block.',
          duration: 2400,
          players: [
            { id: 'mb', label: 'MB', role: 'Decoy', action: '👀 Landing', x: 48, y: 22, color: '#f97316' },
            { id: 'pipe', label: 'OH', role: 'Pipe Hitter', action: '💥 PIPE SPIKE', x: 50, y: 46, color: '#3b82f6' },
            { id: 's', label: 'Setter', role: 'Setter', action: '👀 Cover', x: 65, y: 28, color: '#a855f7' }
          ],
          ball: { x: 78, y: 84, visible: true, arc: true, height: 2, from: { x: 50, y: 46 } },
          annotations: [{ text: 'THUNDEROUS PIPE KILL! 💥', x: 72, y: 78 }]
        }
      ]
    }
  },

  {
    id: 'set-dump-tactics',
    title: 'Left-Handed Setter Tip & Power Dump Drill',
    category: 'setting',
    categoryLabel: 'Setting & Transition',
    difficulty: 'Intermediate',
    intensity: 'Moderate',
    minPlayers: 3,
    maxPlayers: 8,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Drill for front-row setters to disguise 2nd-contact setter dumps into deep Zone 4 corner or short Zone 2 campfire hole.',
    setup: 'Setter in front-row Zone 2/3. Defense set up on opposite side.',
    instructions: [
      'Pass delivered tight to net (1-2 feet off).',
      'Setter jumps with both hands high, appearing to set to outside pin.',
      'At peak jump, setter flicks left hand / wrist to push ball into open deep corner (Zone 4) or short tip over block.',
      'Execute 10 dumps: 5 power pushes to deep corner, 5 soft tips over blocker hands.'
    ],
    coachingKeys: [
      'Disguise is everything—keep both hands up until the microsecond of contact.',
      'Eye the blockers: dump when middle commits early to the quick hitter.'
    ],
    variations: [
      'Live middle blocker who jumps on setter to test decision making.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Setter Jump Set Disguise',
          description: 'Setter leaps with 2 hands up as if setting outside pin.',
          duration: 2200,
          players: [
            { id: 's', label: 'Setter', role: 'Setter', action: '🏐 Jump Disguise', x: 65, y: 53, color: '#a855f7' },
            { id: 'opp', label: 'Opp MB', role: 'Blocker', action: '👀 Reading', x: 50, y: 45, color: '#ef4444' }
          ],
          ball: { x: 65, y: 52, visible: true, arc: false, height: 2.5 },
          annotations: [{ text: 'Both Hands Up High', x: 65, y: 62 }]
        },
        {
          name: 'Phase 2: Left-Hand Power Dump to Deep Corner',
          description: 'Setter flicks left hand and dumps ball into deep corner.',
          duration: 2500,
          players: [
            { id: 's', label: 'Setter', role: 'Setter', action: '💥 Left-Hand Dump', x: 65, y: 53, color: '#a855f7' },
            { id: 'opp', label: 'Opp MB', role: 'Blocker', action: '😮 Fooled!', x: 50, y: 45, color: '#ef4444' }
          ],
          ball: { x: 18, y: 16, visible: true, arc: true, height: 2, from: { x: 65, y: 52 } },
          annotations: [{ text: 'SNEAKY SETTER DUMP! 🎯 (+Point)', x: 28, y: 22 }]
        }
      ]
    }
  },

  {
    id: 'set-wall-triangle-dishes',
    title: 'Wall Setting Window & Finger Cushioning',
    category: 'setting',
    categoryLabel: 'Setting & Transition',
    difficulty: 'Beginner',
    intensity: 'Low',
    minPlayers: 1,
    maxPlayers: 12,
    durationMinutes: 8,
    equipment: ['1 Volleyball per player', 'Wall'],
    overview: 'Solo setting drill building soft hand dish shape, 10-finger contact, and wrist cushioning against a gym wall.',
    setup: 'Player stands 3 feet from wall with hands shaped in a triangle window 2 inches above hairline.',
    instructions: [
      'Rapid-set the ball against the wall with soft finger pads (no palm slap).',
      'Thumbs and index fingers form a diamond/triangle window around the ball.',
      'Extend wrists and elbows smoothly into each wall push.',
      'Perform 50 continuous rapid wall sets.'
    ],
    coachingKeys: [
      'Contact ball with pads of all 10 fingers—thumbs must point back toward eyes.',
      'Listen for silent contact—loud slapping means too much palm.'
    ],
    variations: [
      'One-handed setting against wall to develop weak hand finger strength.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Rapid Wall Setting Dishes',
          description: 'Player executes rapid soft-finger sets against wall target.',
          duration: 2000,
          players: [
            { id: 's', label: 'Setter', role: 'Setter', action: '🏐 10-Finger Dishes', x: 50, y: 65, color: '#a855f7' }
          ],
          ball: { x: 50, y: 25, visible: true, arc: true, height: 1.5, from: { x: 50, y: 65 } },
          annotations: [{ text: 'Rapid Finger Dishes 👐', x: 50, y: 34 }]
        }
      ]
    }
  },

  // =========================================================================
  // 11 BRAND-NEW SETTING & TRANSITION DRILLS
  // =========================================================================
  {
    id: 'set-libero-bump-set-10ft',
    title: 'Libero 10ft-Line Rule Mastery: Overhead vs Bump-Set',
    category: 'setting',
    categoryLabel: 'Setting & Transition',
    difficulty: 'Intermediate',
    intensity: 'Moderate',
    minPlayers: 4,
    maxPlayers: 10,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net', '10ft Line Tape'],
    overview: 'Essential official-rules drill training Liberos NEVER to hand-set in front of the 10ft attack line (illegal if attacked above the net!)—switching automatically to a jump bump-set inside the 10ft zone or overhead hands behind it!',
    setup: 'Setter digs first ball in Zone 1. Libero starts in Zone 5. Live Outside Hitter in Zone 4 and Right Side in Zone 2.',
    instructions: [
      'Coach hits at Zone 1 Setter, who digs the ball either IN FRONT OF or BEHIND the 10ft attack line.',
      'Rule Check A (Dig lands IN FRONT of 10ft line): Libero sprints in, locks forearms, and delivers a high arching BUMP-SET 4ft off the net to Zone 4 or Zone 2!',
      'Rule Check B (Dig stays BEHIND 10ft line): Libero plants both feet behind the 10ft stripe and delivers a crisp OVERHEAD finger set to the pin!',
      'Hitters swing full power—any illegal front-zone Libero finger set results in an immediate referee whistle!'
    ],
    coachingKeys: [
      'Know where your toes are relative to the 10ft line BEFORE the ball drops—if in doubt, jump slightly from behind the line or bump-set!',
      'Leave out-of-system bump-sets 4–5 feet off the net and 3 feet inside the antenna so your hitter never gets trapped.',
      'Square your hips to the target pin before lifting with legs.'
    ],
    variations: [
      'Back-set bump-set to Opposite in Zone 2 for advanced Liberos.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Setter Digs Ball Inside 10ft Zone',
          description: 'Setter digs Ball 1 forward; Libero sprints across reading the 10ft line.',
          duration: 2100,
          players: [
            { id: 's', label: 'S', role: 'Z1 Dig', action: '🛡️ First Touch', x: 76, y: 66, color: '#a855f7' },
            { id: 'lib', label: 'LIB', role: '2nd Ball', action: '🏃 Inside 10ft!', x: 28, y: 70, color: '#8b5cf6', path: [{ x: 28, y: 70 }, { x: 48, y: 36 }] },
            { id: 'oh', label: 'OH', role: 'Hitter', action: '🏃 Approach Prep', x: 16, y: 58, color: '#f97316' }
          ],
          ball: { x: 48, y: 36, visible: true, arc: true, height: 2.8, from: { x: 76, y: 66 } },
          annotations: [{ text: 'Inside 10ft Line = MUST Bump-Set! ⚠️', x: 52, y: 50 }]
        },
        {
          name: 'Phase 2: Legal High Bump-Set to Outside Pin',
          description: 'Libero locks platform inside 10ft zone and delivers legal high 4-ball.',
          duration: 2400,
          players: [
            { id: 's', label: 'S', role: 'Z1 Dig', action: '👀 Cover', x: 74, y: 62, color: '#a855f7' },
            { id: 'lib', label: 'LIB', role: '2nd Ball', action: '🏐 Legal Bump-Set', x: 48, y: 36, color: '#8b5cf6' },
            { id: 'oh', label: 'OH', role: 'Hitter', action: '💥 Legal Full Swing!', x: 20, y: 28, color: '#f97316' }
          ],
          ball: { x: 20, y: 28, visible: true, arc: true, height: 3.2, from: { x: 48, y: 36 } },
          annotations: [{ text: '4ft Off Net—Clean Legal Kill! ✅', x: 34, y: 22 }]
        }
      ]
    }
  },

  {
    id: 'set-jump-setting-neutral-posture',
    title: 'Jump-Setting Neutral Spine & Late-Release Disguise',
    category: 'setting',
    categoryLabel: 'Setting & Transition',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 10,
    durationMinutes: 14,
    equipment: ['Volleyballs', 'Net', '2 Pin Targets'],
    overview: 'Teaches advanced setters to jump-set with identical neutral body posture whether setting Zone 4, Middle Quick, or Back-Set Zone 2—freezing opposing middle blockers!',
    setup: 'Setter at Zone 2/3, Hitters/Targets at Zone 4, Zone 3, and Zone 2. Coach passes in-system balls from Zone 6.',
    instructions: [
      'Setter plants Left-Right footwork under the ball and jumps straight up with hands high above forehead.',
      'Maintain a flat, vertical spine in mid-air—do NOT arch your back early when back-setting!',
      'Release at the peak of the jump using pure wrist/thumb flick forward (Zone 4) or thumbs-back flick (Zone 2).',
      'Video/Partner check on iPad Mini: Can an opposing blocker sitting across the net guess front vs back before release?'
    ],
    coachingKeys: [
      'Contact the ball at the exact top of your jump—setting on the way down kills tempo and accuracy.',
      'Identical contact point (2 inches in front of hairline) hides back-sets until the ball leaves your fingertips.',
      'Jump setting speeds up your offense by 0.25 seconds on every play.'
    ],
    variations: [
      'Live opposing middle blocker awards +1 to setter every time the blocker leans the wrong way!'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Left-Right Plant & Vertical Jump',
          description: 'Setter gets feet under pass and jumps with neutral vertical posture.',
          duration: 2100,
          players: [
            { id: 's', label: 'S', role: 'Jump Setter', action: '🚀 Neutral Jump', x: 64, y: 28, color: '#a855f7' },
            { id: 'oh', label: 'OH', role: 'Left Pin', action: '🏃 Approach', x: 20, y: 40, color: '#f97316', path: [{ x: 20, y: 40 }, { x: 20, y: 26 }] },
            { id: 'rs', label: 'RS', role: 'Right Pin', action: '🏃 Approach', x: 82, y: 40, color: '#f97316', path: [{ x: 82, y: 40 }, { x: 82, y: 26 }] }
          ],
          ball: { x: 64, y: 26, visible: true, arc: true, height: 2.8, from: { x: 48, y: 74 } },
          annotations: [{ text: 'Zero Back-Arch Tell! 🎭', x: 62, y: 38 }]
        },
        {
          name: 'Phase 2: Peak-Jump Wrist Flick to Pin',
          description: 'Setter disguises until peak height and whips fast tempo to Zone 4.',
          duration: 2300,
          players: [
            { id: 's', label: 'S', role: 'Jump Setter', action: '👐 Late Flick', x: 64, y: 28, color: '#a855f7' },
            { id: 'oh', label: 'OH', role: 'Left Pin', action: '💥 1-on-1 Swing!', x: 20, y: 26, color: '#f97316' },
            { id: 'rs', label: 'RS', role: 'Right Pin', action: '👀 Decoy', x: 82, y: 26, color: '#f97316' }
          ],
          ball: { x: 20, y: 26, visible: true, arc: true, height: 2.4, from: { x: 64, y: 28 } },
          annotations: [{ text: 'Opposing Middle Frozen—Solo Block! ⚡', x: 42, y: 20 }]
        }
      ]
    }
  },

  {
    id: 'set-quick-1-31-gap-connection',
    title: 'Middle "1-Ball" vs "31-Gap" Tempo Calibration',
    category: 'setting',
    categoryLabel: 'Setting & Transition',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 10,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Builds telepathic timing between Setter and Middle Blocker on two lethal quick attacks: the right-in-front "1-Ball" and the fast Zone 3/4 seam "31-Shoot".',
    setup: 'Setter at Zone 2/3, Middle Blocker at Zone 3/4 transition spot, Passer in Zone 6.',
    instructions: [
      'Rep 1 ("ONE!"): Middle approaches directly at the setter and is ALREADY IN THE AIR with hitting arm cocked high when the pass touches the setter’s hands; setter pops a 2ft quick right into the middle’s hand.',
      'Rep 2 ("31 GAP!"): Middle approaches fast into the gap halfway between Setter and Left Antenna (Zone 3/4 seam); setter shoots a flat quick ball into the seam to split opposing blockers.',
      'Alternate 5 reps of 1-Ball and 5 reps of 31-Gap, adjusting height to each middle’s exact reach.'
    ],
    coachingKeys: [
      'Middle owns timing by being EARLY and LOUD; Setter owns location by finding the middle’s raised hand!',
      'On a 31-Gap, keep your left shoulder open to the net so you can hit sharp cross OR turn wrist down the seam.',
      'Even if the setter doesn’t set you in a match, running hard 31 routes stretches the defense wide open.'
    ],
    variations: [
      'Add a Back-1 ("A-Quick" right behind the setter’s head) as option #3.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Middle Approaches Seam on Pass',
          description: 'As pass travels to setter, Middle explodes into the Zone 3/4 31-gap.',
          duration: 2100,
          players: [
            { id: 'p', label: 'LIB', role: 'Passer', action: '🏐 Dime Pass', x: 48, y: 74, color: '#8b5cf6' },
            { id: 's', label: 'S', role: 'Setter', action: '👐 Hands Ready', x: 64, y: 26, color: '#a855f7' },
            { id: 'mb', label: 'MB', role: 'Middle', action: '🚀 "31! 31!"', x: 44, y: 44, color: '#f97316', path: [{ x: 44, y: 44 }, { x: 38, y: 24 }] }
          ],
          ball: { x: 64, y: 26, visible: true, arc: true, height: 2.7, from: { x: 48, y: 74 } },
          annotations: [{ text: 'Middle Jumps BEFORE Set Release!', x: 46, y: 54 }]
        },
        {
          name: 'Phase 2: Flat Shoot Into 31 Seam',
          description: 'Setter shoots flat quick ball into gap; Middle terminates through open seam.',
          duration: 2200,
          players: [
            { id: 'p', label: 'LIB', role: 'Passer', action: '👀 Cover', x: 48, y: 70, color: '#8b5cf6' },
            { id: 's', label: 'S', role: 'Setter', action: '⚡ Shoot 31', x: 64, y: 26, color: '#a855f7' },
            { id: 'mb', label: 'MB', role: 'Middle', action: '💥 Seam Hammer!', x: 38, y: 24, color: '#f97316' }
          ],
          ball: { x: 38, y: 24, visible: true, arc: true, height: 1.9, from: { x: 64, y: 26 } },
          annotations: [{ text: 'FAST 31-GAP TERMINATION! 💥', x: 44, y: 18 }]
        }
      ]
    }
  },

  {
    id: 'set-62-backrow-penetration',
    title: '6-2 Back-Row Setter Penetration Routes (Rotations 1, 2, 3)',
    category: 'setting',
    categoryLabel: 'Setting & Transition',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 5,
    maxPlayers: 12,
    durationMinutes: 14,
    equipment: ['Volleyballs', 'Net', 'Cones'],
    overview: 'Essential for 6-2 teams! Rehearses the exact legal overlap starting spots and curved penetration sprint paths for back-row setters pushing from Zone 1, Zone 6, and Zone 5.',
    setup: 'Place Setter + corresponding front-row partner in legal overlap for Rotation 1 (Zone 1 behind RS), Rotation 2 (Zone 6 behind MB), and Rotation 3 (Zone 5 behind OH).',
    instructions: [
      'Coach acts as server across the net holding ball ready to serve.',
      'Setter freezes in legal overlap (not ahead of front-row counterpart, not past left/right neighbor).',
      'At the exact moment Coach’s hand strikes the serve, Setter sprints along an inside curved path (staying OUT of the passers’ vision lanes!) to Zone 2/3 home base.',
      'Brake with Right-Left plant facing Zone 4 BEFORE the pass peaks, and set one of 3 live front-row hitters!',
      'Run 4 reps from Zone 1, 4 from Zone 6, and 4 from Zone 5 (the longest sprint!).'
    ],
    coachingKeys: [
      'Never leave BEFORE serve contact (overlap whistle!), and never hesitate AFTER contact.',
      'From Zone 5 (Rotation 3), curve in front of your passers near the 10ft line so you never cross through a passer’s platform.',
      'Arrive early enough to set with calm, stopped feet—not flying sideways into the net.'
    ],
    variations: [
      'Coach serves short at the running setter’s lane to test emergency communication.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Legal Overlap Hold in Zone 5 (Rot 3)',
          description: 'Setter tucks legally behind front-row OH in Zone 5 waiting for serve strike.',
          duration: 2100,
          players: [
            { id: 'oh', label: 'OH', role: 'Front Left', action: '🛡️ Pass & Hit', x: 22, y: 62, color: '#f97316' },
            { id: 's', label: 'S', role: 'Z5 Setter', action: '🏃 Sprint on Contact!', x: 18, y: 68, color: '#a855f7', path: [{ x: 18, y: 68 }, { x: 65, y: 26 }] },
            { id: 'lib', label: 'LIB', role: 'Passer', action: '🛡️ Mid Cup', x: 50, y: 76, color: '#8b5cf6' },
            { id: 'rs', label: 'RS', role: 'Right Pin', action: '👀 Ready Pin', x: 82, y: 30, color: '#3b82f6' }
          ],
          ball: { x: 50, y: 20, visible: true, arc: false, height: 2.8 },
          annotations: [{ text: 'Leave ONLY on Serve Contact! ⚡', x: 42, y: 46 }]
        },
        {
          name: 'Phase 2: Brake at Target & Distribute 3-Hitter Offense',
          description: 'Setter beats pass to Zone 2/3, plants balanced, and sets Right Side.',
          duration: 2400,
          players: [
            { id: 'oh', label: 'OH', role: 'Front Left', action: '🚀 Approach', x: 20, y: 34, color: '#f97316' },
            { id: 's', label: 'S', role: 'Z5 Setter', action: '👐 Balanced Set', x: 65, y: 26, color: '#a855f7' },
            { id: 'lib', label: 'LIB', role: 'Passer', action: '✅ 3-Pt Pass', x: 50, y: 76, color: '#8b5cf6' },
            { id: 'rs', label: 'RS', role: 'Right Pin', action: '💥 Opposite Swing', x: 80, y: 26, color: '#3b82f6' }
          ],
          ball: { x: 80, y: 26, visible: true, arc: true, height: 2.6, from: { x: 65, y: 26 } },
          annotations: [{ text: 'Clean 6-2 Penetration—3 Hitters Live! 🎯', x: 56, y: 20 }]
        }
      ]
    }
  },

  {
    id: 'set-tight-net-one-hand-rescue',
    title: 'Tight-Pass Net-Tape Rescue & One-Hand Pop',
    category: 'setting',
    categoryLabel: 'Setting & Transition',
    difficulty: 'Advanced',
    intensity: 'Moderate',
    minPlayers: 3,
    maxPlayers: 8,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Saves tight passes brushed right onto the net mesh or top tape—teaching setters to turn sideways to the net, reach with the inside hand, and pop a hittable ball off the net without fouling.',
    setup: 'Setter at Zone 2/3. Coach stands in Zone 6 tossing passes tight onto the top tape and middle net mesh.',
    instructions: [
      'Scenario A (Top-Tape Tight Pass): Turn hips parallel to the net (left shoulder at net) so elbows don’t hit the mesh; jump and flick with right/inside hand straight UP and 3ft off the net to Middle or Outside.',
      'Scenario B (Low Into Net Mesh): Drop into a deep squat below the bottom net cable—let the ball rebound out of the net mesh first, then bump-set high behind you to Zone 4!',
      'Complete 8 clean net rescues without a single net violation.'
    ],
    coachingKeys: [
      'Back-row setters: NEVER jump and push a tight ball above the net plane if an opponent blocker touches it—instant illegal back-row block/attack fault! Stay grounded or bump-set off the net.',
      'Turning parallel to the net saves 90% of chest/elbow net fouls.',
      'Pull tight rescues 3–4 feet OFF the net so your hitter has room to swing.'
    ],
    variations: [
      'Add a live opposing middle blocker looking to joust—setter must rescue the ball before it crosses the plane!'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Over-Tight Pass Drifting Into Net',
          description: 'Pass travels right onto the net plane at Zone 3.',
          duration: 2100,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '📐 Turn Parallel', x: 58, y: 19, color: '#a855f7' },
            { id: 'oh', label: 'OH', role: 'Hitter', action: '⏳ Hold Approach', x: 20, y: 42, color: '#f97316' }
          ],
          ball: { x: 58, y: 17, visible: true, arc: true, height: 2.5, from: { x: 48, y: 74 } },
          annotations: [{ text: 'Tight Pass on Net Tape! 🚨', x: 58, y: 28 }]
        },
        {
          name: 'Phase 2: Inside-Hand Rescue Pulled Off Net',
          description: 'Setter pops ball off the net cleanly into Zone 4 hitting window.',
          duration: 2300,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '🖐️ 1-Hand Rescue', x: 58, y: 19, color: '#a855f7' },
            { id: 'oh', label: 'OH', role: 'Hitter', action: '💥 Clean Swing!', x: 22, y: 28, color: '#f97316' }
          ],
          ball: { x: 22, y: 28, visible: true, arc: true, height: 2.9, from: { x: 58, y: 19 } },
          annotations: [{ text: 'Zero Net Foul—Playable Pin Set! ✅', x: 40, y: 34 }]
        }
      ]
    }
  },

  {
    id: 'set-4-tempo-target-hoops',
    title: '4-Tempo Precision Ladder (High 4, Go, Quick 1, Back 2)',
    category: 'setting',
    categoryLabel: 'Setting & Transition',
    difficulty: 'Intermediate',
    intensity: 'Moderate',
    minPlayers: 3,
    maxPlayers: 9,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Target Catchers at Pins & Middle'],
    overview: 'Trains setters to dial in distinct trajectory heights and speeds by cycling sequentially through 4 offensive tempos in one unbroken 4-ball rhythm.',
    setup: 'Setter at home base; catchers/hitters stationed at Zone 4 antenna, Zone 3 middle, and Zone 2 right antenna.',
    instructions: [
      'Ball 1 — "FOUR": High 16ft outside moon-arc landing 3ft inside left antenna and 3ft off net.',
      'Ball 2 — "GO / HUT": Fast 9ft shoot-tempo set zipping flat to the left pin.',
      'Ball 3 — "ONE": Crisp 2ft vertical pop directly in front of setter for the middle.',
      'Ball 4 — "RED / BACK TWO": High arching back-set to the right-side pin.',
      'Complete 3 full 4-ball ladders (12 balls) grading location accuracy out of 12!'
    ],
    coachingKeys: [
      'Change tempo with WRIST SPEED and LEG EXTENSION—not by dropping your hands down to your chest!',
      'Keep every pin set 2–3 feet inside the antenna so hitters have both line and cross shots.',
      'Consistent tempo builds unshakeable hitter trust.'
    ],
    variations: [
      'Coach calls a random number ("2!", "Go!", "1!", "Pipe!") while pass is mid-air.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: High 4 vs Fast "Go" Pin Tempo',
          description: 'Setter calibrates outer Zone 4 location across slow and fast tempos.',
          duration: 2200,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '👐 Set "GO" Tempo', x: 64, y: 26, color: '#a855f7' },
            { id: 'z4', label: 'Z4', role: 'Left Target', action: '🎯 Pin Window', x: 20, y: 26, color: '#f97316' },
            { id: 'z3', label: 'Z3', role: 'Mid Target', action: '🎯 Quick Window', x: 48, y: 24, color: '#10b981' },
            { id: 'z2', label: 'Z2', role: 'Right Target', action: '🎯 Back Window', x: 82, y: 26, color: '#3b82f6' }
          ],
          ball: { x: 20, y: 26, visible: true, arc: true, height: 2.1, from: { x: 64, y: 26 } },
          annotations: [{ text: 'Tempo 1 & 2: High 4 ➔ Fast Go!', x: 42, y: 38 }]
        },
        {
          name: 'Phase 2: Quick 1 & Back-2 Completion',
          description: 'Setter finishes ladder with crisp Middle 1 and pinpoint Back-2.',
          duration: 2300,
          players: [
            { id: 's', label: 'S', role: 'Setter', action: '👐 Back-2 Push', x: 64, y: 26, color: '#a855f7' },
            { id: 'z4', label: 'Z4', role: 'Left Target', action: '✅ Caught', x: 20, y: 26, color: '#f97316' },
            { id: 'z3', label: 'Z3', role: 'Mid Target', action: '✅ Quick Caught', x: 48, y: 24, color: '#10b981' },
            { id: 'z2', label: 'Z2', role: 'Right Target', action: '⭐ Back-2 Catch!', x: 82, y: 26, color: '#3b82f6' }
          ],
          ball: { x: 82, y: 26, visible: true, arc: true, height: 2.8, from: { x: 64, y: 26 } },
          annotations: [{ text: '4-Tempo Ladder Mastered! 🏆', x: 66, y: 38 }]
        }
      ]
    }
  },

  {
    id: 'set-seated-heavy-wrist-isolation',
    title: 'Seated & Kneeling Pure-Wrist Pin Extension',
    category: 'setting',
    categoryLabel: 'Setting & Transition',
    difficulty: 'Beginner',
    intensity: 'Low',
    minPlayers: 2,
    maxPlayers: 10,
    durationMinutes: 8,
    equipment: ['Volleyballs', 'Weighted Setter Ball (Optional)'],
    overview: 'Builds explosive forearm, wrist, and finger strength by removing leg drive completely—setters sit cross-legged in Zone 2/3 and push full-distance sets all the way to the Zone 4 antenna!',
    setup: 'Setter sits cross-legged (or tall kneeling for beginners) at Zone 2/3 facing Zone 4. Feeder stands 8ft away; Catcher stands at Zone 4 pin (22ft away).',
    instructions: [
      'Feeder tosses ball cleanly directly onto the seated setter’s forehead window.',
      'Without rocking backward onto the floor, setter engages abs and snaps wrists/thumbs forcefully to push a high 14ft set 22 feet out to the Zone 4 target.',
      'Perform 12 front pushes, then flip around or push 10 seated back-sets to Zone 2!',
      'Stand up afterward and immediately set 5 standing balls—the ball will feel weightless!'
    ],
    coachingKeys: [
      'Do not drop hands to your chin to "heave" it—keep contact high above the forehead and snap fast wrists!',
      'Finish with superman arms extended and palms facing outward toward target ("Freeze your finish!").',
      'Optional weighted setter ball (max 8–10 reps for 15U+) supercharges finger strength.'
    ],
    variations: [
      'Partner seated setting: Two setters sit 18 feet apart rallying continuously.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Seated Forehead Load (Zero Legs)',
          description: 'Setter sits cross-legged at home base receiving clean overhead toss.',
          duration: 2100,
          players: [
            { id: 's', label: 'S (Sit)', role: 'Seated Setter', action: '🧘 Core + Wrists', x: 64, y: 28, color: '#a855f7' },
            { id: 'f', label: 'Feeder', role: 'Toss', action: '🏐 Clean Toss', x: 52, y: 46, color: '#64748b' },
            { id: 't', label: 'Pin', role: 'Target', action: '🎯 22ft Away', x: 20, y: 28, color: '#f97316' }
          ],
          ball: { x: 64, y: 28, visible: true, arc: true, height: 2, from: { x: 52, y: 46 } },
          annotations: [{ text: 'Isolate Pure Wrist & Finger Power 💪', x: 54, y: 58 }]
        },
        {
          name: 'Phase 2: 22-Foot Wrist-Snap Push to Antenna',
          description: 'Pure wrist snap launches high outside set all the way to Zone 4.',
          duration: 2300,
          players: [
            { id: 's', label: 'S (Sit)', role: 'Seated Setter', action: '👐 Freeze Finish!', x: 64, y: 28, color: '#a855f7' },
            { id: 'f', label: 'Feeder', role: 'Toss', action: '👀 Watch', x: 52, y: 46, color: '#64748b' },
            { id: 't', label: 'Pin', role: 'Target', action: '⭐ Antenna Catch!', x: 20, y: 28, color: '#f97316' }
          ],
          ball: { x: 20, y: 28, visible: true, arc: true, height: 3, from: { x: 64, y: 28 } },
          annotations: [{ text: 'Full-Court Range Without Leg Heave! 🎯', x: 42, y: 22 }]
        }
      ]
    }
  },

  {
    id: 'set-read-opposing-middle-blocker',
    title: 'Peripheral Vision "Set Against the Flow" Blocker Read',
    category: 'setting',
    categoryLabel: 'Setting & Transition',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 10,
    durationMinutes: 14,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Trains elite setter court vision: peeking across the net with peripheral eyes while the pass is dropping and setting the opposite pin from whichever way the opposing middle blocker cheats!',
    setup: 'Setter at Zone 2/3, Hitters at Zone 4 & Zone 2. One live Opposing Blocker stands across the net in Zone 3.',
    instructions: [
      'Passer sends pass toward Setter.',
      'While the pass is peaking, Opposing Middle Blocker takes 2 obvious cheat steps EITHER toward our Zone 4 hitter OR toward our Zone 2 hitter.',
      'Setter uses peripheral vision (without dropping head!) to spot the blocker’s movement and sets the 1-on-1 / 1-on-0 open pin!',
      'Scoring: Setter earns +2 every time they create a solo/open net for their hitter; Blocker earns +2 if they bait and stuff the set!'
    ],
    coachingKeys: [
      'Find the ball high first, take a micro-peek at the blocker’s jersey color through the net mesh, then return eyes to the ball.',
      'If the opposing middle freezes dead center, feed your own quick middle!',
      'Turns good mechanics setters into true offensive quarterbacks.'
    ],
    variations: [
      'Coach holds colored cones across the net (Red = Set Back, Blue = Set Front) to build peripheral recognition before adding a live blocker.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Opposing Blocker Cheats Toward Outside',
          description: 'While pass rises, opposing MB cheats early toward Side A Zone 4.',
          duration: 2100,
          players: [
            { id: 's', label: 'S', role: 'QB Setter', action: '👀 Peripheral Peek', x: 65, y: 56, color: '#a855f7' },
            { id: 'oh', label: 'OH', role: 'Left Pin', action: '🏃 Approach', x: 20, y: 62, color: '#f97316' },
            { id: 'rs', label: 'RS', role: 'Right Pin', action: '🏃 Wide Open!', x: 82, y: 62, color: '#10b981' },
            { id: 'mb_opp', label: 'Opp MB', role: 'Blocker', action: '🏃 Cheats Left!', x: 50, y: 45, color: '#ef4444', path: [{ x: 50, y: 45 }, { x: 22, y: 45 }] }
          ],
          ball: { x: 65, y: 56, visible: true, arc: true, height: 2.7, from: { x: 48, y: 80 } },
          annotations: [{ text: 'Blocker Commits Early to Zone 4!', x: 36, y: 38 }]
        },
        {
          name: 'Phase 2: Setter Reverses Flow to Wide-Open Right Pin',
          description: 'Setter reads cheat and whips back-set to RS facing ZERO blockers!',
          duration: 2400,
          players: [
            { id: 's', label: 'S', role: 'QB Setter', action: '👐 Reverse Back-Set!', x: 65, y: 56, color: '#a855f7' },
            { id: 'oh', label: 'OH', role: 'Left Pin', action: '👀 Decoy', x: 20, y: 56, color: '#f97316' },
            { id: 'rs', label: 'RS', role: 'Right Pin', action: '💥 OPEN NET KILL!', x: 82, y: 55, color: '#10b981' },
            { id: 'mb_opp', label: 'Opp MB', role: 'Blocker', action: '😮 Stranded!', x: 22, y: 45, color: '#ef4444' }
          ],
          ball: { x: 80, y: 20, visible: true, arc: true, height: 2.4, from: { x: 82, y: 55 } },
          annotations: [{ text: '1-on-0 Open Net! Elite QB Read 🧠⚡', x: 66, y: 28 }]
        }
      ]
    }
  },

  {
    id: 'set-spin-kill-clean-hands',
    title: 'Heavy-Spin Toss "Butter Hands" Spin Elimination',
    category: 'setting',
    categoryLabel: 'Setting & Transition',
    difficulty: 'Beginner',
    intensity: 'Low',
    minPlayers: 2,
    maxPlayers: 12,
    durationMinutes: 8,
    equipment: ['1 Volleyball per pair'],
    overview: 'Trains setters to take ugly, side-spinning dug balls and absorb them evenly across all 10 finger pads so the outgoing set floats dead-still without double-contact spin.',
    setup: 'Partners stand 15 feet apart with striped multi-color volleyballs (stripes make spin instantly visible!).',
    instructions: [
      'Partner A intentionally flicks heavy side-spin or backspin onto a high toss to Partner B.',
      'Partner B shapes wide, relaxed "dish" hands early and cushions the ball slightly deeper into flexible wrists (without catching/lifting) before extending.',
      'Outgoing ball test: Partner A counts how many revolutions the ball makes in the air—0 to 1 turn = "Clean Butter!", 3+ turns = redo!',
      'Switch roles every 10 tosses.'
    ],
    coachingKeys: [
      'Stiff poked fingers cause noisy double contacts; soft wrist flexion absorbs ugly spin.',
      'Both thumbs and index fingers must touch the ball at the exact same millisecond.',
      'Great indoor warm-up before any officiating crew that calls tight hands!'
    ],
    variations: [
      'Toss off one knee or after a 360° turn to simulate awkward scramble digs.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Ugly Side-Spin Toss Incoming',
          description: 'Partner feeds heavy spinning ball to test setter hand softness.',
          duration: 2100,
          players: [
            { id: 'f', label: 'Feeder', role: 'Partner', action: '🌀 Heavy Spin Toss', x: 32, y: 62, color: '#3b82f6' },
            { id: 's', label: 'Setter', role: 'Setter', action: '👐 Soft Dish Ready', x: 68, y: 62, color: '#a855f7' }
          ],
          ball: { x: 68, y: 62, visible: true, arc: true, height: 2.6, from: { x: 32, y: 62 } },
          annotations: [{ text: 'Ugly Spinning Dig Incoming 🌀', x: 50, y: 48 }]
        },
        {
          name: 'Phase 2: Zero-Spin "Butter" Release',
          description: 'Setter cushions evenly with 10 fingers and sends silent spin-free ball.',
          duration: 2200,
          players: [
            { id: 'f', label: 'Feeder', role: 'Partner', action: '⭐ Zero Spin!', x: 32, y: 62, color: '#3b82f6' },
            { id: 's', label: 'Setter', role: 'Setter', action: '🧈 Silent Hands', x: 68, y: 62, color: '#a855f7' }
          ],
          ball: { x: 32, y: 62, visible: true, arc: true, height: 2.8, from: { x: 68, y: 62 } },
          annotations: [{ text: 'Zero Rotation—Clean Legal Set! ✨', x: 50, y: 72 }]
        }
      ]
    }
  },

  {
    id: 'set-non-setter-emergency-second-ball',
    title: 'Every-Player Second-Ball Out-of-System Setting',
    category: 'setting',
    categoryLabel: 'Setting & Transition',
    difficulty: 'Beginner',
    intensity: 'Moderate',
    minPlayers: 5,
    maxPlayers: 14,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net'],
    overview: 'In real matches, the primary setter digs ~25% of first balls! This drill trains Middles, Outsides, and DS players to step in confidently and deliver a high "4-by-4" playable pin set.',
    setup: 'Rotate non-setters (MB, OH, DS) through the middle Zone 6/3 emergency setting spot while hitters line up at Zone 4.',
    instructions: [
      'Coach hits at the primary Setter in Zone 1, who digs high to the middle of the court and shouts "HELP! YOU!"',
      'Non-setter calls "I GOT SECOND!", gets feet stopped facing the Left Front antenna, and delivers a high "4-by-4" ball (4 feet high above antenna, 4 feet off net, 4 feet inside sideline!).',
      'Outside hitter approaches patiently and takes a full aggressive swing—not a timid free ball!',
      'Every roster player must deliver 5 hittable emergency sets.'
    ],
    coachingKeys: [
      'Rule of 4-4-4 for non-setters: 4ft off net + 4ft inside antenna = ZERO trapped hitters!',
      'If your hands feel shaky, plant your feet and use a clean leg-driven forearm bump-set—clean and playable always beats a whistled double!',
      'Turns broken plays into demoralizing kills.'
    ],
    variations: [
      'Back-row Pipe option when Zone 4 is heavily blocked.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Setter Digs—Middle/DS Steps Into 2nd Ball',
          description: 'Setter takes 1st ball; non-setter calls "SECOND!" and squares to Zone 4.',
          duration: 2200,
          players: [
            { id: 's', label: 'S', role: 'Digs 1st', action: '🗣️ "HELP!"', x: 76, y: 68, color: '#a855f7' },
            { id: 'mb', label: 'MB', role: 'Emergency Set', action: '🏃 Square to Pin', x: 50, y: 34, color: '#10b981', path: [{ x: 50, y: 24 }, { x: 48, y: 48 }] },
            { id: 'oh', label: 'OH', role: 'Outside', action: '⏳ Patient Approach', x: 16, y: 60, color: '#f97316' }
          ],
          ball: { x: 48, y: 48, visible: true, arc: true, height: 3, from: { x: 76, y: 68 } },
          annotations: [{ text: 'Non-Setter Owns 2nd Contact!', x: 56, y: 58 }]
        },
        {
          name: 'Phase 2: Safe "4-by-4" Window Set & Swing',
          description: 'MB delivers high set 4ft off net & 4ft inside antenna for big OH swing.',
          duration: 2400,
          players: [
            { id: 's', label: 'S', role: 'Cover', action: '👀 Cover', x: 70, y: 60, color: '#a855f7' },
            { id: 'mb', label: 'MB', role: 'Emergency Set', action: '🏐 4x4 High Set', x: 48, y: 48, color: '#10b981' },
            { id: 'oh', label: 'OH', role: 'Outside', action: '💥 Big OOS Swing!', x: 22, y: 32, color: '#f97316' }
          ],
          ball: { x: 22, y: 32, visible: true, arc: true, height: 3.3, from: { x: 48, y: 48 } },
          annotations: [{ text: '4ft Off × 4ft Inside = Hittable Every Time! 🎯', x: 44, y: 26 }]
        }
      ]
    }
  },

  {
    id: 'set-transition-spin-off-block',
    title: 'Front-Row Setter Block-Land-Pivot to Transition Set',
    category: 'setting',
    categoryLabel: 'Setting & Transition',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 10,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Critical footwork for 5-1 (or 6-1) front-row setters: jump-blocking opponent Zone 4, landing balanced, opening left hip inside the court to locate the dig, and setting transition.',
    setup: 'Front-row Setter at Zone 2 net, Defender in Zone 5, Hitters in Zone 4 and Zone 3.',
    instructions: [
      'Coach triggers a block jump at Zone 2 (opponent’s outside attack).',
      'Setter executes full block jump, lands on two feet, and opens LEFT hip toward center court (never spinning blind into the net!).',
      'Defender in Zone 5 digs coach’s cross-court attack high toward Zone 2/3.',
      'Setter locates the dig mid-pivot, squares shoulders to Zone 4, and sets either quick middle or outside transition!'
    ],
    coachingKeys: [
      'Open INSIDE toward your defenders upon landing so your eyes find the dig immediately.',
      'Take 1 step off the net (to 3ft depth) so tight digs don’t trap you against the tape.',
      'Challenge setters to still run the quick middle right out of a block landing!'
    ],
    variations: [
      'Dig pushed off-net to 12ft line requiring an athletic sprint-and-backset.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Zone 2 Block Jump & Cross-Court Dig',
          description: 'Front-row setter blocks at right pin while Zone 5 digs cross-court shot.',
          duration: 2100,
          players: [
            { id: 's', label: 'S', role: 'Front Setter', action: '🧱 Block Jump', x: 78, y: 20, color: '#a855f7', path: [{ x: 78, y: 20 }, { x: 64, y: 28 }] },
            { id: 'd5', label: 'LIB', role: 'Z5 Defense', action: '🛡️ Cross Dig', x: 24, y: 74, color: '#8b5cf6' },
            { id: 'oh', label: 'OH', role: 'Left Hitter', action: '🏃 Transition', x: 20, y: 24, color: '#f97316', path: [{ x: 20, y: 24 }, { x: 16, y: 56 }] }
          ],
          ball: { x: 24, y: 74, visible: true, arc: true, height: 1.6, from: { x: 78, y: 16 } },
          annotations: [{ text: 'Block First ➔ Pivot Inside! 🔄', x: 66, y: 38 }]
        },
        {
          name: 'Phase 2: Inside Pivot & Transition Set',
          description: 'Setter opens inside, locates high dig, and sets transitioned OH.',
          duration: 2400,
          players: [
            { id: 's', label: 'S', role: 'Front Setter', action: '👐 Transition Set', x: 64, y: 28, color: '#a855f7' },
            { id: 'd5', label: 'LIB', role: 'Z5 Defense', action: '👀 Cover', x: 26, y: 68, color: '#8b5cf6' },
            { id: 'oh', label: 'OH', role: 'Left Hitter', action: '💥 Counter Kill!', x: 20, y: 28, color: '#f97316' }
          ],
          ball: { x: 20, y: 28, visible: true, arc: true, height: 2.8, from: { x: 64, y: 28 } },
          annotations: [{ text: 'Block-to-Set in 1.8 Seconds! ⚡', x: 44, y: 22 }]
        }
      ]
    }
  }
];
