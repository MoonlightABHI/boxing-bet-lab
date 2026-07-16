(function () {
  "use strict";

  const STORAGE_KEY = "boxing-bet-lab-v1";
  const app = document.getElementById("app");
  const toastEl = document.getElementById("toast");

  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const SAFETY_STOP_SIGNS = [
    "sharp pain",
    "chest pain",
    "dizziness",
    "numbness",
    "unusual shortness of breath",
    "joint instability",
    "new or worsening pain"
  ];

  const EQUIPMENT_OPTIONS = [
    ["bag", "Punching bag"],
    ["gloves", "Boxing gloves"],
    ["wraps", "Hand wraps"],
    ["rope", "Skipping rope"],
    ["dumbbells", "Dumbbells"],
    ["barbell", "Barbell"],
    ["bench", "Bench"],
    ["pullup", "Pull-up bar"],
    ["bands", "Resistance bands"],
    ["mat", "Yoga mat"],
    ["mirror", "Mirror"],
    ["tripod", "Phone tripod"],
    ["timer", "Round timer"]
  ];

  const GOAL_OPTIONS = [
    "fitness",
    "boxing skill",
    "fat loss",
    "confidence",
    "challenge friend",
    "discipline",
    "self-defense basics",
    "bag work",
    "cinematics/footwork",
    "overall transformation"
  ];

  const SKILL_KEYS = [
    ["stance", "Stance knowledge"],
    ["guard", "Guard"],
    ["jab", "Jab"],
    ["cross", "Cross"],
    ["hook", "Hook"],
    ["uppercut", "Uppercut"],
    ["footwork", "Footwork"],
    ["balance", "Balance"],
    ["defense", "Defense"],
    ["bagWork", "Bag work"],
    ["conditioning", "Conditioning"],
    ["rhythm", "Rhythm"],
    ["rounds", "Follow rounds"],
    ["videoReview", "Film and review"]
  ];

  const MONTHS = [
    {
      number: 1,
      title: "Foundation and Body Preparation",
      goal: "Stand, move, guard, breathe, wrap hands, and train safely without overloading a beginner body.",
      skills: ["stance", "orthodox vs southpaw", "guard", "chin and elbow position", "step-drag footwork", "balance", "breathing", "jab mechanics", "light shadowboxing", "basic bag safety"],
      conditioning: ["light skipping or marching", "walking or low-impact cardio", "beginner core", "bodyweight strength", "ankle, hip, shoulder, and wrist mobility"],
      unlock: ["Hold stance without crossing feet", "Jab without dropping rear hand", "Shadowbox 60-90 seconds without losing balance", "Report no concerning pain"]
    },
    {
      number: 2,
      title: "Punch Mechanics and Basic Combinations",
      goal: "Build clean jab, cross, hook, uppercut mechanics and simple combinations with guard return after every punch.",
      skills: ["jab", "cross", "lead hook", "rear hook", "basic uppercut", "jab-cross", "jab-cross-hook", "jab to body", "pivot basics", "bag distance control"],
      conditioning: ["rope progression", "beginner intervals", "dumbbell strength", "core stability", "shoulder endurance"],
      unlock: ["Complete 2 light bag rounds without wrist pain", "Return hands to guard after combos", "Keep balance during jab-cross", "Understand light technical intensity"]
    },
    {
      number: 3,
      title: "Defense, Movement, and Ring Awareness",
      goal: "Add defensive movement, exits, angles, and better round awareness without contact or sparring.",
      skills: ["slip left/right", "roll under", "pull back", "high guard", "step out", "pivot out", "non-contact counter patterns", "defensive shadowboxing", "bag combinations with exit", "feints introduction"],
      conditioning: ["3-minute round development", "rope work", "strength endurance", "lower-body stability", "rotational core work"],
      unlock: ["Shadowbox 2 minutes without losing balance", "Slip without folding at the waist", "Exit after a bag combination", "Complete planned rounds calmly"]
    },
    {
      number: 4,
      title: "Combination Building and Fight IQ",
      goal: "Think like a boxer: choose punches, manage distance, vary tempo, and exit safely after work.",
      skills: ["combination chains", "punch selection", "head-body-head patterns", "tempo changes", "rhythm breaks", "distance management", "jab setups", "defensive exits", "bag round themes"],
      conditioning: ["harder technical bag intervals", "full-body strength", "safe explosive movement", "longer sessions", "recovery tracking"],
      unlock: ["Keep hands up late in rounds", "Use jab to set up a combination", "Show controlled tempo changes", "Recover well between sessions"]
    },
    {
      number: 5,
      title: "Speed, Power, Conditioning, and Style",
      goal: "Improve relaxed speed, control, power from legs and hips, accuracy, and personal style identity.",
      skills: ["relaxed speed", "hip-driven power", "punch accuracy", "target placement", "advanced footwork", "double jab", "jab-cross-slip-cross", "hook-cross-hook", "controlled intensity", "style identity"],
      conditioning: ["higher intensity intervals", "3-minute rounds", "rope endurance", "dumbbell/barbell strength", "mobility maintenance"],
      unlock: ["Punch with relaxed shoulders", "Create power without wrist collapse", "Complete 3-minute technical rounds", "Name and show a preferred style safely"]
    },
    {
      number: 6,
      title: "Performance, Testing, and Final Challenge",
      goal: "Consolidate fundamentals and complete a safe at-home final assessment comparing Day 1 to Month 6.",
      skills: ["complete shadowboxing rounds", "complete bag rounds", "defensive integration", "advanced combinations", "round pacing", "calm breathing under fatigue", "video self-review", "final technical checklist"],
      conditioning: ["final rope benchmark", "strength benchmark", "mobility check", "controlled bag work", "recovery taper"],
      unlock: ["3 rounds shadowboxing", "3 rounds bag work", "jump rope benchmark", "strength benchmark", "mobility check", "boxing IQ quiz", "video review"]
    }
  ];

  const TECHNIQUES = {
    stance: {
      title: "Boxing stance",
      category: "Foundation",
      explanation: "Your stance is your home base. It should let you punch, defend, and move without feeling stuck or off balance.",
      steps: ["Place feet about shoulder width with one foot slightly forward.", "Turn both feet slightly toward your lead side instead of standing square.", "Keep knees soft and weight balanced through the balls of your feet.", "Keep your chin tucked and eyes forward.", "Move only as fast as you can return to this shape."],
      cues: ["Athletic, not stiff", "Feet under hips", "Small steps", "Balance before speed"],
      mistakes: ["Feet too narrow", "Standing tall", "Crossing feet", "Leaning over front foot"],
      beginnerDrill: "Hold stance for 20 seconds, reset, then step forward and back while keeping the same width.",
      bagDrill: "Stand at light bag range, touch the bag with a relaxed jab, then freeze and check your feet.",
      shadowDrill: "Move forward, back, left, and right for 30 seconds without punching.",
      checklist: ["Feet stay shoulder width", "Knees soft", "Chin tucked", "No crossing feet"]
    },
    guard: {
      title: "Guard",
      category: "Foundation",
      explanation: "Guard is not just hands up. It is a repeatable position that protects you and lets punches return home quickly.",
      steps: ["Lead hand sits around cheek or eyebrow height.", "Rear hand protects your chin and jaw.", "Elbows stay close enough to protect ribs without squeezing.", "Shoulders are relaxed, not shrugged.", "After every punch, return to guard before admiring the work."],
      cues: ["Hands home", "Elbows in", "See over gloves", "Relax shoulders"],
      mistakes: ["Dropping rear hand on jab", "Flaring elbows", "Holding breath", "Hands drifting low when tired"],
      beginnerDrill: "Throw single jabs in the mirror and say 'home' as the hand returns.",
      bagDrill: "Light jab touches only. Rear hand must stay glued to guard.",
      shadowDrill: "30 seconds of guard reset: jab, guard, step, guard.",
      checklist: ["Lead hand returns", "Rear hand stays high", "Chin tucked", "Shoulders relaxed"]
    },
    footwork: {
      title: "Basic footwork",
      category: "Movement",
      explanation: "Beginner footwork is about staying balanced. Step with the foot closest to the direction, then drag the other foot back to stance width.",
      steps: ["To move forward, lead foot steps first, rear foot follows.", "To move backward, rear foot steps first, lead foot follows.", "To move left, left foot steps first; to move right, right foot steps first.", "Keep steps short and quiet.", "Never let feet click together or cross."],
      cues: ["Step-drag", "Small and quiet", "Same stance width", "Move then punch"],
      mistakes: ["Hopping", "Crossing feet", "Reaching punches instead of stepping", "Too wide after movement"],
      beginnerDrill: "Tape a plus sign on the floor and step-drag to each point for 3 rounds of 30 seconds.",
      bagDrill: "Jab the bag, step out, reset. Power is not the goal.",
      shadowDrill: "One step in any direction, freeze, check stance, repeat.",
      checklist: ["No crossing", "Feet stay under hips", "Hands stay up", "Head does not bounce wildly"]
    },
    jab: {
      title: "Jab",
      category: "Punches",
      explanation: "The jab is your range finder, setup punch, rhythm tool, and safest first punch to learn. A clean jab with balance beats ten wild punches.",
      steps: ["Start from stance and guard.", "Push lightly from the floor as the lead hand travels straight out.", "Turn the fist so the knuckles face forward at the end.", "Keep rear hand high and chin tucked.", "Snap back to guard along the same line."],
      cues: ["Straight line", "Rear hand home", "Snap back", "Breathe out softly"],
      mistakes: ["Dropping rear hand", "Overreaching", "Locking elbow hard", "Pushing the bag instead of snapping"],
      beginnerDrill: "Slow jab reps in front of a mirror: 5 sets of 8 perfect reps.",
      bagDrill: "1-minute light touch round: jab only, reset after every punch.",
      shadowDrill: "Jab, step back, guard check for 45 seconds.",
      checklist: ["Rear hand stays up", "No overreach", "Hand returns fast", "Balance stays centered"]
    },
    cross: {
      title: "Cross",
      category: "Punches",
      explanation: "The cross is a rear-hand straight punch powered by floor, hip rotation, and a clean return to guard. Beginners should learn control before force.",
      steps: ["Start in stance with rear heel light.", "Rotate rear hip and shoulder forward as the rear hand travels straight.", "Let the rear heel pivot naturally.", "Keep lead hand high while the cross lands.", "Return the rear hand and hip back to stance."],
      cues: ["Turn the hip", "Straight path", "Lead hand home", "No shove"],
      mistakes: ["Reaching past balance", "Dropping lead hand", "Twisting knee aggressively", "Punching only with arm"],
      beginnerDrill: "Slow jab-cross mechanics for 5 sets of 6 with a full reset after each pair.",
      bagDrill: "Light jab-cross, step back, stance check.",
      shadowDrill: "Cross only at 50 percent speed, freeze on balance, return.",
      checklist: ["Rear heel turns", "Lead hand up", "No knee pain", "Cross returns to guard"]
    },
    hook: {
      title: "Hook",
      category: "Punches",
      explanation: "A hook travels around a short arc and should be built slowly. It is not a wild swing. The body turns and the elbow stays supported.",
      steps: ["Start close enough that the arm is not reaching.", "Lift elbow roughly in line with fist without shrugging.", "Rotate torso and lead foot/hip together.", "Keep the opposite hand on guard.", "Return to stance before adding speed."],
      cues: ["Short arc", "Turn body", "Opposite hand home", "No wind-up"],
      mistakes: ["Big looping swing", "Wrist bending", "Over-rotating", "Dropping the other hand"],
      beginnerDrill: "Lead hook shadow reps at 30 percent speed, pause at the end position, return.",
      bagDrill: "Touch the side of the bag lightly with lead hook from close range.",
      shadowDrill: "Jab-cross-lead hook in slow motion, guard check after each rep.",
      checklist: ["Wrist straight", "Opposite hand up", "No shoulder pain", "Hook is compact"]
    },
    uppercut: {
      title: "Uppercut",
      category: "Punches",
      explanation: "The uppercut is a short punch from close range. Beginners should avoid dipping low or throwing it from too far away.",
      steps: ["Start in stance and bend knees slightly, not the waist.", "Keep elbow close and hand near guard.", "Drive softly upward with legs and hip.", "Punch a short path, then return to guard.", "Stay balanced and avoid leaning forward."],
      cues: ["Short lift", "Legs not back", "Elbow close", "Chin tucked"],
      mistakes: ["Dropping hand low", "Swinging from far away", "Bending at waist", "Chin popping up"],
      beginnerDrill: "Rear uppercut slow reps: 4 sets of 6 with full reset.",
      bagDrill: "Light touch uppercut only if bag shape allows safe contact; otherwise shadowbox it.",
      shadowDrill: "Slip tiny, rear uppercut, guard reset.",
      checklist: ["No low dip", "Hand returns", "Knees comfortable", "Balance centered"]
    },
    bodyShots: {
      title: "Body shots",
      category: "Punches",
      explanation: "Body shots require level change with the legs and safe distance. Do not bend forward and expose your head or strain your back.",
      steps: ["Lower slightly by bending knees.", "Keep eyes forward and chin tucked.", "Punch to a lower target with the same mechanics.", "Return to guard before standing tall.", "Exit with a step or pivot."],
      cues: ["Bend knees", "Eyes up", "Hands home", "Exit after"],
      mistakes: ["Leaning at the waist", "Dropping both hands", "Punching too hard into bag", "Overreaching"],
      beginnerDrill: "Jab to head, jab to body in slow shadowboxing with level change.",
      bagDrill: "Light head-body jab touches with a reset.",
      shadowDrill: "Head-body-head pattern at 40 percent speed.",
      checklist: ["Knees do the level change", "Back neutral", "Hands return", "Balance remains"]
    },
    defense: {
      title: "Defense basics",
      category: "Defense",
      explanation: "Defense at home means non-contact movement, guard discipline, slips, rolls, pulls, and exits. This app never prescribes unsupervised sparring or head contact.",
      steps: ["Keep guard first.", "Move head only a small amount.", "Use legs and hips, not wild bending.", "Return to stance after defense.", "Exit after combinations instead of standing still."],
      cues: ["Small movement", "Eyes forward", "Hands up", "Defense then reset"],
      mistakes: ["Ducking too low", "Closing eyes", "Hands dropping", "Leaning off balance"],
      beginnerDrill: "Slip left, center, slip right, center for 30 seconds slowly.",
      bagDrill: "Jab-cross, tiny slip, step out. No partner contact.",
      shadowDrill: "30 seconds high guard walking, 30 seconds slips, 30 seconds exits.",
      checklist: ["Hands stay high", "No neck strain", "Feet stable", "Reset after movement"]
    },
    slipping: {
      title: "Slipping",
      category: "Defense",
      explanation: "A slip is a small head movement off the center line. It should feel controlled and balanced, not like a deep lean.",
      steps: ["Start in stance and guard.", "Bend slightly through knees and rotate torso a few centimeters to one side.", "Keep eyes forward and hands high.", "Return to center.", "Add a counter only after balance is reliable."],
      cues: ["Small window", "Knees soft", "Hands home", "No waist dive"],
      mistakes: ["Huge lean", "Dropping hands", "Looking down", "Twisting neck"],
      beginnerDrill: "Slip line drill with a towel or imaginary line: 3 x 30 seconds slow.",
      bagDrill: "Jab-cross, slip, reset. Light intensity.",
      shadowDrill: "Slip left/right between single jabs.",
      checklist: ["Small movement", "No dizziness", "Feet stay planted", "Guard stays up"]
    },
    rolling: {
      title: "Rolling",
      category: "Defense",
      explanation: "A roll goes under an imaginary hook using legs and hips. Beginners should keep it shallow to protect knees, back, and balance.",
      steps: ["Start in guard.", "Bend knees slightly and move in a small U shape.", "Keep chest proud and eyes forward.", "Do not drop below a safe squat depth.", "Finish in stance ready to move."],
      cues: ["Shallow U", "Legs not back", "Eyes forward", "Hands high"],
      mistakes: ["Squatting too deep", "Bending the back", "Looking at the floor", "Rolling with feet stuck too wide"],
      beginnerDrill: "Slow roll under an imaginary rope for 3 sets of 20 seconds.",
      bagDrill: "Light hook touch, roll, hook touch only after comfortable.",
      shadowDrill: "Jab-cross, roll, guard reset.",
      checklist: ["No knee pain", "Back neutral", "Hands high", "Balance after roll"]
    },
    pivoting: {
      title: "Pivoting",
      category: "Movement",
      explanation: "A pivot changes your angle while keeping stance. It should be a short, balanced turn, not a spin.",
      steps: ["Start in stance with weight balanced.", "Plant the lead foot lightly.", "Turn the rear foot around the lead foot in a small arc.", "Keep hands up and eyes forward.", "Reset stance width after the turn."],
      cues: ["Small turn", "No spin", "Hands up", "Feet under you"],
      mistakes: ["Crossing feet", "Over-rotating", "Dropping guard", "Twisting knee hard"],
      beginnerDrill: "Quarter-pivot drill: jab, tiny pivot, freeze and check feet.",
      bagDrill: "Jab the bag, pivot outside, reset. Keep intensity light.",
      shadowDrill: "Step, pivot, guard check for 45 seconds.",
      checklist: ["Knee feels safe", "No crossing", "Hands stay high", "Angle changes without spin"]
    },
    bagWork: {
      title: "Bag work",
      category: "Training tools",
      explanation: "Bag work is for skill, distance, rhythm, and conditioning. Beginners should prioritize clean contact and wrist safety over power.",
      steps: ["Wrap hands and wear gloves.", "Check bag mount and clear space.", "Start with light technical touches.", "Keep wrist straight and knuckles aligned.", "Stop if wrist, shoulder, elbow, or back pain appears."],
      cues: ["Touch before power", "Wrist straight", "Breathe", "Reset feet"],
      mistakes: ["Trying to impress with power", "Pushing the bag", "Standing too close", "Punching with bent wrist"],
      beginnerDrill: "1-minute jab-only touch round with stance reset after every jab.",
      bagDrill: "Three light rounds: jab, jab-cross, jab-cross-exit.",
      shadowDrill: "Shadowbox the round first, then copy it on the bag.",
      checklist: ["Wraps and gloves on", "Bag secure", "No pain", "Technique stays clean"]
    },
    shadowboxing: {
      title: "Shadowboxing",
      category: "Training tools",
      explanation: "Shadowboxing is technical rehearsal. It lets you learn shape, rhythm, breathing, and balance without impact.",
      steps: ["Choose one theme for the round.", "Move at a pace where you can self-correct.", "Use light punches and full returns to guard.", "Add footwork and defense slowly.", "Film short clips to check form."],
      cues: ["Rehearse, do not perform", "Smooth feet", "Hands home", "Breathe"],
      mistakes: ["Going too fast", "Sloppy hands", "No theme", "Standing still"],
      beginnerDrill: "45 seconds stance and jab only, then 15 seconds notes.",
      bagDrill: "Shadowbox the combo before touching the bag.",
      shadowDrill: "Jab, cross, step out, reset for 2 minutes.",
      checklist: ["Theme is clear", "Balance maintained", "Guard returns", "Breathing calm"]
    },
    skippingRope: {
      title: "Skipping rope",
      category: "Conditioning",
      explanation: "Skipping builds rhythm and conditioning, but beginners can swap to marching or line hops if calves, knees, or shins are not ready.",
      steps: ["Start with rope handles low and elbows close.", "Use small bounces, not high jumps.", "Land quietly on the balls of the feet.", "Break into short intervals.", "Switch to marching if joints complain."],
      cues: ["Small bounce", "Quiet feet", "Relax shoulders", "Short intervals"],
      mistakes: ["Jumping too high", "Tense shoulders", "Ignoring shin pain", "Trying long rounds too soon"],
      beginnerDrill: "10 seconds rope attempt, 20 seconds march, repeat 5 times.",
      bagDrill: "Use rope before bag as rhythm warm-up only.",
      shadowDrill: "No-rope bounce or march with guard up for 45 seconds.",
      checklist: ["No shin pain", "Breathing controlled", "Shoulders relaxed", "Can stop before form breaks"]
    },
    breathing: {
      title: "Breathing",
      category: "Foundation",
      explanation: "Breathing keeps punches relaxed and rounds calm. Beginners often hold breath, which spikes fatigue and tension.",
      steps: ["Inhale quietly through nose or mouth between actions.", "Exhale softly on punches.", "Do not force loud or strained breathing.", "Use slow nasal breathing in rest periods when possible.", "Stop if breathing feels unusual or concerning."],
      cues: ["Exhale on effort", "Relax jaw", "Recover between rounds", "Calm beats hype"],
      mistakes: ["Holding breath", "Tensing neck", "Panicking when tired", "Ignoring unusual shortness of breath"],
      beginnerDrill: "Jab with a soft exhale for 5 sets of 8 reps.",
      bagDrill: "Light bag touches with one calm exhale per punch.",
      shadowDrill: "One minute shadowboxing where breathing is the only goal.",
      checklist: ["No breath holding", "Shoulders relaxed", "Can speak in rest", "No dizziness"]
    },
    handWrapping: {
      title: "Hand wrapping",
      category: "Safety",
      explanation: "Hand wraps support the wrist, knuckles, and thumb. This prototype gives a checklist, but users should learn from a reliable visual guide before bag work.",
      steps: ["Start with clean wraps and dry hands.", "Support the wrist without cutting circulation.", "Protect knuckles with several smooth passes.", "Anchor thumb safely without pulling it awkwardly.", "Finish with wrist support and check that fingers can move."],
      cues: ["Snug, not numb", "Wrist supported", "Knuckles padded", "No circulation loss"],
      mistakes: ["Too tight", "Too loose", "No wrist support", "Thumb pulled painfully"],
      beginnerDrill: "Practice wrapping and making a fist before every bag day.",
      bagDrill: "Only do light bag rounds after wraps and gloves feel secure.",
      shadowDrill: "Shadowbox while wearing wraps to get used to hand position.",
      checklist: ["No numbness", "Wrist feels supported", "Gloves fit", "Stop if hand pain appears"]
    },
    commonMistakes: {
      title: "Common beginner mistakes",
      category: "Self-review",
      explanation: "Most beginner errors are about rushing: too much power, too much speed, feet too messy, and hands not returning to guard.",
      steps: ["Slow down until you can see the mistake.", "Fix one cue per round.", "Film 20-40 seconds instead of a full workout.", "Compare to the checklist, not to professionals.", "Repeat fundamentals before adding complexity."],
      cues: ["One fix at a time", "Technique before power", "Film short clips", "Earn the next drill"],
      mistakes: ["Power before wrist safety", "Dropping hands", "Crossing feet", "Holding breath", "Training through pain"],
      beginnerDrill: "Choose one mistake and run a 2-minute correction block.",
      bagDrill: "Bag work at 40 percent intensity with one technical cue only.",
      shadowDrill: "Slow-motion round with a mirror or camera.",
      checklist: ["One focus chosen", "Pace reduced", "No pain", "Improvement logged"]
    }
  };



  const VISUAL_NOTES = {
    stance: {
      title: "Stance image reference",
      subtitle: "Use these built-in diagrams before watching outside videos.",
      bullets: ["Lead foot points slightly in", "Rear heel is light", "Feet stay shoulder-width", "Knees soft, chin tucked"]
    },
    guard: {
      title: "Guard image reference",
      subtitle: "Think: hands home, elbows in, eyes forward.",
      bullets: ["Rear hand protects jaw", "Lead hand returns after jab", "Elbows cover ribs", "Shoulders relaxed"]
    },
    footwork: {
      title: "Footwork image reference",
      subtitle: "Step with the closest foot first, then drag the second foot back to stance width.",
      bullets: ["No crossing feet", "Small quiet steps", "Move before reaching", "Freeze and check balance"]
    },
    jab: {
      title: "Jab path reference",
      subtitle: "Straight out, straight back. The rear hand stays home.",
      bullets: ["Lead shoulder rises", "Soft exhale", "Snap back to guard", "No overreach"]
    },
    cross: {
      title: "Cross path reference",
      subtitle: "Rear hip and shoulder rotate together; do not throw only with the arm.",
      bullets: ["Rear heel pivots", "Lead hand stays high", "Return to stance", "No wrist collapse"]
    },
    hook: {
      title: "Hook path reference",
      subtitle: "Short arc from the body, not a wide swinging slap.",
      bullets: ["Elbow roughly level", "Rotate torso", "Opposite hand guards", "Stay close enough"]
    },
    uppercut: {
      title: "Uppercut path reference",
      subtitle: "Short upward punch powered by legs and hips, not a wild scoop.",
      bullets: ["Bend knees slightly", "Elbow close", "Punch short", "Eyes forward"]
    },
    bodyShots: {
      title: "Body shot reference",
      subtitle: "Change level with the legs; never fold your back forward.",
      bullets: ["Knees bend", "Hands return", "Guard stays tight", "Exit after contact"]
    },
    defense: {
      title: "Defense movement reference",
      subtitle: "Defense is small, balanced movement that keeps you ready to reset.",
      bullets: ["Move a few centimeters", "Hands stay high", "Use legs", "Return to stance"]
    },
    slipping: {
      title: "Slip reference",
      subtitle: "Small head movement outside the center line without bending wildly.",
      bullets: ["Eyes forward", "Guard up", "Weight balanced", "Reset before counter"]
    },
    rolling: {
      title: "Roll reference",
      subtitle: "A compact U-shape using knees and hips, not a deep squat.",
      bullets: ["Chest proud", "Hands high", "Small U", "Finish balanced"]
    },
    pivoting: {
      title: "Pivot reference",
      subtitle: "Plant the lead foot lightly and turn the rear foot around it.",
      bullets: ["Small turn", "Hands up", "Reset width", "No spin"]
    },
    bagWork: {
      title: "Bag distance reference",
      subtitle: "The bag is a target for technique, not a power contest.",
      bullets: ["Touch, do not shove", "Wrists straight", "Bag barely swings", "Step out after combos"]
    },
    shadowboxing: {
      title: "Shadowboxing reference",
      subtitle: "Imagine a target, keep form, and practice clean movement without impact.",
      bullets: ["One cue per round", "Slow enough to stay clean", "Breathe", "Video short clips"]
    },
    skipping: {
      title: "Skipping reference",
      subtitle: "Low bounce, soft knees, and easy rhythm. Marching is acceptable for beginners.",
      bullets: ["Small hops", "Soft landings", "Wrists turn rope", "Stop for shin or joint pain"]
    },
    breathing: {
      title: "Breathing reference",
      subtitle: "Use calm exhales to avoid tension and fatigue spikes.",
      bullets: ["Exhale on punches", "Relax jaw", "Nasal recovery if possible", "Stop for unusual breathlessness"]
    },
    handWrapping: {
      title: "Hand wrapping reference",
      subtitle: "The app includes a checklist, but use a visual wrap guide before bag work.",
      bullets: ["Snug, not numb", "Wrist supported", "Knuckles padded", "Thumb comfortable"]
    },
    commonMistakes: {
      title: "Beginner mistake reference",
      subtitle: "Most errors come from rushing power before stance, guard, and balance.",
      bullets: ["Slow down", "Film 20-40 sec", "Fix one cue", "Do not train through pain"]
    }
  };

  const VIDEO_REFERENCES = [
    {
      keys: ["stance", "guard", "foundation"],
      title: "Boxing Stance | Beginner Step-By-Step Tutorial",
      source: "FightCamp",
      url: "https://www.youtube.com/watch?v=SjLXzCpRS8U",
      embedId: "SjLXzCpRS8U",
      note: "Best first watch for feet, hand position, stance width, and right/left-handed setup."
    },
    {
      keys: ["stance", "foundation", "breathing"],
      title: "Basics of Boxing - Training for Beginners at Home",
      source: "Tony Jeffries",
      url: "https://www.youtube.com/watch?v=kKDHdsVN0b8",
      embedId: "kKDHdsVN0b8",
      note: "Beginner-friendly overview before starting Month 1."
    },
    {
      keys: ["jab", "cross", "guard"],
      title: "How to Punch: Jab & Cross Beginner Boxing Tutorial",
      source: "FightCamp",
      url: "https://www.youtube.com/watch?v=YsFK1MMDQgk",
      embedId: "YsFK1MMDQgk",
      note: "Use for Month 1-2 jab/cross mechanics and guard return."
    },
    {
      keys: ["jab", "cross", "hook", "uppercut", "foundation"],
      title: "Learn How To Punch In Boxing in just 7 Minutes",
      source: "Tony Jeffries",
      url: "https://www.youtube.com/watch?v=CPWKyPWyPr0",
      embedId: "CPWKyPWyPr0",
      note: "Short punch mechanics reference; keep intensity light while copying."
    },
    {
      keys: ["footwork", "pivoting"],
      title: "2 Boxing Footwork Drills you can do Anywhere!",
      source: "Tony Jeffries",
      url: "https://www.youtube.com/watch?v=2XUCivOsvS4",
      embedId: "2XUCivOsvS4",
      note: "Useful for step-drag and home-space movement practice."
    },
    {
      keys: ["footwork", "jab", "cross"],
      title: "How to MOVE and PUNCH in BOXING For Beginners",
      source: "Tony Jeffries",
      url: "https://www.youtube.com/watch?v=iTker7Tv6qc",
      embedId: "iTker7Tv6qc",
      note: "Watch after basic stance is stable; do not rush footwork speed."
    },
    {
      keys: ["shadowboxing", "commonMistakes", "breathing"],
      title: "Quick Shadow Boxing Tutorial by Olympian",
      source: "Tony Jeffries",
      url: "https://www.youtube.com/watch?v=J4j3AOVWuHE",
      embedId: "J4j3AOVWuHE",
      note: "Use before filming your first 20-40 second self-review clip."
    },
    {
      keys: ["bagWork", "jab", "cross"],
      title: "How to Punch the Heavy Bag for Beginners | Part 1",
      source: "Tony Jeffries",
      url: "https://www.youtube.com/watch?v=7EHSN5T-ZQE",
      embedId: "7EHSN5T-ZQE",
      note: "Watch before your first bag day; technique and distance before power."
    },
    {
      keys: ["bagWork", "commonMistakes"],
      title: "How to Hit the Heavy Bag Properly (So It will not Swing)",
      source: "Tony Jeffries",
      url: "https://www.youtube.com/watch?v=N_RKWFsl14g",
      embedId: "N_RKWFsl14g",
      note: "Good reference for controlling the bag instead of smashing it."
    },
    {
      keys: ["handWrapping", "bagWork"],
      title: "Boxing Hand Wrap Tutorial For Beginners",
      source: "YouTube beginner wrap guide",
      url: "https://www.youtube.com/watch?v=ou2yhDDeSVo",
      embedId: "ou2yhDDeSVo",
      note: "Use before any bag work. Wraps should feel snug, never numb."
    }
  ];

  const state = loadState();
  let timer = {
    interval: null,
    remaining: 0,
    total: 0,
    label: "Ready",
    running: false
  };

  function defaultState() {
    return {
      view: "landing",
      initialized: false,
      activeUserId: null,
      profiles: [],
      logs: [],
      weeklyReviews: [],
      assessments: [],
      videoReviews: [],
      bagStudioHistory: [],
      createdAt: new Date().toISOString()
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (error) {
      console.warn("Could not load stored Boxing Bet Lab state", error);
      return defaultState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function uid(prefix) {
    return prefix + "_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function clamp(num, min, max) {
    return Math.max(min, Math.min(max, Number(num) || 0));
  }

  function titleCase(text) {
    return String(text || "")
      .split(/\s|-/)
      .filter(Boolean)
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
  }

  function percent(value, max) {
    return Math.round((clamp(value, 0, max) / max) * 100);
  }

  function currentProfile() {
    if (!state.profiles.length) return null;
    return state.profiles.find(p => p.id === state.activeUserId) || state.profiles[0];
  }

  function friendProfile() {
    const profile = currentProfile();
    if (!profile) return null;
    return state.profiles.find(p => p.id !== profile.id) || null;
  }

  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    window.setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function createDemoState() {
    const userA = makeProfile({
      name: "Friend A",
      age: 29,
      height: "175 cm",
      weight: "82 kg",
      gender: "optional",
      dominantHand: "right",
      stancePreference: "auto",
      location: "Home garage",
      space: "2 x 2.5 m clear space",
      timezone: "Asia/Kolkata",
      activityLevel: "sedentary",
      gymExperience: "Very limited. Mostly desk work.",
      cardioLevel: "low",
      strengthExperience: "beginner",
      mobilityLevel: "limited",
      skippingAbility: "cannot skip yet",
      pushups: 4,
      squats: 18,
      plank: 20,
      fatigue: 3,
      sleep: 3,
      injuries: "No major injuries reported. Occasional tight back.",
      wristPain: "none",
      shoulderPain: "none",
      kneePain: "mild",
      backPain: "mild",
      neckPain: "none",
      breathingIssues: "no",
      dizzinessHistory: "no",
      medicalRestrictions: "none reported",
      painDuringExercise: "no",
      consultDoctor: "yes",
      goals: ["fitness", "boxing skill", "challenge friend", "discipline", "overall transformation"],
      target: "Build disciplined fundamentals, finish 3 safe rounds, and look confident on video.",
      weeklyAvailability: 4,
      sessionLength: 35,
      trainingDays: ["Mon", "Wed", "Fri", "Sat"],
      restDays: ["Thu", "Sun"],
      intensityPreference: "cautious",
      motivationStyle: "friendly coach",
      equipment: ["bag", "gloves", "wraps", "rope", "dumbbells", "barbell", "timer", "tripod", "mat"],
      bagType: "hanging heavy bag",
      skills: buildSkillRatings(1),
      baseline: {
        rope: 0,
        shadow: 45,
        bag: 30,
        pushups: 4,
        squats: 18,
        plank: 20,
        restingEffort: 3,
        mobility: 2,
        balance: 2,
        video: "optional stance and jab clip planned"
      }
    }, 0);

    const userB = makeProfile({
      name: "Friend B",
      age: 29,
      height: "178 cm",
      weight: "76 kg",
      gender: "optional",
      dominantHand: "right",
      stancePreference: "auto",
      location: "Home workout room",
      space: "2.5 x 3 m clear space",
      timezone: "Asia/Kolkata",
      activityLevel: "gym regular",
      gymExperience: "Comfortable with basic gym machines and free weights.",
      cardioLevel: "medium",
      strengthExperience: "intermediate",
      mobilityLevel: "average",
      skippingAbility: "can do short sets",
      pushups: 16,
      squats: 34,
      plank: 55,
      fatigue: 2,
      sleep: 4,
      injuries: "No major injuries reported.",
      wristPain: "none",
      shoulderPain: "none",
      kneePain: "none",
      backPain: "none",
      neckPain: "none",
      breathingIssues: "no",
      dizzinessHistory: "no",
      medicalRestrictions: "none reported",
      painDuringExercise: "no",
      consultDoctor: "no",
      goals: ["boxing skill", "bag work", "confidence", "challenge friend", "cinematics/footwork"],
      target: "Learn clean combinations, finish 3-minute technical rounds, and win the bet safely.",
      weeklyAvailability: 5,
      sessionLength: 45,
      trainingDays: ["Mon", "Tue", "Thu", "Fri", "Sat"],
      restDays: ["Wed", "Sun"],
      intensityPreference: "moderate",
      motivationStyle: "technical coach",
      equipment: ["bag", "gloves", "wraps", "rope", "dumbbells", "barbell", "bench", "timer", "tripod", "mat", "mirror"],
      bagType: "standing heavy bag",
      skills: Object.assign(buildSkillRatings(1), { conditioning: 2, balance: 2, rounds: 2 }),
      baseline: {
        rope: 42,
        shadow: 60,
        bag: 60,
        pushups: 16,
        squats: 34,
        plank: 55,
        restingEffort: 2,
        mobility: 3,
        balance: 3,
        video: "optional stance and jab clip planned"
      }
    }, 1);

    state.initialized = true;
    state.view = "dashboard";
    state.activeUserId = userA.id;
    state.profiles = [userA, userB];
    state.logs = [];
    state.weeklyReviews = [];
    state.assessments = [];
    state.videoReviews = [];
    state.bagStudioHistory = [];
    saveState();
  }

  function buildSkillRatings(base) {
    return SKILL_KEYS.reduce((acc, [key]) => {
      acc[key] = base;
      return acc;
    }, {});
  }

  function makeProfile(input, index) {
    const stance = chooseStance(input.dominantHand, input.stancePreference);
    const safetyFlags = deriveSafetyFlags(input);
    const profile = {
      id: input.id || uid("user"),
      slot: index,
      name: input.name || `Friend ${index + 1}`,
      age: Number(input.age) || 0,
      height: input.height || "",
      weight: input.weight || "",
      gender: input.gender || "optional",
      dominantHand: input.dominantHand || "right",
      stance,
      stancePreference: input.stancePreference || "auto",
      location: input.location || "home",
      space: input.space || "",
      timezone: input.timezone || "Asia/Kolkata",
      fitnessLevel: input.activityLevel || "sedentary",
      fitness: {
        activityLevel: input.activityLevel || "sedentary",
        gymExperience: input.gymExperience || "",
        cardioLevel: input.cardioLevel || "low",
        strengthExperience: input.strengthExperience || "beginner",
        mobilityLevel: input.mobilityLevel || "average",
        skippingAbility: input.skippingAbility || "beginner",
        pushups: Number(input.pushups) || 0,
        squats: Number(input.squats) || 0,
        plank: Number(input.plank) || 0,
        fatigue: Number(input.fatigue) || 3,
        sleep: Number(input.sleep) || 3
      },
      health: {
        injuries: input.injuries || "",
        wristPain: input.wristPain || "none",
        shoulderPain: input.shoulderPain || "none",
        kneePain: input.kneePain || "none",
        backPain: input.backPain || "none",
        neckPain: input.neckPain || "none",
        breathingIssues: input.breathingIssues || "no",
        dizzinessHistory: input.dizzinessHistory || "no",
        medicalRestrictions: input.medicalRestrictions || "",
        painDuringExercise: input.painDuringExercise || "no",
        consultDoctor: input.consultDoctor || "no"
      },
      goals: Array.isArray(input.goals) ? input.goals : [],
      target: input.target || "From zero to disciplined, technically sound, fit, and confident at-home boxer in 6 months.",
      schedule: {
        weeklyAvailability: Number(input.weeklyAvailability) || 4,
        sessionLength: Number(input.sessionLength) || 35,
        trainingDays: input.trainingDays || [],
        restDays: input.restDays || [],
        intensityPreference: input.intensityPreference || "moderate"
      },
      motivationStyle: input.motivationStyle || "friendly coach",
      equipment: Array.isArray(input.equipment) ? input.equipment : [],
      bagType: input.bagType || "not specified",
      baselineScores: Object.assign({
        rope: 0,
        shadow: 0,
        bag: 0,
        pushups: 0,
        squats: 0,
        plank: 0,
        restingEffort: 3,
        mobility: 3,
        balance: 3,
        video: ""
      }, input.baseline || {}),
      skillProgress: Object.assign(buildSkillRatings(1), input.skills || {}),
      safetyFlags,
      currentWeek: 1,
      currentMonth: 1,
      createdAt: new Date().toISOString(),
      lastGeneratedAt: new Date().toISOString()
    };
    return profile;
  }

  function chooseStance(dominantHand, preference) {
    if (preference && preference !== "auto" && preference !== "unknown") return preference;
    if (dominantHand === "left") return "southpaw";
    return "orthodox";
  }

  function deriveSafetyFlags(input) {
    const flags = [];
    const painFields = ["wristPain", "shoulderPain", "kneePain", "backPain", "neckPain"];
    painFields.forEach(field => {
      const value = String(input[field] || "none").toLowerCase();
      if (value === "moderate" || value === "severe") flags.push(`${titleCase(field.replace("Pain", ""))} pain reported`);
      if (value === "mild") flags.push(`${titleCase(field.replace("Pain", ""))} needs monitoring`);
    });
    if (String(input.breathingIssues || "no") === "yes") flags.push("Breathing issue history");
    if (String(input.dizzinessHistory || "no") === "yes") flags.push("Dizziness history");
    if (String(input.painDuringExercise || "no") === "yes") flags.push("Pain during exercise reported");
    if (String(input.medicalRestrictions || "").trim() && String(input.medicalRestrictions).toLowerCase() !== "none") flags.push("Medical restriction noted");
    if (String(input.consultDoctor || "no") === "yes") flags.push("Medical clearance recommended before training hard");
    return flags;
  }

  function hasEquipment(profile, key) {
    return profile && profile.equipment && profile.equipment.includes(key);
  }

  function isSedentary(profile) {
    return ["sedentary", "light"].includes(profile.fitnessLevel);
  }

  function hasSafetyRisk(profile) {
    return profile && profile.safetyFlags && profile.safetyFlags.some(flag => !flag.toLowerCase().includes("monitoring"));
  }

  function levelConfig(profile) {
    const level = profile.fitnessLevel;
    const cautious = profile.schedule.intensityPreference === "cautious" || hasSafetyRisk(profile);
    const configs = {
      sedentary: { days: 4, roundBase: 45, strengthSets: 2, bagRounds: 1, ropeBlocks: 4, session: 30 },
      light: { days: 4, roundBase: 50, strengthSets: 2, bagRounds: 1, ropeBlocks: 5, session: 35 },
      moderate: { days: 5, roundBase: 60, strengthSets: 3, bagRounds: 2, ropeBlocks: 6, session: 40 },
      "gym regular": { days: 5, roundBase: 75, strengthSets: 3, bagRounds: 2, ropeBlocks: 7, session: 45 },
      athletic: { days: 6, roundBase: 90, strengthSets: 3, bagRounds: 3, ropeBlocks: 8, session: 50 }
    };
    const base = Object.assign({}, configs[level] || configs.sedentary);
    if (cautious) {
      base.roundBase = Math.max(35, base.roundBase - 15);
      base.bagRounds = Math.max(0, base.bagRounds - 1);
      base.strengthSets = Math.max(1, base.strengthSets - 1);
      base.session = Math.max(20, base.session - 8);
    }
    base.days = Math.min(base.days, Number(profile.schedule.weeklyAvailability) || base.days);
    base.session = Math.min(base.session, Number(profile.schedule.sessionLength) || base.session);
    return base;
  }

  function getMonthForWeek(week) {
    return clamp(Math.ceil(week / 4), 1, 6);
  }

  function getLatestReviewForNextWeek(userId, week) {
    return state.weeklyReviews
      .filter(r => r.userId === userId && Number(r.nextWeek) === Number(week))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0] || null;
  }

  function getRoundDuration(profile, week, modifier) {
    const cfg = levelConfig(profile);
    const month = getMonthForWeek(week);
    let duration = cfg.roundBase + (month - 1) * 18 + ((week - 1) % 4) * 5;
    if (month >= 3) duration += 15;
    if (month >= 5 && !isSedentary(profile)) duration += 20;
    if (modifier && ["reduce", "recover", "repeat"].includes(modifier.loadAdjustment)) duration -= 20;
    if (modifier && modifier.loadAdjustment === "progress") duration += 10;
    if (hasSafetyRisk(profile)) duration -= 20;
    return clamp(Math.round(duration / 5) * 5, 30, 180);
  }

  function getBagRoundCount(profile, week, modifier) {
    const cfg = levelConfig(profile);
    const month = getMonthForWeek(week);
    let count = cfg.bagRounds + Math.floor((month - 1) / 2);
    if (month >= 6) count = Math.max(count, 3);
    if (!hasEquipment(profile, "bag") || !hasEquipment(profile, "gloves") || !hasEquipment(profile, "wraps")) count = 0;
    if (modifier && ["reduce", "repeat"].includes(modifier.loadAdjustment)) count = Math.max(0, count - 1);
    if (modifier && modifier.loadAdjustment === "recover") count = 0;
    if (hasSafetyRisk(profile) && getMonthForWeek(week) === 1) count = 0;
    return clamp(count, 0, 4);
  }

  function monthBlueprints(month) {
    const commonRecovery = {
      title: "Recovery, mobility, and coach review",
      focus: "Recovery",
      skillKey: "breathing",
      type: "recovery",
      intensity: "easy",
      drills: ["5-minute walk or march", "shoulder circles", "hip airplanes supported", "ankle rocks", "wrist care", "2-minute breathing reset"],
      strength: ["Dead bug 2 x 6 per side", "Glute bridge 2 x 8", "Side plank 2 x 15 seconds"],
      bagTheme: "No bag work today. Recovery earns points because it protects the 6-month bet."
    };

    const blueprints = {
      1: [
        { title: "Stance, guard, and breathing", focus: "Build home base", skillKey: "stance", type: "skill", intensity: "easy", drills: ["stance hold", "guard reset", "step-drag forward/back", "breathing on single jab"], strength: ["wall push-up", "sit-to-stand squat", "dead bug"], bagTheme: "Optional light jab touches only if wrapped and pain-free." },
        { title: "Mobility and basic strength", focus: "Prepare wrists, shoulders, hips, and ankles", skillKey: "handWrapping", type: "strength", intensity: "easy", drills: ["wrist prep", "shoulder activation", "hip hinge pattern", "ankle mobility"], strength: ["incline push-up", "bodyweight squat", "glute bridge", "bird dog"], bagTheme: "No power. Learn wrap and wrist alignment." },
        { title: "Jab mechanics and shadowboxing", focus: "Straight jab with guard return", skillKey: "jab", type: "skill", intensity: "easy", drills: ["mirror jab", "jab with rear hand check", "jab-step-back", "45-second shadow round"], strength: ["plank practice", "calf raise", "scapular push-up"], bagTheme: "Jab-only touch round with full reset." },
        commonRecovery,
        { title: "Footwork and light bag safety", focus: "Step before reaching", skillKey: "footwork", type: "bag", intensity: "easy-moderate", drills: ["plus-sign footwork", "jab from range", "step out after jab", "bag distance check"], strength: ["split squat support", "pallof press substitute", "hollow hold prep"], bagTheme: "Jab on bag, light technical contact, no power shots." },
        { title: "Rope basics and core", focus: "Rhythm without joint overload", skillKey: "skippingRope", type: "conditioning", intensity: "easy", drills: ["no-rope bounce", "10/20 rope intervals or march", "guard while marching", "core breathing"], strength: ["dead bug", "side plank", "slow mountain climber"], bagTheme: "No bag unless energy is high and joints feel good." },
        { title: "Weekly review and technique checklist", focus: "Honest review beats ego", skillKey: "commonMistakes", type: "review", intensity: "easy", drills: ["film 20 seconds stance", "film 20 seconds jab", "manual checklist", "write one cue for next week"], strength: ["gentle mobility only"], bagTheme: "No hard work. Review and recover." }
      ],
      2: [
        { title: "Jab-cross mechanics", focus: "Straight punches and guard return", skillKey: "cross", type: "skill", intensity: "moderate", drills: ["jab-cross slow reps", "rear heel pivot", "lead hand guard check", "shadow jab-cross"], strength: ["push-up variation", "goblet squat", "dead bug"], bagTheme: "Jab-cross light rounds with reset." },
        { title: "Strength base and rope progression", focus: "Shoulder endurance and core", skillKey: "skippingRope", type: "strength", intensity: "moderate", drills: ["rope intervals", "wrist prep", "shoulder endurance"], strength: ["dumbbell row", "goblet squat", "floor press or push-up", "farmer carry"], bagTheme: "No bag unless warm and pain-free." },
        { title: "Lead hook intro", focus: "Compact hook, no wild swings", skillKey: "hook", type: "skill", intensity: "easy-moderate", drills: ["lead hook slow reps", "jab-cross-hook shadow", "opposite hand check", "balance freeze"], strength: ["split squat", "plank shoulder tap", "band pull-apart substitute"], bagTheme: "Light hook touch only. Wrist must stay straight." },
        commonRecovery,
        { title: "Jab-cross-hook bag control", focus: "Combination with guard return", skillKey: "bagWork", type: "bag", intensity: "moderate", drills: ["combo rehearsal", "bag range check", "combo then step out", "round note taking"], strength: ["calf raise", "side plank", "slow squat"], bagTheme: "Jab-cross-hook at 40-60 percent, exit every time." },
        { title: "Uppercut and body jab basics", focus: "Short range and safe level change", skillKey: "uppercut", type: "skill", intensity: "moderate", drills: ["uppercut slow reps", "head-body jab", "level change with knees", "guard reset"], strength: ["hip hinge", "dead bug", "glute bridge march"], bagTheme: "Uppercut on bag only if shape allows safe contact." },
        { title: "Weekly review and IQ quiz", focus: "Can you explain guard return?", skillKey: "commonMistakes", type: "review", intensity: "easy", drills: ["30-second jab-cross video", "combo checklist", "boxing IQ mini quiz"], strength: ["mobility only"], bagTheme: "No hard bag work today." }
      ],
      3: [
        { title: "Slip left and right", focus: "Small defensive movement", skillKey: "slipping", type: "skill", intensity: "moderate", drills: ["center-slip-center", "slip after jab", "eyes-forward drill", "guard reset"], strength: ["reverse lunge", "dead bug", "dumbbell row"], bagTheme: "Jab-cross, tiny slip, step out." },
        { title: "Strength endurance", focus: "Stable legs and trunk", skillKey: "defense", type: "strength", intensity: "moderate", drills: ["movement warm-up", "stance squat pattern", "anti-rotation core"], strength: ["goblet squat", "dumbbell row", "push-up", "farmer carry"], bagTheme: "No hard impact. Optional shadow rounds." },
        { title: "Roll under and high guard", focus: "Shallow defense without neck or knee strain", skillKey: "rolling", type: "skill", intensity: "moderate", drills: ["shallow roll", "high guard walk", "jab-cross-roll", "exit step"], strength: ["split squat support", "side plank", "hip mobility"], bagTheme: "Combo, roll, exit. Keep it shallow." },
        commonRecovery,
        { title: "Bag rounds with exits", focus: "Punch, defend, leave", skillKey: "bagWork", type: "bag", intensity: "moderate", drills: ["jab-cross-exit", "jab-cross-slip-cross", "step out after combo", "round pacing"], strength: ["core finisher", "calf raise", "glute bridge"], bagTheme: "Every combination ends with a step out or pivot." },
        { title: "Feints and angle changes", focus: "Make movement intentional", skillKey: "pivoting", type: "skill", intensity: "moderate", drills: ["shoulder feint", "jab feint", "quarter pivot", "shadow with angles"], strength: ["hinge pattern", "plank", "ankle mobility"], bagTheme: "Feint, jab, pivot. Light technical work." },
        { title: "Monthly readiness check", focus: "Defense checklist and round completion", skillKey: "commonMistakes", type: "review", intensity: "easy", drills: ["2-minute shadow round", "video review", "readiness score", "weekly adaptation form"], strength: ["mobility only"], bagTheme: "Optional light review round only." }
      ],
      4: [
        { title: "Combination chains", focus: "Build 3-5 punch patterns", skillKey: "bagWork", type: "skill", intensity: "moderate", drills: ["1-2-3 chain", "head-body-head", "guard after each punch", "tempo contrast"], strength: ["goblet squat", "row", "push-up"], bagTheme: "Theme rounds: chain, reset, exit." },
        { title: "Fight IQ: distance and jab setups", focus: "Use jab to make decisions", skillKey: "jab", type: "skill", intensity: "moderate", drills: ["range finder jab", "double jab", "jab to body", "exit after jab"], strength: ["dead bug", "farmer carry", "calf raise"], bagTheme: "Use jab before every combo." },
        { title: "Strength and safe power prep", focus: "Hips and trunk, not ego lifting", skillKey: "breathing", type: "strength", intensity: "moderate-hard", drills: ["activation", "hip drive pattern", "shoulder stability"], strength: ["barbell or dumbbell squat pattern", "dumbbell Romanian deadlift", "floor press", "row"], bagTheme: "No max lifting. No power bag when fatigued." },
        commonRecovery,
        { title: "Tempo changes on the bag", focus: "Control pace without losing shape", skillKey: "bagWork", type: "bag", intensity: "moderate-hard", drills: ["slow-fast-slow combo", "pause reset", "defensive exit", "breathing check"], strength: ["side plank", "split squat", "wrist care"], bagTheme: "Light-moderate tempo changes. Never sacrifice wrist line." },
        { title: "Pressure vs movement style", focus: "Identify safe style preferences", skillKey: "footwork", type: "skill", intensity: "moderate", drills: ["forward pressure steps", "out-boxer step out", "counter-style slip and exit", "fitness boxer flow"], strength: ["core circuit", "mobility"], bagTheme: "Choose one style theme for each round." },
        { title: "Weekly review and theory quiz", focus: "Can you explain why you chose each punch?", skillKey: "commonMistakes", type: "review", intensity: "easy", drills: ["write one round plan", "film one combination", "self-score guard", "update availability"], strength: ["mobility only"], bagTheme: "No hard work. Review quality." }
      ],
      5: [
        { title: "Relaxed speed", focus: "Fast hands without tension", skillKey: "jab", type: "skill", intensity: "moderate-hard", drills: ["shake-out resets", "fast jab singles", "double jab", "breathing rhythm"], strength: ["push-up", "row", "anti-rotation core"], bagTheme: "Speed touches, not power shots." },
        { title: "Power from legs and hips", focus: "Controlled force and safe wrists", skillKey: "cross", type: "strength", intensity: "moderate-hard", drills: ["hip turn mechanics", "floor connection", "guard return", "slow power rehearsal"], strength: ["barbell or dumbbell hinge", "goblet squat", "floor press", "farmer carry"], bagTheme: "Only moderate power when pain-free and form is clean." },
        { title: "Accuracy and target placement", focus: "Hit where you intend", skillKey: "bagWork", type: "bag", intensity: "moderate-hard", drills: ["target tape marks", "jab high/low", "cross center", "hook side target"], strength: ["core finisher", "ankle mobility"], bagTheme: "Accuracy rounds with marked targets." },
        commonRecovery,
        { title: "Advanced footwork patterns", focus: "Double jab and angle exits", skillKey: "pivoting", type: "skill", intensity: "moderate", drills: ["double jab step", "quarter pivot", "jab-cross-slip-cross", "hook-cross-hook"], strength: ["split squat", "side plank", "row"], bagTheme: "Combination plus angle change." },
        { title: "Conditioning intervals", focus: "Calm under fatigue", skillKey: "breathing", type: "conditioning", intensity: "moderate-hard", drills: ["rope or march intervals", "shadow round", "bag round if safe", "rest breathing"], strength: ["bodyweight circuit", "mobility"], bagTheme: "Technical rounds. Stop before mechanics collapse." },
        { title: "Style identity review", focus: "Out-boxer, pressure, counter, or fitness boxer", skillKey: "commonMistakes", type: "review", intensity: "easy", drills: ["choose style theme", "film 40 seconds", "write strengths", "write safety rule"], strength: ["mobility only"], bagTheme: "Optional style flow round at low intensity." }
      ],
      6: [
        { title: "Final shadowboxing build", focus: "3 complete technical rounds", skillKey: "shadowboxing", type: "skill", intensity: "moderate", drills: ["round 1 stance/jab", "round 2 combinations", "round 3 defense and exits", "video review"], strength: ["light strength maintenance"], bagTheme: "No bag today unless recovery is excellent." },
        { title: "Final bag round rehearsal", focus: "Clean pacing and controlled impact", skillKey: "bagWork", type: "bag", intensity: "moderate-hard", drills: ["round plan", "target accuracy", "defensive exits", "cooldown notes"], strength: ["core stability", "wrist care"], bagTheme: "3 controlled bag rounds if pain-free and equipment is safe." },
        { title: "Benchmark conditioning", focus: "Rope or low-impact benchmark", skillKey: "skippingRope", type: "conditioning", intensity: "moderate", drills: ["jump rope or march benchmark", "breathing recovery", "shadow flow", "mobility"], strength: ["push-up benchmark", "squat benchmark", "plank benchmark"], bagTheme: "No hard bag after benchmarks." },
        commonRecovery,
        { title: "Final challenge simulation", focus: "Shadow + bag + self-control", skillKey: "bagWork", type: "bag", intensity: "moderate-hard", drills: ["3 shadow rounds", "3 bag rounds if safe", "written IQ quiz", "video review"], strength: ["light core only"], bagTheme: "Final rehearsal: stop if pain or dizziness appears." },
        { title: "Taper and technique polish", focus: "Clean up one weakness", skillKey: "commonMistakes", type: "skill", intensity: "easy-moderate", drills: ["single cue polish", "light flow", "mobility", "confidence notes"], strength: ["mobility only"], bagTheme: "Optional easy technical touches only." },
        { title: "Six-month assessment", focus: "Compare Day 1 to Month 6", skillKey: "commonMistakes", type: "assessment", intensity: "moderate", drills: ["3 shadow rounds", "3 bag rounds", "rope benchmark", "strength benchmark", "mobility check", "IQ quiz", "video review"], strength: ["benchmark only, no max lifting"], bagTheme: "Assessment bag work is controlled, technical, and pain-free." }
      ]
    };

    return blueprints[month] || blueprints[1];
  }

  function generateWeekPlan(profile, weekNumber) {
    const month = getMonthForWeek(weekNumber);
    const modifier = getLatestReviewForNextWeek(profile.id, weekNumber);
    const cfg = levelConfig(profile);
    const blueprints = monthBlueprints(month);
    const roundDuration = getRoundDuration(profile, weekNumber, modifier);
    const bagCount = getBagRoundCount(profile, weekNumber, modifier);
    const maxTrainingDays = clamp(profile.schedule.weeklyAvailability || cfg.days, 2, 6);

    return blueprints.map((bp, idx) => {
      const day = idx + 1;
      let adjusted = Object.assign({}, bp);
      const isMainWork = !["recovery", "review", "assessment"].includes(bp.type);
      if (isMainWork && day > maxTrainingDays + 1 && maxTrainingDays < 5) {
        adjusted = Object.assign({}, bp, {
          title: "Scaled recovery and skill notes",
          focus: "Keep the habit without extra load",
          type: "recovery",
          intensity: "easy",
          drills: ["10-minute walk or march", "stance reset", "guard check", "mobility", "training notes"],
          strength: ["breathing and mobility only"],
          bagTheme: "No bag work. This day is scaled because of availability."
        });
      }
      if (modifier && modifier.loadAdjustment === "recover" && day !== 7) {
        adjusted = Object.assign({}, bp, {
          title: day === 1 ? "Safety reset: recovery block" : "Recovery technique only",
          focus: "Pain-free movement and medical caution if symptoms persist",
          type: "recovery",
          intensity: "easy",
          drills: ["readiness check", "gentle walk or march", "joint circles", "pain-free stance practice", "breathing reset"],
          strength: ["no loaded strength", "optional dead bug 1 x 5 per side", "gentle mobility"],
          bagTheme: "Bag work removed because pain or unsafe fatigue was reported."
        });
      }
      if (modifier && modifier.loadAdjustment === "repeat") {
        adjusted.focus += " - repeated for mastery";
      }
      if (modifier && modifier.techniqueFocus && adjusted.skillKey !== modifier.techniqueFocus) {
        adjusted.drills = [`extra ${readableSkill(modifier.techniqueFocus)} check`, ...adjusted.drills.slice(0, 3)];
      }

      const warmup = buildWarmup(profile, adjusted.type, roundDuration);
      const drills = buildTechnicalDrills(adjusted, profile, month);
      const bagRounds = buildBagRounds(adjusted, profile, bagCount, roundDuration, month, modifier);
      const strengthWork = buildStrengthWork(adjusted, profile, cfg, modifier);
      const cooldown = buildCooldown(adjusted, profile);
      const lesson = buildSkillLesson(adjusted.skillKey || "commonMistakes", month);

      const duration = estimateDuration(profile, warmup, drills, bagRounds, strengthWork, cooldown, adjusted.type);
      return {
        id: `${profile.id}-w${weekNumber}-d${day}`,
        userId: profile.id,
        dateLabel: DAYS[idx],
        month,
        week: weekNumber,
        day,
        title: adjusted.title,
        focus: adjusted.focus,
        type: adjusted.type,
        intensity: adjusted.intensity,
        duration,
        adaptationNote: modifier ? modifier.summary : "Generated from profile, equipment, availability, and current curriculum.",
        readinessCheck: ["sleep quality", "soreness level", "energy level", "pain check", "motivation level", "available time"],
        warmup,
        skillLesson: lesson,
        drills,
        bagRounds,
        strengthWork,
        cooldown,
        successChecklist: buildSuccessChecklist(adjusted, profile),
        safety: buildSessionSafety(profile, adjusted, bagRounds)
      };
    });
  }

  function readableSkill(key) {
    const map = {
      bagWork: "bag work",
      videoReview: "video review",
      commonMistakes: "common mistakes",
      handWrapping: "hand wrapping",
      skippingRope: "skipping rope",
      bodyShots: "body shots"
    };
    return map[key] || String(key || "fundamentals");
  }

  function buildWarmup(profile, type, roundDuration) {
    const lowImpact = hasSafetyRisk(profile) || isSedentary(profile);
    const cardio = lowImpact ? "march in place or easy walk" : (hasEquipment(profile, "rope") ? "light rope" : "march in place");
    return [
      { name: "Readiness scan", detail: "Rate sleep, soreness, energy, pain, and available time before starting.", time: "1 min" },
      { name: "Joint circles", detail: "Neck gentle turns, shoulders, elbows, wrists, hips, knees, ankles.", time: "2 min" },
      { name: cardio, detail: lowImpact ? "Keep it easy and nasal-breathable." : `Keep it easy for ${Math.min(90, roundDuration)} seconds.`, time: "2-4 min" },
      { name: "Shoulder and wrist prep", detail: "Scap circles, wall slides, wrist flexion/extension, light fists.", time: "2 min" },
      { name: "Hip and ankle activation", detail: "Hip hinges, ankle rocks, supported lateral steps.", time: "2 min" },
      { name: "Boxing shape rehearsal", detail: "Stance, guard, chin, elbows, and 3 calm breaths.", time: "1 min" }
    ];
  }

  function buildSkillLesson(skillKey, month) {
    const tech = TECHNIQUES[skillKey] || TECHNIQUES.commonMistakes;
    return {
      key: skillKey,
      title: tech.title,
      explanation: tech.explanation,
      commonMistakes: tech.mistakes,
      cues: tech.cues,
      beginnerVersion: tech.beginnerDrill,
      progressionVersion: month <= 2 ? "Film 20 seconds and fix one cue before adding speed." : "Add movement, defense, or exit only when balance stays clean."
    };
  }

  function buildTechnicalDrills(bp, profile, month) {
    const tech = TECHNIQUES[bp.skillKey] || TECHNIQUES.commonMistakes;
    const baseTime = isSedentary(profile) ? "30-45 sec" : "45-75 sec";
    return [
      { name: tech.beginnerDrill, sets: month <= 2 ? "2-3 sets" : "3 sets", intensity: "slow and technical" },
      { name: tech.shadowDrill, sets: `2 rounds x ${baseTime}`, intensity: "easy" },
      { name: bp.drills[0] || "stance and guard reset", sets: "2 sets", intensity: "perfect reps" },
      { name: bp.drills[1] || "mirror drill", sets: "2 sets", intensity: "controlled" },
      { name: "Optional video check", sets: "20-40 sec clip", intensity: "self-review only" }
    ];
  }

  function buildBagRounds(bp, profile, count, duration, month, modifier) {
    if (!count || bp.type === "recovery" || bp.type === "review" || modifier && modifier.loadAdjustment === "recover") return [];
    const tech = TECHNIQUES[bp.skillKey] || TECHNIQUES.bagWork;
    const rounds = [];
    for (let i = 1; i <= count; i += 1) {
      const theme = i === 1 ? tech.bagDrill : bp.bagTheme;
      rounds.push({
        round: i,
        duration,
        rest: month <= 2 ? 75 : 60,
        theme,
        intensity: month <= 2 ? "light technical, 30-50 percent" : "technical, 50-70 percent unless tired",
        cues: ["wraps and gloves on", "wrist straight", "breathe out", "hands return to guard", "step out after combinations"],
        warning: "Stop bag work immediately for wrist, shoulder, elbow, chest, back, dizziness, numbness, or unusual breathing symptoms."
      });
    }
    return rounds;
  }

  function buildStrengthWork(bp, profile, cfg, modifier) {
    if (bp.type === "review" || bp.type === "assessment") return bp.strength.map(item => ({ name: item, sets: "as instructed", notes: "Do not chase max effort." }));
    if (modifier && modifier.loadAdjustment === "recover") return [{ name: "Recovery mobility only", sets: "10-15 min", notes: "No loaded work while pain or unsafe fatigue is present." }];
    const sets = cfg.strengthSets;
    const hasDb = hasEquipment(profile, "dumbbells");
    const hasBar = hasEquipment(profile, "barbell") && !isSedentary(profile) && !hasSafetyRisk(profile);
    const scale = isSedentary(profile) ? "RPE 4-5, stop with 2-4 reps in reserve" : "RPE 5-7, clean reps only";
    const work = [];
    (bp.strength || []).forEach(name => {
      let movement = name;
      if (String(name).toLowerCase().includes("goblet") && !hasDb) movement = "bodyweight squat to comfortable depth";
      if (String(name).toLowerCase().includes("barbell") && !hasBar) movement = hasDb ? "dumbbell strength pattern" : "bodyweight strength pattern";
      if (String(name).toLowerCase().includes("row") && !hasDb) movement = "towel row isometric or scapular squeeze";
      work.push({ name: movement, sets: `${sets} sets`, notes: scale });
    });
    if (!work.length) work.push({ name: "Core stability circuit", sets: `${sets} rounds`, notes: scale });
    return work;
  }

  function buildCooldown(bp, profile) {
    return [
      { name: "Downshift breathing", detail: "2 minutes slow breathing. Let shoulders drop.", time: "2 min" },
      { name: "Shoulder stretch", detail: "Gentle cross-body stretch and wall pec stretch.", time: "2 min" },
      { name: "Hip and calf stretch", detail: "Lunge hip flexor stretch and calf wall stretch.", time: "3 min" },
      { name: "Wrist care", detail: "Open-close hands, wrist circles, gentle forearm stretch.", time: "2 min" },
      { name: "Training log", detail: "Rate difficulty, soreness, pain, confidence, and one technical cue.", time: "2 min" }
    ];
  }

  function buildSuccessChecklist(bp, profile) {
    const list = [
      "No sharp pain, chest pain, dizziness, numbness, unusual shortness of breath, or joint instability.",
      "Technique stayed controlled before any intensity increase.",
      "Hands returned to guard after punches.",
      "Balance stayed stable after movement."
    ];
    if (bp.skillKey === "jab") list.push("Rear hand stayed home during the jab.");
    if (bp.skillKey === "bagWork" || bp.type === "bag") list.push("Bag work stayed light to moderate and wrist stayed straight.");
    if (bp.type === "conditioning") list.push("Conditioning stopped before form collapsed.");
    if (isSedentary(profile)) list.push("Volume felt repeatable tomorrow, not heroic today.");
    return list;
  }

  function buildSessionSafety(profile, bp, bagRounds) {
    const warnings = [
      "Boxing is physically demanding. Get medical clearance if you have heart issues, joint pain, breathing issues, dizziness, prior injuries, or health concerns.",
      `Stop immediately for ${SAFETY_STOP_SIGNS.join(", ")}.`,
      "No unsupervised sparring, head contact, street fighting, hard partner drills, or dangerous impact training."
    ];
    if (bagRounds.length) warnings.push("Use gloves and hand wraps, confirm the bag is mounted safely, and punch with technical control before power.");
    if (profile.safetyFlags.length) warnings.push("Profile safety notes: " + profile.safetyFlags.join("; ") + ".");
    return warnings;
  }

  function estimateDuration(profile, warmup, drills, bagRounds, strengthWork, cooldown, type) {
    const base = type === "recovery" ? 22 : type === "review" ? 26 : levelConfig(profile).session;
    const bagMinutes = bagRounds.reduce((sum, r) => sum + Math.ceil((r.duration + r.rest) / 60), 0);
    const strengthMinutes = Math.min(14, strengthWork.length * (isSedentary(profile) ? 3 : 4));
    const total = type === "recovery" || type === "review" ? base : 12 + Math.min(18, drills.length * 3) + bagMinutes + strengthMinutes + 7;
    return Math.min(Number(profile.schedule.sessionLength) || total, total);
  }

  function sessionStatus(sessionId) {
    const log = state.logs.find(l => l.sessionId === sessionId);
    return log ? log.completionStatus : "planned";
  }

  function getNextSession(profile) {
    const week = profile.currentWeek || 1;
    const plan = generateWeekPlan(profile, week);
    return plan.find(s => sessionStatus(s.id) === "planned") || plan[plan.length - 1];
  }

  function render() {
    if (!state.initialized || !state.profiles.length || state.view === "landing") {
      app.innerHTML = renderLanding();
      bindLanding();
      return;
    }

    const profile = currentProfile();
    const content = renderView(state.view, profile);
    app.innerHTML = renderShell(profile, content);
    bindCommon();
    bindView(state.view);
    updateTimerPanel();
  }

  function renderLanding() {
    return `
      <main class="hero">
        <section class="hero-card">
          <div class="hero-grid">
            <div class="hero-copy">
              <span class="eyebrow">Safety-first home boxing academy</span>
              <h1>Boxing Bet Lab</h1>
              <p class="lede">A personalized 6-month boxing course for two complete beginners learning from home. The goal is not fake mastery. The goal is: <strong>from zero to disciplined, technically sound, fit, and confident at-home boxer in 6 months.</strong></p>
              <div class="hero-actions">
                <button class="btn primary" data-action="start-onboarding">Create two profiles</button>
                <button class="btn secondary" data-action="load-demo">Load demo bet</button>
                <button class="btn ghost" data-action="landing-tech">View curriculum</button>
              </div>
              <div class="divider"></div>
              <div class="tag-list">
                <span class="tag">stance</span>
                <span class="tag">guard</span>
                <span class="tag">footwork</span>
                <span class="tag">shadowboxing</span>
                <span class="tag">bag work</span>
                <span class="tag">strength</span>
                <span class="tag">mobility</span>
                <span class="tag">weekly adaptation</span>
                <span class="tag">two-friend challenge</span>
              </div>
              <div class="safety-banner" style="margin-top: 22px;">
                <div class="safety-icon">!</div>
                <div>
                  <strong>Important safety boundary:</strong> this prototype never recommends unsupervised sparring, head contact, street fighting, hard partner drills, or reckless impact work. Stop training for sharp pain, chest pain, dizziness, numbness, unusual shortness of breath, or joint instability.
                </div>
              </div>
            </div>
            <aside class="hero-panel">
              <div class="hero-stat-grid">
                <div class="hero-stat">
                  <b>180</b>
                  <span>days of progressive at-home fundamentals</span>
                </div>
                <div class="hero-stat">
                  <b>2</b>
                  <span>friends, personalized plans, one safe accountability bet</span>
                </div>
                <div class="hero-stat">
                  <b>24</b>
                  <span>weekly coaching loops that adapt load, skill focus, and recovery</span>
                </div>
                <div class="hero-stat">
                  <b>0</b>
                  <span>points awarded for training through pain or unsafe intensity</span>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
    `;
  }

  function renderShell(profile, content) {
    const navItems = [
      ["dashboard", "Dashboard", "today"],
      ["roadmap", "6-Month Roadmap", "course"],
      ["workout", "Workout Player", "rounds"],
      ["techniques", "Technique Library", "skills"],
      ["references", "Visual + Video Guides", "watch"],
      ["bag", "Bag Work Studio", "timer"],
      ["strength", "Strength + Conditioning", "body"],
      ["progress", "Progress Tracker", "data"],
      ["video", "Video Review", "form"],
      ["challenge", "Friend Challenge", "bet"],
      ["assessments", "Assessments", "monthly"],
      ["onboarding", "Edit Onboarding", "profile"]
    ];
    return `
      <div class="app-shell">
        <aside class="sidebar">
          <div class="brand">
            <div class="logo-mark">BBL</div>
            <div>
              <p class="brand-title">Boxing Bet Lab</p>
              <p class="brand-subtitle">Home academy</p>
            </div>
          </div>
          <div class="user-switcher">
            <p class="nav-label">Active athlete</p>
            <select id="activeUserSelect" aria-label="Active athlete">
              ${state.profiles.map(p => `<option value="${p.id}" ${p.id === profile.id ? "selected" : ""}>${escapeHtml(p.name)} - Week ${p.currentWeek || 1}</option>`).join("")}
            </select>
            <button class="btn small secondary" data-action="weekly-review">Run weekly coach loop</button>
          </div>
          <nav class="nav-group" aria-label="Main navigation">
            <p class="nav-label">App pages</p>
            ${navItems.map(([view, label, kicker]) => `
              <button class="nav-button ${state.view === view ? "active" : ""}" data-view="${view}">
                <span>${label}</span><span class="nav-kicker">${kicker}</span>
              </button>
            `).join("")}
          </nav>
          <div class="card dense danger-zone">
            <p class="kicker">Safety rule</p>
            <p class="muted">Technique before power. No sparring, head contact, street fighting, or training through pain.</p>
          </div>
          <div class="action-row">
            <button class="btn small ghost" data-action="export-data">Export data</button>
            <button class="btn small danger" data-action="reset-app">Reset</button>
          </div>
        </aside>
        <main class="main">
          <div class="content-wrap">
            ${renderSafetyBanner(profile)}
            ${content}
          </div>
        </main>
      </div>
    `;
  }

  function renderSafetyBanner(profile) {
    const flags = profile.safetyFlags || [];
    const flagText = flags.length ? `<br><span class="tiny">Profile notes: ${flags.map(escapeHtml).join("; ")}</span>` : "";
    return `
      <div class="safety-banner">
        <div class="safety-icon">!</div>
        <div>
          <strong>Train safely:</strong> get medical clearance for heart issues, joint pain, breathing issues, dizziness, prior injuries, or health concerns. Stop for ${SAFETY_STOP_SIGNS.join(", ")}. ${flagText}
        </div>
      </div>
    `;
  }

  function renderView(view, profile) {
    const map = {
      dashboard: renderDashboard,
      roadmap: renderRoadmap,
      workout: renderWorkout,
      techniques: renderTechniques,
      references: renderReferences,
      bag: renderBagStudio,
      strength: renderStrength,
      progress: renderProgress,
      video: renderVideoReview,
      challenge: renderChallenge,
      assessments: renderAssessments,
      onboarding: renderOnboarding
    };
    return (map[view] || renderDashboard)(profile);
  }

  function renderPageHead(title, subtitle, actionHtml) {
    return `
      <div class="page-head">
        <div>
          <p class="kicker">Boxing Bet Lab</p>
          <h2>${title}</h2>
          ${subtitle ? `<p>${subtitle}</p>` : ""}
        </div>
        ${actionHtml ? `<div class="action-row" style="margin-top:0;">${actionHtml}</div>` : ""}
      </div>
    `;
  }

  function renderDashboard(profile) {
    const friend = friendProfile();
    const next = getNextSession(profile);
    const stats = profileStats(profile.id);
    const skillAvg = averageSkill(profile);
    const safetyScore = profile.safetyFlags.length ? 70 : 92;
    const month = MONTHS[getMonthForWeek(profile.currentWeek || 1) - 1];
    const friendStats = friend ? profileStats(friend.id) : null;

    return `
      ${renderPageHead("Dashboard", "Today is about control, not chaos. A clean jab with balance is worth more than ten wild punches.", `<button class="btn primary" data-view="workout">Start today's workout</button>`)}
      <div class="grid four">
        ${renderStatCard("Week", profile.currentWeek || 1, `Month ${getMonthForWeek(profile.currentWeek || 1)} - ${escapeHtml(month.title)}`)}
        ${renderStatCard("Consistency", `${stats.completed}/${stats.planned}`, "completed planned sessions")}
        ${renderRingCard("Skill confidence", percent(skillAvg, 5), `${skillAvg.toFixed(1)} / 5 average self-rating`)}
        ${renderRingCard("Safety readiness", safetyScore, profile.safetyFlags.length ? "monitor flags before intensity" : "no major profile flags")}
      </div>
      <div class="grid two" style="margin-top:18px;">
        <section class="card highlight">
          <div class="card-title-row">
            <div>
              <p class="kicker">Next session</p>
              <h3>${escapeHtml(next.title)}</h3>
            </div>
            <span class="pill red">${escapeHtml(next.duration)} min</span>
          </div>
          <p class="muted"><strong>Focus:</strong> ${escapeHtml(next.focus)}</p>
          <p class="muted"><strong>Intensity:</strong> ${escapeHtml(next.intensity)}. ${escapeHtml(next.adaptationNote)}</p>
          <div class="session-meta">
            <span class="pill">Month ${next.month}</span>
            <span class="pill">Week ${next.week}</span>
            <span class="pill">Day ${next.day}</span>
            <span class="pill ${next.bagRounds.length ? "green" : "yellow"}">${next.bagRounds.length ? `${next.bagRounds.length} bag rounds` : "no bag required"}</span>
          </div>
          <ul class="list">
            ${next.successChecklist.slice(0, 4).map(item => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
          <div class="action-row">
            <button class="btn primary" data-view="workout" data-session="${next.id}">Open player</button>
            <button class="btn secondary" data-action="pain-warning">Pain warning options</button>
          </div>
        </section>
        <section class="card">
          <p class="kicker">Friend challenge</p>
          ${friend ? `
            <div class="grid two">
              <div>
                <h3>${escapeHtml(profile.name)}</h3>
                <div class="stat-number">${stats.points}</div>
                <p class="stat-label">safe points</p>
                <div class="bar"><span style="--w:${percent(stats.points, 500)}%"></span></div>
              </div>
              <div>
                <h3>${escapeHtml(friend.name)}</h3>
                <div class="stat-number">${friendStats.points}</div>
                <p class="stat-label">safe points</p>
                <div class="bar"><span style="--w:${percent(friendStats.points, 500)}%"></span></div>
              </div>
            </div>
            <p class="muted">Points reward honest logging, recovery, technique, filming, assessments, and consistency. They never reward reckless intensity.</p>
            <button class="btn secondary" data-view="challenge">Open challenge board</button>
          ` : `<div class="empty-state">Add a second profile to unlock friend comparison.</div>`}
        </section>
      </div>
      <div class="grid three" style="margin-top:18px;">
        <section class="card safe">
          <p class="kicker">Current month goal</p>
          <h3>${escapeHtml(month.title)}</h3>
          <p class="muted">${escapeHtml(month.goal)}</p>
        </section>
        <section class="card">
          <p class="kicker">Equipment confirmed</p>
          <div class="chip-row">${profile.equipment.map(eq => `<span class="chip good">${escapeHtml(labelForEquipment(eq))}</span>`).join("") || `<span class="chip warn">No equipment logged</span>`}</div>
          <p class="tiny">Bag work only appears when bag, gloves, and wraps are confirmed and the safety state allows it.</p>
        </section>
        <section class="card warning">
          <p class="kicker">Coach voice</p>
          <p class="muted">"Today we are not trying to punch hard. We are learning control. A clean jab with balance is worth more than ten wild punches."</p>
          <button class="btn small secondary" data-action="weekly-review">Adapt next week</button>
        </section>
      </div>
      ${renderWeeklyPlanPreview(profile)}
    `;
  }

  function renderStatCard(label, value, sub) {
    return `
      <section class="card">
        <p class="kicker">${label}</p>
        <div class="stat-number">${value}</div>
        <p class="stat-label">${escapeHtml(sub)}</p>
      </section>
    `;
  }

  function renderRingCard(label, value, sub) {
    return `
      <section class="card">
        <div class="card-title-row">
          <div>
            <p class="kicker">${label}</p>
            <p class="stat-label">${escapeHtml(sub)}</p>
          </div>
          <div class="progress-ring" style="--value:${value}"><span>${value}%</span></div>
        </div>
      </section>
    `;
  }

  function renderWeeklyPlanPreview(profile) {
    const plan = generateWeekPlan(profile, profile.currentWeek || 1);
    return `
      <section style="margin-top:18px;">
        <div class="card-title-row">
          <div>
            <p class="kicker">Generated first/current week</p>
            <h3>Week ${profile.currentWeek || 1} training plan</h3>
          </div>
          <button class="btn small secondary" data-view="workout">Open all sessions</button>
        </div>
        <div class="grid auto">
          ${plan.map(s => renderSessionMiniCard(s)).join("")}
        </div>
      </section>
    `;
  }

  function renderSessionMiniCard(session) {
    const status = sessionStatus(session.id);
    const statusClass = status === "completed" ? "green" : status === "skipped" ? "yellow" : "";
    return `
      <article class="card dense session-card">
        <div class="card-title-row">
          <div>
            <p class="kicker">${session.dateLabel} - Day ${session.day}</p>
            <h4>${escapeHtml(session.title)}</h4>
          </div>
          <span class="pill ${statusClass}">${status}</span>
        </div>
        <p class="muted">${escapeHtml(session.focus)}</p>
        <div class="session-meta">
          <span class="pill">${session.duration} min</span>
          <span class="pill">${escapeHtml(session.intensity)}</span>
          <span class="pill ${session.bagRounds.length ? "green" : "yellow"}">${session.bagRounds.length ? "bag" : "no bag"}</span>
        </div>
      </article>
    `;
  }

  function labelForEquipment(key) {
    const found = EQUIPMENT_OPTIONS.find(([id]) => id === key);
    return found ? found[1] : titleCase(key);
  }

  function renderRoadmap(profile) {
    const currentMonth = getMonthForWeek(profile.currentWeek || 1);
    return `
      ${renderPageHead("6-Month Roadmap", "Locked modules exist to protect fundamentals. The app should not advance users if stance, guard, balance, pain, or round control are weak.", `<button class="btn secondary" data-action="monthly-assessment">Open assessment</button>`)}
      <div class="timeline">
        ${MONTHS.map(month => {
          const locked = month.number > currentMonth + 1;
          const current = month.number === currentMonth;
          const completed = month.number < currentMonth;
          return `
            <article class="timeline-card ${current ? "card highlight" : ""}">
              <div class="month-badge">M${month.number}</div>
              <div>
                <div class="card-title-row">
                  <div>
                    <p class="kicker">${completed ? "completed window" : current ? "current focus" : locked ? "locked until ready" : "up next"}</p>
                    <h3>${escapeHtml(month.title)}</h3>
                  </div>
                  <span class="pill ${completed ? "green" : locked ? "yellow" : "red"}">${completed ? "reviewed" : locked ? "locked" : "open"}</span>
                </div>
                <p class="muted"><strong>Goal:</strong> ${escapeHtml(month.goal)}</p>
                <div class="grid two">
                  <div>
                    <p class="kicker">Skills</p>
                    <div class="chip-row">${month.skills.map(skill => `<span class="chip">${escapeHtml(skill)}</span>`).join("")}</div>
                  </div>
                  <div>
                    <p class="kicker">Conditioning</p>
                    <div class="chip-row">${month.conditioning.map(item => `<span class="chip">${escapeHtml(item)}</span>`).join("")}</div>
                  </div>
                </div>
                <div class="divider"></div>
                <p class="kicker">Unlock criteria</p>
                <ul class="list">${month.unlock.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
              </div>
            </article>
          `;
        }).join("")}
      </div>
      <section class="card safe" style="margin-top:18px;">
        <p class="kicker">Final home boxing assessment</p>
        <h3>Safe Month 6 challenge</h3>
        <div class="grid three">
          <ul class="list">
            <li>3 rounds of shadowboxing</li>
            <li>3 rounds of bag work if pain-free and safely equipped</li>
            <li>1 jump rope or low-impact benchmark</li>
          </ul>
          <ul class="list">
            <li>1 strength benchmark</li>
            <li>1 mobility check</li>
            <li>Technique video review</li>
          </ul>
          <ul class="list">
            <li>Written boxing IQ quiz</li>
            <li>Day 1 vs Month 6 comparison</li>
            <li>No sparring or head contact</li>
          </ul>
        </div>
      </section>
    `;
  }

  function renderWorkout(profile) {
    const week = profile.currentWeek || 1;
    const plan = generateWeekPlan(profile, week);
    const selectedId = state.selectedSessionId || getNextSession(profile).id;
    const session = plan.find(s => s.id === selectedId) || getNextSession(profile);
    return `
      ${renderPageHead("Daily Workout Player", "Every session follows readiness check, warm-up, skill lesson, technical practice, bag work if appropriate, strength/conditioning, cooldown, and training log.", `<button class="btn secondary" data-action="advance-week">Move to next week</button>`)}
      <div class="grid four">
        ${plan.map(s => `
          <button class="tab-button ${s.id === session.id ? "active" : ""}" data-action="select-session" data-session="${s.id}">
            <span class="kicker">${s.dateLabel} - Day ${s.day}</span><br>
            <strong>${escapeHtml(s.title)}</strong><br>
            <span class="tiny">${sessionStatus(s.id)} - ${s.duration} min</span>
          </button>
        `).join("")}
      </div>
      <section class="card highlight" style="margin-top:18px;">
        <div class="card-title-row">
          <div>
            <p class="kicker">Week ${session.week} - Day ${session.day}</p>
            <h3>${escapeHtml(session.title)}</h3>
          </div>
          <div class="session-meta">
            <span class="pill red">${session.duration} min</span>
            <span class="pill">${escapeHtml(session.intensity)}</span>
            <span class="pill ${session.bagRounds.length ? "green" : "yellow"}">${session.bagRounds.length ? `${session.bagRounds.length} bag rounds` : "no bag"}</span>
          </div>
        </div>
        <p class="muted"><strong>Focus:</strong> ${escapeHtml(session.focus)}</p>
        <p class="muted"><strong>Adaptive note:</strong> ${escapeHtml(session.adaptationNote)}</p>
        <div class="action-row">
          <button class="btn primary" data-action="start-session-timer" data-seconds="${Math.max(60, session.duration * 60)}" data-label="${escapeHtml(session.title)}">Start session timer</button>
          <button class="btn danger" data-action="pain-warning">Pain warning / make safer</button>
          <button class="btn secondary" data-action="swap-exercise">Swap impact drill</button>
        </div>
      </section>
      <div class="grid two" style="margin-top:18px;">
        ${renderWorkoutSection("1. Readiness Check", session.readinessCheck.map(item => ({ name: item, detail: "Rate honestly before training. If pain is concerning, skip intensity and log it." })))}
        ${renderWorkoutSection("2. Warm-Up", session.warmup)}
      </div>
      <div class="grid two" style="margin-top:18px;">
        <section class="card">
          <p class="kicker">3. Skill Lesson</p>
          <h3>${escapeHtml(session.skillLesson.title)}</h3>
          <p class="muted">${escapeHtml(session.skillLesson.explanation)}</p>
          <div class="grid two">
            <div>
              <p class="kicker">Coaching cues</p>
              <ul class="list">${session.skillLesson.cues.map(c => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
            </div>
            <div>
              <p class="kicker">Common mistakes</p>
              <ul class="list">${session.skillLesson.commonMistakes.map(c => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
            </div>
          </div>
          <div class="divider"></div>
          <p class="muted"><strong>Video placeholder:</strong> Watch or record a short coach-demo style clip for this lesson in production. In this prototype, record 20-40 seconds and use the manual checklist.</p>
          <p class="muted"><strong>Beginner:</strong> ${escapeHtml(session.skillLesson.beginnerVersion)}</p>
          <p class="muted"><strong>Progression:</strong> ${escapeHtml(session.skillLesson.progressionVersion)}</p>
        </section>
        ${renderWorkoutSection("4. Technical Practice", session.drills)}
      </div>
      <div class="grid two" style="margin-top:18px;">
        <section class="card ${session.bagRounds.length ? "" : "warning"}">
          <p class="kicker">5. Bag Work</p>
          ${session.bagRounds.length ? renderBagRounds(session.bagRounds) : `<p class="muted">No bag work assigned today. The plan removed impact because this session is recovery/review, equipment is incomplete, or safety flags require caution.</p>`}
        </section>
        ${renderWorkoutSection("6. Strength or Conditioning", session.strengthWork)}
      </div>
      <div class="grid two" style="margin-top:18px;">
        ${renderWorkoutSection("7. Cooldown", session.cooldown)}
        <section class="card safe">
          <p class="kicker">8. Training Log</p>
          ${renderTrainingLogForm(profile, session)}
        </section>
      </div>
      <section class="card danger-zone" style="margin-top:18px;">
        <p class="kicker">Session safety</p>
        <ul class="list">${session.safety.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>
      ${renderTimerPanel()}
    `;
  }

  function renderWorkoutSection(title, items) {
    return `
      <section class="card">
        <p class="kicker">${title}</p>
        <div class="step-list">
          ${(items || []).map(item => `
            <div class="step">
              <div>
                <h4>${escapeHtml(item.name || item)}</h4>
                <p class="muted">${escapeHtml(item.detail || item.notes || item.intensity || "Perform with control and stop if pain appears.")}</p>
                ${item.time ? `<span class="pill">${escapeHtml(item.time)}</span>` : ""}
                ${item.sets ? `<span class="pill">${escapeHtml(item.sets)}</span>` : ""}
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderBagRounds(rounds) {
    return `
      <div class="step-list">
        ${rounds.map(round => `
          <div class="step">
            <div>
              <div class="card-title-row">
                <h4>Round ${round.round}: ${escapeHtml(round.theme)}</h4>
                <button class="btn small primary" data-action="start-round" data-seconds="${round.duration}" data-label="Bag Round ${round.round}">Start ${formatTime(round.duration)}</button>
              </div>
              <p class="muted"><strong>Intensity:</strong> ${escapeHtml(round.intensity)}. Rest ${round.rest} seconds after.</p>
              <div class="chip-row">${round.cues.map(c => `<span class="chip">${escapeHtml(c)}</span>`).join("")}</div>
              <p class="tiny">${escapeHtml(round.warning)}</p>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderTrainingLogForm(profile, session) {
    const existing = state.logs.find(l => l.sessionId === session.id);
    return `
      <form id="trainingLogForm" data-session="${session.id}">
        <div class="form-grid">
          <label class="field">
            Completion
            <select name="completionStatus">
              <option value="completed" ${existing && existing.completionStatus === "completed" ? "selected" : ""}>Completed</option>
              <option value="skipped" ${existing && existing.completionStatus === "skipped" ? "selected" : ""}>Skipped</option>
              <option value="partial" ${existing && existing.completionStatus === "partial" ? "selected" : ""}>Partial</option>
            </select>
          </label>
          <label class="field">
            Difficulty 1-5
            <input type="number" name="difficultyRating" min="1" max="5" value="${existing ? existing.difficultyRating : 3}">
          </label>
          <label class="field">
            Soreness 1-5
            <input type="number" name="sorenessRating" min="1" max="5" value="${existing ? existing.sorenessRating : 2}">
          </label>
          <label class="field">
            Pain 0-5
            <input type="number" name="painRating" min="0" max="5" value="${existing ? existing.painRating : 0}">
          </label>
          <label class="field">
            Technique confidence 1-5
            <input type="number" name="techniqueConfidence" min="1" max="5" value="${existing ? existing.techniqueConfidence : 2}">
          </label>
          <label class="field full">
            What felt good?
            <textarea name="feltGood">${existing ? escapeHtml(existing.feltGood) : ""}</textarea>
          </label>
          <label class="field full">
            What felt bad or unsafe?
            <textarea name="feltBad">${existing ? escapeHtml(existing.feltBad) : ""}</textarea>
          </label>
          <label class="field full">
            Optional video note
            <input name="videoNote" value="${existing ? escapeHtml(existing.videoNote) : ""}" placeholder="Example: filmed 30 sec jab from front angle">
          </label>
        </div>
        <div class="action-row">
          <button class="btn primary" type="submit">Save log</button>
          <button class="btn secondary" type="button" data-action="quick-complete" data-session="${session.id}">Quick complete</button>
        </div>
      </form>
    `;
  }

  function renderTimerPanel() {
    return `
      <div class="timer-panel" id="timerPanel">
        <div>
          <p class="kicker" id="timerLabel">${escapeHtml(timer.label)}</p>
          <div class="timer-time" id="timerTime">${formatTime(timer.remaining || timer.total || 0)}</div>
          <div class="bar"><span id="timerBar" style="--w:${timer.total ? percent(timer.total - timer.remaining, timer.total) : 0}%"></span></div>
        </div>
        <div class="action-row" style="margin-top:0;">
          <button class="btn primary" data-action="timer-toggle">${timer.running ? "Pause" : "Start"}</button>
          <button class="btn secondary" data-action="timer-reset">Reset</button>
          <button class="btn danger" data-action="timer-stop">Stop</button>
        </div>
      </div>
    `;
  }

  function renderTechniques(profile) {
    const selectedKey = state.selectedTechnique || "stance";
    const selected = TECHNIQUES[selectedKey] || TECHNIQUES.stance;
    const keys = Object.keys(TECHNIQUES);
    return `
      ${renderPageHead("Technique Library", "Simple explanations, step-by-step breakdowns, coaching cues, mistakes, drills, and self-checklists for at-home beginners.")}
      <div class="grid" style="grid-template-columns: minmax(240px, 340px) 1fr; align-items:start;">
        <aside class="card">
          <p class="kicker">Lessons</p>
          <div class="section-stack">
            ${keys.map(key => `
              <button class="nav-button ${key === selectedKey ? "active" : ""}" data-action="select-technique" data-technique="${key}">
                <span>${escapeHtml(TECHNIQUES[key].title)}</span><span class="nav-kicker">${escapeHtml(TECHNIQUES[key].category)}</span>
              </button>
            `).join("")}
          </div>
        </aside>
        <section class="card highlight">
          <p class="kicker">${escapeHtml(selected.category)}</p>
          <h3>${escapeHtml(selected.title)}</h3>
          <p class="muted">${escapeHtml(selected.explanation)}</p>
          <div class="grid two" style="margin-top:18px;">
            <div>
              <p class="kicker">Step-by-step</p>
              <div class="step-list">${selected.steps.map(step => `<div class="step"><div><p class="muted">${escapeHtml(step)}</p></div></div>`).join("")}</div>
            </div>
            <div>
              <p class="kicker">Coaching cues</p>
              <div class="chip-row">${selected.cues.map(cue => `<span class="chip good">${escapeHtml(cue)}</span>`).join("")}</div>
              <div class="divider"></div>
              <p class="kicker">Common mistakes</p>
              <ul class="list">${selected.mistakes.map(m => `<li>${escapeHtml(m)}</li>`).join("")}</ul>
            </div>
          </div>
          <div class="grid three" style="margin-top:18px;">
            <div class="card dense"><p class="kicker">Beginner drill</p><p class="muted">${escapeHtml(selected.beginnerDrill)}</p></div>
            <div class="card dense"><p class="kicker">Bag drill</p><p class="muted">${escapeHtml(selected.bagDrill)}</p></div>
            <div class="card dense"><p class="kicker">Shadowboxing drill</p><p class="muted">${escapeHtml(selected.shadowDrill)}</p></div>
          </div>
          ${renderTechniqueVisual(selectedKey, selected, profile)}
          <section class="card safe" style="margin-top:18px;">
            <p class="kicker">Self-checklist</p>
            <div class="check-grid">${selected.checklist.map(item => `<label class="check-item"><input type="checkbox"> ${escapeHtml(item)}</label>`).join("")}</div>
          </section>
        </section>
      </div>
    `;
  }


  function getTechniqueVideos(key) {
    const direct = VIDEO_REFERENCES.filter(video => video.keys.includes(key));
    if (direct.length) return direct.slice(0, 3);
    return VIDEO_REFERENCES.filter(video => video.keys.includes("foundation")).slice(0, 2);
  }

  function renderTechniqueVisual(key, selected, profile) {
    const notes = VISUAL_NOTES[key] || VISUAL_NOTES.commonMistakes;
    const videos = getTechniqueVideos(key);
    return `
      <section class="card visual-guide" style="margin-top:18px;">
        <div class="card-title-row">
          <div>
            <p class="kicker">Built-in image guide</p>
            <h3>${escapeHtml(notes.title)}</h3>
            <p class="muted">${escapeHtml(notes.subtitle)}</p>
          </div>
          <span class="pill green">${escapeHtml(profile.stance || "auto stance")}</span>
        </div>
        <div class="visual-grid">
          <div class="boxing-diagram">${renderTechniqueDiagram(key, profile)}</div>
          <div>
            <p class="kicker">What to copy</p>
            <ul class="list">${notes.bullets.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
            <div class="divider"></div>
            <p class="tiny">Film 20-40 seconds of ${escapeHtml(selected.title)} from the recommended angle, then compare it against this diagram and the checklist below.</p>
          </div>
        </div>
      </section>
      <section class="card warning" style="margin-top:18px;">
        <div class="card-title-row">
          <div>
            <p class="kicker">Video references</p>
            <h3>Watch before drilling</h3>
            <p class="muted">These external videos are references, not permission to skip the app safety checks. Keep intensity light while copying.</p>
          </div>
          <button class="btn small secondary" data-view="references">Open full library</button>
        </div>
        <div class="video-ref-grid compact">${renderVideoCards(videos, true)}</div>
      </section>
    `;
  }

  function renderTechniqueDiagram(key, profile) {
    if (["stance", "guard"].includes(key)) return renderStanceAndGuardDiagram(profile, key);
    if (key === "footwork") return renderFootworkDiagram();
    if (["jab", "cross", "hook", "uppercut", "bodyShots"].includes(key)) return renderPunchDiagram(key);
    if (["defense", "slipping", "rolling", "pivoting"].includes(key)) return renderDefenseDiagram(key);
    if (key === "bagWork") return renderBagDistanceDiagram();
    if (key === "shadowboxing") return renderShadowboxingDiagram();
    if (key === "skipping") return renderSkippingDiagram();
    if (key === "handWrapping") return renderHandWrapDiagram();
    return renderStanceAndGuardDiagram(profile, "stance");
  }

  function renderStanceAndGuardDiagram(profile, focus) {
    const stance = (profile.stance || "orthodox").toLowerCase();
    const lead = stance === "southpaw" ? "Right lead" : "Left lead";
    const rear = stance === "southpaw" ? "Left rear" : "Right rear";
    return `
      <svg class="stance-svg" viewBox="0 0 640 390" role="img" aria-label="Boxing stance and guard diagram">
        <defs>
          <marker id="arrow-red" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0,0 L0,6 L9,3 z" fill="#ef3148"/></marker>
          <marker id="arrow-green" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0,0 L0,6 L9,3 z" fill="#4dd38b"/></marker>
          <linearGradient id="mat" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="rgba(255,255,255,0.08)"/><stop offset="100%" stop-color="rgba(239,49,72,0.18)"/></linearGradient>
        </defs>
        <rect x="24" y="24" width="592" height="342" rx="26" fill="url(#mat)" stroke="rgba(255,255,255,0.16)"/>
        <path d="M72 310 H568 M72 250 H568 M72 190 H568 M72 130 H568 M160 70 V330 M320 70 V330 M480 70 V330" stroke="rgba(255,255,255,0.08)" stroke-width="2"/>
        <text x="50" y="58" fill="#aeb6c3" font-size="15" font-weight="700">Top view: ${escapeHtml(stance)} stance</text>
        <ellipse cx="250" cy="230" rx="38" ry="76" transform="rotate(-18 250 230)" fill="rgba(239,49,72,0.9)"/>
        <ellipse cx="390" cy="170" rx="38" ry="76" transform="rotate(-18 390 170)" fill="rgba(110,127,145,0.9)"/>
        <circle cx="320" cy="135" r="38" fill="rgba(247,243,236,0.95)"/>
        <circle cx="286" cy="138" r="18" fill="rgba(239,49,72,0.95)"/>
        <circle cx="354" cy="138" r="18" fill="rgba(77,211,139,0.95)"/>
        <path d="M292 178 Q320 205 348 178" fill="none" stroke="rgba(247,243,236,0.75)" stroke-width="10" stroke-linecap="round"/>
        <line x1="250" y1="78" x2="390" y2="78" stroke="#ef3148" stroke-width="4" marker-end="url(#arrow-red)"/>
        <text x="276" y="68" fill="#ffd1d7" font-size="14" font-weight="800">angled, not square</text>
        <line x1="248" y1="318" x2="392" y2="318" stroke="#4dd38b" stroke-width="4" marker-end="url(#arrow-green)"/>
        <text x="246" y="348" fill="#d9ffe9" font-size="14" font-weight="800">shoulder-width base</text>
        <text x="138" y="232" fill="#ffd1d7" font-size="14" font-weight="800">${lead}</text>
        <text x="430" y="158" fill="#d8e2ef" font-size="14" font-weight="800">${rear}</text>
        <text x="252" y="111" fill="#ffd1d7" font-size="13" font-weight="800">lead hand</text>
        <text x="374" y="111" fill="#d9ffe9" font-size="13" font-weight="800">rear hand</text>
        <text x="226" y="285" fill="#aeb6c3" font-size="13">soft knees</text>
        <text x="346" y="252" fill="#aeb6c3" font-size="13">rear heel light</text>
      </svg>
    `;
  }

  function renderFootworkDiagram() {
    return `
      <svg class="stance-svg" viewBox="0 0 640 390" role="img" aria-label="Step-drag footwork diagram">
        <defs><marker id="arrow-foot" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#ef3148"/></marker></defs>
        <rect x="24" y="24" width="592" height="342" rx="26" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)"/>
        <path d="M320 72 V318 M92 195 H548" stroke="rgba(255,255,255,0.18)" stroke-width="5" stroke-linecap="round"/>
        <circle cx="320" cy="195" r="78" fill="rgba(196,22,42,0.12)" stroke="rgba(239,49,72,0.4)"/>
        <ellipse cx="285" cy="220" rx="24" ry="49" transform="rotate(-16 285 220)" fill="rgba(239,49,72,0.9)"/>
        <ellipse cx="356" cy="170" rx="24" ry="49" transform="rotate(-16 356 170)" fill="rgba(110,127,145,0.9)"/>
        <path d="M300 220 C250 218 210 210 170 195" stroke="#ef3148" stroke-width="5" fill="none" marker-end="url(#arrow-foot)"/>
        <path d="M355 170 C410 165 454 174 494 195" stroke="#4dd38b" stroke-width="5" fill="none" marker-end="url(#arrow-foot)"/>
        <path d="M285 220 C285 270 300 300 320 326" stroke="#ef3148" stroke-width="5" fill="none" marker-end="url(#arrow-foot)"/>
        <path d="M356 170 C354 118 340 91 320 64" stroke="#4dd38b" stroke-width="5" fill="none" marker-end="url(#arrow-foot)"/>
        <text x="50" y="58" fill="#aeb6c3" font-size="15" font-weight="700">Step-drag: closest foot moves first</text>
        <text x="232" y="354" fill="#ffd1d7" font-size="14" font-weight="800">move, drag, reset width</text>
      </svg>
    `;
  }

  function renderPunchDiagram(key) {
    const titles = { jab: "Jab: straight line", cross: "Cross: rear hip rotates", hook: "Hook: short arc", uppercut: "Uppercut: short rise", bodyShots: "Body shot: level change" };
    const path = {
      jab: '<path d="M288 150 H498" stroke="#ef3148" stroke-width="10" stroke-linecap="round" marker-end="url(#arrow-punch)"/>',
      cross: '<path d="M350 178 C405 160 445 146 508 135" stroke="#ef3148" stroke-width="10" stroke-linecap="round" fill="none" marker-end="url(#arrow-punch)"/><path d="M354 270 C400 278 438 280 484 270" stroke="#4dd38b" stroke-width="6" fill="none"/>',
      hook: '<path d="M275 166 C345 102 455 116 510 190" stroke="#ef3148" stroke-width="10" stroke-linecap="round" fill="none" marker-end="url(#arrow-punch)"/>',
      uppercut: '<path d="M326 240 C334 205 353 177 380 150" stroke="#ef3148" stroke-width="10" stroke-linecap="round" fill="none" marker-end="url(#arrow-punch)"/>',
      bodyShots: '<path d="M284 230 C360 230 432 235 506 250" stroke="#ef3148" stroke-width="10" stroke-linecap="round" fill="none" marker-end="url(#arrow-punch)"/><path d="M260 176 C250 205 242 232 240 260" stroke="#4dd38b" stroke-width="6" fill="none" marker-end="url(#arrow-punch)"/>'
    };
    return `
      <svg class="stance-svg" viewBox="0 0 640 390" role="img" aria-label="${escapeHtml(titles[key] || "Punch path")} diagram">
        <defs><marker id="arrow-punch" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#ef3148"/></marker></defs>
        <rect x="24" y="24" width="592" height="342" rx="26" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)"/>
        <text x="50" y="58" fill="#aeb6c3" font-size="15" font-weight="700">${escapeHtml(titles[key] || "Punch path")}</text>
        <circle cx="250" cy="132" r="38" fill="rgba(247,243,236,0.92)"/>
        <path d="M216 188 Q250 166 284 188 L305 284 Q250 308 195 284 Z" fill="rgba(110,127,145,0.62)" stroke="rgba(255,255,255,0.16)"/>
        <circle cx="286" cy="150" r="18" fill="rgba(239,49,72,0.95)"/>
        <circle cx="220" cy="150" r="18" fill="rgba(77,211,139,0.95)"/>
        <path d="M205 290 L178 338 M294 290 L322 338" stroke="rgba(247,243,236,0.7)" stroke-width="14" stroke-linecap="round"/>
        ${path[key] || path.jab}
        <text x="362" y="332" fill="#ffd1d7" font-size="14" font-weight="800">return to guard after every punch</text>
      </svg>
    `;
  }

  function renderDefenseDiagram(key) {
    const label = key === "rolling" ? "Roll: compact U" : key === "pivoting" ? "Pivot: angle out" : key === "slipping" ? "Slip: small line change" : "Defense: move small, stay ready";
    const movement = key === "pivoting"
      ? '<path d="M315 232 A82 82 0 0 0 424 176" stroke="#ef3148" stroke-width="8" fill="none" marker-end="url(#arrow-def)"/>'
      : key === "rolling"
      ? '<path d="M236 155 C285 248 364 248 414 155" stroke="#ef3148" stroke-width="8" fill="none" marker-end="url(#arrow-def)"/>'
      : '<path d="M320 142 C288 145 270 160 254 188" stroke="#ef3148" stroke-width="8" fill="none" marker-end="url(#arrow-def)"/><path d="M320 142 C352 145 372 160 388 188" stroke="#4dd38b" stroke-width="8" fill="none" marker-end="url(#arrow-def)"/>';
    return `
      <svg class="stance-svg" viewBox="0 0 640 390" role="img" aria-label="${escapeHtml(label)} diagram">
        <defs><marker id="arrow-def" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#ef3148"/></marker></defs>
        <rect x="24" y="24" width="592" height="342" rx="26" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)"/>
        <text x="50" y="58" fill="#aeb6c3" font-size="15" font-weight="700">${escapeHtml(label)}</text>
        <circle cx="320" cy="142" r="38" fill="rgba(247,243,236,0.92)"/>
        <circle cx="286" cy="154" r="18" fill="rgba(239,49,72,0.95)"/>
        <circle cx="354" cy="154" r="18" fill="rgba(77,211,139,0.95)"/>
        <path d="M285 197 Q320 174 355 197 L378 292 Q320 320 262 292 Z" fill="rgba(110,127,145,0.62)" stroke="rgba(255,255,255,0.16)"/>
        <path d="M285 296 L240 338 M355 296 L400 338" stroke="rgba(247,243,236,0.7)" stroke-width="14" stroke-linecap="round"/>
        ${movement}
        <text x="209" y="350" fill="#ffd1d7" font-size="14" font-weight="800">hands stay high - reset stance</text>
      </svg>
    `;
  }

  function renderBagDistanceDiagram() {
    return `
      <svg class="stance-svg" viewBox="0 0 640 390" role="img" aria-label="Heavy bag distance diagram">
        <defs><marker id="arrow-bag" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#ef3148"/></marker></defs>
        <rect x="24" y="24" width="592" height="342" rx="26" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)"/>
        <text x="50" y="58" fill="#aeb6c3" font-size="15" font-weight="700">Bag range: touch cleanly, do not shove</text>
        <rect x="430" y="80" width="86" height="230" rx="38" fill="rgba(196,22,42,0.78)" stroke="rgba(255,255,255,0.2)"/>
        <line x1="473" y1="50" x2="473" y2="80" stroke="rgba(255,255,255,0.34)" stroke-width="5"/>
        <ellipse cx="220" cy="255" rx="30" ry="62" transform="rotate(-16 220 255)" fill="rgba(239,49,72,0.9)"/>
        <ellipse cx="300" cy="202" rx="30" ry="62" transform="rotate(-16 300 202)" fill="rgba(110,127,145,0.9)"/>
        <path d="M310 160 C360 147 400 147 430 160" stroke="#ef3148" stroke-width="8" fill="none" marker-end="url(#arrow-bag)"/>
        <path d="M510 318 C470 340 410 338 360 320" stroke="#4dd38b" stroke-width="6" fill="none" marker-end="url(#arrow-bag)"/>
        <text x="348" y="137" fill="#ffd1d7" font-size="14" font-weight="800">straight wrist</text>
        <text x="338" y="354" fill="#d9ffe9" font-size="14" font-weight="800">bag should not swing wildly</text>
      </svg>
    `;
  }

  function renderShadowboxingDiagram() {
    return `
      <svg class="stance-svg" viewBox="0 0 640 390" role="img" aria-label="Shadowboxing visual target diagram">
        <rect x="24" y="24" width="592" height="342" rx="26" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)"/>
        <text x="50" y="58" fill="#aeb6c3" font-size="15" font-weight="700">Shadowboxing: imagine the target</text>
        <circle cx="430" cy="145" r="46" fill="rgba(247,243,236,0.13)" stroke="rgba(247,243,236,0.4)" stroke-dasharray="8 8"/>
        <path d="M430 192 L430 292 M380 235 H480" stroke="rgba(247,243,236,0.28)" stroke-width="9" stroke-linecap="round"/>
        <circle cx="245" cy="140" r="38" fill="rgba(247,243,236,0.92)"/>
        <path d="M210 190 Q245 166 280 190 L302 292 Q245 318 188 292 Z" fill="rgba(110,127,145,0.62)"/>
        <circle cx="282" cy="156" r="18" fill="rgba(239,49,72,0.95)"/><circle cx="215" cy="156" r="18" fill="rgba(77,211,139,0.95)"/>
        <path d="M284 156 H390" stroke="#ef3148" stroke-width="8" stroke-linecap="round"/>
        <text x="180" y="348" fill="#ffd1d7" font-size="14" font-weight="800">one cue per round - stay smooth</text>
      </svg>
    `;
  }

  function renderSkippingDiagram() {
    return `
      <svg class="stance-svg" viewBox="0 0 640 390" role="img" aria-label="Skipping rope rhythm diagram">
        <defs><marker id="arrow-rope" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#ef3148"/></marker></defs>
        <rect x="24" y="24" width="592" height="342" rx="26" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)"/>
        <text x="50" y="58" fill="#aeb6c3" font-size="15" font-weight="700">Skipping: low bounce, wrist rhythm</text>
        <circle cx="320" cy="122" r="36" fill="rgba(247,243,236,0.92)"/>
        <path d="M282 176 Q320 158 358 176 L382 284 Q320 312 258 284 Z" fill="rgba(110,127,145,0.62)"/>
        <path d="M268 200 C170 246 180 322 305 332" stroke="#ef3148" stroke-width="7" fill="none" marker-end="url(#arrow-rope)"/>
        <path d="M372 200 C472 246 462 322 335 332" stroke="#4dd38b" stroke-width="7" fill="none" marker-end="url(#arrow-rope)"/>
        <path d="M293 286 L288 334 M348 286 L353 334" stroke="rgba(247,243,236,0.7)" stroke-width="12" stroke-linecap="round"/>
        <text x="214" y="358" fill="#ffd1d7" font-size="14" font-weight="800">march instead if joints complain</text>
      </svg>
    `;
  }

  function renderHandWrapDiagram() {
    return `
      <svg class="stance-svg" viewBox="0 0 640 390" role="img" aria-label="Hand wrap support diagram">
        <rect x="24" y="24" width="592" height="342" rx="26" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)"/>
        <text x="50" y="58" fill="#aeb6c3" font-size="15" font-weight="700">Hand wrapping: wrist + knuckle support</text>
        <path d="M250 286 C225 240 230 170 258 134 C280 105 325 110 345 146 C360 174 358 244 340 286 Z" fill="rgba(247,243,236,0.88)"/>
        <path d="M250 172 C284 186 318 185 354 169 M244 220 C284 238 320 238 350 220 M252 264 C284 278 314 278 342 262" stroke="#ef3148" stroke-width="14" stroke-linecap="round"/>
        <path d="M298 286 L298 338 Q298 354 314 354 H348 Q364 354 364 338 V302" fill="rgba(110,127,145,0.75)" stroke="rgba(255,255,255,0.2)"/>
        <path d="M292 304 C322 318 342 316 366 304" stroke="#4dd38b" stroke-width="14" stroke-linecap="round"/>
        <text x="392" y="170" fill="#ffd1d7" font-size="14" font-weight="800">knuckles padded</text>
        <text x="392" y="294" fill="#d9ffe9" font-size="14" font-weight="800">wrist supported</text>
        <text x="198" y="354" fill="#aeb6c3" font-size="13">snug, never numb</text>
      </svg>
    `;
  }

  function renderVideoCards(videos, compact) {
    return videos.map(video => `
      <article class="video-ref-card ${compact ? "compact" : ""}">
        <div class="video-frame">
          <iframe src="https://www.youtube-nocookie.com/embed/${escapeHtml(video.embedId)}" title="${escapeHtml(video.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
        </div>
        <div class="video-ref-body">
          <p class="kicker">${escapeHtml(video.source)}</p>
          <h4>${escapeHtml(video.title)}</h4>
          <p class="muted">${escapeHtml(video.note)}</p>
          <a class="btn small secondary" href="${escapeHtml(video.url)}" target="_blank" rel="noopener noreferrer">Open video</a>
        </div>
      </article>
    `).join("");
  }

  function renderReferences(profile) {
    const grouped = [
      ["Start here", ["foundation", "stance", "guard"]],
      ["Punch mechanics", ["jab", "cross", "hook", "uppercut"]],
      ["Movement + shadowboxing", ["footwork", "pivoting", "shadowboxing"]],
      ["Bag safety + hand wrapping", ["bagWork", "handWrapping"]]
    ];
    return `
      ${renderPageHead("Visual + Video Guides", "Built-in diagrams plus curated external video references for beginners. Internet is required for embedded videos; the app still works offline with diagrams and written cues.")}
      <section class="card danger-zone">
        <p class="kicker">Safety filter</p>
        <h3>Copy fundamentals, not intensity.</h3>
        <p class="muted">These references are for stance, guard, movement, punching mechanics, wrapping, shadowboxing, and bag control. They are not sparring instructions. Keep all drills light and technical unless the app readiness check says you are recovered and pain-free.</p>
      </section>
      <div class="grid two" style="margin-top:18px; align-items:start;">
        <section class="card visual-guide">
          <p class="kicker">Primary stance image</p>
          <h3>${escapeHtml(profile.name)}'s stance setup</h3>
          <p class="muted">Current stance: ${escapeHtml(profile.stance || "auto-selected after onboarding")}. Use this image before Day 1 stance, guard, jab, and video-review sessions.</p>
          <div class="boxing-diagram" style="margin-top:14px;">${renderStanceAndGuardDiagram(profile, "stance")}</div>
        </section>
        <section class="card visual-guide">
          <p class="kicker">Footwork image</p>
          <h3>Step-drag home base</h3>
          <p class="muted">This is the movement rule the app uses in Month 1 before pivots, exits, or harder combinations.</p>
          <div class="boxing-diagram" style="margin-top:14px;">${renderFootworkDiagram()}</div>
        </section>
      </div>
      ${grouped.map(([title, keys]) => {
        const vids = VIDEO_REFERENCES.filter(video => video.keys.some(key => keys.includes(key)));
        return `
          <section class="card" style="margin-top:18px;">
            <p class="kicker">Reference block</p>
            <h3>${escapeHtml(title)}</h3>
            <div class="video-ref-grid" style="margin-top:14px;">${renderVideoCards(vids, false)}</div>
          </section>
        `;
      }).join("")}
      <section class="card safe" style="margin-top:18px;">
        <p class="kicker">How to use references</p>
        <div class="check-grid">
          <label class="check-item"><input type="checkbox"> Watch 1 video only before training.</label>
          <label class="check-item"><input type="checkbox"> Pick one cue to copy.</label>
          <label class="check-item"><input type="checkbox"> Film 20-40 seconds.</label>
          <label class="check-item"><input type="checkbox"> Compare against the app checklist.</label>
          <label class="check-item"><input type="checkbox"> Repeat fundamentals if balance or pain is poor.</label>
        </div>
      </section>
    `;
  }

  function renderBagStudio(profile) {
    const combos = generateCombos(profile, 6);
    return `
      ${renderPageHead("Bag Work Studio", "Build safe technical rounds, generate beginner combinations, and use the timer. Power is earned after control, equipment, and pain-free mechanics.")}
      <div class="grid two">
        <section class="card highlight">
          <p class="kicker">Round builder</p>
          <form id="bagBuilderForm">
            <div class="form-grid">
              <label class="field">
                Technical focus
                <select name="focus">
                  <option value="jab control">Jab control</option>
                  <option value="jab-cross reset">Jab-cross reset</option>
                  <option value="guard return">Guard return</option>
                  <option value="footwork exit">Footwork exit</option>
                  <option value="accuracy targets">Accuracy targets</option>
                  <option value="defense after combo">Defense after combo</option>
                </select>
              </label>
              <label class="field">
                Rounds
                <input type="number" name="rounds" min="1" max="6" value="3">
              </label>
              <label class="field">
                Duration seconds
                <input type="number" name="duration" min="30" max="180" step="15" value="${getRoundDuration(profile, profile.currentWeek || 1)}">
              </label>
              <label class="field">
                Rest seconds
                <input type="number" name="rest" min="30" max="120" step="15" value="60">
              </label>
              <label class="field full">
                Intensity cap
                <select name="intensity">
                  <option value="light technical">Light technical</option>
                  <option value="moderate technical">Moderate technical</option>
                  <option value="accuracy only">Accuracy only</option>
                  <option value="recovery pace">Recovery pace</option>
                </select>
              </label>
            </div>
            <div class="action-row">
              <button class="btn primary" type="submit">Build rounds</button>
              <button class="btn secondary" type="button" data-action="generate-combos">Regenerate combos</button>
            </div>
          </form>
          <div id="bagBuilderOutput" class="section-stack" style="margin-top:16px;"></div>
        </section>
        <section class="card danger-zone">
          <p class="kicker">Power-control warning</p>
          <h3>Do not turn the bag into an ego test.</h3>
          <ul class="list">
            <li>Wrap hands and wear gloves.</li>
            <li>Confirm the bag is properly mounted and space is clear.</li>
            <li>Use technical contact first. Do not punch through wrist, shoulder, or back discomfort.</li>
            <li>Never chase points for harder punching.</li>
          </ul>
        </section>
      </div>
      <section style="margin-top:18px;">
        <div class="card-title-row">
          <div><p class="kicker">Combination generator</p><h3>Beginner-safe combo deck</h3></div>
          <button class="btn secondary" data-action="generate-combos">Refresh</button>
        </div>
        <div class="grid three" id="comboGrid">
          ${combos.map(combo => renderComboCard(combo)).join("")}
        </div>
      </section>
      <section class="card" style="margin-top:18px;">
        <p class="kicker">Notes after each round</p>
        <form id="bagNoteForm">
          <div class="form-grid">
            <label class="field"><span>Round theme</span><input name="theme" placeholder="Example: jab-cross-exit"></label>
            <label class="field"><span>Punch count estimate</span><input type="number" name="punchCount" min="0" placeholder="optional"></label>
            <label class="field"><span>Control 1-5</span><input type="number" name="control" min="1" max="5" value="3"></label>
            <label class="field"><span>Pain 0-5</span><input type="number" name="pain" min="0" max="5" value="0"></label>
            <label class="field full"><span>Technical notes</span><textarea name="notes" placeholder="What stayed clean? What broke down?"></textarea></label>
          </div>
          <button class="btn primary" type="submit">Save bag note</button>
        </form>
      </section>
      ${renderTimerPanel()}
    `;
  }

  function renderComboCard(combo) {
    return `
      <article class="card dense">
        <p class="kicker">${escapeHtml(combo.level)}</p>
        <h4>${escapeHtml(combo.combo)}</h4>
        <p class="muted">${escapeHtml(combo.cue)}</p>
        <button class="btn small secondary" data-action="start-round" data-seconds="60" data-label="${escapeHtml(combo.combo)}">1-min drill</button>
      </article>
    `;
  }

  function generateCombos(profile, count) {
    const month = getMonthForWeek(profile.currentWeek || 1);
    const base = [
      { combo: "Jab - guard reset", cue: "Rear hand stays glued to cheek.", level: "Month 1" },
      { combo: "Jab - step back", cue: "Do not reach. Move your feet.", level: "Month 1" },
      { combo: "Jab - cross - guard", cue: "Lead hand returns as cross goes out.", level: "Month 2" },
      { combo: "Jab - cross - lead hook", cue: "Hook is compact, not a swing.", level: "Month 2" },
      { combo: "Jab - cross - slip - exit", cue: "Small slip, eyes forward.", level: "Month 3" },
      { combo: "Double jab - cross - pivot", cue: "Angle change after the work.", level: "Month 4" },
      { combo: "Head jab - body jab - cross", cue: "Level change with knees, not waist.", level: "Month 4" },
      { combo: "Jab - cross - slip - cross", cue: "Counter only after balance returns.", level: "Month 5" },
      { combo: "Hook - cross - hook - exit", cue: "Moderate pace, guard returns.", level: "Month 5" },
      { combo: "Round plan: jab, combo, defend, exit", cue: "Think in phases, not random punches.", level: "Month 6" }
    ];
    const available = base.filter(item => Number(item.level.replace("Month ", "")) <= Math.max(1, month + 1));
    return shuffle(available).slice(0, count);
  }

  function renderStrength(profile) {
    const cfg = levelConfig(profile);
    const lowImpact = isSedentary(profile) || hasSafetyRisk(profile);
    return `
      ${renderPageHead("Strength and Conditioning", "Boxing fitness is built with repeatable, safe work: strength, rope or low-impact conditioning, core stability, and mobility. No unsafe max lifting or ego lifting.")}
      <div class="grid three">
        ${renderTrainingBlock("Dumbbell strength", hasEquipment(profile, "dumbbells") ? ["Goblet squat", "Dumbbell row", "Floor press", "Romanian deadlift", "Farmer carry"] : ["No dumbbells logged. Use bodyweight alternatives."], `${cfg.strengthSets} sets, clean reps only`)}
        ${renderTrainingBlock("Barbell strength", hasEquipment(profile, "barbell") && !lowImpact ? ["Light squat pattern", "Romanian deadlift", "Strict press only if shoulders feel good", "Bent-over row"] : ["Barbell work is locked or scaled today. Use dumbbell/bodyweight patterns."], "Never test maxes inside this prototype")}
        ${renderTrainingBlock("Bodyweight base", ["Incline or floor push-up", "Bodyweight squat", "Glute bridge", "Dead bug", "Side plank"], lowImpact ? "RPE 4-5" : "RPE 5-7")}
        ${renderTrainingBlock("Skipping rope", hasEquipment(profile, "rope") ? ["10/20 intervals", "single bounce practice", "no-rope shadow bounce", "marching alternative"] : ["No rope logged. Use marching intervals and line steps."], lowImpact ? "Short intervals only" : "Progress toward round length")}
        ${renderTrainingBlock("Core workouts", ["Dead bug", "Side plank", "Pallof-style anti-rotation", "Hollow hold prep", "Slow mountain climber"], "Stability before fatigue")}
        ${renderTrainingBlock("Mobility sessions", ["Ankles", "Hips", "T-spine", "Shoulders", "Wrists", "Calves"], "Daily 8-12 minute option")}
      </div>
      <section class="card safe" style="margin-top:18px;">
        <p class="kicker">Beginner scaling rules</p>
        <div class="grid two">
          <ul class="list">
            <li>Stop 2-4 reps before failure. Boxing practice needs coordination, not exhausted joints.</li>
            <li>Swap rope for marching if calves, knees, shins, or Achilles feel irritated.</li>
            <li>Remove overhead work if shoulder or neck symptoms appear.</li>
          </ul>
          <ul class="list">
            <li>Never combine heavy lifting with hard bag rounds while fatigued.</li>
            <li>Use controlled tempo and full-body tension, not max loads.</li>
            <li>Recovery sessions earn challenge points.</li>
          </ul>
        </div>
      </section>
    `;
  }

  function renderTrainingBlock(title, items, prescription) {
    return `
      <section class="card">
        <p class="kicker">${escapeHtml(prescription)}</p>
        <h3>${escapeHtml(title)}</h3>
        <ul class="list">${items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>
    `;
  }

  function renderProgress(profile) {
    const stats = profileStats(profile.id);
    const logs = state.logs.filter(l => l.userId === profile.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const skills = profile.skillProgress || buildSkillRatings(1);
    return `
      ${renderPageHead("Progress Tracker", "Track consistency, benchmarks, round completion, skill confidence, soreness, pain reports, and optional body metrics.", `<button class="btn primary" data-action="open-baseline-update">Update benchmarks</button>`)}
      <div class="grid four">
        ${renderStatCard("Completed", stats.completed, "sessions completed")}
        ${renderStatCard("Skipped", stats.skipped, "sessions skipped or missed")}
        ${renderStatCard("Streak", stats.streak, "safe completed sessions")}
        ${renderStatCard("Points", stats.points, "challenge points")}
      </div>
      <div class="grid two" style="margin-top:18px;">
        <section class="card">
          <p class="kicker">Baseline and latest benchmarks</p>
          ${renderBenchmarkTable(profile)}
        </section>
        <section class="card">
          <p class="kicker">Skill confidence</p>
          <div class="section-stack">
            ${SKILL_KEYS.map(([key, label]) => `
              <div>
                <div class="card-title-row"><span>${escapeHtml(label)}</span><span class="tiny">${skills[key] || 1}/5</span></div>
                <div class="bar"><span style="--w:${percent(skills[key] || 1, 5)}%"></span></div>
              </div>
            `).join("")}
          </div>
        </section>
      </div>
      <section class="card" style="margin-top:18px;">
        <p class="kicker">Recent training logs</p>
        ${logs.length ? `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Date</th><th>Status</th><th>Difficulty</th><th>Soreness</th><th>Pain</th><th>Confidence</th><th>Notes</th></tr></thead>
              <tbody>${logs.slice(0, 16).map(log => `
                <tr>
                  <td>${new Date(log.createdAt).toLocaleDateString()}</td>
                  <td>${escapeHtml(log.completionStatus)}</td>
                  <td>${log.difficultyRating}</td>
                  <td>${log.sorenessRating}</td>
                  <td>${log.painRating}</td>
                  <td>${log.techniqueConfidence}</td>
                  <td>${escapeHtml((log.feltGood || log.feltBad || "").slice(0, 90))}</td>
                </tr>
              `).join("")}</tbody>
            </table>
          </div>
        ` : `<div class="empty-state">No logs yet. Complete or skip a workout in the player to start tracking.</div>`}
      </section>
      <section class="card safe" style="margin-top:18px;" id="benchmarkUpdateCard">
        <p class="kicker">Update optional benchmarks</p>
        <form id="benchmarkForm">
          <div class="form-grid">
            <label class="field"><span>Jump rope seconds</span><input type="number" name="rope" min="0" value="${profile.baselineScores.rope || 0}"></label>
            <label class="field"><span>Shadowboxing seconds</span><input type="number" name="shadow" min="0" value="${profile.baselineScores.shadow || 0}"></label>
            <label class="field"><span>Light bag seconds</span><input type="number" name="bag" min="0" value="${profile.baselineScores.bag || 0}"></label>
            <label class="field"><span>Push-ups</span><input type="number" name="pushups" min="0" value="${profile.baselineScores.pushups || 0}"></label>
            <label class="field"><span>Squats in 60 sec</span><input type="number" name="squats" min="0" value="${profile.baselineScores.squats || 0}"></label>
            <label class="field"><span>Plank seconds</span><input type="number" name="plank" min="0" value="${profile.baselineScores.plank || 0}"></label>
            <label class="field"><span>Energy 1-5</span><input type="number" name="energy" min="1" max="5" value="3"></label>
            <label class="field"><span>Soreness 1-5</span><input type="number" name="soreness" min="1" max="5" value="2"></label>
          </div>
          <div class="action-row"><button class="btn primary" type="submit">Save benchmarks</button></div>
        </form>
      </section>
    `;
  }

  function renderBenchmarkTable(profile) {
    const b = profile.baselineScores || {};
    const rows = [
      ["Jump rope", `${b.rope || 0} sec`, "Use low-impact marching alternative if rope is not safe."],
      ["Shadowboxing", `${b.shadow || 0} sec`, "Quality and balance matter more than speed."],
      ["Light bag work", `${b.bag || 0} sec`, "Only if wrapped, gloved, mounted, and pain-free."],
      ["Push-ups", `${b.pushups || 0}`, "Comfortable reps, no max strain."],
      ["Squats in 60 sec", `${b.squats || 0}`, "Controlled depth, no knee pain."],
      ["Plank", `${b.plank || 0} sec`, "Stop before back sag."],
      ["Mobility", `${b.mobility || 0}/5`, "Ankles, hips, shoulders, wrists."],
      ["Balance", `${b.balance || 0}/5`, "Stance stability."],
      ["Resting effort", `${b.restingEffort || 0}/5`, "How hard rest feels today."],
    ];
    return `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Metric</th><th>Score</th><th>Coach note</th></tr></thead>
          <tbody>${rows.map(row => `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td></tr>`).join("")}</tbody>
        </table>
      </div>
    `;
  }

  function renderVideoReview(profile) {
    const reviews = state.videoReviews.filter(v => v.userId === profile.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const checklist = [
      "Is chin tucked?",
      "Are hands up?",
      "Does rear hand return to guard?",
      "Does lead hand return after jab?",
      "Are feet too square?",
      "Is balance maintained?",
      "Is the user overreaching?",
      "Are punches pushed instead of snapped?",
      "Are shoulders relaxed?",
      "Is breathing controlled?",
      "Does the user exit after combinations?"
    ];
    return `
      ${renderPageHead("Video Review", "Upload or record short clips for self-review. If AI vision is not available, use the manual checklist and film short, specific skills.")}
      <div class="grid two">
        <section class="card highlight">
          <p class="kicker">Manual technique review</p>
          <form id="videoReviewForm">
            <div class="video-box">
              <label class="field">
                Video clip (local preview only in this prototype)
                <input type="file" id="videoInput" accept="video/*">
              </label>
              <video id="videoPreview" class="video-preview hidden" controls></video>
            </div>
            <div class="divider"></div>
            <div class="check-grid">
              ${checklist.map((item, idx) => `<label class="check-item"><input type="checkbox" name="check${idx}"> ${escapeHtml(item)}</label>`).join("")}
            </div>
            <div class="form-grid" style="margin-top:14px;">
              <label class="field"><span>Clip focus</span><select name="focus"><option>stance and guard</option><option>jab</option><option>jab-cross</option><option>footwork</option><option>bag work</option><option>defense</option></select></label>
              <label class="field"><span>Overall form score 1-5</span><input type="number" name="score" min="1" max="5" value="2"></label>
              <label class="field full"><span>One thing to fix next session</span><textarea name="fix" placeholder="Example: rear hand drops on jab"></textarea></label>
            </div>
            <div class="action-row"><button class="btn primary" type="submit">Save review</button></div>
          </form>
        </section>
        <section class="card safe">
          <p class="kicker">Filming protocol</p>
          <h3>Short clips, one cue.</h3>
          <ul class="list">
            <li>Film 20-40 seconds, not the entire workout.</li>
            <li>Use side angle for stance/footwork and front angle for guard/punch return.</li>
            <li>Compare to the checklist, not professional fight footage.</li>
            <li>Repeat fundamentals if guard, balance, or pain score is poor.</li>
          </ul>
        </section>
      </div>
      <section class="card" style="margin-top:18px;">
        <p class="kicker">Saved video reviews</p>
        ${reviews.length ? `
          <div class="table-wrap">
            <table><thead><tr><th>Date</th><th>Focus</th><th>Score</th><th>Checklist</th><th>Next fix</th></tr></thead><tbody>
              ${reviews.map(r => `<tr><td>${new Date(r.createdAt).toLocaleDateString()}</td><td>${escapeHtml(r.focus)}</td><td>${r.score}/5</td><td>${r.checkedCount}/11 passed</td><td>${escapeHtml(r.fix)}</td></tr>`).join("")}
            </tbody></table>
          </div>
        ` : `<div class="empty-state">No video reviews saved yet.</div>`}
      </section>
    `;
  }

  function renderChallenge(profile) {
    const profiles = state.profiles;
    return `
      ${renderPageHead("Friend Challenge", "A safe leaderboard for two beginners. The app rewards consistency, honesty, recovery, technique, filming, learning, and assessments - never reckless intensity.")}
      <div class="grid two">
        ${profiles.map(p => renderChallengeCard(p)).join("")}
      </div>
      <section class="card danger-zone" style="margin-top:18px;">
        <p class="kicker">Scoring rules</p>
        <div class="grid two">
          <div>
            <h3>Points are awarded for</h3>
            <ul class="list">
              <li>Completing sessions safely</li>
              <li>Logging honestly</li>
              <li>Doing recovery</li>
              <li>Improving technique confidence</li>
              <li>Completing assessments</li>
              <li>Consistency and filming technique</li>
              <li>Learning boxing theory</li>
            </ul>
          </div>
          <div>
            <h3>No points for</h3>
            <ul class="list">
              <li>Training through pain</li>
              <li>Punching harder unsafely</li>
              <li>Skipping rest</li>
              <li>Reckless intensity</li>
              <li>Unsupervised sparring</li>
              <li>Head contact or street-fighting behavior</li>
            </ul>
          </div>
        </div>
      </section>
    `;
  }

  function renderChallengeCard(profile) {
    const stats = profileStats(profile.id);
    const badges = earnedBadges(profile.id);
    const skillAvg = averageSkill(profile);
    return `
      <section class="card ${profile.id === state.activeUserId ? "highlight" : ""}">
        <div class="card-title-row">
          <div>
            <p class="kicker">${profile.id === state.activeUserId ? "active athlete" : "friend"}</p>
            <h3>${escapeHtml(profile.name)}</h3>
          </div>
          <div class="progress-ring" style="--value:${percent(stats.points, 600)}"><span>${stats.points}</span></div>
        </div>
        <div class="grid three">
          <div><div class="stat-number">${stats.completed}</div><p class="stat-label">completed</p></div>
          <div><div class="stat-number">${stats.streak}</div><p class="stat-label">streak</p></div>
          <div><div class="stat-number">${skillAvg.toFixed(1)}</div><p class="stat-label">skill avg</p></div>
        </div>
        <div class="divider"></div>
        <p class="kicker">Badges</p>
        <div class="badge-list">
          ${allBadges().map(b => `<span class="badge ${badges.includes(b) ? "earned" : ""}">${escapeHtml(b)}</span>`).join("")}
        </div>
      </section>
    `;
  }

  function renderAssessments(profile) {
    const assessments = state.assessments.filter(a => a.userId === profile.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const month = getMonthForWeek(profile.currentWeek || 1);
    return `
      ${renderPageHead("Monthly Assessments", "Every 4 weeks the app reviews technique, conditioning, strength, mobility, consistency, boxing IQ, video, and readiness for the next block.")}
      <div class="grid two">
        <section class="card highlight">
          <p class="kicker">Month ${month} assessment</p>
          <form id="assessmentForm">
            <div class="form-grid">
              <label class="field"><span>Technique checklist 1-5</span><input type="number" name="technique" min="1" max="5" value="2"></label>
              <label class="field"><span>Conditioning test 1-5</span><input type="number" name="conditioning" min="1" max="5" value="2"></label>
              <label class="field"><span>Strength test 1-5</span><input type="number" name="strength" min="1" max="5" value="2"></label>
              <label class="field"><span>Mobility check 1-5</span><input type="number" name="mobility" min="1" max="5" value="3"></label>
              <label class="field"><span>Consistency 1-5</span><input type="number" name="consistency" min="1" max="5" value="3"></label>
              <label class="field"><span>Boxing IQ quiz 1-5</span><input type="number" name="iq" min="1" max="5" value="2"></label>
              <label class="field"><span>Video review done?</span><select name="video"><option value="yes">Yes</option><option value="no">No</option></select></label>
              <label class="field"><span>Any concerning pain?</span><select name="pain"><option value="no">No</option><option value="yes">Yes</option></select></label>
              <label class="field full"><span>Coach feedback notes</span><textarea name="notes" placeholder="What improved? What must repeat before progressing?"></textarea></label>
            </div>
            <div class="action-row"><button class="btn primary" type="submit">Save assessment and readiness score</button></div>
          </form>
        </section>
        <section class="card safe">
          <p class="kicker">Progression rules</p>
          <ul class="list">
            <li>Do not unlock harder drills if fundamentals are weak.</li>
            <li>Can hold stance without crossing feet.</li>
            <li>Can jab without dropping rear hand.</li>
            <li>Can complete 2 light bag rounds without wrist pain.</li>
            <li>Can shadowbox for 2 minutes without losing balance.</li>
            <li>Can rope or use a low-impact alternative for 60 seconds.</li>
            <li>Reports no concerning pain.</li>
            <li>Understands guard and breathing basics.</li>
          </ul>
        </section>
      </div>
      <section class="card" style="margin-top:18px;">
        <p class="kicker">Assessment history</p>
        ${assessments.length ? `
          <div class="table-wrap"><table><thead><tr><th>Date</th><th>Month</th><th>Readiness</th><th>Decision</th><th>Notes</th></tr></thead><tbody>
            ${assessments.map(a => `<tr><td>${new Date(a.createdAt).toLocaleDateString()}</td><td>${a.month}</td><td>${a.readinessScore}%</td><td>${escapeHtml(a.decision)}</td><td>${escapeHtml(a.notes)}</td></tr>`).join("")}
          </tbody></table></div>
        ` : `<div class="empty-state">No monthly assessments saved yet.</div>`}
      </section>
    `;
  }

  function renderOnboarding(profile) {
    return `
      ${renderPageHead("Onboarding", "Detailed inputs create safer, more realistic plans. Confirm equipment, health flags, schedule, baseline tests, and current boxing skill for each friend.", `<button class="btn secondary" data-view="dashboard">Back to dashboard</button>`)}
      <div class="onboarding-tabs">
        ${state.profiles.map((p, idx) => `
          <button class="tab-button ${p.id === profile.id ? "active" : ""}" data-action="switch-user" data-user="${p.id}">
            <span class="kicker">Friend ${idx + 1}</span><br><strong>${escapeHtml(p.name || `Friend ${idx + 1}`)}</strong><br><span class="tiny">${escapeHtml(p.fitnessLevel || "not set")} - ${escapeHtml(p.stance || "auto stance")}</span>
          </button>
        `).join("")}
      </div>
      <form id="onboardingForm" data-user="${profile.id}" class="section-stack">
        <section class="card highlight">
          <p class="kicker">1. Basic Profile</p>
          <div class="form-grid">
            ${inputField("Name", "name", profile.name, "text")}
            ${inputField("Age", "age", profile.age, "number", "0", "100")}
            ${inputField("Height", "height", profile.height, "text", null, null, "Example: 175 cm")}
            ${inputField("Weight", "weight", profile.weight, "text", null, null, "Example: 78 kg")}
            ${selectField("Optional gender/body type", "gender", profile.gender, [["optional", "Prefer not to say / optional"], ["female", "Female"], ["male", "Male"], ["nonbinary", "Non-binary"], ["other", "Other"], ["small frame", "Small frame"], ["medium frame", "Medium frame"], ["large frame", "Large frame"]])}
            ${selectField("Dominant hand", "dominantHand", profile.dominantHand, [["right", "Right"], ["left", "Left"], ["ambidextrous", "Ambidextrous"]])}
            ${selectField("Preferred stance", "stancePreference", profile.stancePreference || "auto", [["auto", "Help me choose"], ["orthodox", "Orthodox"], ["southpaw", "Southpaw"], ["unknown", "Unknown"]])}
            ${inputField("Training location", "location", profile.location, "text")}
            ${inputField("Available training space", "space", profile.space, "text", null, null, "Example: 2 x 3 m clear space")}
            ${inputField("Time zone", "timezone", profile.timezone, "text")}
          </div>
        </section>

        <section class="card">
          <p class="kicker">2. Fitness Background</p>
          <div class="form-grid">
            ${selectField("Current activity level", "activityLevel", profile.fitness.activityLevel, [["sedentary", "Sedentary"], ["light", "Light"], ["moderate", "Moderate"], ["gym regular", "Gym regular"], ["athletic", "Athletic"]])}
            ${inputField("Gym experience", "gymExperience", profile.fitness.gymExperience, "text")}
            ${selectField("Cardio level", "cardioLevel", profile.fitness.cardioLevel, [["low", "Low"], ["medium", "Medium"], ["high", "High"]])}
            ${selectField("Strength training experience", "strengthExperience", profile.fitness.strengthExperience, [["none", "None"], ["beginner", "Beginner"], ["intermediate", "Intermediate"], ["advanced", "Advanced"]])}
            ${selectField("Flexibility/mobility level", "mobilityLevel", profile.fitness.mobilityLevel, [["limited", "Limited"], ["average", "Average"], ["good", "Good"], ["excellent", "Excellent"]])}
            ${inputField("Current skipping rope ability", "skippingAbility", profile.fitness.skippingAbility, "text")}
            ${inputField("Push-up ability", "pushups", profile.fitness.pushups, "number", "0", "200")}
            ${inputField("Squat ability", "squats", profile.fitness.squats, "number", "0", "300")}
            ${inputField("Plank hold seconds", "plank", profile.fitness.plank, "number", "0", "600")}
            ${rangeField("Resting fatigue level", "fatigue", profile.fitness.fatigue, "1 = fresh, 5 = exhausted")}
            ${rangeField("Sleep quality", "sleep", profile.fitness.sleep, "1 = poor, 5 = great")}
          </div>
        </section>

        <section class="card danger-zone">
          <p class="kicker">3. Health and Safety</p>
          <p class="muted">The app reduces load when pain, breathing issues, dizziness, medical restrictions, or prior injuries are reported. It also reminds users to consult a doctor when appropriate.</p>
          <div class="form-grid">
            ${textareaField("Past injuries", "injuries", profile.health.injuries)}
            ${painSelect("Wrist pain", "wristPain", profile.health.wristPain)}
            ${painSelect("Shoulder pain", "shoulderPain", profile.health.shoulderPain)}
            ${painSelect("Knee pain", "kneePain", profile.health.kneePain)}
            ${painSelect("Back pain", "backPain", profile.health.backPain)}
            ${painSelect("Neck pain", "neckPain", profile.health.neckPain)}
            ${yesNoField("Breathing issues", "breathingIssues", profile.health.breathingIssues)}
            ${yesNoField("Dizziness history", "dizzinessHistory", profile.health.dizzinessHistory)}
            ${textareaField("Medical restrictions", "medicalRestrictions", profile.health.medicalRestrictions)}
            ${yesNoField("Pain during exercise", "painDuringExercise", profile.health.painDuringExercise)}
            ${yesNoField("Should consult a doctor before training hard", "consultDoctor", profile.health.consultDoctor)}
          </div>
        </section>

        <section class="card">
          <p class="kicker">4. Goals and Schedule</p>
          <div class="form-grid">
            <div class="field full">
              <span class="label">Main goals</span>
              <div class="check-grid">${GOAL_OPTIONS.map(goal => `<label class="check-item"><input type="checkbox" name="goals" value="${escapeHtml(goal)}" ${profile.goals.includes(goal) ? "checked" : ""}> ${escapeHtml(goal)}</label>`).join("")}</div>
            </div>
            ${textareaField("6-month target", "target", profile.target)}
            ${inputField("Weekly availability", "weeklyAvailability", profile.schedule.weeklyAvailability, "number", "2", "7")}
            ${inputField("Daily session length minutes", "sessionLength", profile.schedule.sessionLength, "number", "15", "90")}
            <div class="field full">
              <span class="label">Preferred training days</span>
              <div class="check-grid">${DAYS.map(day => `<label class="check-item"><input type="checkbox" name="trainingDays" value="${day}" ${profile.schedule.trainingDays.includes(day) ? "checked" : ""}> ${day}</label>`).join("")}</div>
            </div>
            <div class="field full">
              <span class="label">Preferred rest days</span>
              <div class="check-grid">${DAYS.map(day => `<label class="check-item"><input type="checkbox" name="restDays" value="${day}" ${profile.schedule.restDays.includes(day) ? "checked" : ""}> ${day}</label>`).join("")}</div>
            </div>
            ${selectField("Intensity preference", "intensityPreference", profile.schedule.intensityPreference, [["cautious", "Cautious"], ["moderate", "Moderate"], ["ambitious", "Ambitious but safe"]])}
            ${selectField("Motivation style", "motivationStyle", profile.motivationStyle, [["strict coach", "Strict coach"], ["friendly coach", "Friendly coach"], ["technical coach", "Technical coach"], ["gamified coach", "Gamified coach"]])}
          </div>
        </section>

        <section class="card">
          <p class="kicker">5. Equipment</p>
          <div class="form-grid">
            ${inputField("Punching bag type", "bagType", profile.bagType, "text", null, null, "Hanging heavy bag, standing bag, etc.")}
            <div class="field full">
              <span class="label">Available equipment</span>
              <div class="check-grid">${EQUIPMENT_OPTIONS.map(([key, label]) => `<label class="check-item"><input type="checkbox" name="equipment" value="${key}" ${profile.equipment.includes(key) ? "checked" : ""}> ${escapeHtml(label)}</label>`).join("")}</div>
            </div>
          </div>
        </section>

        <section class="card safe">
          <p class="kicker">6. Starting Boxing Skill Check</p>
          <p class="muted">Rate 1 to 5. Complete beginners should use 1. The app prioritizes fundamentals before harder drills.</p>
          <div class="form-grid">
            ${SKILL_KEYS.map(([key, label]) => rangeField(label, `skill_${key}`, profile.skillProgress[key] || 1, "1 = no knowledge, 5 = confident fundamentals")).join("")}
          </div>
        </section>

        <section class="card warning">
          <p class="kicker">7. Baseline Tests</p>
          <p class="muted">Keep Day 1 light. Sedentary users should stop early and use low-impact alternatives. These are comfortable baselines, not max suffering tests.</p>
          <div class="form-grid">
            ${inputField("1-minute jump rope test seconds", "base_rope", profile.baselineScores.rope, "number", "0", "60")}
            ${inputField("1-minute shadowboxing test seconds", "base_shadow", profile.baselineScores.shadow, "number", "0", "60")}
            ${inputField("1-minute light bag work test seconds", "base_bag", profile.baselineScores.bag, "number", "0", "60")}
            ${inputField("Max comfortable push-ups", "base_pushups", profile.baselineScores.pushups, "number", "0", "200")}
            ${inputField("Bodyweight squats in 60 sec", "base_squats", profile.baselineScores.squats, "number", "0", "300")}
            ${inputField("Plank hold seconds", "base_plank", profile.baselineScores.plank, "number", "0", "600")}
            ${rangeField("Resting heart effort rating", "base_restingEffort", profile.baselineScores.restingEffort, "1 = easy, 5 = hard")}
            ${rangeField("Mobility check", "base_mobility", profile.baselineScores.mobility, "1 = limited, 5 = smooth")}
            ${rangeField("Balance check", "base_balance", profile.baselineScores.balance, "1 = unstable, 5 = stable")}
            ${inputField("Optional video recording note", "base_video", profile.baselineScores.video, "text")}
          </div>
        </section>

        <div class="action-row">
          <button class="btn primary" type="submit">Save profile and regenerate course</button>
          <button class="btn secondary" type="button" data-view="dashboard">Go to dashboard</button>
          <button class="btn ghost" type="button" data-action="load-demo">Replace with demo data</button>
        </div>
      </form>
    `;
  }

  function inputField(label, name, value, type, min, max, placeholder) {
    return `
      <label class="field">
        <span>${escapeHtml(label)}</span>
        <input name="${name}" type="${type || "text"}" value="${escapeHtml(value == null ? "" : value)}" ${min != null ? `min="${min}"` : ""} ${max != null ? `max="${max}"` : ""} ${placeholder ? `placeholder="${escapeHtml(placeholder)}"` : ""}>
      </label>
    `;
  }

  function textareaField(label, name, value) {
    return `
      <label class="field full">
        <span>${escapeHtml(label)}</span>
        <textarea name="${name}">${escapeHtml(value || "")}</textarea>
      </label>
    `;
  }

  function selectField(label, name, value, options) {
    return `
      <label class="field">
        <span>${escapeHtml(label)}</span>
        <select name="${name}">
          ${options.map(([val, text]) => `<option value="${escapeHtml(val)}" ${String(value) === String(val) ? "selected" : ""}>${escapeHtml(text)}</option>`).join("")}
        </select>
      </label>
    `;
  }

  function yesNoField(label, name, value) {
    return selectField(label, name, value || "no", [["no", "No"], ["yes", "Yes"]]);
  }

  function painSelect(label, name, value) {
    return selectField(label, name, value || "none", [["none", "None"], ["mild", "Mild"], ["moderate", "Moderate"], ["severe", "Severe"]]);
  }

  function rangeField(label, name, value, hint) {
    return `
      <label class="field">
        <span>${escapeHtml(label)} <span class="tiny">${escapeHtml(hint || "")}</span></span>
        <input name="${name}" type="range" min="1" max="5" value="${clamp(value || 1, 1, 5)}" oninput="this.nextElementSibling.textContent=this.value + '/5'">
        <span class="tiny">${clamp(value || 1, 1, 5)}/5</span>
      </label>
    `;
  }

  function renderWeeklyReview(profile) {
    const plan = generateWeekPlan(profile, profile.currentWeek || 1);
    const stats = profileStats(profile.id);
    return `
      ${renderPageHead("Weekly AI Coach Loop", "Review the current week, then generate the next block safely. The internal coach prioritizes technique before power and does not advance weak fundamentals.", `<button class="btn secondary" data-view="dashboard">Back to dashboard</button>`)}
      <div class="grid two">
        <section class="card highlight">
          <p class="kicker">Week ${profile.currentWeek || 1} review</p>
          <form id="weeklyReviewForm">
            <div class="form-grid">
              <label class="field"><span>How many sessions did you complete?</span><input type="number" name="completedSessions" min="0" max="7" value="${stats.completedThisWeek}"></label>
              <label class="field"><span>Which sessions did you miss?</span><input name="missedSessions" placeholder="Example: Day 2, Day 5"></label>
              <label class="field"><span>Average soreness 1-5</span><input type="number" name="averageSoreness" min="1" max="5" value="2"></label>
              <label class="field"><span>Any pain?</span><select name="pain"><option value="no">No</option><option value="mild">Mild</option><option value="concerning">Concerning</option></select></label>
              <label class="field"><span>Energy level 1-5</span><input type="number" name="energy" min="1" max="5" value="3"></label>
              <label class="field"><span>What skill felt hardest?</span>${skillSelect("hardestSkill")}</label>
              <label class="field"><span>What skill felt best?</span>${skillSelect("bestSkill")}</label>
              <label class="field"><span>Did you record video?</span><select name="recordedVideo"><option value="no">No</option><option value="yes">Yes</option></select></label>
              <label class="field"><span>Did punches feel controlled?</span><select name="punchesControlled"><option value="yes">Yes</option><option value="sometimes">Sometimes</option><option value="no">No</option></select></label>
              <label class="field"><span>Did guard return after punches?</span><select name="guardReturn"><option value="yes">Yes</option><option value="sometimes">Sometimes</option><option value="no">No</option></select></label>
              <label class="field"><span>Did you lose balance?</span><select name="lostBalance"><option value="no">No</option><option value="sometimes">Sometimes</option><option value="yes">Yes</option></select></label>
              <label class="field"><span>Could you complete rounds?</span><select name="completedRounds"><option value="yes">Yes</option><option value="partial">Partial</option><option value="no">No</option></select></label>
              <label class="field"><span>Was plan too easy, right, or hard?</span><select name="planFit"><option value="right">Right</option><option value="too easy">Too easy</option><option value="too hard">Too hard</option></select></label>
              <label class="field"><span>Next week availability</span><input type="number" name="nextAvailability" min="1" max="7" value="${profile.schedule.weeklyAvailability}"></label>
              <label class="field full"><span>Anything else the coach should know?</span><textarea name="notes"></textarea></label>
              <label class="check-item field full"><input type="checkbox" name="advanceWeek" checked> Start next week after saving</label>
            </div>
            <div class="action-row"><button class="btn primary" type="submit">Adapt next week</button></div>
          </form>
        </section>
        <section class="card safe">
          <p class="kicker">Internal coach prompt</p>
          <p class="muted">You are the user's personal at-home boxing coach. Review the user's profile, current month, current week, training history, completed sessions, soreness, pain, skill ratings, conditioning scores, and available time. Create the next training block that is safe, progressive, specific, and realistic. Prioritize technique before power. Do not advance the user if fundamentals are weak. If pain or unsafe fatigue is reported, reduce intensity and recommend appropriate caution. Every plan must include warm-up, skill focus, drills, bag work if appropriate, strength/conditioning if appropriate, cooldown, and a simple success checklist.</p>
          <div class="divider"></div>
          <p class="kicker">Current week sessions</p>
          <ul class="list">${plan.map(s => `<li>${escapeHtml(s.title)} - ${sessionStatus(s.id)}</li>`).join("")}</ul>
        </section>
      </div>
    `;
  }

  function skillSelect(name) {
    return `
      <select name="${name}">
        ${SKILL_KEYS.map(([key, label]) => `<option value="${key}">${escapeHtml(label)}</option>`).join("")}
      </select>
    `;
  }

  function profileStats(userId) {
    const profile = state.profiles.find(p => p.id === userId);
    const week = profile ? profile.currentWeek || 1 : 1;
    const logs = state.logs.filter(l => l.userId === userId);
    const completed = logs.filter(l => l.completionStatus === "completed").length;
    const partial = logs.filter(l => l.completionStatus === "partial").length;
    const skipped = logs.filter(l => l.completionStatus === "skipped").length;
    const completedThisWeek = logs.filter(l => l.week === week && l.completionStatus === "completed").length;
    const planned = profile ? generateWeekPlan(profile, week).length : 0;
    const videoCount = state.videoReviews.filter(v => v.userId === userId).length;
    const assessmentCount = state.assessments.filter(a => a.userId === userId).length;
    const weeklyReviewCount = state.weeklyReviews.filter(r => r.userId === userId).length;
    const recoveryCount = logs.filter(l => l.sessionType === "recovery" && l.completionStatus === "completed").length;
    const honestLogCount = logs.length;
    let points = completed * 10 + partial * 5 + honestLogCount * 3 + recoveryCount * 8 + videoCount * 8 + assessmentCount * 20 + weeklyReviewCount * 15;
    logs.forEach(l => {
      if (Number(l.painRating) >= 3 && l.completionStatus === "completed") points -= 5;
    });
    return {
      completed,
      partial,
      skipped,
      completedThisWeek,
      planned,
      videoCount,
      assessmentCount,
      weeklyReviewCount,
      recoveryCount,
      honestLogCount,
      points: Math.max(0, points),
      streak: calculateStreak(logs)
    };
  }

  function calculateStreak(logs) {
    const sorted = logs.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    let streak = 0;
    for (const log of sorted) {
      if (log.completionStatus === "completed" || log.completionStatus === "partial") streak += 1;
      else break;
    }
    return streak;
  }

  function averageSkill(profile) {
    const values = SKILL_KEYS.map(([key]) => Number(profile.skillProgress[key] || 1));
    return values.reduce((a, b) => a + b, 0) / values.length;
  }

  function allBadges() {
    return ["First Jab", "Guard Up", "Footwork Rookie", "Bag Control", "Rope Starter", "Three-Round Finisher", "Defense Basics", "Combo Builder", "Calm Under Fatigue", "Month 1 Complete", "Six Month Fighter"];
  }

  function earnedBadges(userId) {
    const profile = state.profiles.find(p => p.id === userId);
    if (!profile) return [];
    const logs = state.logs.filter(l => l.userId === userId);
    const badges = [];
    if (logs.some(l => l.skillKey === "jab" && l.completionStatus !== "skipped")) badges.push("First Jab");
    if ((profile.skillProgress.guard || 1) >= 3) badges.push("Guard Up");
    if ((profile.skillProgress.footwork || 1) >= 3) badges.push("Footwork Rookie");
    if (logs.some(l => l.hadBagRounds && Number(l.painRating) <= 1)) badges.push("Bag Control");
    if ((profile.baselineScores.rope || 0) >= 60 || logs.some(l => String(l.notes || "").toLowerCase().includes("rope"))) badges.push("Rope Starter");
    if (logs.some(l => l.roundsCompleted >= 3)) badges.push("Three-Round Finisher");
    if ((profile.skillProgress.defense || 1) >= 3 || logs.some(l => ["slipping", "rolling", "defense"].includes(l.skillKey))) badges.push("Defense Basics");
    if ((profile.skillProgress.hook || 1) >= 3 && (profile.skillProgress.cross || 1) >= 3) badges.push("Combo Builder");
    if (logs.some(l => Number(l.difficultyRating) >= 4 && Number(l.painRating) <= 1 && l.completionStatus === "completed")) badges.push("Calm Under Fatigue");
    if ((profile.currentWeek || 1) > 4) badges.push("Month 1 Complete");
    if ((profile.currentWeek || 1) >= 24 && state.assessments.some(a => a.userId === userId && a.month === 6)) badges.push("Six Month Fighter");
    return badges;
  }

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(totalSeconds) {
    const seconds = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  function bindLanding() {}
  function bindCommon() {}
  function bindView() {}

  document.addEventListener("click", function (event) {
    const target = event.target.closest("button, a");
    if (!target) return;

    const view = target.dataset.view;
    const action = target.dataset.action;

    if (view) {
      if (target.dataset.session) state.selectedSessionId = target.dataset.session;
      state.view = view;
      saveState();
      render();
      return;
    }

    if (!action) return;

    switch (action) {
      case "start-onboarding":
        createBlankProfiles();
        state.view = "onboarding";
        saveState();
        render();
        break;
      case "load-demo":
        if (state.initialized && !confirm("Replace current prototype data with demo data?")) return;
        createDemoState();
        toast("Demo bet loaded with two beginner profiles.");
        render();
        break;
      case "landing-tech":
        createDemoState();
        state.view = "roadmap";
        saveState();
        render();
        break;
      case "weekly-review":
        state.view = "weeklyReview";
        saveState();
        render();
        break;
      case "reset-app":
        if (confirm("Reset Boxing Bet Lab data in this browser?")) {
          localStorage.removeItem(STORAGE_KEY);
          Object.assign(state, defaultState());
          render();
        }
        break;
      case "export-data":
        exportData();
        break;
      case "switch-user":
        state.activeUserId = target.dataset.user;
        saveState();
        render();
        break;
      case "select-session":
        state.selectedSessionId = target.dataset.session;
        saveState();
        render();
        break;
      case "pain-warning":
        showPainWarning();
        break;
      case "swap-exercise":
        showSwapOptions();
        break;
      case "start-session-timer":
        startTimer(Number(target.dataset.seconds), target.dataset.label || "Session timer");
        break;
      case "start-round":
        startTimer(Number(target.dataset.seconds), target.dataset.label || "Round timer");
        break;
      case "timer-toggle":
        toggleTimer();
        break;
      case "timer-reset":
        resetTimer();
        break;
      case "timer-stop":
        stopTimer();
        break;
      case "quick-complete":
        quickComplete(target.dataset.session);
        break;
      case "advance-week":
        advanceWeek();
        break;
      case "select-technique":
        state.selectedTechnique = target.dataset.technique;
        saveState();
        render();
        break;
      case "generate-combos":
        state.comboSeed = Math.random();
        render();
        break;
      case "monthly-assessment":
        state.view = "assessments";
        saveState();
        render();
        break;
      case "open-baseline-update":
        document.getElementById("benchmarkUpdateCard")?.scrollIntoView({ behavior: "smooth", block: "start" });
        break;
      default:
        break;
    }
  });

  document.addEventListener("change", function (event) {
    const target = event.target;
    if (target.id === "activeUserSelect") {
      state.activeUserId = target.value;
      state.selectedSessionId = null;
      saveState();
      render();
    }
    if (target.id === "videoInput" && target.files && target.files[0]) {
      const preview = document.getElementById("videoPreview");
      if (preview) {
        preview.src = URL.createObjectURL(target.files[0]);
        preview.classList.remove("hidden");
      }
    }
  });

  document.addEventListener("submit", function (event) {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    event.preventDefault();

    switch (form.id) {
      case "onboardingForm":
        handleOnboardingSubmit(form);
        break;
      case "trainingLogForm":
        handleTrainingLogSubmit(form);
        break;
      case "weeklyReviewForm":
        handleWeeklyReviewSubmit(form);
        break;
      case "bagBuilderForm":
        handleBagBuilderSubmit(form);
        break;
      case "bagNoteForm":
        handleBagNoteSubmit(form);
        break;
      case "benchmarkForm":
        handleBenchmarkSubmit(form);
        break;
      case "videoReviewForm":
        handleVideoReviewSubmit(form);
        break;
      case "assessmentForm":
        handleAssessmentSubmit(form);
        break;
      default:
        break;
    }
  });

  function createBlankProfiles() {
    const existing = state.profiles.length ? state.profiles : [];
    if (existing.length >= 2) {
      state.initialized = true;
      state.activeUserId = state.activeUserId || existing[0].id;
      return;
    }
    const p1 = makeProfile({
      name: "Friend 1",
      age: 25,
      height: "",
      weight: "",
      dominantHand: "right",
      stancePreference: "auto",
      activityLevel: "sedentary",
      cardioLevel: "low",
      strengthExperience: "beginner",
      mobilityLevel: "average",
      weeklyAvailability: 4,
      sessionLength: 35,
      trainingDays: ["Mon", "Wed", "Fri", "Sat"],
      restDays: ["Thu", "Sun"],
      intensityPreference: "cautious",
      motivationStyle: "friendly coach",
      equipment: ["bag", "dumbbells", "barbell", "rope", "timer"],
      goals: ["fitness", "boxing skill", "challenge friend"],
      skills: buildSkillRatings(1),
      baseline: {}
    }, 0);
    const p2 = makeProfile({
      name: "Friend 2",
      age: 25,
      height: "",
      weight: "",
      dominantHand: "right",
      stancePreference: "auto",
      activityLevel: "gym regular",
      cardioLevel: "medium",
      strengthExperience: "beginner",
      mobilityLevel: "average",
      weeklyAvailability: 5,
      sessionLength: 45,
      trainingDays: ["Mon", "Tue", "Thu", "Fri", "Sat"],
      restDays: ["Wed", "Sun"],
      intensityPreference: "moderate",
      motivationStyle: "technical coach",
      equipment: ["bag", "dumbbells", "barbell", "rope", "timer"],
      goals: ["boxing skill", "bag work", "challenge friend"],
      skills: buildSkillRatings(1),
      baseline: {}
    }, 1);
    state.initialized = true;
    state.profiles = [p1, p2];
    state.activeUserId = p1.id;
  }

  function formValue(form, name) {
    const item = new FormData(form).get(name);
    return item == null ? "" : String(item);
  }

  function formValues(form, name) {
    return new FormData(form).getAll(name).map(String);
  }

  function handleOnboardingSubmit(form) {
    const userId = form.dataset.user;
    const profileIndex = state.profiles.findIndex(p => p.id === userId);
    const current = state.profiles[profileIndex];
    const skills = {};
    SKILL_KEYS.forEach(([key]) => {
      skills[key] = Number(formValue(form, `skill_${key}`)) || 1;
    });
    const baseline = {
      rope: Number(formValue(form, "base_rope")) || 0,
      shadow: Number(formValue(form, "base_shadow")) || 0,
      bag: Number(formValue(form, "base_bag")) || 0,
      pushups: Number(formValue(form, "base_pushups")) || 0,
      squats: Number(formValue(form, "base_squats")) || 0,
      plank: Number(formValue(form, "base_plank")) || 0,
      restingEffort: Number(formValue(form, "base_restingEffort")) || 3,
      mobility: Number(formValue(form, "base_mobility")) || 3,
      balance: Number(formValue(form, "base_balance")) || 3,
      video: formValue(form, "base_video")
    };
    const input = {
      id: userId,
      name: formValue(form, "name") || current.name,
      age: Number(formValue(form, "age")) || 0,
      height: formValue(form, "height"),
      weight: formValue(form, "weight"),
      gender: formValue(form, "gender"),
      dominantHand: formValue(form, "dominantHand"),
      stancePreference: formValue(form, "stancePreference"),
      location: formValue(form, "location"),
      space: formValue(form, "space"),
      timezone: formValue(form, "timezone"),
      activityLevel: formValue(form, "activityLevel"),
      gymExperience: formValue(form, "gymExperience"),
      cardioLevel: formValue(form, "cardioLevel"),
      strengthExperience: formValue(form, "strengthExperience"),
      mobilityLevel: formValue(form, "mobilityLevel"),
      skippingAbility: formValue(form, "skippingAbility"),
      pushups: Number(formValue(form, "pushups")) || 0,
      squats: Number(formValue(form, "squats")) || 0,
      plank: Number(formValue(form, "plank")) || 0,
      fatigue: Number(formValue(form, "fatigue")) || 3,
      sleep: Number(formValue(form, "sleep")) || 3,
      injuries: formValue(form, "injuries"),
      wristPain: formValue(form, "wristPain"),
      shoulderPain: formValue(form, "shoulderPain"),
      kneePain: formValue(form, "kneePain"),
      backPain: formValue(form, "backPain"),
      neckPain: formValue(form, "neckPain"),
      breathingIssues: formValue(form, "breathingIssues"),
      dizzinessHistory: formValue(form, "dizzinessHistory"),
      medicalRestrictions: formValue(form, "medicalRestrictions"),
      painDuringExercise: formValue(form, "painDuringExercise"),
      consultDoctor: formValue(form, "consultDoctor"),
      goals: formValues(form, "goals"),
      target: formValue(form, "target"),
      weeklyAvailability: Number(formValue(form, "weeklyAvailability")) || 4,
      sessionLength: Number(formValue(form, "sessionLength")) || 35,
      trainingDays: formValues(form, "trainingDays"),
      restDays: formValues(form, "restDays"),
      intensityPreference: formValue(form, "intensityPreference"),
      motivationStyle: formValue(form, "motivationStyle"),
      equipment: formValues(form, "equipment"),
      bagType: formValue(form, "bagType"),
      skills,
      baseline
    };
    const updated = makeProfile(input, current.slot || profileIndex);
    updated.currentWeek = current.currentWeek || 1;
    updated.createdAt = current.createdAt || updated.createdAt;
    state.profiles[profileIndex] = updated;
    state.activeUserId = updated.id;
    state.selectedSessionId = null;
    saveState();
    toast("Profile saved. First/current week regenerated from the new inputs.");
    render();
  }

  function handleTrainingLogSubmit(form) {
    const profile = currentProfile();
    const sessionId = form.dataset.session;
    const session = generateWeekPlan(profile, profile.currentWeek || 1).find(s => s.id === sessionId) || getNextSession(profile);
    const existingIndex = state.logs.findIndex(l => l.sessionId === sessionId);
    const log = {
      id: existingIndex >= 0 ? state.logs[existingIndex].id : uid("log"),
      userId: profile.id,
      sessionId,
      week: session.week,
      month: session.month,
      day: session.day,
      sessionTitle: session.title,
      sessionType: session.type,
      skillKey: session.skillLesson.key,
      hadBagRounds: session.bagRounds.length > 0,
      roundsCompleted: session.bagRounds.length,
      completionStatus: formValue(form, "completionStatus"),
      difficultyRating: Number(formValue(form, "difficultyRating")) || 3,
      sorenessRating: Number(formValue(form, "sorenessRating")) || 2,
      painRating: Number(formValue(form, "painRating")) || 0,
      techniqueConfidence: Number(formValue(form, "techniqueConfidence")) || 2,
      feltGood: formValue(form, "feltGood"),
      feltBad: formValue(form, "feltBad"),
      videoNote: formValue(form, "videoNote"),
      notes: [formValue(form, "feltGood"), formValue(form, "feltBad"), formValue(form, "videoNote")].filter(Boolean).join(" | "),
      createdAt: new Date().toISOString()
    };
    if (existingIndex >= 0) state.logs[existingIndex] = log;
    else state.logs.push(log);
    if (log.completionStatus !== "skipped") {
      updateSkillFromSession(profile, session, log.techniqueConfidence);
    }
    saveState();
    if (log.painRating >= 3) {
      toast("Log saved. Pain was reported, so the weekly coach loop will reduce load if you adapt next week.");
    } else {
      toast("Training log saved.");
    }
    render();
  }

  function quickComplete(sessionId) {
    const profile = currentProfile();
    const session = generateWeekPlan(profile, profile.currentWeek || 1).find(s => s.id === sessionId) || getNextSession(profile);
    const existingIndex = state.logs.findIndex(l => l.sessionId === sessionId);
    const log = {
      id: existingIndex >= 0 ? state.logs[existingIndex].id : uid("log"),
      userId: profile.id,
      sessionId,
      week: session.week,
      month: session.month,
      day: session.day,
      sessionTitle: session.title,
      sessionType: session.type,
      skillKey: session.skillLesson.key,
      hadBagRounds: session.bagRounds.length > 0,
      roundsCompleted: session.bagRounds.length,
      completionStatus: "completed",
      difficultyRating: 3,
      sorenessRating: 2,
      painRating: 0,
      techniqueConfidence: Math.max(2, profile.skillProgress[session.skillLesson.key] || 1),
      feltGood: "Quick complete: safe session completed.",
      feltBad: "",
      videoNote: "",
      notes: "Quick complete: safe session completed.",
      createdAt: new Date().toISOString()
    };
    if (existingIndex >= 0) state.logs[existingIndex] = log;
    else state.logs.push(log);
    updateSkillFromSession(profile, session, log.techniqueConfidence);
    saveState();
    toast("Session marked complete safely.");
    render();
  }

  function updateSkillFromSession(profile, session, confidence) {
    const key = session.skillLesson.key;
    const current = Number(profile.skillProgress[key] || 1);
    const increment = confidence >= current ? 0.2 : 0.05;
    profile.skillProgress[key] = Math.min(5, Math.round((current + increment) * 10) / 10);
    if (session.type === "bag") profile.skillProgress.bagWork = Math.min(5, Math.round(((profile.skillProgress.bagWork || 1) + 0.15) * 10) / 10);
    if (["slipping", "rolling", "defense"].includes(key)) profile.skillProgress.defense = Math.min(5, Math.round(((profile.skillProgress.defense || 1) + 0.15) * 10) / 10);
    if (session.type === "conditioning") profile.skillProgress.conditioning = Math.min(5, Math.round(((profile.skillProgress.conditioning || 1) + 0.15) * 10) / 10);
  }

  function handleWeeklyReviewSubmit(form) {
    const profile = currentProfile();
    const review = {
      id: uid("review"),
      userId: profile.id,
      week: profile.currentWeek || 1,
      month: getMonthForWeek(profile.currentWeek || 1),
      completedSessions: Number(formValue(form, "completedSessions")) || 0,
      missedSessions: formValue(form, "missedSessions"),
      averageSoreness: Number(formValue(form, "averageSoreness")) || 2,
      pain: formValue(form, "pain"),
      energy: Number(formValue(form, "energy")) || 3,
      hardestSkill: formValue(form, "hardestSkill"),
      bestSkill: formValue(form, "bestSkill"),
      recordedVideo: formValue(form, "recordedVideo"),
      punchesControlled: formValue(form, "punchesControlled"),
      guardReturn: formValue(form, "guardReturn"),
      lostBalance: formValue(form, "lostBalance"),
      completedRounds: formValue(form, "completedRounds"),
      planFit: formValue(form, "planFit"),
      nextAvailability: Number(formValue(form, "nextAvailability")) || profile.schedule.weeklyAvailability,
      notes: formValue(form, "notes"),
      nextWeek: (profile.currentWeek || 1) + 1,
      createdAt: new Date().toISOString()
    };
    const decision = makeAdaptiveDecision(profile, review);
    Object.assign(review, decision);
    state.weeklyReviews.push(review);
    profile.schedule.weeklyAvailability = review.nextAvailability;
    if (new FormData(form).get("advanceWeek")) {
      profile.currentWeek = Math.min(24, (profile.currentWeek || 1) + 1);
      profile.currentMonth = getMonthForWeek(profile.currentWeek);
      state.selectedSessionId = null;
    }
    saveState();
    toast(`Coach loop saved: ${decision.summary}`);
    state.view = "dashboard";
    render();
  }

  function makeAdaptiveDecision(profile, review) {
    let loadAdjustment = "maintain";
    const notes = [];
    let techniqueFocus = review.hardestSkill || "stance";

    if (review.pain === "concerning") {
      loadAdjustment = "recover";
      notes.push("Concerning pain reported: remove impact, reduce load, and recommend medical evaluation if symptoms persist or are severe.");
    } else if (review.pain === "mild") {
      loadAdjustment = "reduce";
      notes.push("Mild pain reported: lower impact and monitor symptoms.");
    }

    if (review.averageSoreness >= 4 || review.energy <= 2) {
      loadAdjustment = loadAdjustment === "recover" ? "recover" : "reduce";
      notes.push("High soreness or low energy: reduce volume and add recovery work.");
    }

    if (review.completedSessions < Math.min(3, profile.schedule.weeklyAvailability || 4)) {
      loadAdjustment = loadAdjustment === "recover" ? "recover" : "repeat";
      notes.push("Missed sessions: repeat key lessons and simplify the plan.");
    }

    if (["no", "sometimes"].includes(review.guardReturn) || review.lostBalance !== "no" || review.punchesControlled === "no") {
      loadAdjustment = loadAdjustment === "recover" ? "recover" : "repeat";
      techniqueFocus = review.guardReturn === "no" ? "guard" : review.lostBalance !== "no" ? "footwork" : review.hardestSkill;
      notes.push("Fundamentals need reinforcement: do not add complexity until guard, balance, and control improve.");
    }

    if (review.planFit === "too hard") {
      loadAdjustment = loadAdjustment === "recover" ? "recover" : "reduce";
      notes.push("Plan felt too hard: reduce density and round load.");
    }

    if (review.planFit === "too easy" && loadAdjustment === "maintain" && review.completedSessions >= 4 && review.pain === "no" && review.lostBalance === "no") {
      loadAdjustment = "progress";
      notes.push("Progression allowed: increase complexity gradually, not power recklessly.");
    }

    if (review.recordedVideo === "no") notes.push("Add one short video review next week for better technique feedback.");

    const summaryMap = {
      recover: "recovery-focused next week, no bag impact until safe",
      reduce: "reduced load with extra recovery",
      repeat: "repeat fundamentals before advancing",
      maintain: "maintain plan and polish technique",
      progress: "progress gradually with technical control"
    };

    return {
      loadAdjustment,
      techniqueFocus,
      summary: summaryMap[loadAdjustment],
      recommendation: notes.join(" ") || "Stay consistent and continue the planned progression."
    };
  }

  function handleBagBuilderSubmit(form) {
    const data = new FormData(form);
    const rounds = clamp(Number(data.get("rounds")) || 3, 1, 6);
    const duration = clamp(Number(data.get("duration")) || 60, 30, 180);
    const rest = clamp(Number(data.get("rest")) || 60, 30, 120);
    const focus = String(data.get("focus"));
    const intensity = String(data.get("intensity"));
    const output = document.getElementById("bagBuilderOutput");
    if (!output) return;
    output.innerHTML = Array.from({ length: rounds }).map((_, idx) => `
      <div class="card dense">
        <div class="card-title-row"><div><p class="kicker">Round ${idx + 1}</p><h4>${escapeHtml(focus)}</h4></div><button class="btn small primary" data-action="start-round" data-seconds="${duration}" data-label="Bag Studio Round ${idx + 1}">${formatTime(duration)}</button></div>
        <p class="muted">${escapeHtml(intensity)}. Rest ${rest} seconds. Theme: ${bagThemeForFocus(focus, idx)}.</p>
        <p class="tiny">Technical focus over power. Stop for pain, dizziness, numbness, chest symptoms, or unusual breathing.</p>
      </div>
    `).join("");
  }

  function bagThemeForFocus(focus, idx) {
    const themes = {
      "jab control": ["jab, guard, reset", "double jab, step out", "jab high/low, reset"],
      "jab-cross reset": ["jab-cross, freeze", "jab-cross, step back", "jab-cross, guard check"],
      "guard return": ["single punch, hands home", "combo, guard callout", "film 20 seconds"],
      "footwork exit": ["combo then step out", "jab then pivot", "cross then step back"],
      "accuracy targets": ["jab target", "cross target", "head-body-head target"],
      "defense after combo": ["jab-cross-slip", "combo-roll-exit", "combo-high guard-exit"]
    };
    return escapeHtml((themes[focus] || themes["jab control"])[idx % 3]);
  }

  function handleBagNoteSubmit(form) {
    const profile = currentProfile();
    const note = {
      id: uid("bag"),
      userId: profile.id,
      theme: formValue(form, "theme"),
      punchCount: Number(formValue(form, "punchCount")) || 0,
      control: Number(formValue(form, "control")) || 3,
      pain: Number(formValue(form, "pain")) || 0,
      notes: formValue(form, "notes"),
      createdAt: new Date().toISOString()
    };
    state.bagStudioHistory.push(note);
    if (note.control >= 4 && note.pain <= 1) profile.skillProgress.bagWork = Math.min(5, (profile.skillProgress.bagWork || 1) + 0.1);
    saveState();
    toast(note.pain >= 3 ? "Bag note saved. Pain reported: reduce impact and use the weekly coach loop." : "Bag note saved.");
    form.reset();
  }

  function handleBenchmarkSubmit(form) {
    const profile = currentProfile();
    ["rope", "shadow", "bag", "pushups", "squats", "plank"].forEach(key => {
      profile.baselineScores[key] = Number(formValue(form, key)) || 0;
    });
    const energy = Number(formValue(form, "energy")) || 3;
    const soreness = Number(formValue(form, "soreness")) || 2;
    if (energy <= 2 || soreness >= 4) {
      profile.safetyFlags = Array.from(new Set([...(profile.safetyFlags || []), "Recovery monitoring from benchmark update"]));
    }
    saveState();
    toast("Benchmarks updated.");
    render();
  }

  function handleVideoReviewSubmit(form) {
    const profile = currentProfile();
    const data = new FormData(form);
    const checkedCount = Array.from({ length: 11 }).filter((_, i) => data.get(`check${i}`)).length;
    const review = {
      id: uid("video"),
      userId: profile.id,
      focus: formValue(form, "focus"),
      score: Number(formValue(form, "score")) || 1,
      checkedCount,
      fix: formValue(form, "fix"),
      createdAt: new Date().toISOString()
    };
    state.videoReviews.push(review);
    if (review.score >= 4 && checkedCount >= 8) {
      profile.skillProgress.videoReview = Math.min(5, (profile.skillProgress.videoReview || 1) + 0.3);
    }
    saveState();
    toast("Video checklist saved.");
    render();
  }

  function handleAssessmentSubmit(form) {
    const profile = currentProfile();
    const scores = ["technique", "conditioning", "strength", "mobility", "consistency", "iq"].reduce((acc, key) => {
      acc[key] = Number(formValue(form, key)) || 1;
      return acc;
    }, {});
    const pain = formValue(form, "pain");
    const video = formValue(form, "video");
    const rawScore = Object.values(scores).reduce((a, b) => a + b, 0) / 30;
    let readinessScore = Math.round(rawScore * 100);
    if (pain === "yes") readinessScore = Math.min(readinessScore, 55);
    if (video === "no") readinessScore -= 5;
    readinessScore = clamp(readinessScore, 0, 100);
    const decision = pain === "yes" ? "repeat/recover before progressing" : readinessScore >= 75 ? "ready to progress gradually" : readinessScore >= 55 ? "progress partially with repeated fundamentals" : "repeat fundamentals";
    const assessment = {
      id: uid("assessment"),
      userId: profile.id,
      month: getMonthForWeek(profile.currentWeek || 1),
      scores,
      video,
      pain,
      readinessScore,
      decision,
      notes: formValue(form, "notes"),
      createdAt: new Date().toISOString()
    };
    state.assessments.push(assessment);
    Object.keys(scores).forEach(key => {
      if (key === "technique") {
        ["stance", "guard", "jab", "footwork"].forEach(skill => profile.skillProgress[skill] = Math.max(profile.skillProgress[skill] || 1, scores.technique));
      }
      if (key === "conditioning") profile.skillProgress.conditioning = Math.max(profile.skillProgress.conditioning || 1, scores.conditioning);
      if (key === "iq") profile.skillProgress.boxingIQ = Math.max(profile.skillProgress.boxingIQ || 1, scores.iq);
    });
    if (pain === "yes") profile.safetyFlags = Array.from(new Set([...(profile.safetyFlags || []), "Assessment pain report"]));
    saveState();
    toast(`Assessment saved: ${readinessScore}% readiness - ${decision}.`);
    render();
  }

  function showPainWarning() {
    alert("Safety reset:\n\nStop training immediately for sharp pain, chest pain, dizziness, numbness, unusual shortness of breath, joint instability, or new/worsening pain.\n\nSafer swap: remove bag work, replace rope with marching, use stance/guard practice, gentle mobility, and log symptoms. Seek medical advice if symptoms are severe, persistent, or concerning.");
  }

  function showSwapOptions() {
    alert("Safer exercise swaps:\n\n- Skipping rope -> marching, line steps, or shadow footwork.\n- Bag round -> shadowboxing the same combo at 40 percent speed.\n- Push-ups -> wall or incline push-ups.\n- Squats/lunges -> sit-to-stand or supported split stance.\n- Overhead/shoulder work -> scapular squeezes and gentle mobility.\n\nKeep the skill focus; reduce the impact.");
  }

  function advanceWeek() {
    const profile = currentProfile();
    profile.currentWeek = Math.min(24, (profile.currentWeek || 1) + 1);
    profile.currentMonth = getMonthForWeek(profile.currentWeek);
    state.selectedSessionId = null;
    saveState();
    toast(`Advanced ${profile.name} to Week ${profile.currentWeek}.`);
    render();
  }

  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "boxing-bet-lab-data.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function startTimer(seconds, label) {
    stopTimer(false);
    timer.total = Math.max(1, Number(seconds) || 60);
    timer.remaining = timer.total;
    timer.label = label || "Timer";
    timer.running = true;
    timer.interval = window.setInterval(tickTimer, 1000);
    updateTimerPanel();
  }

  function tickTimer() {
    if (!timer.running) return;
    timer.remaining -= 1;
    if (timer.remaining <= 0) {
      timer.remaining = 0;
      timer.running = false;
      window.clearInterval(timer.interval);
      timer.interval = null;
      toast("Timer complete. Breathe, log quality, and recover.");
    }
    updateTimerPanel();
  }

  function toggleTimer() {
    if (!timer.total) {
      startTimer(60, "Default round");
      return;
    }
    timer.running = !timer.running;
    if (timer.running && !timer.interval) timer.interval = window.setInterval(tickTimer, 1000);
    if (!timer.running && timer.interval) {
      window.clearInterval(timer.interval);
      timer.interval = null;
    }
    updateTimerPanel();
  }

  function resetTimer() {
    timer.remaining = timer.total || 0;
    timer.running = false;
    if (timer.interval) window.clearInterval(timer.interval);
    timer.interval = null;
    updateTimerPanel();
  }

  function stopTimer(clearLabel = true) {
    if (timer.interval) window.clearInterval(timer.interval);
    timer.interval = null;
    timer.running = false;
    timer.remaining = 0;
    timer.total = 0;
    if (clearLabel) timer.label = "Ready";
    updateTimerPanel();
  }

  function updateTimerPanel() {
    const timeEl = document.getElementById("timerTime");
    const labelEl = document.getElementById("timerLabel");
    const barEl = document.getElementById("timerBar");
    if (timeEl) timeEl.textContent = formatTime(timer.remaining || timer.total || 0);
    if (labelEl) labelEl.textContent = timer.label || "Ready";
    if (barEl) barEl.style.setProperty("--w", `${timer.total ? percent(timer.total - timer.remaining, timer.total) : 0}%`);
    const toggle = document.querySelector("[data-action='timer-toggle']");
    if (toggle) toggle.textContent = timer.running ? "Pause" : "Start";
  }

  // Allow a non-nav hidden view for the weekly coach loop.
  const originalRenderView = renderView;
  renderView = function (view, profile) {
    if (view === "weeklyReview") return renderWeeklyReview(profile);
    return originalRenderView(view, profile);
  };

  render();
})();
