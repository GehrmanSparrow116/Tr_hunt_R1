// =============================================
//  RIDDLE SETS — Edit these to customize hunts
//  Each set has a name and an array of riddles.
//  Answers are case-insensitive and trimmed.
// =============================================

const RIDDLE_SETS = {
  1: {
    name: "Celestial Ancients",
    congrats: "The stars align to celebrate your cosmic wisdom!",
    riddles: [
      {
        question: "I rise like cathedral spires in a sea of newborn fire,\nfinger-like towers sculpted by unseen stellar choirs.\nDust pillars that guard the cradles of suns yet to wake,\neroded by light itself in the Eagle's domain.\nWhat am I?",
        answer: "pillars of creation"
      },
      {
        question: "Marked by three, centered not bright,\nA shoulder burns red, a foot shines white.\nNamed for a hunter, yet never moves—\nFind the pattern winter proves.",
        answer: "orion",
        hideInput: true
      }
    ]
  },

  2: {
    name: "Abyssal Depths",
    congrats: "The light finally reaches the end of the void!",
    riddles: [
      {
        question: "I cradle the Local Group like a spider's unseen thread,\na vast filament of galaxies where dark matter is spread.\nNot a wall, not a sheet, but a cosmic web so grand,\nthe skeleton of the universe, too faint for the naked hand.\nWhat am I?",
        answer: "cosmic web"
      },
      {
        question: "I was never meant to be seen,\nYet revealed by what lies between.\nNot light, but absence draws my face—\nA ring inferred, not shown in place.",
        answer: "black hole",
        hideInput: true
      }
    ]
  },

  3: {
    name: "Nebular Visions",
    congrats: "The cosmic lighthouse guides you to victory!",
    riddles: [
      {
        question: "I’m a cozy cradle where baby stars are born,\nwoven from shimmering gas and sparkling cosmic dust.\nI wander peacefully through the endless dark,\na beautiful sight that space travelers trust! What am I?",
        answer: "nebula"
      },
      {
        question: "I do not shine for all to see,\nOnly when aligned, I let light be.\nA cosmic lighthouse in perfect spin—\nBlink, and I disappear again.",
        answer: "pulsar",
        hideInput: true
      }
    ]
  },

  4: {
    name: "Cosmic Equilibrium",
    congrats: "You've balanced the forces of the universe perfectly!",
    riddles: [
      {
        question: "I peer into the cosmos with an infrared gaze,\nunveiling the universe in its earliest blaze.\nHigh above Earth, I hunt the first light of creation,\nbearing the name of a visionary whose dreams sparked a new generation.\nWhat am I?",
        answer: "james webb space telescope jwst"
      },
      {
        question: "Neither orbit nor escape defines me,\nBalanced where forces agree.\nI do not move, yet I don’t stay—\nA perfect tug-of-war at play.",
        answer: "lagrange point",
        hideInput: true
      }
    ]
  },

  5: {
    name: "Stellar Jewels",
    congrats: "You've captured the brightest gems of the cosmos!",
    riddles: [
      {
        question: "I blaze as the brightest jewel in the winter night,\na vivid blue-white fire, fierce and bright.\nIn the great hunter’s faithful hound I reside,\nancient mariners’ guide across the ocean’s tide.\nWhat am I?",
        answer: "sirius dog star"
      },
      {
        question: "Sent away with no return,\nCarrying voices that still yearn.\nNot for us, but those unknown—\nA message cast beyond our home.",
        answer: "voyager golden record",
        hideInput: true
      }
    ]
  },

  6: {
    name: "Ancient Embers",
    congrats: "You've decoded the ancient myth and witnessed the birth of gold!",
    riddles: [
      {
        question: "We are the seven daughters of Atlas, fleeing through the sky,\nthough only six are easily spotted by the naked eye.\nA glittering cluster born from myth and ancient lore,\nwe sparkle in Taurus, forever pursued once more.\nWhat am I?",
        answer: "pleiades seven sisters"
      },
      {
        question: "“Not a birth, but a violent embrace,\nWhere matter is crushed beyond its place.\nFrom this clash, the heaviest rise—\nGold is born where a star dies.”\nWhat am I?",
        answer: "kilonova neutron star merger",
        hideInput: true
      }
    ]
  }
};
