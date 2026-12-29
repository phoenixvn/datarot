/** Reading copy for the Major Arcana (22 cards, major-00 … major-21) — English. */
import type { CardId, CardText } from '@/core/types';

const text: Record<CardId, CardText> = {
  // The Fool
  'major-00': {
    essence: 'A first step into the story no one has told you yet',
    keywords: {
      up: ['new beginnings', 'freedom', 'innocence', 'leap of faith'],
      rev: ['recklessness', 'hesitation', 'unprepared', 'fear of starting'],
    },
    general: {
      up: "A blank page is opening in front of you, and you don't need the whole map before you're allowed to move. The energy is light, curious and willing to try what you've never done. Trust that openness; it carries you to places careful planning would have walked straight past.",
      rev: 'The leap you want to take is tilting to one of two extremes: charging ahead without looking down, or staying rooted at the starting line for fear of getting it wrong. The freedom is still there; it just needs a little clear-headedness. Learn to tell a considered risk from an escape from responsibility.',
    },
    love: {
      up: "Feeling arrives unexpectedly and fresh, like a first crush. If you're partnered, you're invited to try something new together and leave the old scripts behind.",
      rev: 'You may rush into a connection before you really know the other person, or keep everything casual because commitment feels daunting. Slow down a beat and ask what you truly want.',
    },
    career: {
      up: 'A new direction, a project of your own or an entirely different field is calling. Experience is thin, but right now enthusiasm and a willingness to try are worth more than a flawless plan.',
      rev: "Quitting on impulse or putting money into a passing whim could leave you without footing. The idea isn't wrong, the groundwork is just thin; do your homework before you bet on it.",
    },
    advice: {
      up: "Go ahead and take the first step, even though you can't yet see the whole road.",
      rev: 'Look down once before you jump, then decide from clarity rather than from fear.',
    },
  },

  // The Magician
  'major-01': {
    essence: 'Everything you need is already in your hands',
    keywords: {
      up: ['willpower', 'skill', 'focus', 'manifestation'],
      rev: ['manipulation', 'untapped talent', 'scattered energy', 'empty talk'],
    },
    general: {
      up: "You're at the point where idea and ability meet. Knowledge, skill, connections: it is all enough to turn what you imagine into something real. The only missing piece is the decision to pour yourself into one thing and begin.",
      rev: "The talent is intact, but it's sitting idle or pointed the wrong way. Maybe you're juggling so much that nothing takes shape, or your words are running ahead of your work. Watch for smooth talkers too, yourself included, when cleverness slides into steering other people.",
    },
    love: {
      up: 'You have real magnetism and the words to say what you mean. Making the first move, planning the date and voicing what you want will set things in motion.',
      rev: "Charming words don't always travel with sincerity. Notice whether someone, perhaps you, is using charm to gain the upper hand instead of to get genuinely closer.",
    },
    career: {
      up: 'This is the moment to pitch the idea, launch the product, negotiate or start something of your own. You have the tools and the quick wits to turn a sketch into something tangible.',
      rev: "The plan sounds brilliant yet stays on paper, or your abilities aren't being put to proper use. Be wary of glossy promises and read carefully what you're about to agree to.",
    },
    advice: {
      up: 'Pick one goal and put everything you already have behind it, starting today.',
      rev: "Talk less about what you're going to do, and finish one small thing completely.",
    },
  },

  // The High Priestess
  'major-02': {
    essence: 'The answer lives in the silence, not in the words',
    keywords: {
      up: ['intuition', 'mystery', 'stillness', 'subconscious'],
      rev: ['doubted instinct', 'hidden things', 'mental noise', 'disconnection'],
    },
    general: {
      up: "There are things you've known for a long time and simply haven't dared to name. This is not a season for hasty action but for listening: to dreams, hunches, the feeling you can't quite explain. Not everything has surfaced yet, and you don't have to force it.",
      rev: "Your inner voice is still whispering, but the world is too loud for you to hear it, or you hear it and dismiss it for lacking logic. Something may also be hidden, including something you're hiding from yourself. Find a quiet place again before you trust anyone else's opinion.",
    },
    love: {
      up: "The pull comes from what goes unsaid: a look, an easy silence, the sense of being understood without explaining. Don't rush for declarations; let the connection reveal itself.",
      rev: "Something isn't being said honestly between you, or you're overriding your own unease. Rather than guessing, ask plainly and trust what you sense.",
    },
    career: {
      up: "It isn't time to sign or announce yet. Observe, gather more information, and heed your instinct about people and timing; it's right more often than you think.",
      rev: "You don't have the full picture, and something may be going on behind the scenes. Don't decide just because you're being pushed; if something feels off, look into it.",
    },
    advice: {
      up: 'Sit with your question a little longer, because you know more than you think you do.',
      rev: 'Turn down the outside noise and ask yourself what your very first instinct was.',
    },
  },

  // The Empress
  'major-03': {
    essence: 'Whatever is tended with love comes into bloom',
    keywords: {
      up: ['nurturing', 'abundance', 'creativity', 'pleasure'],
      rev: ['self-neglect', 'smothering', 'creative block', 'dependence'],
    },
    general: {
      up: 'Life is in its growing season. What you have been tending, whether an idea, a home or your own self, is starting to show its fullness. Let yourself enjoy it: good food, enough sleep, time near green things, and some of the gentleness you usually give away to others.',
      rev: "For a while now you've been giving more than you have, to the point of forgetting that you need care too. Attention, overdone, turns into smothering, while your creative well dries up for lack of rest. Before looking after anyone else, come back and ask what your own body and heart are missing.",
    },
    love: {
      up: 'Love right now is warm, sensual and wonderfully ordinary: shared meals, long hugs, care that needs no reason. The relationship has rich soil to grow in and deepen.',
      rev: "Caring is sliding into controlling, or into one-sided sacrifice. If you're always the giver, try voicing your own needs and giving the other person a chance to answer them.",
    },
    career: {
      up: "Work that calls for creativity, taste or caring for people flows well now. What you've patiently cultivated starts to bear fruit, and income feels more comfortable because of it.",
      rev: "A project stalls because you're depleted or out of ideas, not because you lack ability. Take a look at comfort spending, and give yourself a real break before carrying on.",
    },
    advice: {
      up: 'Tend what you love with patience, and let yourself share in the harvest.',
      rev: 'Your first job is to fill your own cup, and only then to think about pouring for others.',
    },
  },

  // The Emperor
  'major-04': {
    essence: "Structure doesn't cage you; it gives you ground to stand on",
    keywords: {
      up: ['discipline', 'structure', 'stability', 'leadership'],
      rev: ['rigidity', 'domination', 'lack of discipline', 'power struggle'],
    },
    general: {
      up: "It's time to take the helm instead of waiting for someone else to arrange things. Steadiness now comes from clear boundaries, a concrete plan and the willingness to own your choices. Once you build a frame that is strong enough, everything inside it can grow with confidence.",
      rev: "Power is being misapplied: gripped so tightly that everything must go your way, or dropped so completely that no principle is left standing. You may also be clashing with someone who likes to give orders. Ask whether you're holding the line for something that matters, or out of fear of losing control.",
    },
    love: {
      up: 'You or your partner bring a sense of safety and reliability, someone who does what they say. Love lasts through commitment and practical deeds rather than pretty words; just remember to leave room for tenderness.',
      rev: "One person is holding too much of the decision-making, or you're both busy keeping score over who is right. A relationship needs equal respect, not a commander.",
    },
    career: {
      up: 'Leading, managing or building something of your own suits you now. Set up systems, define clear goals, stay disciplined with money, and results arrive on solid footing.',
      rev: "A demanding boss, inflexible rules or your own perfectionism is choking the work. If instead everything is chaos, what's missing is a clear framework.",
    },
    advice: {
      up: 'Set the rules for yourself and keep your word to them before asking the same of anyone else.',
      rev: "Loosen your grip where you're holding too tight, and firm it up where you've let things slide.",
    },
  },

  // The Hierophant
  'major-05': {
    essence: 'What came before you is a bridge, not a wall',
    keywords: {
      up: ['tradition', 'mentorship', 'shared belief', 'learning'],
      rev: ['own path', 'breaking convention', 'dogma', 'conformity'],
    },
    general: {
      up: 'Many roads have been walked before you, and those who walked them left directions. You benefit now from learning properly, finding a teacher you trust, or leaning on the values and rituals that raised you. Belonging to a community of shared belief gives you support without taking your freedom.',
      rev: "The conventions that once sheltered you are starting to feel tight. You're questioning what you were taught was right and want to find faith on your own terms. That's a sign of growing up, as long as you don't tear everything down just to rebel, or follow someone merely because they sound certain.",
    },
    love: {
      up: "The relationship is heading somewhere serious, recognized by both families, perhaps toward a formal commitment. You're bound by a shared outlook and the routines you keep together.",
      rev: "Your relationship may not match the template family or society expects, and that's all right. What matters is that the two of you are clear about your own rules.",
    },
    career: {
      up: 'You advance fastest in an organized setting with someone experienced to guide you. Formal training or doing things by the book earns recognition, and with money the familiar, steady approach fits best.',
      rev: 'The way things have always been done is holding you back. You can try a new method or leave a place heavy with procedure, but understand the rules well before you decide to break them.',
    },
    advice: {
      up: 'Find yourself a teacher or a solid foundation, and then learn the thing thoroughly.',
      rev: 'Keep what still rings true for you in what you were taught, and gently set the rest down.',
    },
  },

  // The Lovers
  'major-06': {
    essence: 'Love is a choice, made with the whole heart',
    keywords: {
      up: ['union', 'choice', 'harmony', 'living your truth'],
      rev: ['out of step', 'inner conflict', 'avoided choice', 'self-betrayal'],
    },
    general: {
      up: "A deep bond is present, and with it comes a meaningful choice. This is about more than romance; it's the moment you decide what you stand for and live accordingly. When a choice lines up with your values, your heart feels lighter even if the road isn't easy.",
      rev: "Two sides are pulling at you, and the tug-of-war is throwing everything out of rhythm. Perhaps you're postponing a decision, or you chose what others wanted and can't settle into it. Discord on the outside often starts where you haven't yet come to agreement with yourself.",
    },
    love: {
      up: "Two people truly see and choose each other, not only out of attraction but because they match where it counts. If you're single, you're ready for a connection with real depth.",
      rev: "You want different things and neither of you has dared to say so. Coolness, wavering or a third person on someone's mind all signal the need for an honest conversation.",
    },
    career: {
      up: 'A well-matched partnership or a fork in your career path awaits your decision. Choose the work and the collaborators that fit your values; money lasts longer when you do what you believe in.',
      rev: 'You and a partner no longer share a direction, or your work goes against what you care about. Money decisions made while torn are easy to regret; wait until your heart is clear.',
    },
    advice: {
      up: 'Choose what lets you be most fully yourself, and then commit to it.',
      rev: 'Before you give anyone else an answer, be honest with yourself about what you want.',
    },
  },

  // The Chariot
  'major-07': {
    essence: 'Victory begins with holding your own reins',
    keywords: {
      up: ['determination', 'momentum', 'self-mastery', 'victory'],
      rev: ['lost direction', 'haste', 'inner tug-of-war', 'stalling'],
    },
    general: {
      up: "You have momentum, a target and enough will to see it through. The opposing pulls inside you, between wanting and fearing, between head and heart, don't vanish; you're simply learning to rein them toward one direction. This win comes from sustained focus, not from luck.",
      rev: "The drive is still there but your hold on the wheel has loosened: you're racing with no clear destination, or stalled because two sides of you pull in opposite directions. The more you force it, the more things skid. Pause and ask whether you still want that destination, or are only running because you're not used to stopping.",
    },
    love: {
      up: 'Because you dare to take the lead and persist through obstacles like distance or schedules, things move clearly forward. Two people go far when they look the same way, however different their temperaments.',
      rev: "One of you wants to speed up, the other to slow down, and the tug-of-war tires you both. Don't try to win the argument; ask whether you're actually on the same road.",
    },
    career: {
      up: 'A big goal is within reach if you stay disciplined and refuse distraction. Promotion, a job change or work travel are all favored, and the success is one you earn yourself.',
      rev: 'Pushing too hard or chasing several directions at once burns your energy for little progress. Re-check the destination, drop a few races not worth running, and avoid money decisions made in a hurry.',
    },
    advice: {
      up: 'Keep the goal in sight and simply keep going, one stretch at a time.',
      rev: 'Pull over, check the map, and only then decide whether to step on the gas again.',
    },
  },

  // Strength
  'major-08': {
    essence: 'Gentle and unyielding: that is what courage looks like',
    keywords: {
      up: ['courage', 'patience', 'compassion', 'inner strength'],
      rev: ['self-doubt', 'short temper', 'suppression', 'faltering nerve'],
    },
    general: {
      up: "The kind of power you need now is not loud at all. It's the capacity to stay beside your fear, anger or desire without being swept off by them and without crushing them either. Through patience and compassion you tame what force never could.",
      rev: "Your inner reserves are still there, but for the moment you can't reach them. Self-doubt makes you shrink, or else feelings held down too long break out as irritability. Don't blame yourself for being weak; you just need gentler handling, first of all from yourself.",
    },
    love: {
      up: "Tenderness and patience with each other's unpolished corners are what make this love grow. You're steady enough to listen without getting defensive and warm enough for your partner to risk being vulnerable.",
      rev: 'Jealousy, insecurity or impulsive flare-ups are straining the relationship. Instead of trying to control the other person or swallowing it all, speak your unease gently.',
    },
    career: {
      up: 'You handle difficult people and high-pressure situations with composure. Steady persistence, persuading rather than forcing, spending in moderation: that is how you go far.',
      rev: "Your confidence at work is running low, or you've been bracing for so long that you're drained. Don't let fear make your job or money decisions for you; catch your breath before working out the next move.",
    },
    advice: {
      up: 'Meet the hard thing with calm, because you are stronger than the storm inside you.',
      rev: 'Try speaking to yourself in the voice you use to comfort someone you love.',
    },
  },

  // The Hermit
  'major-09': {
    essence: 'Step back a pace to hear your own heart clearly',
    keywords: {
      up: ['reflection', 'solitude', 'soul-searching', 'inner wisdom'],
      rev: ['prolonged withdrawal', 'loneliness', 'avoiding reflection', 'feeling adrift'],
    },
    general: {
      up: "Among all the voices around you, you need a space of your own to hear yours. Stepping back now isn't running away; it's how you examine what truly matters. The answer comes slowly, a little at a time, like a small lamp that lights only the next step.",
      rev: "The quiet that once helped you risks becoming a wall. You've withdrawn so long that you feel adrift, or you pack your time with people and tasks to avoid sitting alone with your thoughts. Find the balance again: enough privacy to know yourself, enough closeness not to be lonely.",
    },
    love: {
      up: "You need time alone to understand what you want before opening up, and that is entirely legitimate. In a relationship, you're both learning to respect each other's private space.",
      rev: 'Your heart has been shut too long for fear of being hurt, or you feel lonely even with someone beside you. A small invitation, a first message, could be your way back out.',
    },
    career: {
      up: "Work that needs concentration, deep research or independence suits you well. It's also a time to ask whether your career path still means something to you, and to live a little more simply with money.",
      rev: "Working alone too long has left you disconnected and missing help that's available. Ask someone more experienced for their view, or share what you've been quietly developing instead of keeping it hidden.",
    },
    advice: {
      up: "Give yourself a stretch of real quiet, and you'll find the answer makes its own way to you.",
      rev: 'Open the door and let one trustworthy person into your world.',
    },
  },

  // Wheel of Fortune
  'major-10': {
    essence: "Everything turns, and right now it's turning your way",
    keywords: {
      up: ['turning point', 'good fortune', 'cycles', 'opportunity'],
      rev: ['setbacks', 'resisting change', 'old patterns', 'loss of control'],
    },
    general: {
      up: "The wind is shifting, and this time it seems to be at your back. An opportunity, a chance meeting or an unexpected change opens a chapter you couldn't have arranged yourself. You don't control the turning, but you choose how to meet it: flexible, alert and grateful.",
      rev: "The cycle is on its downward arc, and little seems to be going your way. It won't last forever, but the harder you cling to the old, the heavier it feels. See whether there's a loop you keep returning to; changing how you respond is how you step out of it.",
    },
    love: {
      up: "A meeting that feels fated, or your current relationship moving into a brighter phase. Stay open to change; it's carrying you both closer to what you need.",
      rev: "Your love life hits a bumpy stretch, or you find yourself back in a familiar kind of relationship that hurt before. Poor timing doesn't mean it's over; notice the lesson that keeps repeating.",
    },
    career: {
      up: 'Fortune shifts in your favor: a surprise offer, a market picking up, a door opening at the right moment. Move quickly, and remember that the good times are also the time to set something aside.',
      rev: "Work or income is passing through an unsteady patch because of factors beyond your reach. Focus on what you do control, scale back, and don't gamble to make up for losses.",
    },
    advice: {
      up: 'Seize the opening in front of you, and remember that you help make your own luck.',
      rev: 'Stop fighting what is changing and look for what you can still turn around.',
    },
  },

  // Justice
  'major-11': {
    essence: 'You reap what you sow, and truth finds its way out',
    keywords: {
      up: ['fairness', 'truth', 'accountability', 'cause and effect'],
      rev: ['bias', 'dodging responsibility', 'dishonesty', 'harsh self-blame'],
    },
    general: {
      up: "What you're receiving is directly linked to what you've chosen. Now is the time to see things with a clear eye, weigh both sides and call the truth by its name, including the parts that are hard to hear. When you act with integrity, the outcome rebalances itself the way it deserves to.",
      rev: "The scales are tilted. You may have been treated unfairly, or you may be avoiding your own share of responsibility in this. Neither blaming nor tormenting yourself helps; what's needed is an honest look back, fixing what can be fixed and taking the lesson.",
    },
    love: {
      up: 'Giving and receiving in proportion, telling the truth and keeping your word: that is the footing of a healthy relationship. If something needs clearing up, a frank, fair conversation shows you both where you stand.',
      rev: "Something less than honest is wearing away trust, or one side is carrying far more than the other. Don't tally each other's faults; see whether you're both willing to own your part.",
    },
    career: {
      up: 'Your effort is recognized at its true worth, and paperwork and agreements call for clarity and fair dealing. Decide on the facts, not on feelings or a reluctance to say no.',
      rev: "Work or rewards aren't being shared out sensibly, or a detail has been missed in an agreement. Read closely, ask questions, and don't take the shortcut however convenient it looks.",
    },
    advice: {
      up: 'Tell the truth, do the right thing, and own your part in this story.',
      rev: "Look squarely at what you've been avoiding, without excuses and without condemning yourself.",
    },
  },

  // The Hanged Man
  'major-12': {
    essence: 'Let go for a while and see life from another angle',
    keywords: {
      up: ['pause', 'surrender', 'new perspective', 'waiting'],
      rev: ['stalling', 'needless sacrifice', 'feeling stuck', 'fear of release'],
    },
    general: {
      up: "Everything is hanging in mid-air, and thrashing about will only wear you out. This pause has its reason: it's only when there is nothing left to do that you begin to see. Try turning the question upside down and viewing it from the other side; what looks like a dead end may be the opening.",
      rev: "The waiting has gone on so long that it has become an excuse. Perhaps you keep sacrificing for something that gives nothing back, or you know you should let go and your hand stays closed. The stillness has shown you what you needed to see; now it's time to choose and put your feet on the ground.",
    },
    love: {
      up: 'Things are in between, neither advancing nor retreating. Rather than forcing an answer, use this time to understand the other person and yourself better; patience right now is a way of loving.',
      rev: "You're waiting for someone to change, or giving endlessly without receiving. Ask whether this forbearance is nourishing love or just prolonging what ought to be said plainly.",
    },
    career: {
      up: "A project is at a standstill, a decision is postponed, and you can't hurry it. Use the gap to rethink your approach; with money, standing back and watching is also a choice.",
      rev: "Reluctance to decide keeps you marking time, or you're carrying other people's work without recognition. It's time to stop waiting for the perfect moment and make one concrete move.",
    },
    advice: {
      up: 'Stop straining for a while, and try looking at this in a way you never have before.',
      rev: "Ask yourself what exactly you are waiting for, and whether it's really on its way.",
    },
  },

  // Death
  'major-13': {
    essence: 'One chapter closes so the next has room to begin',
    keywords: {
      up: ['endings', 'transformation', 'letting go', 'renewal'],
      rev: ['clinging', 'fear of change', 'stagnation', 'slow transition'],
    },
    general: {
      up: "A phase of your life has run its full course. It may be a role, a habit, a way of seeing yourself; it was right once and no longer fits. Letting it close can be sad, yet that is how the ground is cleared for something new to grow, and you don't lose the core of who you are.",
      rev: 'Deep down you know something is finished, yet you hold on because you fear the empty space after it. That clinging keeps everything sluggish, not quite old and unable to be new. Change is still happening, only more slowly and quietly; each thing you agree to set down makes the crossing lighter.',
    },
    love: {
      up: 'An old way of loving is closing: perhaps a relationship that has played its part, perhaps the way the two of you used to treat each other. After this shedding, love has the chance to be truer and deeper.',
      rev: "A relationship, a memory or an old anger is still in your keeping because you aren't ready to say goodbye. Until it's closed, your heart has no room for anything new.",
    },
    career: {
      up: "Your current job, role or way of earning a living is drawing to a close to make way for another direction. Don't read it as failure; carry the experience with you and reorganize your finances for the next stretch.",
      rev: "Because it's familiar and safe, you're staying somewhere that no longer fits. The stagnation is costing more than you realize; start by dropping one outdated habit in how you work or spend.",
    },
    advice: {
      up: 'Thank what has passed and let it go, because you are making room for yourself.',
      rev: "Choose one thing you've held on to for too long and set it down this very week.",
    },
  },

  // Temperance
  'major-14': {
    essence: 'Blend slowly, in the right measure, and it all comes together',
    keywords: {
      up: ['balance', 'moderation', 'patience', 'blending'],
      rev: ['excess', 'imbalance', 'impatience', 'out of sync'],
    },
    general: {
      up: "You're learning the art of enough. Instead of choosing one extreme, try mixing them: work and rest, reason and feeling, what you want and what others need. Healing and progress come slowly and steadily now, through small daily adjustments.",
      rev: "Somewhere in your life the dose is too high: overwork, overspending, moods swinging up and down, or wanting results immediately. When your rhythm is off, people and tasks alike tend to collide. You needn't fix everything at once; just find where the tilt is greatest and correct that.",
    },
    love: {
      up: 'You find a shared rhythm by listening and yielding to each other naturally. Love is calm and deepens with time, and your differences become complements rather than causes of friction.',
      rev: 'The feeling between you runs hot and cold, eager one day and distant the next. Speak more slowly, listen more, and look for the middle instead of pulling the other person to your side.',
    },
    career: {
      up: 'Steady pacing works better than sprints. You cooperate well, combine several skills, and keep income and spending in moderation, so money matters gradually settle.',
      rev: "An overloaded schedule, friction in the team or erratic spending show you've lost your rhythm. Reorder your priorities, take on less, and give things more time to ripen.",
    },
    advice: {
      up: 'Go slowly but steadily, adding and taking away a little at a time until it feels right.',
      rev: "Find the thing you're overdoing and try cutting it by half to see what happens.",
    },
  },

  // The Devil
  'major-15': {
    essence: 'The chain is looser than you think, and you hold the key',
    keywords: {
      up: ['attachment', 'temptation', 'dependence', 'shadow side'],
      rev: ['breaking free', 'waking up', 'reclaiming control', 'facing the shadow'],
    },
    general: {
      up: "Something has a tighter hold on you than you'd like to admit: a habit, a fear, a relationship or a craving for material things. It feels good in the moment and takes your freedom over time. What you need to see is that this chain has no lock; you are wearing it yourself, and you can take it off.",
      rev: 'What once bound you has come into view, and seeing it clearly already weakens it. Getting free may not be comfortable, since it means facing the corners you usually hide. But each time you say no to the old habit, you take back another piece of authority over your own life.',
    },
    love: {
      up: "The pull between you is strong, but it tends to come with jealousy, possessiveness or a feeling that you can't leave even though it isn't good for you. Tell passion from dependence, and be honest about what keeps you there.",
      rev: "You're freeing yourself from a suffocating kind of attachment, or the two of you are dropping habits that hurt each other. Hold the new boundary even when your heart wavers.",
    },
    career: {
      up: 'Work may be holding you by the paycheck alone, or you are chasing money and achievement to the point of losing yourself. Look again at the spending habits and obligations that are taking away your freedom.',
      rev: "Little by little you're leaving a toxic environment, a draining way of working or the habit of spending to fill a void. Every small step toward independence counts; don't rush it.",
    },
    advice: {
      up: 'Name the thing that binds you, because only what you can name can you unfasten.',
      rev: "Keep walking out, and don't look back just because the old place feels familiar.",
    },
  },

  // The Tower
  'major-16': {
    essence: 'What stands on false ground falls, so truth has room to stand',
    keywords: {
      up: ['upheaval', 'revelation', 'collapse', 'liberation'],
      rev: ['delaying', 'inner upheaval', 'fear of collapse', 'getting back up'],
    },
    general: {
      up: 'An unexpected event shakes what you assumed was solid. It could be a truth coming out, a plan falling through or a belief that can no longer hold. The shock is real, but what came down was built on shaky ground; once the dust settles you see what is true and are free to rebuild.',
      rev: "The cracks are showing, yet you keep propping things up, hoping they'll sort themselves out. Or the quake is happening inside, quietly, as an old belief gives way on its own. The longer you postpone, the more pressure builds; taking it apart brick by brick is still gentler than waiting for it to fall.",
    },
    love: {
      up: "A truth breaks open or a major argument rocks the relationship. Painful as it is, it exposes what has long been covered up, and from there you both know what's worth rebuilding and what to leave behind.",
      rev: "To keep the surface calm you're both ignoring a problem, but the tension smolders on. Speaking up now, while you're composed, is kinder than letting it burst out when no one is ready.",
    },
    career: {
      up: "A sudden change at work, a halted project or a financial plan that doesn't go as calculated forces you to re-examine everything. Stay calm, take care of essentials first, then rebuild on firmer ground.",
      rev: 'The warning signs are in plain view, yet you hesitate to act. Go over the weak points in your work and your budget and prepare a fallback, rather than waiting until change is forced on you.',
    },
    advice: {
      up: "Let what isn't true fall, and trust that you can rebuild from what is still standing.",
      rev: 'Repair with your own hands what you know is wobbling, before life does it for you.',
    },
  },

  // The Star
  'major-17': {
    essence: 'After the storm the sky clears, and you believe again',
    keywords: {
      up: ['hope', 'healing', 'faith', 'inspiration'],
      rev: ['discouragement', 'lost faith', 'doubt', 'dimmed light'],
    },
    general: {
      up: "After a stretch of turmoil you can breathe again. Faith returns without fanfare, simply as a calm sense that things will be all right and you're heading the right way. This is a time to let wounds mend, to dream again the dreams you set aside, and to be honestly yourself.",
      rev: "Believing in good things is hard right now, as if your guiding light had gone behind cloud. Fatigue or disappointment makes you doubt even dreams that were once vivid. That light hasn't gone out; tend to yourself in small ways, and faith will gradually return.",
    },
    love: {
      up: 'Your heart opens again after hurt, softly and unguarded. The relationship is sincere and peaceful now, and you can talk about the future with real trust.',
      rev: "Old disappointments make it hard to believe you'll be loved well. Don't close the door yet; give yourself more time to mend, and ease your expectations of a perfect love.",
    },
    career: {
      up: 'Inspiration returns, and you see more clearly what you want to contribute. Creative work, work for the community and long-range plans are all supported, and money worries slowly ease too.',
      rev: "Effort that hasn't paid off yet leaves you disheartened and doubting your chosen path. Don't quit while exhausted; break the goal into small steps and find your original reason again.",
    },
    advice: {
      up: 'Allow yourself to hope again, and do one small thing today for that dream.',
      rev: 'Remember a time you made it through, and let that memory tell you this time is no different.',
    },
  },

  // The Moon
  'major-18': {
    essence: "Cross the mist by intuition; you needn't see it all",
    keywords: {
      up: ['uncertainty', 'intuition', 'hidden fears', 'dreams'],
      rev: ['lifting fog', 'clarity', 'releasing fear', 'self-deception'],
    },
    general: {
      up: "Nothing is clear right now, and what you see may not be the whole truth. Worry, old memories and imagination easily paint shadows bigger than reality. Don't jump to conclusions; move slowly and pay attention to dreams and hunches, because where reason can't yet reach, intuition leads the way.",
      rev: "The mist is beginning to lift. What bewildered you is taking a definite shape, and fear shrinks once it's looked at directly. If you're still confused, check whether you're deceiving yourself or brushing aside real feelings; clarity comes when you stop avoiding what you already sense.",
    },
    love: {
      up: 'Feelings run deep but are hard to read, breeding misunderstanding and guesswork. You may be in love with an imagined picture more than the real person; ask instead of assuming, and give things time to come into focus.',
      rev: "Misunderstandings start to untangle and what was vague grows clear. You see the other person and your own insecurity more plainly, which makes deciding easier even if the truth isn't quite what you hoped.",
    },
    career: {
      up: "The situation at work lacks transparency, information is incomplete, or you don't yet know what you really want. Big decisions about work or money are better left until you can see more clearly.",
      rev: 'What was hidden at work gradually surfaces, helping you understand where you stand. Vague anxiety about career or money eases when you look at the actual numbers rather than at what you imagine.',
    },
    advice: {
      up: 'Take small steps through the dark, and trust your intuition over your fear.',
      rev: 'Look straight at what frightens you, because it is far smaller than its shadow.',
    },
  },

  // The Sun
  'major-19': {
    essence: 'Simple, radiant joy that asks for no reason',
    keywords: {
      up: ['joy', 'success', 'vitality', 'radiance'],
      rev: ['muted joy', 'delays', 'overoptimism', 'hiding your light'],
    },
    general: {
      up: 'This is one of the brightest stretches there is: everything is clear and warm, and you feel as full of life as a child let out to play. Success comes naturally when you are simply yourself, hiding nothing and forcing nothing. Enjoy it, and let that joy spill over to the people around you.',
      rev: "The light is still there, only briefly behind cloud: joy is arriving later than hoped, or you struggle to let yourself feel it fully because of worry and comparison. Sometimes it's the reverse, so much optimism that details get missed. Good things are still coming; meet them with realistic eyes.",
    },
    love: {
      up: "You're at ease being yourselves together, and the feeling is warm and full of laughter. The relationship may enter a happy, public phase that everyone celebrates.",
      rev: "You two are fine but short on spark, or rosy expectations leave you deflated by ordinary days. Rediscover small pleasures together instead of waiting for a perfect moment.",
    },
    career: {
      up: 'Your efforts are seen and acknowledged. Projects run smoothly, energy is plentiful and your chance to shine is obvious; your finances look sunnier as a result.',
      rev: "Results still come, but slowly or less brilliantly than you pictured. Avoid overpromising or overly rosy projections; credit the progress you've made and bring expectations closer to reality.",
    },
    advice: {
      up: 'Step into the light and let people see you exactly as you are.',
      rev: 'Try asking what is blocking your joy, and then move it to one side.',
    },
  },

  // Judgement
  'major-20': {
    essence: 'A call is sounding, and you are ready to answer it',
    keywords: {
      up: ['awakening', 'calling', 'forgiveness', 'fresh start'],
      rev: ['self-judgement', 'self-doubt', 'ignoring the call', 'old regrets'],
    },
    general: {
      up: "You stand before an awakening. Looking back over the road behind you, you understand why you are who you are today, and you clearly hear an invitation to live more truthfully. It's time to forgive the past, yourself included, and answer that call with a wholehearted decision.",
      rev: "The call is still sounding, but you're turning it down low because you fear having to change or think you aren't worthy. Harsh self-judgement keeps you caught on old mistakes while the lesson stays only half learned. Looking at your past with kinder eyes will let you move forward with a lighter heart.",
    },
    love: {
      up: "Once you've both looked back honestly and forgiven each other, the relationship has a chance at renewal. Or you see plainly what you need in love and are ready to choose accordingly.",
      rev: "Old mistakes keep being brought up as reproaches, or you torment yourself so much that you daren't open up again. Without forgiveness there's no starting over; begin by ceasing to condemn.",
    },
    career: {
      up: 'More meaningful work is calling you, or you receive a well-earned appraisal after a long effort. Review the journey, take the lessons about money as well, and step boldly into a new role.',
      rev: 'You know something else would suit you, yet you keep hesitating for fear of being wrong or laughed at. Self-doubt is making you repeat old mistakes in your work and your spending.',
    },
    advice: {
      up: "It's time to answer the call you've been hearing for so long, because you are ready enough.",
      rev: "Forgive yourself for what's past, because the you of today is not who you were then.",
    },
  },

  // The World
  'major-21': {
    essence: 'The circle closes, and you stand whole at its center',
    keywords: {
      up: ['completion', 'wholeness', 'achievement', 'new horizons'],
      rev: ['unfinished business', 'lack of closure', 'shortcuts', 'delayed finish'],
    },
    general: {
      up: "A long journey is reaching its destination, and you deserve to stop and take in all you've come through. The pieces fit together; you feel complete, at home, and in step with life. Celebrate fully, because as this circle closes a wider horizon opens.",
      rev: "Nearly the whole distance is behind you, but one stretch is unfinished and one matter not yet closed. Perhaps you're faltering just before the finish line, or tempted to cut a corner to get there sooner. That nagging sense of something missing will follow you until the loose end is properly tied.",
    },
    love: {
      up: "With this person you feel whole, as though you had come home. The relationship reaches a memorable milestone, or you're complete enough in yourself to love without a sense of lack.",
      rev: "Something unresolved from the past is keeping you from moving on, or the relationship has paused halfway though you both know one more step is needed. Say what's been left open so you can go the distance together.",
    },
    career: {
      up: 'A major project is completed, a long-term goal achieved, your work widely recognized. Opportunities open further afield, even abroad, and your financial footing is solid.',
      rev: "The work is almost done but a few loose ends remain, or the result falls short because the last stage was rushed. Finish it patiently and properly; don't jump to something new with the old still half done.",
    },
    advice: {
      up: "Pause to celebrate how far you've come before you think about the next leg.",
      rev: 'Go back and finish what is left undone, because the goal is only a short stretch away.',
    },
  },
};

export default text;
