/**
 * Category 6: Blocking & Net Play Drills (14 Unique Drills: 3 Existing + 11 Brand-New)
 */

export const BLOCKING_DRILLS = [
  {
    id: 'block-shuffle-and-seal',
    title: 'Middle-Pin Shuffle & Swing Blocking Seam Seal',
    category: 'blocking',
    categoryLabel: 'Blocking & Net Play',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 8,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net', 'Blocker Pad / Foam Pool Noodle (optional)'],
    overview: 'Technique drill teaching Middle Blockers and Pin Blockers to close the seam, press hands deep across the net, and angle outer hand inward to prevent toolouts.',
    setup: 'Middle Blocker (Zone 3) and Outside Pin Blocker (Zone 4) start at net with hands up in ready posture. Coach on opposite side with ball.',
    instructions: [
      'Coach on Side B sets ball to Left or Right pin.',
      'Pin blocker sets the block 3 feet inside the antenna, angling outer hand inside toward court center.',
      'Middle blocker reads set, executes dynamic 3-step swing block (Open-Crossover-Plant) and closes shoulder-to-shoulder with pin blocker.',
      'Both blockers jump simultaneously, reaching across net into opponent airspace before hitter makes contact.',
      'Land balanced, turn toward inside court to track the ball.'
    ],
    coachingKeys: [
      'Eye sequence: Ball ➔ Setter ➔ Ball ➔ Hitter.',
      'Penetrate across the net—do NOT reach straight up.',
      'Middle must close the seam completely: "No daylight between shoulders!"'
    ],
    variations: [
      'Double vs Triple Block: Add Opposite blocker in Zone 2 to seal against opponent middle quicks.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Ready Base at Net',
          description: 'Middle and Pin blockers in ready blocking stance.',
          duration: 2000,
          players: [
            { id: 'pin', label: 'OH', role: 'Pin Blocker', action: '🧱 Ready Posture', x: 25, y: 22, color: '#06b6d4' },
            { id: 'mid', label: 'MB', role: 'Middle Blocker', action: '👀 Reading Setter', x: 50, y: 22, color: '#06b6d4', path: [{ x: 50, y: 22 }, { x: 31, y: 22 }] }
          ],
          ball: { x: 50, y: 15, visible: true, arc: false, height: 1.5 },
          annotations: [{ text: 'Hands at Eye Height 👀', x: 50, y: 30 }]
        },
        {
          name: 'Phase 2: Crossover Step to Close Seam',
          description: 'Middle executes crossover step to seal with pin blocker.',
          duration: 2000,
          players: [
            { id: 'pin', label: 'OH', role: 'Pin Blocker', action: '🧱 Set Block Line', x: 25, y: 22, color: '#06b6d4' },
            { id: 'mid', label: 'MB', role: 'Middle Blocker', action: '🏃 Crossover Seal', x: 31, y: 22, color: '#06b6d4' }
          ],
          ball: { x: 25, y: 15, visible: true, arc: true, height: 2, from: { x: 50, y: 15 } },
          annotations: [{ text: 'Seam Closed Tight! 🔒', x: 32, y: 30 }]
        },
        {
          name: 'Phase 3: Penetrate Across Net & Stuff Block',
          description: 'Both blockers press hands over net and stuff opponent spike.',
          duration: 2500,
          players: [
            { id: 'pin', label: 'OH', role: 'Pin Blocker', action: '💥 Press Over Net', x: 25, y: 20, color: '#06b6d4' },
            { id: 'mid', label: 'MB', role: 'Middle Blocker', action: '💥 Press Over Net', x: 31, y: 20, color: '#06b6d4' }
          ],
          ball: { x: 28, y: 12, visible: true, arc: true, height: 1.5, from: { x: 28, y: 20 } },
          annotations: [{ text: 'STUFF BLOCK! 💥 (+Point)', x: 38, y: 28 }]
        }
      ]
    }
  },

  {
    id: 'block-joust-and-press',
    title: 'Tight Net Ball Joust & Core Press',
    category: 'blocking',
    categoryLabel: 'Blocking & Net Play',
    difficulty: 'Intermediate',
    intensity: 'Moderate',
    minPlayers: 2,
    maxPlayers: 8,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Net'],
    overview: '1-on-1 net battle drill training blockers to win jousts on tight balls by flexing core, waiting for the opponent to touch first, and pushing through ball center.',
    setup: 'Two players face each other on opposite sides of the net tape in Zone 3.',
    instructions: [
      'Coach tosses tight ball directly above the net tape.',
      'Both players jump simultaneously.',
      'Player must let opponent make initial touch, then violently lock wrists and press straight down into opponent court.',
      'Score 1 point per won joust; play to 5.'
    ],
    coachingKeys: [
      'Second to touch the ball almost always wins the joust!',
      'Flex core and do not swipe sideways into the net.'
    ],
    variations: [
      '1-handed joust vs 2-handed press.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Tight Ball on Net Tape',
          description: 'Ball floats directly on the plane of the net.',
          duration: 2000,
          players: [
            { id: 'b1', label: 'A Blk', role: 'Blocker', action: '🚀 Jump Press', x: 50, y: 55, color: '#3b82f6' },
            { id: 'b2', label: 'B Blk', role: 'Blocker', action: '🚀 Jump Press', x: 50, y: 45, color: '#ec4899' }
          ],
          ball: { x: 50, y: 50, visible: true, arc: false, height: 2 },
          annotations: [{ text: 'Tight on Net Tape! ⚡', x: 50, y: 64 }]
        },
        {
          name: 'Phase 2: Core Flex & Downward Press',
          description: 'Player A locks wrists and drives ball down into Side B.',
          duration: 2500,
          players: [
            { id: 'b1', label: 'A Blk', role: 'Blocker', action: '💥 Power Press', x: 50, y: 55, color: '#3b82f6' },
            { id: 'b2', label: 'B Blk', role: 'Blocker', action: '😮 Pushed Back', x: 50, y: 45, color: '#ec4899' }
          ],
          ball: { x: 50, y: 35, visible: true, arc: true, height: 1, from: { x: 50, y: 50 } },
          annotations: [{ text: 'JOUST WON! 💥 (+Point)', x: 50, y: 26 }]
        }
      ]
    }
  },

  {
    id: 'block-hand-penetration-net-tape',
    title: 'Standing Net Tape Hands-Over Penetration',
    category: 'blocking',
    categoryLabel: 'Blocking & Net Play',
    difficulty: 'Beginner',
    intensity: 'Low',
    minPlayers: 2,
    maxPlayers: 8,
    durationMinutes: 8,
    equipment: ['Net', 'Volleyball held by Coach'],
    overview: 'Beginner blocking drill teaching players to reach across the net tape into the opponent court, spread fingers wide, and lock wrists to prevent net fouls.',
    setup: 'Blockers stand at net with hands up at shoulder height. Coach stands on opposite side holding ball over net tape.',
    instructions: [
      'Blocker jumps straight up from standing position.',
      'Push hands forward and over the net tape ("roofing" the ball).',
      'Press palms flat against coach’s held ball without brushing net with chest or arms.',
      'Land softly on two feet with knees bent, turning into court.'
    ],
    coachingKeys: [
      'Jump STRAIGHT UP—do not drift forward into the net.',
      'Spread fingers as wide as possible to maximize blocking surface.'
    ],
    variations: [
      'Add 1 lateral shuffle step before jumping.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Standing Hands-Over Press',
          description: 'Blocker jumps straight up and penetrates across net tape.',
          duration: 2200,
          players: [
            { id: 'b', label: 'Blocker', role: 'Blocker', action: '🧱 Penetrate Over', x: 50, y: 22, color: '#06b6d4' }
          ],
          ball: { x: 50, y: 14, visible: true, arc: false, height: 2 },
          annotations: [{ text: 'Hands Over Net Tape! 🔒', x: 50, y: 32 }]
        }
      ]
    }
  },

  // =========================================================================
  // 11 BRAND-NEW BLOCKING & NET PLAY DRILLS
  // =========================================================================
  {
    id: 'block-3step-crossover-pin-to-pin',
    title: 'Pin-to-Pin 3-Step Crossover Footwork & Brake Plant',
    category: 'blocking',
    categoryLabel: 'Blocking & Net Play',
    difficulty: 'Beginner',
    intensity: 'High',
    minPlayers: 2,
    maxPlayers: 12,
    durationMinutes: 10,
    equipment: ['Net', '2 Coaches on Boxes Holding Balls at Pins'],
    overview: 'Builds clean, fast 3-step crossover footwork (Open — Crossover — Brake/Square) so Middle Blockers reach both antennas effortlessly without floating sideways on takeoff.',
    setup: 'Middle starts dead center in Zone 3. Two coaches/partners stand on boxes at Left Antenna (Zone 4) and Right Antenna (Zone 2) holding volleyballs over the net.',
    instructions: [
      'Going Left (to Zone 4): Step 1 — Open left foot parallel to net; Step 2 — Long explosive right-leg crossover; Step 3 — Snap left foot around to square BOTH toes back to the net!',
      'Jump straight vertically (zero sideways drift!) and press both hands flat onto the held ball at Zone 4.',
      'Reset to center Zone 3 with 2 quick shuffle steps, then immediately execute Right-Left-Right crossover to roof the held ball at Zone 2!',
      'Complete 4 left + 4 right pin trips per rep.'
    ],
    coachingKeys: [
      'Your final brake foot MUST turn 90° back toward the net—if your toes point at the wall, you will float out of bounds and leave a seam!',
      'Run with elbows tucked cleanly so you never hook the net while crossing.',
      '3 big crossover steps cover 14 feet way faster than 6 tiny bunny shuffles.'
    ],
    variations: [
      'Timed 6-pin sprint test (3 left, 3 right—aim for under 14 seconds with clean presses!).'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Center Base to Left Pin Crossover',
          description: 'Middle drives 3-step Open-Crossover-Brake to Zone 4 antenna.',
          duration: 2100,
          players: [
            { id: 'mb', label: 'MB', role: 'Middle', action: '🏃 L-R-L Crossover', x: 50, y: 22, color: '#06b6d4', path: [{ x: 50, y: 22 }, { x: 18, y: 21 }] },
            { id: 'c4', label: 'Box L', role: 'Target', action: '🏐 Hold Ball', x: 18, y: 14, color: '#f59e0b' },
            { id: 'c2', label: 'Box R', role: 'Target', action: '🏐 Hold Ball', x: 82, y: 14, color: '#f59e0b' }
          ],
          ball: { x: 18, y: 14, visible: true, arc: false, height: 2.2 },
          annotations: [{ text: 'Open ➔ Big Crossover ➔ Square Brake!', x: 42, y: 32 }]
        },
        {
          name: 'Phase 2: Square Press Left, Then Sprint Right Pin',
          description: 'Middle roofs Left Pin cleanly, resets center, and explodes to Right Pin!',
          duration: 2400,
          players: [
            { id: 'mb', label: 'MB', role: 'Middle', action: '🧱 Press Right Pin!', x: 82, y: 21, color: '#06b6d4', path: [{ x: 18, y: 21 }, { x: 82, y: 21 }] },
            { id: 'c4', label: 'Box L', role: 'Target', action: '✅ Touched', x: 18, y: 14, color: '#f59e0b' },
            { id: 'c2', label: 'Box R', role: 'Target', action: '💥 Roofed!', x: 82, y: 14, color: '#f59e0b' }
          ],
          ball: { x: 82, y: 14, visible: true, arc: false, height: 2.2 },
          annotations: [{ text: 'Vertical Takeoff—Zero Sideways Drift! 🔒', x: 56, y: 32 }]
        }
      ]
    }
  },

  {
    id: 'block-read-setter-shoulder-tilt',
    title: 'Eye-Sequence Discipline: Pass ➔ Setter ➔ Hitter',
    category: 'blocking',
    categoryLabel: 'Blocking & Net Play',
    difficulty: 'Intermediate',
    intensity: 'Moderate',
    minPlayers: 5,
    maxPlayers: 12,
    durationMinutes: 14,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Cures blockers who stare hypnotized at the ball in the air! Trains the gold-standard blocking eye sequence: Read the Pass ➔ Lock Eyes on Setter Hands/Shoulders ➔ Snap Eyes to Hitter Approach!',
    setup: '3 Blockers on Side A (Zones 4, 3, 2). Live Passer, Setter, and 3 Hitters on Side B.',
    instructions: [
      'Cue 1 ("PASS!"): As opponent passes, blockers shout "IN!" (all 3 hitters live) or "OFF!" (middle eliminated—release early to pins!).',
      'Cue 2 ("SETTER!"): Lock eyes on the setter’s hands and posture—spot low hands (dump/bump), neutral jump, or back-arch.',
      'Cue 3 ("HITTER!"): The instant the ball leaves the setter’s hands, DO NOT watch the ball arc—snap your eyes immediately onto the hitter’s approach angle and hitting shoulder!',
      'Blockers earn +1 for shouting the pass read + closing a 4-hand block.'
    ],
    coachingKeys: [
      'The ball never lies, and the hitter’s shoulder tells you exactly where the spike is going—watching the ball float across the sky makes you 2 steps late!',
      'When opponent passes 12ft off the net, drop your middle obsession immediately and load toward their go-to outside hitter.'
    ],
    variations: [
      'Setter mixes in front-row dumps to test whether blockers actually watched the setter!'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Cue 1 & 2 — Read Pass & Setter Hands',
          description: 'Blockers read off-net pass ("OFF!") and watch setter posture.',
          duration: 2200,
          players: [
            { id: 'b4', label: 'B4', role: 'Left Blk', action: '👀 Watch Setter', x: 22, y: 54, color: '#06b6d4' },
            { id: 'b3', label: 'MB', role: 'Mid Blk', action: '🗣️ "OFF NET!"', x: 50, y: 54, color: '#06b6d4', path: [{ x: 50, y: 54 }, { x: 74, y: 54 }] },
            { id: 'b2', label: 'B2', role: 'Right Blk', action: '👀 Lock on OH', x: 80, y: 54, color: '#06b6d4' },
            { id: 'os', label: 'Opp S', role: 'Setter', action: '👐 Set Outside', x: 42, y: 34, color: '#ec4899' },
            { id: 'ooh', label: 'Opp OH', role: 'Hitter', action: '🏃 Approach', x: 80, y: 38, color: '#ef4444' }
          ],
          ball: { x: 42, y: 34, visible: true, arc: true, height: 2.6, from: { x: 50, y: 18 } },
          annotations: [{ text: '1. Pass Read ➔ 2. Setter Hands ➔ 3. Hitter!', x: 50, y: 66 }]
        },
        {
          name: 'Phase 2: Cue 3 — Snap Eyes to Hitter & Seal Wall',
          description: 'MB ignores floating ball, snaps eyes to Opp OH, and seals 4-hand roof!',
          duration: 2400,
          players: [
            { id: 'b4', label: 'B4', role: 'Left Blk', action: '🏃 Peel Tip Def', x: 30, y: 64, color: '#06b6d4' },
            { id: 'b3', label: 'MB', role: 'Mid Blk', action: '🧱 Early Seal!', x: 73, y: 53, color: '#06b6d4' },
            { id: 'b2', label: 'B2', role: 'Right Blk', action: '🧱 Seal Line!', x: 80, y: 53, color: '#06b6d4' },
            { id: 'os', label: 'Opp S', role: 'Setter', action: '👀 Watch', x: 42, y: 34, color: '#ec4899' },
            { id: 'ooh', label: 'Opp OH', role: 'Hitter', action: '😵 Stuffed!', x: 80, y: 45, color: '#ef4444' }
          ],
          ball: { x: 76, y: 36, visible: true, arc: true, height: 1.4, from: { x: 76, y: 50 } },
          annotations: [{ text: 'EARLY EYE SNAP = EASY ROOF! 🧱💥', x: 58, y: 38 }]
        }
      ]
    }
  },

  {
    id: 'block-solo-pin-line-vs-cross-call',
    title: 'Pin Blocker Hand Signals (Take Line vs Take Angle)',
    category: 'blocking',
    categoryLabel: 'Blocking & Net Play',
    difficulty: 'Intermediate',
    intensity: 'Moderate',
    minPlayers: 5,
    maxPlayers: 12,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Connects front-row Pin Blockers with their back-row defenders using behind-the-back finger calls (1 Finger = Block Line, 2 Fingers = Block Cross) before serve!',
    setup: 'Right-Side Blocker (Zone 2) + Back-Row Defenders (Zones 1 & 5) on Side A. Live Outside Hitter on Side B.',
    instructions: [
      'Before the rally starts, Pin Blocker flashes 1 finger (Blocking Line—defender shifts to Cross!) or 2 fingers (Blocking Cross—defender locks down Line!) behind their back.',
      'Call 1 (Line Block): Pin blocker lines their inside hand directly on the hitter’s hitting shoulder, sealing the sideline completely.',
      'Call 2 (Angle Block): Pin blocker takes 1 full step inside the court to take away the hitter’s power cross-court swing while Zone 1 defender stands wide open on the stripe!',
      'Play 10 live swings—block + defense earn +2 for channeling the hitter straight into the waiting defender!'
    ],
    coachingKeys: [
      'Blocking isn’t just about stuff blocks—its #1 job is funneling hitters straight to your Libero’s chest!',
      'Stick to your signaled assignment—changing your mind mid-jump hangs your back-row defender out to dry.'
    ],
    variations: [
      'Run on Left Pin (Zone 4) against opponent Opposite hitters.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Behind-Back Signal (2 Fingers = Block Angle)',
          description: 'Pin blocker signals "Angle" so Zone 1 steps onto wide-open line.',
          duration: 2100,
          players: [
            { id: 'rs', label: 'RS', role: 'Pin Blocker', action: '✌️ Signal Angle', x: 72, y: 22, color: '#06b6d4' },
            { id: 'z1', label: 'Z1', role: 'Line Def', action: '🛡️ Own Line!', x: 84, y: 66, color: '#10b981' },
            { id: 'z5', label: 'LIB', role: 'Cross Def', action: '🛡️ Deep Seam', x: 32, y: 74, color: '#8b5cf6' }
          ],
          ball: { x: 78, y: 15, visible: true, arc: false, height: 2.5 },
          annotations: [{ text: '✌️ Signal: Blocker Takes Cross, Z1 Takes Line!', x: 50, y: 44 }]
        },
        {
          name: 'Phase 2: Hitter Forced Down Line Into Waiting Z1!',
          description: 'Angle block forces hitter down the line directly into Z1’s platform!',
          duration: 2300,
          players: [
            { id: 'rs', label: 'RS', role: 'Pin Blocker', action: '🧱 Seal Angle', x: 72, y: 20, color: '#06b6d4' },
            { id: 'z1', label: 'Z1', role: 'Line Def', action: '⭐ Funnel Dig!', x: 84, y: 66, color: '#10b981' },
            { id: 'z5', label: 'LIB', role: 'Cross Def', action: '🏃 Support', x: 44, y: 68, color: '#8b5cf6' }
          ],
          ball: { x: 64, y: 30, visible: true, arc: true, height: 3.1, from: { x: 84, y: 66 } },
          annotations: [{ text: 'Textbook Block-Defense Funnel! 🎯', x: 56, y: 34 }]
        }
      ]
    }
  },

  {
    id: 'block-soft-block-deflection',
    title: 'Tactical "Soft-Block" Upward Deflection Technique',
    category: 'blocking',
    categoryLabel: 'Blocking & Net Play',
    difficulty: 'Advanced',
    intensity: 'Moderate',
    minPlayers: 4,
    maxPlayers: 10,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Net', 'Tall Attacker or Box'],
    overview: 'Essential technique for shorter blockers or late solo blocks facing a physical high-jumping hitter: tilting palms upward at 45° ("Soft Block") to pop the spike high on your own side for an easy transition kill!',
    setup: 'Coach/Tall Hitter stands on a 12-inch box on Side B to simulate an elite high-contact jumper. Shorter/Solo blocker + 2 defenders on Side A.',
    instructions: [
      'Recognize the situation: Hitter is contacting ABOVE your max press or you are 1-on-1 late.',
      'Instead of pressing wrists downward (which gets wiped straight down your face or out of bounds), stay 10 inches off the net, jump straight up, and tilt strong palms BACK/UPWARD at 45°!',
      'Deflect the 70mph spike upward like a ramp ("ONE TOUCH!") so your back-row defender walks under an easy 20ft pop-up!',
      'Score +2 for every controlled "One-Touch!" deflection converted into a swing!'
    ],
    coachingKeys: [
      'Keep wrists STRONG even when tilted back—soft block means soft rebound direction, NOT floppy fingers!',
      'Shout "TOUCH!" the instant it grazes your fingertips so defenders adjust forward.',
      'Remember: A block touch does NOT count as one of your team’s 3 contacts!'
    ],
    variations: [
      'Alternate aggressive roof-press on tight low sets vs upward soft-block on high deep sets.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: High-Point Hitter Above Net',
          description: 'Solo blocker spots high-contact hitter and sets 45° upward soft-block hands.',
          duration: 2100,
          players: [
            { id: 'opp', label: 'Big OH', role: 'High Reach', action: '⚡ High Bomb', x: 22, y: 15, color: '#ef4444' },
            { id: 'blk', label: 'S/RS', role: 'Soft Block', action: '🖐️ Tilt Palms 45°', x: 22, y: 22, color: '#06b6d4' },
            { id: 'lib', label: 'LIB', role: 'Defense', action: '👀 Read Touch', x: 46, y: 74, color: '#8b5cf6' }
          ],
          ball: { x: 22, y: 21, visible: true, arc: false, height: 2.2 },
          annotations: [{ text: 'Out-Jumped? Use 45° Soft Block!', x: 44, y: 34 }]
        },
        {
          name: 'Phase 2: Controlled Sky-High "One-Touch!" Pop',
          description: 'Spike ramps softly 20ft straight up—Libero passes free transition ball!',
          duration: 2400,
          players: [
            { id: 'opp', label: 'Big OH', role: 'High Reach', action: '😮 Slowed Down!', x: 22, y: 15, color: '#ef4444' },
            { id: 'blk', label: 'S/RS', role: 'Soft Block', action: '🗣️ "TOUCH!"', x: 22, y: 28, color: '#06b6d4' },
            { id: 'lib', label: 'LIB', role: 'Defense', action: '⭐ Easy 3-Touches!', x: 42, y: 56, color: '#8b5cf6', path: [{ x: 46, y: 74 }, { x: 42, y: 56 }] }
          ],
          ball: { x: 42, y: 56, visible: true, arc: true, height: 3.7, from: { x: 22, y: 21 } },
          annotations: [{ text: 'Block Touch = Still 3 Contacts Left! 🎯', x: 52, y: 46 }]
        }
      ]
    }
  },

  {
    id: 'block-commit-vs-read-middle',
    title: 'Middle Blocker Tactical Modes: Commit vs Read Block',
    category: 'blocking',
    categoryLabel: 'Blocking & Net Play',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 6,
    maxPlayers: 12,
    durationMinutes: 15,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Trains Middle Blockers to execute both tactical schemes on coach’s sideline signal: "COMMIT" (jump simultaneously with dominant opponent quick hitter) vs "READ" (stay grounded until setter releases!).',
    setup: 'Middle + 2 Pin Blockers on Side A. Setter, Quick Middle, and Outside Hitter on Side B.',
    instructions: [
      'Before pass, Coach flashes tactical call to Side A Middle: Fist = COMMIT, Open Hand = READ.',
      'Mode 1 — COMMIT: When opponent passes a perfect 3-ball and their dominant middle jumps, our MB jumps WITH them before the setter even touches it—guaranteeing a roof if set quick, while Pin Blockers prepare for 1-on-1 outside!',
      'Mode 2 — READ: Keep heels ON THE FLOOR until ball leaves setter’s hands—touch/slow the quick with high hands, then explode to form a double block on the pins!',
      'Play 12 live side-out reps comparing defensive stops.'
    ],
    coachingKeys: [
      'Never guess randomly—either execute a disciplined team Read OR a coordinated scouting Commit!',
      'In Read mode, don’t bite on opponent middle head-fakes; trust your fast hands to touch 1-balls after seeing setter release.'
    ],
    variations: [
      'Add opponent Pipe attack right behind the quick decoy!'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: READ Mode — Heels Grounded Until Release',
          description: 'Middle resists jumping on decoy quick, keeping heels grounded to read setter.',
          duration: 2100,
          players: [
            { id: 'mb', label: 'Our MB', role: 'Read Block', action: '👀 Heels Down!', x: 50, y: 54, color: '#06b6d4', path: [{ x: 50, y: 54 }, { x: 26, y: 54 }] },
            { id: 'pin', label: 'Our OH', role: 'Pin Block', action: '🧱 Set Line', x: 20, y: 54, color: '#06b6d4' },
            { id: 'omb', label: 'Opp MB', role: 'Decoy', action: '💥 Fake Quick', x: 50, y: 45, color: '#f97316' },
            { id: 'os', label: 'Opp S', role: 'Setter', action: '👐 Pushes Pin!', x: 40, y: 44, color: '#ec4899' }
          ],
          ball: { x: 20, y: 44, visible: true, arc: true, height: 2.6, from: { x: 40, y: 44 } },
          annotations: [{ text: 'Don’t Bite on Decoy—Read Release! 🧠', x: 52, y: 66 }]
        },
        {
          name: 'Phase 2: Explode Laterally & Close Double Block',
          description: 'Because MB stayed grounded, they close cleanly to stuff the pin!',
          duration: 2300,
          players: [
            { id: 'mb', label: 'Our MB', role: 'Read Block', action: '🧱 Closed Seam!', x: 26, y: 53, color: '#06b6d4' },
            { id: 'pin', label: 'Our OH', role: 'Pin Block', action: '🧱 Sealed!', x: 20, y: 53, color: '#06b6d4' },
            { id: 'omb', label: 'Opp MB', role: 'Decoy', action: '😮 Ignored', x: 50, y: 45, color: '#f97316' },
            { id: 'os', label: 'Opp S', role: 'Setter', action: '👀 Watch', x: 40, y: 44, color: '#ec4899' }
          ],
          ball: { x: 24, y: 34, visible: true, arc: true, height: 1.5, from: { x: 23, y: 50 } },
          annotations: [{ text: 'DISCIPLINED READ = DOUBLE ROOF! 💥', x: 42, y: 30 }]
        }
      ]
    }
  },

  {
    id: 'block-slide-chase-left-pin',
    title: 'Defending the Slide: Left-Front Blocker Handoff',
    category: 'blocking',
    categoryLabel: 'Blocking & Net Play',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 5,
    maxPlayers: 10,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Stops opponent middles from running wild on Slide attacks! Teaches your Left-Front (Zone 4) blocker to take ownership of the sliding middle instead of making your own middle chase all the way across.',
    setup: 'Our OH (Zone 4) + MB (Zone 3) on Side A. Opponent Setter + Slide Middle on Side B.',
    instructions: [
      'As opponent Middle cuts behind their setter toward our Zone 4 antenna, our MB shouts "SLIDE LEFT! YOURS!" and stays home on front-zone threats.',
      'Our Left-Front (Zone 4) blocker slides outside, waits an extra split-second (slides travel slower laterally!), and turns outside hand INWARD to seal the line wipe!',
      'Jump straight up at the hitter’s hitting shoulder—taking away sharp cross or forcing a soft roll to Zone 5!',
      'Run 10 live slide defenses.'
    ],
    coachingKeys: [
      'Biggest mistake against a slide: Jumping too early and reaching sideways—the slide hitter just wipes off your outside pinky!',
      'Stay patient, get all the way outside to their hitting arm, and turn right/left outside hand back toward Zone 6.'
    ],
    variations: [
      'Opponent mixes Slide + Quick 2-ball in front to test communication switch.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Call "SLIDE!" & Handoff to Left Blocker',
          description: 'Opponent MB cuts behind setter; our MB hands off slide to Left Blocker.',
          duration: 2200,
          players: [
            { id: 'b4', label: 'Our OH', role: 'Left Block', action: '🏃 Track Slide', x: 28, y: 54, color: '#06b6d4', path: [{ x: 28, y: 54 }, { x: 18, y: 54 }] },
            { id: 'b3', label: 'Our MB', role: 'Mid Block', action: '🗣️ "SLIDE LEFT!"', x: 50, y: 54, color: '#06b6d4' },
            { id: 'os', label: 'Opp S', role: 'Setter', action: '👐 Slide Set', x: 38, y: 44, color: '#ec4899' },
            { id: 'sl', label: 'Slide', role: 'Opp MB', action: '🏃 1-Foot Cut', x: 46, y: 42, color: '#f97316', path: [{ x: 46, y: 42 }, { x: 18, y: 45 }] }
          ],
          ball: { x: 18, y: 45, visible: true, arc: true, height: 2.3, from: { x: 38, y: 44 } },
          annotations: [{ text: 'Zone 4 Blocker Owns the Slide! 🗣️', x: 46, y: 66 }]
        },
        {
          name: 'Phase 2: Patient Jump & Seal Outside Hand Inward',
          description: 'OH waits for slide takeoff, seals line hand inward, and stuffs the slide!',
          duration: 2300,
          players: [
            { id: 'b4', label: 'Our OH', role: 'Left Block', action: '🧱 Turn Hand In!', x: 18, y: 53, color: '#06b6d4' },
            { id: 'b3', label: 'Our MB', role: 'Mid Block', action: '🛡️ Cover Tip', x: 40, y: 58, color: '#06b6d4' },
            { id: 'os', label: 'Opp S', role: 'Setter', action: '👀 Watch', x: 38, y: 44, color: '#ec4899' },
            { id: 'sl', label: 'Slide', role: 'Opp MB', action: '💥 Shut Down!', x: 18, y: 46, color: '#f97316' }
          ],
          ball: { x: 24, y: 34, visible: true, arc: true, height: 1.4, from: { x: 18, y: 49 } },
          annotations: [{ text: 'SLIDE SHUT DOWN! Zero Wipeout 🔒', x: 38, y: 30 }]
        }
      ]
    }
  },

  {
    id: 'block-triple-block-out-of-system',
    title: '6-Hand "Triple Block Wall" on Out-of-System Balls',
    category: 'blocking',
    categoryLabel: 'Blocking & Net Play',
    difficulty: 'Intermediate',
    intensity: 'High',
    minPlayers: 6,
    maxPlayers: 12,
    durationMinutes: 12,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Nothing intimidates an opponent more than a 6-hand Triple Block! Trains all 3 front-row players to spot a high out-of-system moonball early and sprint to form an impenetrable 3-person wall.',
    setup: '3 Blockers (OH, MB, RS) + 3 Back-Row Defenders on Side A. Coach tosses high OOS moonballs to opponent Zone 4 on Side B.',
    instructions: [
      'When opponent’s pass or dig stays behind their 10ft line ("HIGH BALL LEFT!"), ALL 3 front-row blockers release immediately toward that pin!',
      'Outside Pin sets the outer edge (3ft inside antenna), Middle seals the center, and Opposite sprints all the way across to seal the sharp cross-court inside shoulder!',
      'Meanwhile, our 3 back-row defenders rotate into an easy umbrella behind the wall (1 short tip behind block, 2 deep touch/roll corners).',
      'Count "6-HAND STUFFS!"—goal is 5 roofs in 10 attempts!'
    ],
    coachingKeys: [
      'You have 2.5+ full seconds while an out-of-system moonball hangs in the air—sprint early and set feet calm!',
      'Jump as ONE unified 6-hand curtain slightly AFTER the hitter jumps.',
      'Back-row Zone 5 sprints straight up behind the triple block to scoop up desperate emergency tips.'
    ],
    variations: [
      'Opponent setter randomly bumps cross-court to Right Pin—test all 3 blockers reversing direction!'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Spot Moonball & Shout "TRIPLE!"',
          description: 'All 3 front-row blockers converge on opponent high-ball pin.',
          duration: 2200,
          players: [
            { id: 'rs', label: 'RS', role: 'Outer Seal', action: '🧱 Set Pin Edge', x: 78, y: 21, color: '#06b6d4' },
            { id: 'mb', label: 'MB', role: 'Center Wall', action: '🏃 Close Seam', x: 50, y: 22, color: '#06b6d4', path: [{ x: 50, y: 22 }, { x: 71, y: 21 }] },
            { id: 'oh', label: 'OH', role: 'Inner Seal', action: '🏃 Sprint Triple!', x: 22, y: 22, color: '#06b6d4', path: [{ x: 22, y: 22 }, { x: 64, y: 21 }] },
            { id: 'd1', label: 'Z1', role: 'Tip Cover', action: '🏃 Creep Short', x: 74, y: 46, color: '#10b981' },
            { id: 'lib', label: 'LIB', role: 'Deep Sweep', action: '🛡️ Deep Court', x: 42, y: 76, color: '#8b5cf6' }
          ],
          ball: { x: 76, y: 15, visible: true, arc: false, height: 3.6 },
          annotations: [{ text: '"HIGH BALL—TRIPLE!" All 3 Converge 🧱🧱🧱', x: 46, y: 36 }]
        },
        {
          name: 'Phase 2: 6-Hand Curtain Roofs the Moonball!',
          description: 'Unified 3-blocker wall takes away line, seam, AND angle simultaneously!',
          duration: 2400,
          players: [
            { id: 'rs', label: 'RS', role: 'Outer Seal', action: '💥 ROOF!', x: 78, y: 20, color: '#06b6d4' },
            { id: 'mb', label: 'MB', role: 'Center Wall', action: '💥 ROOF!', x: 71, y: 20, color: '#06b6d4' },
            { id: 'oh', label: 'OH', role: 'Inner Seal', action: '💥 ROOF!', x: 64, y: 20, color: '#06b6d4' },
            { id: 'd1', label: 'Z1', role: 'Tip Cover', action: '🙌 Celebrate!', x: 74, y: 44, color: '#10b981' },
            { id: 'lib', label: 'LIB', role: 'Deep Sweep', action: '🙌 Celebrate!', x: 42, y: 76, color: '#8b5cf6' }
          ],
          ball: { x: 71, y: 11, visible: true, arc: true, height: 1.2, from: { x: 71, y: 20 } },
          annotations: [{ text: '6-HAND MONSTER ROOF! 💥🏆', x: 50, y: 28 }]
        }
      ]
    }
  },

  {
    id: 'block-peel-off-net-tip-defense',
    title: 'Off-Blocker "Peel to 10ft" Cross-Court Roll Defense',
    category: 'blocking',
    categoryLabel: 'Blocking & Net Play',
    difficulty: 'Beginner',
    intensity: 'High',
    minPlayers: 5,
    maxPlayers: 12,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Stops the non-blocking front-row pin player from standing uselessly at the net! Trains the "Off-Blocker" to peel off sharply to the 10ft attack line to gobble up sharp cross-court cuts and tips.',
    setup: '3 front-row players (OH, MB, RS) at net. Coach sets either Left or Right on Side B.',
    instructions: [
      'When opponent sets to our RIGHT side (blocked by RS + MB), our Left-Side OH is the "Off-Blocker"—OH opens hips immediately and sprints off the net to the Zone 4 10ft-line spot!',
      'When opponent sets to our LEFT side (blocked by OH + MB), our Right-Side RS peels off to the Zone 2 10ft-line spot!',
      'Coach hits sharp cross-court cut shots and roll shots directly at the peeling off-blocker, who digs high and immediately transitions to hit!',
      'Zero statues at the net—if an off-blocker gets caught standing at the tape, redo the rep!'
    ],
    coachingKeys: [
      'Peeling puts a 4th defender on the court AND pre-loads your outside approach to counter-attack!',
      'Be stopped and low at the 10ft line BEFORE the opponent hitter swings.'
    ],
    variations: [
      'Play out the counter-attack: Off-blocker digs, Setter sets right back to the same player for a kill!'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Set Goes Right—Left Pin Peels Off Net!',
          description: 'RS + MB form double block while OH peels sharply to 10ft line.',
          duration: 2100,
          players: [
            { id: 'rs', label: 'RS', role: 'Blocker', action: '🧱 Block Pin', x: 78, y: 20, color: '#06b6d4' },
            { id: 'mb', label: 'MB', role: 'Blocker', action: '🧱 Close Seam', x: 71, y: 20, color: '#06b6d4' },
            { id: 'oh', label: 'OH', role: 'Off-Blocker', action: '🏃 Peel to 10ft!', x: 22, y: 20, color: '#f97316', path: [{ x: 22, y: 20 }, { x: 26, y: 46 }] }
          ],
          ball: { x: 76, y: 15, visible: true, arc: false, height: 2.5 },
          annotations: [{ text: 'Never Stand Idle at Net—PEEL! 🏃', x: 44, y: 34 }]
        },
        {
          name: 'Phase 2: Off-Blocker Scoops Sharp Cut & Attacks!',
          description: 'Peeling OH digs sharp cut shot at 10ft line and reloads to swing!',
          duration: 2400,
          players: [
            { id: 'rs', label: 'RS', role: 'Blocker', action: '🏃 Transition', x: 80, y: 36, color: '#06b6d4' },
            { id: 'mb', label: 'MB', role: 'Setter/Mid', action: '👐 Set OH', x: 56, y: 28, color: '#a855f7' },
            { id: 'oh', label: 'OH', role: 'Off-Blocker', action: '🛡️ Dig + Swing!', x: 26, y: 46, color: '#f97316', path: [{ x: 26, y: 46 }, { x: 18, y: 30 }] }
          ],
          ball: { x: 56, y: 28, visible: true, arc: true, height: 2.9, from: { x: 26, y: 46 } },
          annotations: [{ text: 'Sharp Cut Dug ➔ Instant Counter! ⚡', x: 46, y: 56 }]
        }
      ]
    }
  },

  {
    id: 'block-setter-dump-protection',
    title: 'Front-Row Setter Threat: "Respect the Dump" Discipline',
    category: 'blocking',
    categoryLabel: 'Blocking & Net Play',
    difficulty: 'Intermediate',
    intensity: 'Moderate',
    minPlayers: 4,
    maxPlayers: 10,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Stops sneaky front-row opponent setters from scoring 4–5 free dump points per match! Teaches your Middle or Left-Front blocker to flash a dump-respect hand without abandoning pin responsibilities.',
    setup: 'Opponent Front-Row Setter + Outside + Middle on Side B. Our OH (Zone 4) + MB (Zone 3) on Side A.',
    instructions: [
      'Before serve, identify loudly: "FRONT-ROW SETTER! WATCH DUMP!"',
      'When pass is tight (within 3ft of net), our Left-Front OH (or MB depending on team rule) takes half a step toward the setter and shows high ready hands.',
      'Opponent setter randomly mixes 40% aggressive 2nd-ball dumps and 60% sets to pins/middle.',
      'Defend/stuff the dump without getting caught flat-footed when the setter pushes outside!'
    ],
    coachingKeys: [
      'Setters ONLY dump tight passes—if the pass is 8 feet off the net, forget the dump!',
      'A quick half-hop "show" hand by Zone 4 often scares the setter out of dumping without needing a full max jump.'
    ],
    variations: [
      'Zone 6 defender creeps 1 step toward the campfire zone whenever opponent setter is front row.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Call "LIVE SETTER!" on Tight Pass',
          description: 'Tight pass alerts Zone 4/MB to respect sneaky 2nd-ball dump.',
          duration: 2100,
          players: [
            { id: 'b4', label: 'Our OH', role: 'Dump Guard', action: '🖐️ Show Hand!', x: 34, y: 53, color: '#06b6d4' },
            { id: 'b3', label: 'Our MB', role: 'Mid Block', action: '👀 Hold Quick', x: 50, y: 53, color: '#06b6d4' },
            { id: 'os', label: 'Opp S', role: 'Front Setter', action: '🎭 Jump Dump!', x: 36, y: 46, color: '#ec4899' }
          ],
          ball: { x: 36, y: 47, visible: true, arc: false, height: 2.5 },
          annotations: [{ text: 'Tight Pass + Front Setter = DUMP ALERT! 🚨', x: 50, y: 65 }]
        },
        {
          name: 'Phase 2: Setter Dump Stuffed Straight Back!',
          description: 'Disciplined dump-guard hand roofs the left-handed setter dump!',
          duration: 2300,
          players: [
            { id: 'b4', label: 'Our OH', role: 'Dump Guard', action: '💥 STUFF DUMP!', x: 34, y: 52, color: '#06b6d4' },
            { id: 'b3', label: 'Our MB', role: 'Mid Block', action: '🙌 Shutdown!', x: 50, y: 53, color: '#06b6d4' },
            { id: 'os', label: 'Opp S', role: 'Front Setter', action: '😵 Denied!', x: 36, y: 46, color: '#ec4899' }
          ],
          ball: { x: 36, y: 34, visible: true, arc: true, height: 1.2, from: { x: 35, y: 49 } },
          annotations: [{ text: 'NO FREE DUMPS IN OUR GYM! 🔒', x: 46, y: 28 }]
        }
      ]
    }
  },

  {
    id: 'block-late-single-hand-reach',
    title: 'Late-Block Discipline: "Stop & Jump Straight—Never Float!"',
    category: 'blocking',
    categoryLabel: 'Blocking & Net Play',
    difficulty: 'Advanced',
    intensity: 'High',
    minPlayers: 4,
    maxPlayers: 10,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Fixes the #1 cause of blocker injuries and seam wipeouts: flying sideways in mid-air when late to a fast pin set! Teaches middles to brake where they are and jump straight vertically when beat by tempo.',
    setup: 'Middle starts slightly pulled toward Zone 2, then Opponent Setter whips a super-fast "Go" shoot to the opposite pin (Zone 4).',
    instructions: [
      'Middle takes 2 hard crossover steps toward the fast set.',
      'Golden Rule: At the exact instant the hitter starts swinging their arm forward, STOP running, plant both feet wherever you are, and jump STRAIGHT UP pressing hands across!',
      'Meanwhile, back-row Zone 6 defender sees the small seam gap, steps directly into the seam window, and digs cleanly!',
      'Penalize any sideways floating jump (-2 pts)—reward vertical discipline + clean seam dig (+2 pts)!'
    ],
    coachingKeys: [
      'A moving sideways block is an automatic toolout AND lands dangerously on your pin blocker’s ankles!',
      'Defenders can easily dig through a predictable stationary seam—they CANNOT defend a moving deflection!'
    ],
    variations: [
      'Speed up or slow down the pin set so Middle learns when they CAN close vs when to plant early.'
    ],
    animationData: {
      courtType: 'half',
      phases: [
        {
          name: 'Phase 1: Fast Shoot Beats Middle by 1 Step',
          description: 'Fast set arrives early—Middle brakes hard instead of floating sideways.',
          duration: 2100,
          players: [
            { id: 'pin', label: 'OH', role: 'Pin Block', action: '🧱 Seal Line', x: 20, y: 20, color: '#06b6d4' },
            { id: 'mb', label: 'MB', role: 'Late Mid', action: '🛑 Plant Vertical!', x: 54, y: 22, color: '#06b6d4', path: [{ x: 54, y: 22 }, { x: 32, y: 20 }] },
            { id: 'z6', label: 'LIB', role: 'Seam Def', action: '👀 Step Into Seam!', x: 46, y: 74, color: '#8b5cf6', path: [{ x: 46, y: 74 }, { x: 38, y: 72 }] }
          ],
          ball: { x: 22, y: 15, visible: true, arc: false, height: 2.3 },
          annotations: [{ text: 'Late? Plant Straight—Never Drift! 🛑', x: 48, y: 34 }]
        },
        {
          name: 'Phase 2: Clean Predictable Seam Window Dug by Libero!',
          description: 'Stationary hands prevent toolout; Libero reads clean seam and digs a 3!',
          duration: 2300,
          players: [
            { id: 'pin', label: 'OH', role: 'Pin Block', action: '✅ Safe Land', x: 20, y: 20, color: '#06b6d4' },
            { id: 'mb', label: 'MB', role: 'Late Mid', action: '✅ Zero Drift', x: 32, y: 20, color: '#06b6d4' },
            { id: 'z6', label: 'LIB', role: 'Seam Def', action: '🛡️ Clean Seam Dig!', x: 38, y: 72, color: '#8b5cf6' }
          ],
          ball: { x: 64, y: 30, visible: true, arc: true, height: 3.2, from: { x: 38, y: 72 } },
          annotations: [{ text: 'Safe Ankles + Easy Seam Dig! ⭐', x: 54, y: 52 }]
        }
      ]
    }
  },

  {
    id: 'block-box-hitter-timing-delay',
    title: 'Anti-Early-Jump Block Timing Calibration',
    category: 'blocking',
    categoryLabel: 'Blocking & Net Play',
    difficulty: 'Beginner',
    intensity: 'Moderate',
    minPlayers: 3,
    maxPlayers: 10,
    durationMinutes: 10,
    equipment: ['Volleyballs', 'Net'],
    overview: 'Fixes eager blockers who jump WAY too early and are already falling down when the hitter swings! Teaches the "Hitter Jumps First ➔ Blocker Jumps Second" rhythm.',
    setup: 'Blockers rotate through Zone 4 and Zone 2 against live hitters receiving high sets.',
    instructions: [
      'Coach sets high, slow-falling 4-balls and off-speed sets to an opposing hitter.',
      'Blocker loads knees low at the net and waits patiently until the hitter’s feet LEAVE THE FLOOR (for high sets) or hitter’s elbow starts forward (for fast sets).',
      'Because your hands only travel 18 inches over the tape while the ball travels 3+ feet from the hitter’s shoulder, jumping 0.2s AFTER the hitter puts your hands at peak height right at contact!',
      'Run 8 reps counting "Hitter Up... NOW Block!" out loud.'
    ],
    coachingKeys: [
      'Jumping early = getting hit over your fingertips on the way down!',
      'Patient blockers roof off-speed roll shots and delayed high-ball swings effortlessly.'
    ],
    variations: [
      'Coach intentionally tosses extra-high 20ft moonballs to test maximum blocker patience.'
    ],
    animationData: {
      courtType: 'full',
      phases: [
        {
          name: 'Phase 1: Hitter Leaves Floor FIRST—Blocker Holds Load',
          description: 'High set falls slowly; blocker stays loaded until hitter elevates.',
          duration: 2200,
          players: [
            { id: 'hit', label: 'Opp OH', role: 'Attacker', action: '🚀 Jumps 1st', x: 22, y: 44, color: '#ef4444' },
            { id: 'blk', label: 'Blocker', role: 'Patient Blk', action: '⏳ Hold Load...', x: 22, y: 54, color: '#06b6d4' }
          ],
          ball: { x: 22, y: 43, visible: true, arc: true, height: 3.4, from: { x: 58, y: 42 } },
          annotations: [{ text: 'Wait for Hitter Feet to Leave Floor! ⏳', x: 48, y: 62 }]
        },
        {
          name: 'Phase 2: Peak-Height Press Meets Contact!',
          description: 'Blocker explodes 0.2s later, meeting the ball at peak extension!',
          duration: 2300,
          players: [
            { id: 'hit', label: 'Opp OH', role: 'Attacker', action: '😵 Met at Peak!', x: 22, y: 45, color: '#ef4444' },
            { id: 'blk', label: 'Blocker', role: 'Patient Blk', action: '💥 PERFECT TIMING!', x: 22, y: 52, color: '#06b6d4' }
          ],
          ball: { x: 26, y: 32, visible: true, arc: true, height: 1.3, from: { x: 22, y: 48 } },
          annotations: [{ text: 'Peak-on-Peak Roof! 🧱🎯', x: 42, y: 30 }]
        }
      ]
    }
  }
];
