/**
 * Suit of Wands — Fire: will, passion, creativity, ambition, adventure.
 * English reading copy for all 14 cards, in the Rider–Waite–Smith tradition, spoken to the reader as "you".
 * Reversed is never simply "the opposite": it is the same energy blocked, delayed, turned inward,
 * overdone, or in the middle of being released.
 */
import type { CardId, CardText } from '@/core/types';

const text: Record<CardId, CardText> = {
  // Ace of Wands
  'wands-01': {
    essence: 'The first spark, waiting for you to follow it',
    keywords: {
      up: ['inspiration', 'new beginning', 'fresh energy', 'potential'],
      rev: ['hesitation', 'low motivation', 'creative block', 'delayed start'],
    },
    general: {
      up: 'A fresh surge of energy is finding its way to you: an idea, an urge, an invitation that makes your pulse quicken. Nothing has taken shape yet, but the desire is real and it is yours alone. What you do in the next few days decides whether this spark catches fire.',
      rev: "The spark is still there, but it keeps flickering without catching. You may feel restless with nowhere to aim it, or keep holding out for the perfect moment to begin. The energy hasn't left you; it simply needs a clearer outlet and a smaller first step.",
    },
    love: {
      up: 'Attraction arrives fast and strong, or the relationship you have gets a breath of fresh desire. Be forward and a little playful; right now love favours the bold.',
      rev: "Feelings sit at lukewarm, or the timing keeps slipping out of step. Before you chase any harder, ask yourself whether the passion has truly gone out or simply hasn't had room to burn.",
    },
    career: {
      up: 'A good opening is appearing: a new project, a new role, a business idea worth testing. Start while your enthusiasm is hot, and keep the spending close to the plan.',
      rev: 'A project stalls on the starting line, or the work in front of you no longer excites you. Remember why you wanted this, then shrink the plan to something you can begin this week.',
    },
    advice: {
      up: 'Take one concrete step for that idea today, before doubt has time to talk you out of it.',
      rev: "Don't wait until you feel ready; give the idea ten honest minutes and let momentum find you there.",
    },
  },

  // Two of Wands
  'wands-02': {
    essence: 'The world is wider than where you stand',
    keywords: {
      up: ['planning', 'thinking long-term', 'decision', 'discovery'],
      rev: ['fear of change', 'comfort zone', 'poor planning', 'indecision'],
    },
    general: {
      up: 'You already hold something solid, and the question now is where to take it. This is a moment to step back and see the whole map, weighing the familiar against a wider horizon that keeps calling. The choice is yours, and you are strong enough to make it.',
      rev: "The wish to go further is still alive, yet fear of the unknown keeps you parked where you are. Or the plan is too thin, so every step feels shaky. Today's safety is quietly turning into a limit, and simply facing that fact is where things begin to shift.",
    },
    love: {
      up: "The two of you are facing a conversation about the future: a next step, a shared home, a new direction. If you're single, you are weighing someone familiar against a possibility further afield.",
      rev: 'The relationship treads water because one of you is afraid to say what you really hope for. Keeping things as they are for the sake of calm is also a choice; just make it with open eyes.',
    },
    career: {
      up: "It's time to chart the long road: a wider market, a new skill, an offer somewhere else. You hold more advantages than you think, so plan from a position of strength rather than worry.",
      rev: "You linger in a job you've outgrown because it is known and safe, or you leap at change without thinking it through. Putting the options on paper with real numbers will show the fear is smaller than you thought.",
    },
    advice: {
      up: 'Sketch out your next three years, then choose the road that makes you grow, not merely the easy one.',
      rev: "Name exactly what you're afraid of, then try one small step outside the familiar this very week.",
    },
  },

  // Three of Wands
  'wands-03': {
    essence: 'What you started is reaching further than you think',
    keywords: {
      up: ['expansion', 'foresight', 'progress', 'distant opportunity'],
      rev: ['delays', 'letdown', 'narrow outlook', 'unfinished plans'],
    },
    general: {
      up: 'Your earlier efforts are starting to answer back, and your view now reaches much further than it did. Things are under way; your part is to watch patiently and be ready for results already heading home. Think a little bigger, because you have the momentum to expand.',
      rev: "What you've been waiting for arrives late, or thinner than hoped, and you feel like pulling back. Perhaps the plan didn't allow for obstacles, or you've been keeping your own horizon small. Slow doesn't mean ruined; this is the moment to review the route.",
    },
    love: {
      up: "Feelings are growing and the two of you are starting to look in the same direction, even across a distance. If you're single, widen your circle of friends; the person who suits you may be outside your usual places.",
      rev: "Long waits breed doubt: distance, mismatched schedules, a promise not yet kept. Rather than guessing at each other's thoughts, ask plainly whether you both still want the same future.",
    },
    career: {
      up: "Work is expanding: new clients, partners far away, chances beyond your usual territory. The effort you've put in all this while is beginning to pay off, and it's a good time to plan the next move.",
      rev: "Timelines slip, partners are slow to reply, or an ambitious plan hasn't got far. Don't drop it yet; find the link that's stuck and adjust your expectations on time and cost.",
    },
    advice: {
      up: 'Hold your course, prepare for the next stage, and let yourself dream bigger than you did yesterday.',
      rev: 'Treat this delay as information rather than failure, and redraw your route to fit reality.',
    },
  },

  // Four of Wands
  'wands-04': {
    essence: "Pause, light the lamps, honour what you've built",
    keywords: {
      up: ['celebration', 'togetherness', 'stability', 'milestone'],
      rev: ['friction at home', 'unsteadiness', 'joy postponed', 'disconnection'],
    },
    general: {
      up: "After a stretch of real effort you've reached steady ground worth celebrating. The air around you is warm: family, friends and everyone who pitched in have reason to be glad. This joy isn't the final destination, but it makes a fine foundation for whatever gets built next.",
      rev: 'Somewhere that should feel settled is a little stirred up: tension at home, a happy occasion postponed, or a sense of being out of place among familiar faces. You may simply be mid-transition and not yet steady. The joy is still there; it just needs tending again.',
    },
    love: {
      up: "This is a warm, steady phase for the two of you, solid enough for talk of lasting commitment or meeting each other's families. If you're single, a cheerful gathering may bring the right person within reach.",
      rev: "You care for each other but don't yet feel truly under one roof, perhaps because of differing expectations or family who aren't on board. Talk about what makes each of you feel secure before discussing the big plans.",
    },
    career: {
      up: "You've just reached a milestone: a project lands, a contract is signed, a team comes out closer after the road it shared. Acknowledge everyone's effort, because team spirit is a precious asset right now.",
      rev: "The workplace feels unstable or thankless, so the results are there but the joy is incomplete. If you're changing jobs or things are being reshuffled, give yourself time to find your footing again.",
    },
    advice: {
      up: 'Pause long enough to celebrate properly, and thank the people who walked here with you.',
      rev: 'Tend your own foundations first, starting with an honest conversation with whoever shares your roof.',
    },
  },

  // Five of Wands
  'wands-05': {
    essence: 'Friction, too, is a way of growing',
    keywords: {
      up: ['competition', 'disagreement', 'friction', 'testing yourself'],
      rev: ['avoiding conflict', 'hidden tension', 'cooling off', 'common ground'],
    },
    general: {
      up: "Many voices and many egos want to be heard at once, and the air turns loud and tense. Most of it is a clash of opinions or everyday rivalry rather than real hostility. Keep your cool and you'll find this very friction is sharpening you.",
      rev: "The quarrel is dying down, or you're tired enough to simply stay out of it. Sometimes the real battle is on the inside: opposing wants tugging at each other within you. Letting things pass in silence isn't quite peace; what's needed is genuine common ground.",
    },
    love: {
      up: "Petty arguments over who's right are cropping up, or you're competing with others for someone's attention. A little heat can keep love lively, as long as nobody is out to win at any cost.",
      rev: "After raised voices you're both ready to make up, or else you are swallowing everything to avoid another fight. What goes unsaid won't vanish by itself, so pick a gentle moment and say it.",
    },
    career: {
      up: 'Work feels like an arena: opposing views, rival colleagues, or several people after the same position. Let your ability speak instead of your ego, and turn the argument into better ideas.',
      rev: "Tension in the team is settling and people are more willing to sit down together. If you've long been dodging a contest or a frank piece of feedback, it may be time to step in calmly.",
    },
    advice: {
      up: 'Pick the battles worth having, keep your words respectful, and remember your aim is progress, not winning.',
      rev: "Peace bought with silence doesn't last; say what you need once, clearly, and look for the way out together.",
    },
  },

  // Six of Wands
  'wands-06': {
    essence: 'The moment your effort is seen and applauded',
    keywords: {
      up: ['victory', 'recognition', 'pride', 'taking the lead'],
      rev: ['going unnoticed', 'self-doubt', 'arrogance', 'private win'],
    },
    general: {
      up: 'The work you put in has been seen, and the praise coming your way is well earned. This is a moment of being out in front, trusted, with supporters at your back. Let yourself be fully proud, because that is what feeds your confidence for the next stretch.',
      rev: "You've done well and few have noticed, or success came without feeling the way you imagined. You may be leaning too hard on praise, or letting a little glory put distance between you and others. Your worth needs no crowd to confirm it, but don't let ego cloud your sight either.",
    },
    love: {
      up: "You're glowing and it is very attractive; this is a relationship you're proud to show the whole world. Let the other person share the joy of winning rather than standing on the podium alone.",
      rev: "Deep down you long to be appreciated more, or one ego is taking up too much room. Love isn't a contest; voice your need to be valued instead of silently keeping score.",
    },
    career: {
      up: "Your results are being acknowledged: praise from above, a promotion, clients arriving on the strength of your reputation. It's the time to present what you can do with confidence and accept the reward it deserves.",
      rev: 'Your work is undervalued, someone else takes the credit, or a result falls short and makes you falter. Record and present your contribution yourself instead of waiting for someone to notice.',
    },
    advice: {
      up: 'Accept the praise graciously, and use the standing you now have to lift those who travel with you.',
      rev: 'Give yourself the credit first, then calmly let others know what you have contributed.',
    },
  },

  // Seven of Wands
  'wands-07': {
    essence: 'Holding the ground you believe in',
    keywords: {
      up: ['standing firm', 'self-defence', 'conviction', 'being challenged'],
      rev: ['worn down', 'giving up', 'defensiveness', 'yielding'],
    },
    general: {
      up: 'The position you hold is one others want to test, contradict or take. Pressure comes from several sides, yet you have the advantage of being a step ahead and knowing what you stand for. This is not the time to back down; your steadiness is the answer.',
      rev: "Constant defending has worn you out, and the thought of letting go is creeping in. You may feel attacked from every side, or find yourself guarding against people who aren't against you at all. Sort what is truly worth keeping from what you keep only out of pride.",
    },
    love: {
      up: 'Outside pressure is testing your relationship: gossip, disapproval, or a third person edging in. If this bond is worth it, speak up for it rather than enduring in silence.',
      rev: "You're tired of always having to explain, guard and prove how you feel. Lowering your guard a little and letting the other person see your softer side may be what brings you closer.",
    },
    career: {
      up: "Your standing, your idea or your share of the market is being contested, and you need to show why you deserve it. Prepare a solid case and hold to the value you've placed on your work.",
      rev: "Too many fronts at once are draining you, or you're giving ground just to be left in peace. Decide which fight deserves seeing through; the rest can be negotiated or shared with someone who can help.",
    },
    advice: {
      up: "State your boundary plainly and stay on it; you needn't raise your voice, only refuse to step back.",
      rev: 'Set down some of your armour and ask yourself what you truly cannot give up.',
    },
  },

  // Eight of Wands
  'wands-08': {
    essence: 'Everything suddenly moves, fast and straight ahead',
    keywords: {
      up: ['speed', 'news', 'movement', 'momentum'],
      rev: ['hold-ups', 'haste', 'out of sync', 'slow news'],
    },
    general: {
      up: 'The waiting is over and everything picks up speed: messages pour in, answers come quickly, plans get the green light. The current is with you, and your job is to ride it rather than rein it in. Be tidy and decisive, because opportunities move fast right now.',
      rev: "Timing has gone awry: maddeningly slow one moment, too fast to keep up with the next. News arrives late, words are misread, plans change at the last minute. Don't force the speed; check each detail again and let the rhythm settle before you decide.",
    },
    love: {
      up: 'Romance is moving quickly: a stream of messages, an unplanned trip, a confession sooner than you expected. Enjoy being swept along, as long as you both keep saying plainly how you feel.',
      rev: 'Replies come slowly, dates get postponed, or feelings rush in so fast that one of you feels swamped. Before reading meaning into it, ask; quite possibly you are simply out of step.',
    },
    career: {
      up: "Work arrives quickly and flows well: prompt replies, an approved project, perhaps a business trip. Deal with what's within reach straight away and keep the lines open so you don't miss a beat.",
      rev: "Paperwork sits in a queue, emails go unanswered, or you're pressed to decide without enough information. Go over the documents and figures, ask once more to be sure, and only then press send.",
    },
    advice: {
      up: 'Act while the door is open; right now your decisiveness is worth more than perfection.',
      rev: 'Slow down by a beat and double-check before you move on, because rushing now tends to mean redoing.',
    },
  },

  // Nine of Wands
  'wands-09': {
    essence: 'Weary but unbroken, and nearly there',
    keywords: {
      up: ['resilience', 'persistence', 'boundaries', 'vigilance'],
      rev: ['exhaustion', 'mistrust', 'wanting to quit', 'closing off'],
    },
    general: {
      up: "For all the knocks, you are still standing, tired in body and a little wary at heart. The finish is closer than you think; one more stretch asks you to gather your strength. What you've been through hasn't weakened you; it has taught you how to protect yourself and how much you can endure.",
      rev: "Your stamina is running low, and pushing harder only wears you thinner. You may have built your walls too high, mistrusting even the hands that want to help, or be about to quit just short of the line. Resting and accepting support now isn't losing; it is how you keep going.",
    },
    love: {
      up: "Old scratches make you cautious, yet you haven't stopped believing in love. The relationship has come through many tests and asks for patience once more; keep your boundaries, but leave a door open.",
      rev: "Your guard is so tight that the other person can't find a way in, or you're both worn out from trying. Be honest about whether you are protecting your heart or locking it away.",
    },
    career: {
      up: "A long project is in its final stretch and you're feeling it, but the experience you've built up is enough to carry you home. Stay disciplined a little longer, and keep some strength in reserve for last-minute surprises.",
      rev: "Working on empty makes you quick to mistrust colleagues, or tempted to let go when you're almost done. Ask for more time, share out the load, and don't carry it all alone just because asking feels hard.",
    },
    advice: {
      up: 'Gather your strength for this last stretch; you have come too far to stop here.',
      rev: 'Let yourself rest and let someone lend a hand before you decide whether to carry on.',
    },
  },

  // Ten of Wands
  'wands-10': {
    essence: 'Arms too full to hold any joy',
    keywords: {
      up: ['burden', 'overload', 'responsibility', 'carrying it all'],
      rev: ['letting go', 'sharing the load', 'burnout', 'overcommitting'],
    },
    general: {
      up: "On your shoulders right now is more than one person should carry: the work, the expectations, even the parts that were never yours. Success and duty have grown heavy enough to hide the reason you began. The end isn't far, but you don't have to haul all of it alone.",
      rev: "Little by little it dawns on you that you can't, and needn't, hold everything. Perhaps you're learning to put things down, to ask for help, to say no; perhaps you are still clinging on until your arms give out. Setting part of it down doesn't make you less; it lets you go further.",
    },
    love: {
      up: 'One person is carrying most of the relationship, or the pressure of making a living has turned the two of you into teammates running errands. Share out the responsibilities again and keep a little lightness just for each other.',
      rev: "Things held in for a long time are finally pouring out, or you're realising you cannot keep this relationship standing by yourself. Being honest about what is too much for you is the first step toward carrying it together.",
    },
    career: {
      up: 'The workload is beyond you, deadlines overlap, and still you take on more because no is hard to say. Money matters may be weighing too; reorder your priorities and hand over whatever someone else can do.',
      rev: "You're starting to delegate, to turn things down, or to leave a role that has drained you. If you are still overcommitting, now is the time to sort what genuinely needs you from what should be passed on.",
    },
    advice: {
      up: "Write down everything you're carrying, then pick at least one thing to hand over or put down today.",
      rev: 'Release what is no longer yours without guilt, because only empty hands can receive something new.',
    },
  },

  // Page of Wands
  'wands-11': {
    essence: 'A curious heart, ready to try anything new',
    keywords: {
      up: ['curiosity', 'enthusiasm', 'eager to learn', 'good news'],
      rev: ['easily bored', 'no direction', 'slow to start', 'rash moves'],
    },
    general: {
      up: 'A very young kind of eagerness is in the air: perhaps someone arriving with good news, perhaps the explorer in you just waking up. The idea is still green, but the enthusiasm is overflowing. Give yourself the right to be a beginner, to try first and get good later.',
      rev: "Excitement arrives fast and leaves just as fast, with a trail of things begun and dropped. This may be a person who talks more than they do, or a time when you have the idea but keep circling without daring to step in. What's missing isn't talent; it is a direction and a little patience.",
    },
    love: {
      up: "Light-hearted meetings, flirtatious messages and the flutter of a first crush are finding their way to you. If you're in a relationship, try something together you've never done and let it feel new again.",
      rev: "Plenty of crushes but nobody ready to be serious, or someone keen at first who is slowly cooling. Don't hand over your whole heart just yet; look for consistency in actions, not only in words.",
    },
    career: {
      up: "An invitation, a course or a trial project is rekindling your interest in your work. Take it up in a learner's spirit; the experience you gain now is worth more than the immediate pay.",
      rev: 'Ideas are plentiful but the plan is hazy, or you lose heart once the work stops feeling new. Choose a single idea, give it a firm deadline, and stay with it until the first result appears.',
    },
    advice: {
      up: 'Say yes to whatever is making you curious, and allow yourself to be clumsy in the first steps.',
      rev: "Pick the one flame you'll feed all the way, rather than lighting ten and walking off.",
    },
  },

  // Knight of Wands
  'wands-12': {
    essence: 'Charging ahead, heart ablaze, waiting for no one',
    keywords: {
      up: ['action', 'passion', 'adventure', 'boldness'],
      rev: ['recklessness', 'hot temper', 'impatience', 'left unfinished'],
    },
    general: {
      up: 'Here is the energy of someone who decides and goes at once: spirited, magnetic, unafraid of risk. It may be a person sweeping into your life like a hot wind, or a drive rising inside you. Use this surge for what you truly want, but remember to watch the road while you gallop.',
      rev: "The fire is burning out of hand: rushed decisions, heated words, diving into everything and dropping it halfway. Or you're frustrated at being held back, and the pent-up energy comes out as irritability. Cool down for a beat; passion needs a direction before it becomes strength.",
    },
    love: {
      up: 'Fast love, fierce love: a romance that sweeps you along with grand gestures and spur-of-the-moment trips. Live the intensity to the full, and let time show how long this fire can last.',
      rev: 'Someone rushes in and vanishes just as quickly, or flashes of temper are hurting you both. Intensity is no substitute for steady presence; notice who actually stays once the flames die down.',
    },
    career: {
      up: 'You have the drive to break through: a daring project, a change of job, work far from home, a venture of your own. Move quickly, but bring a plan clear enough to keep enthusiasm from turning into recklessness.',
      rev: "Constant job-hopping, abandoned projects or spending on a whim are leaving you out of breath. Before throwing yourself at something new, finish one thing that's still open and sleep on every big decision.",
    },
    advice: {
      up: 'Follow your passion and go after what you want, so long as you keep a clear destination in mind.',
      rev: 'Count to ten before you react, and pour your energy into finishing one thing before you start another.',
    },
  },

  // Queen of Wands
  'wands-13': {
    essence: 'Confident, warm, and radiant in your own way',
    keywords: {
      up: ['confidence', 'warmth', 'magnetism', 'independence'],
      rev: ['insecurity', 'jealousy', 'controlling', 'withdrawal'],
    },
    general: {
      up: 'This is fire that has learned to burn evenly: confident without showing off, warm yet decisive. It may be a radiant, vital person who inspires you, or the very person you are able to become right now. When you trust yourself, others naturally want to come closer.',
      rev: 'Confidence is wobbling for now, and the fire turns inward as self-blame, comparison or envy. You might be straining to look strong while tired inside, or dealing with someone overbearing and hard to please. Be gentle with yourself first; real magnetism returns when you no longer have to prove anything.',
    },
    love: {
      up: "You are most attractive when you're simply yourself: free, playful and clear about what you want. In love, this is a warm bond between two independent people who cheer for each other's light.",
      rev: "Insecurity makes you quick to feel jealous, to compare yourself with others, or to control things in order to feel safe. Instead of checking up on the other person, say what you're afraid of and tend your own joy again.",
    },
    career: {
      up: 'Your credibility and your fire are enough to lead, connect people and turn ideas into reality. Step up to a bigger role with confidence; the way you energise a team is your real strength.',
      rev: "Juggling too many roles has run you dry, or you hold back for fear of being judged. Notice, too, whether you've been hard on the people you work with; recover your strength before you reclaim the stage.",
    },
    advice: {
      up: "Walk into the room with all your warmth and confidence; you need no one's permission to shine.",
      rev: "Stop comparing yourself with others, and do one small thing today that reminds you what you're good at.",
    },
  },

  // King of Wands
  'wands-14': {
    essence: 'Seeing far, deciding boldly, bringing others along',
    keywords: {
      up: ['leadership', 'vision', 'decisiveness', 'inspiring others'],
      rev: ['autocratic', 'overbearing', 'harsh expectations', 'impulsive'],
    },
    general: {
      up: 'Big vision joined to the nerve to make it real: that is the mark of someone who leads. You may be meeting a person who is commanding, generous and willing to take responsibility, or you are the one being asked to take the helm. People follow not because you give orders, but because you clearly know where you are going.',
      rev: 'Authority and drive are tipping into excess: imposing, short-tempered, insisting that everything go one way. You may be under pressure from someone like this, or setting expectations so high that everyone lets you down. Real leadership begins with listening and with mastering your own temper.',
    },
    love: {
      up: 'Love here is mature, ardent and protective, with words matched by deeds. Whether you meet such a person or become one yourself, this relationship calls for initiative and generosity.',
      rev: "One of you wants to decide everything, flares up easily, or brushes the other's voice aside. Love needs two equals; look honestly at who is dominating and who has had to go quiet.",
    },
    career: {
      up: 'Now is the moment to step forward and lead: launch the project, build the team, or run a venture of your own. Your vision is persuasive; hand authority to capable people and keep your eyes on the big picture.',
      rev: 'An autocratic boss, unrealistic targets, or your own habit of hoarding control and deciding in a hurry: something is off in how things are being led. A fine idea still needs people to carry it out and numbers that have been checked.',
    },
    advice: {
      up: 'Tell people where you intend to go, take responsibility for it, and invite them to walk with you.',
      rev: 'Listen before you decide; your real strength lies in knowing how to rein in your own fire.',
    },
  },
};

export default text;
