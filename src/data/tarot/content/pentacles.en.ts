/**
 * Suit of Pentacles — Earth: body, work, money, home, craft, long-term security.
 * English reading copy for all 14 cards, in the Rider–Waite–Smith tradition, spoken to the reader as "you".
 * Reversed is never simply "the opposite": it is the same energy blocked, delayed, turned inward,
 * overdone, or in the middle of being released. Money is spoken of in general terms, never as financial advice.
 */
import type { CardId, CardText } from '@/core/types';

const text: Record<CardId, CardText> = {
  // Ace of Pentacles
  'pentacles-01': {
    essence: 'A good seed has just been placed in your hand',
    keywords: {
      up: ['real opportunity', 'solid start', 'seed', 'prosperity'],
      rev: ['missed chance', 'unprepared', 'shaky footing', 'slow to sprout'],
    },
    general: {
      up: 'A very practical opening is coming your way: a job, a source of income, a healthy habit, a place to put down roots. It is still as small as a seed, but the soil is good and the timing is kind. What it asks of you is steady tending, not a miracle.',
      rev: "The opening is there, but it hasn't managed to take root: perhaps you weren't ready, the plan lacks a base, or worry about the future keeps you from planting at all. Sometimes a promise that sounds tempting just isn't solid enough yet. The seed hasn't gone anywhere; it only needs you to check the soil before you sow.",
    },
    love: {
      up: 'A relationship with real foundations is beginning, or the one you have is moving into a steadier, more practical phase. Right now love shows itself in what is done far more than in what is said.',
      rev: 'There is potential here but no ground for it to grow in yet, perhaps because someone is too busy or unwilling to invest the time. Ask whether you are waiting for total certainty before you let yourself open up.',
    },
    career: {
      up: 'A job offer, a contract or a new stream of income is opening up, and its footing looks sound. Meet it seriously: learn the details, begin tidily, and build it up a little at a time.',
      rev: "An opportunity slips past while you hesitate, or a plan isn't grounded enough to launch. Before you go further, look again at the plan and at your spending habits, then start over with one small, sure thing.",
    },
    advice: {
      up: 'Accept this opening and do one concrete thing today that gives it somewhere to take root in your life.',
      rev: "Don't rush to plant in unready ground; spend this week preparing properly, and then begin.",
    },
  },

  // Two of Pentacles
  'pentacles-02': {
    essence: 'Keeping time with everything that needs you at once',
    keywords: {
      up: ['balance', 'adaptability', 'juggling', 'priorities'],
      rev: ['overload', 'disorganised', 'out of rhythm', 'overcommitted'],
    },
    general: {
      up: 'You have a lot in the air at once: work, family, bills to cover, and some time that is only yours. It is holding together because you are flexible enough to move with each rise and dip. The secret for now is a light touch and a sense of fun, not a tighter grip.',
      rev: "The juggling has sped up past what you can manage, and things are starting to drop: a forgotten appointment, a cost that got away from you, another hour cut from your sleep. You haven't become less capable; you are simply carrying more than one person can hold. Setting one thing down is how you find the rhythm again, not a defeat.",
    },
    love: {
      up: 'The two of you are learning to make room for each other between work schedules and a hundred small duties. A little flexibility and a sense of humour will keep love light even when every day is full.',
      rev: 'Love keeps getting ranked below too many other things, and the other person is starting to feel like an item on a list. Be honest about how much time you really have, then reorder the priorities together.',
    },
    career: {
      up: 'Several tasks, several roles, or income and expenses that rise and fall are asking you to be nimble. You can do it, as long as you watch what comes in and goes out and keep yourself a little breathing room.',
      rev: 'Schedules overlap and the money side is getting tangled because you took on too much at once. Write it all down, choose what matters most, and have the nerve to postpone or decline the rest.',
    },
    advice: {
      up: 'Stay as supple as water; give your whole attention to whatever is in your hand, one thing at a time.',
      rev: "Put down one thing today that you don't truly need, so your hands can keep a firm hold on the rest.",
    },
  },

  // Three of Pentacles
  'pentacles-03': {
    essence: 'Big work takes shape when many hands join in',
    keywords: {
      up: ['collaboration', 'craftsmanship', 'learning', 'recognition'],
      rev: ['out of sync', 'sloppy work', 'poor teamwork', 'ego'],
    },
    general: {
      up: 'Your skill is being noticed, and the work goes further when you do it alongside others. Each person brings a piece of know-how, and the result is far sturdier than anything one of you could make alone. This is a good moment to learn from people who are better at it and to let others comment on what you do.',
      rev: "Everyone is pulling in a different direction, or the work is being finished without being done well. You may feel your effort goes unseen, or find it hard to hear feedback yourself. The quality returns once everyone agrees on what it is you're building together.",
    },
    love: {
      up: "Love is being built through shared effort right now: planning together, splitting the chores, tending a common goal. If you're single, you may well meet someone like-minded through work or a class.",
      rev: "One of you is carrying most of the work of keeping things going while the other hasn't really pitched in. Instead of blaming, spell out what each of you hopes to receive and is willing to give.",
    },
    career: {
      up: 'Colleagues and those above you recognise your ability, and shared projects are running well. Keep honing your craft, ask those with more experience, and respect what each person on the team contributes.',
      rev: "The team is out of step, roles are unclear, or you're working below what you're capable of. One sit-down to divide the work openly and agree on standards will untangle more than you expect.",
    },
    advice: {
      up: "Invite one more person to look at what you're making; their angle will make it better.",
      rev: 'Before you carry on, ask the whole group whether you are all picturing the same result.',
    },
  },

  // Four of Pentacles
  'pentacles-04': {
    essence: 'Hold on firmly, but leave room for something new',
    keywords: {
      up: ['holding on', 'saving', 'security', 'control'],
      rev: ['loosening up', 'letting go', 'overspending', 'fear of lack'],
    },
    general: {
      up: 'You are holding tightly to what you have: money, routines, your position, perhaps your feelings too. That caution has kept you steady, and it deserves respect. Just notice whether you are looking after things or fearing their loss, because a hand that is clenched shut has a hard time receiving anything more.',
      rev: 'Your grip is beginning to loosen, and that can go two ways. You may be learning to share and to trust that you still have enough; or fear of going without may be pushing you to spend for comfort, or to cling even harder. What really needs releasing is the worry, not the care you take.',
    },
    love: {
      up: 'You keep your heart well guarded for fear of being hurt, or hold the other person close just to feel sure of them. Safety is a fair need, but love has to have some open space to breathe and grow.',
      rev: 'You are starting to lower the fence and let someone come nearer, however hesitantly. If possessiveness or jealousy has crept into the relationship, this is the time to talk about trust rather than tighten your hold.',
    },
    career: {
      up: "You're on solid ground and want to keep it that way: careful spending, little risk, a position well defended. That makes sense, so long as caution doesn't stop you from learning something new or sharing the load.",
      rev: 'Your attitude to money and stability is shifting: either more at ease, or a little too loose. Look honestly at whether your recent choices have come from trust or from unease.',
    },
    advice: {
      up: 'Keep what truly matters, then try loosening your hold on one thing you only keep out of fear.',
      rev: 'Ask yourself how much would feel like enough, and let that answer lead instead of the worry.',
    },
  },

  // Five of Pentacles
  'pentacles-05': {
    essence: 'Even in deep winter, one door still has a light on',
    keywords: {
      up: ['hardship', 'feeling left out', 'lean times', 'needing help'],
      rev: ['recovery', 'accepting help', 'worst is over', 'self-isolation'],
    },
    general: {
      up: 'You are going through a hard stretch: never quite enough to go round, energy running low, or the feeling of being left outside while others are warm. The struggle is real, but it is a season and not your whole life. Help is closer than you think, if you lift your head and say something.',
      rev: 'The cold is starting to ease: some income returns, a hand reaches out, or you simply stop feeling so alone. It may also be that things have improved while your heart still holds on to scarcity and hesitates to take its share. Give yourself permission to step into the warmth.',
    },
    love: {
      up: "You feel lonely or left behind, even inside a relationship, or the two of you are under the same strain of making ends meet. Hard times are exactly when to hold each other's hand instead of each enduring it alone.",
      rev: 'After a cold spell, warmth is coming back, or you are beginning to believe you deserve to be loved. If hurt has kept you shut away, try letting one person who cares come closer.',
    },
    career: {
      up: "Work or income is unsteady, and worry about the basics is weighing on you. Put the essentials first, and don't be shy about turning to family, colleagues or whatever support exists around you.",
      rev: 'The lean period is drawing to a close: work returns, someone puts in a word for you, a stuck situation finds a way out. Take sure steps, rebuild gradually, and remember what this hard season taught you.',
    },
    advice: {
      up: "You don't have to carry it all by yourself; today, tell one person you trust that you need a hand.",
      rev: 'When a hand is offered, take it; receiving help is its own kind of strength.',
    },
  },

  // Six of Pentacles
  'pentacles-06': {
    essence: 'Giving and receiving, a current that needs to run clear',
    keywords: {
      up: ['generosity', 'sharing', 'receiving support', 'fairness'],
      rev: ['strings attached', 'imbalance', 'indebtedness', 'overgiving'],
    },
    general: {
      up: 'Resources, time and care are moving from where there is plenty to where there is need, and you are part of that flow. Sometimes you are the one reaching out, sometimes the one being lifted, and both places deserve respect. Open-handedness right now brings the things around you back into balance.',
      rev: 'Giving and receiving have tilted to one side. Perhaps you give until you are drained, or a gift comes with unspoken conditions that leave the receiver feeling in debt. Or you resist accepting anything for fear of owing a favour. Look again at whether this exchange is still freely chosen on both sides.',
    },
    love: {
      up: "You both know how to give and how to receive: when one is weak the other holds them up, and then you trade places. If you're single, your honest kindness is exactly what makes people want to be near you.",
      rev: 'One of you always gives and the other always takes, and the imbalance is quietly wearing love thin. Affection should not be a debt to repay, so talk plainly about what each of you needs in return.',
    },
    career: {
      up: 'Support may arrive just when you need it: a mentor, a bonus, a chance someone hands you. If you are the one with more to spare, sharing your experience or resources will bring back more than you imagine.',
      rev: 'What you put in and what you get back are out of proportion, or some help comes with ties that make things awkward. Be clear about the terms of any loan, favour or benefit before you say yes.',
    },
    advice: {
      up: 'Give within your means and receive with gratitude, without keeping score of who has done more.',
      rev: "Check whether you give because you want to or because you can't say no, and set one gentle limit.",
    },
  },

  // Seven of Pentacles
  'pentacles-07': {
    essence: 'Pause a beat to see how far your garden has come',
    keywords: {
      up: ['patience', 'taking stock', 'long-term tending', 'awaiting results'],
      rev: ['impatience', 'unrewarded effort', 'misplaced effort', 'discouragement'],
    },
    general: {
      up: 'You have put in a great deal and now stand at the midpoint: the fruit is not ripe, yet the growth is plain to see. This is the time to stop and look at what is paying off and what needs more care. Lasting results tend to come slowly, and your patience right now is part of the work.',
      rev: "You're restless because the effort goes on and nothing shows, or you've begun to suspect you poured yourself into the wrong place. Sometimes it is only impatience; sometimes this ground really has stopped suiting you. Don't walk away while you're discouraged; look closely, so you know whether to keep tending or plant elsewhere.",
    },
    love: {
      up: 'Love is growing slowly and surely, and it needs time more than hurried steps. Look back over the road you two have travelled together and see how much you have already nurtured.',
      rev: 'You wonder whether the care you put in will ever be returned, or you are anxious for the relationship to be defined right now. Be honest about whether this love is growing slowly or has long stood still.',
    },
    career: {
      up: "Your long-haul project is heading the right way even though the results aren't all in. Do a mid-course review: keep what works, adjust what doesn't, and go on thinking about the long road rather than the quick gain.",
      rev: "The effort you've spent hasn't brought what you hoped for, and you want either to quit or to push on exhausted. Review your method and where your energy is going; sometimes you need a change of direction, not more hours.",
    },
    advice: {
      up: 'Step back, acknowledge what has grown, and then decide which part you will keep tending.',
      rev: "Don't measure your effort by one week's results; ask whether this direction is still worth it.",
    },
  },

  // Eight of Pentacles
  'pentacles-08': {
    essence: 'A little more care each day, and skill takes shape',
    keywords: {
      up: ['diligence', 'honing a craft', 'attention to detail', 'improvement'],
      rev: ['perfectionism', 'going through motions', 'dull repetition', 'lack of focus'],
    },
    general: {
      up: 'You are in a head-down phase, doing the thing again and again until you truly have it. Nothing here is glamorous; there is only focus, and the quiet pleasure of watching yourself improve day by day. The skill you are building now is the kind that will sustain you for a long time.',
      rev: "Your diligence has slipped out of rhythm: either you're doing the minimum with your mind elsewhere, or you keep polishing one detail for fear it isn't perfect. The repetition may also have lost its meaning and turned into a treadmill. Remember what you are practising for, then adjust how you go about it.",
    },
    love: {
      up: 'Love is tended through daily attention: remembering what the other person likes, listening all the way through, mending what you are still clumsy at. Small things done consistently say more than many grand promises.',
      rev: 'You are so absorbed in work that you forget to save any attention for the person beside you, or you expect the relationship to be flawless. Love needs you to be truly present more than it needs every detail right.',
    },
    career: {
      up: 'This is a very good time to learn a trade, practise a skill or take on work that calls for precision. Your persistence is adding up to real craftsmanship, the kind that opens more doors later on.',
      rev: 'You work hard without feeling any progress, perhaps because the work is too repetitive, lacks direction, or perfectionism keeps you from finishing. Look for a fresh challenge or someone to give feedback, so your effort has room to grow again.',
    },
    advice: {
      up: 'Give yourself to the task in front of you and do it slightly better than yesterday; that is enough.',
      rev: 'Let good enough be good enough, and save the rest of your energy for what you truly want to master.',
    },
  },

  // Nine of Pentacles
  'pentacles-09': {
    essence: 'Unhurried, enjoying the garden you grew yourself',
    keywords: {
      up: ['self-reliance', 'comfort', 'enjoyment', 'independence'],
      rev: ['overwork', 'keeping up appearances', 'self-doubt', 'dependence'],
    },
    general: {
      up: 'You have built yourself a life with enough in it, and now is the time to enjoy that at your own pace. This ease comes from your own discipline and wise choices, so you have every right to be proud. Let yourself take pleasure in beauty, in comfort, and in peaceful hours alone.',
      rev: "From the outside it looks plentiful, but inside you aren't at rest: perhaps you work until you forget to live, or lean on possessions to feel worthwhile. Your independence may still be wobbly, or it may have hardened into a wall that leaves you lonely. Your worth does not lie in the things you own.",
    },
    love: {
      up: "You feel whole even on your own, and that is exactly why you choose a companion out of wanting rather than needing. Within a relationship, the two of you respect each other's need for space.",
      rev: 'Independence is turning into a shell that keeps people at a distance, or, the other way round, you are relying on someone more than you would like. Letting a person into your life does not make you less your own.',
    },
    career: {
      up: 'Years of effort are giving you stability and a say over your own time. Enjoy what you have earned without hurry, and keep up the disciplined habits that brought you this far.',
      rev: "You are trading too much energy and joy to maintain a successful image, or spending beyond your comfort to keep pace with others. Reconsider what plenty means for you, not in anyone else's eyes.",
    },
    advice: {
      up: 'Treat yourself to something truly lovely today, and receive it without a trace of guilt.',
      rev: 'Drop one thing you only do for show, and give that space to something that genuinely feels good.',
    },
  },

  // Ten of Pentacles
  'pentacles-10': {
    essence: 'What you tend today will shade those who come after',
    keywords: {
      up: ['family', 'legacy', 'lasting stability', 'long-term abundance'],
      rev: ['family conflict', 'weight of expectation', 'shaky foundations', 'inheritance issues'],
    },
    general: {
      up: 'You are standing on firm foundations: family, tradition, values and resources built up over many years. The plenty here is not only for you but for the people you love. Think about what you want to protect and pass on, because you are building something that will outlast you.',
      rev: 'The shared foundation is showing cracks: disagreement at home over money or duty, family expectations that weigh heavily, or a long-standing stability that suddenly wobbles. You may be asking yourself whether you have to live by the old pattern forever. You are free to keep what is good and continue the story your own way.',
    },
    love: {
      up: 'This relationship has what it takes for the long run: the two of you are thinking about a home, family and a shared future. Support from relatives on both sides makes the bond steadier still.',
      rev: 'Family matters on either side, money, or different ways of living are pushing in between you. Agree together on what belongs to just the two of you before trying to please everyone else.',
    },
    career: {
      up: 'Your work offers long-term stability, or you are contributing to an organisation or family enterprise that stands on solid ground. This is a time to think about lasting value rather than a quick return.',
      rev: "A foundation that seemed solid is showing a weak spot, or business and family ties are getting awkwardly mixed. Be transparent in shared agreements, and don't trade durability for a short-term gain.",
    },
    advice: {
      up: 'Do one thing today that you and your loved ones will still be benefiting from ten years on.',
      rev: 'Choose what is worth keeping from all you were handed, and gently set down what no longer fits.',
    },
  },

  // Page of Pentacles
  'pentacles-11': {
    essence: 'The student, intent on something brand new',
    keywords: {
      up: ['eager to learn', 'new goal', 'practicality', 'diligence'],
      rev: ['procrastination', 'lack of focus', 'all talk', 'giving up early'],
    },
    general: {
      up: 'Something new has caught your curiosity, and you want to learn it properly: a skill, a course, a plan for the future. You will not be good at it right away, but you have the focus and seriousness of a true beginner. Take small, sure steps, because this dream needs its feet on the ground.',
      rev: "Your intentions are good but you keep putting things off, or you begin with enthusiasm and stop halfway when the road looks long. The goal may still be vague, or you are thinking so much about results that you forget today's task. The love of learning is still there; it only needs a plan your size and a fixed hour each day.",
    },
    love: {
      up: "Feelings are budding slowly and sincerely, with care shown through small, real gestures. If you're already together, the two of you are learning how to look after each other more thoughtfully.",
      rev: "There are plenty of words and the actions haven't caught up, or someone isn't ready for a serious relationship. Don't lose heart too quickly; watch how consistently that person shows up.",
    },
    career: {
      up: 'A chance to learn on the job, a training course or a new venture is waiting for you to begin. Set a clear goal, be willing to learn from small tasks, and practise putting a little aside, however modest.',
      rev: 'Your studies or career plans are being put off, or you are drawn towards shortcuts that sound fast. Return to a single goal and break it into small pieces you can act on straight away.',
    },
    advice: {
      up: 'Pick one thing you want to get better at and give it half an hour of real focus every day.',
      rev: 'Stop thinking about the whole road; your only job today is to finish the first lesson.',
    },
  },

  // Knight of Pentacles
  'pentacles-12': {
    essence: 'Slow and sure, each steady step gets you there',
    keywords: {
      up: ['perseverance', 'reliability', 'responsibility', 'discipline'],
      rev: ['stagnation', 'rigidity', 'boredom', 'overwork'],
    },
    general: {
      up: 'This is a time for consistency: the right task at the right hour, day after day, with no one having to push you. You may not be the fastest, but what you take on you finish, and people trust you for it. Results are arriving at the slow, sure pace of someone who knows where they are going.',
      rev: "Consistency is wearing into a rut. You may be following routine without remembering why, resisting change though the old way no longer fits, or, at the other extreme, feeling sluggish and unwilling to lift a finger. Persistence is a good thing; it just needs a little flexibility so it doesn't harden.",
    },
    love: {
      up: 'Someone sincere, dependable and serious about the long term is present in your love life. This love is not loud; it proves itself by showing up, again and again.',
      rev: 'The relationship is safe but short on life, each day much like the last. Or one of you opens up so slowly that the other is growing weary. One small change to the routine can wake the closeness up again.',
    },
    career: {
      up: 'Hard work and dependability are your greatest strengths right now. Keep an even pace, stay close to the plan and build up bit by bit; this long road suits someone as persistent as you.',
      rev: 'Work has become a tedious loop, or you do so much of it that nothing else is left. Caution may also be making you overlook improvements that are needed. Try changing one old way of working this week.',
    },
    advice: {
      up: 'Keep your own even rhythm and finish what you took on; persistence will speak for itself.',
      rev: 'Change one worn-out habit, to remind yourself that you are moving forward and not merely in circles.',
    },
  },

  // Queen of Pentacles
  'pentacles-13': {
    essence: 'Warm hands that turn any place into a home',
    keywords: {
      up: ['nurturing', 'warmth', 'resourcefulness', 'abundance'],
      rev: ['self-neglect', 'smothered by chores', 'over-worrying', 'imbalance'],
    },
    general: {
      up: 'You have a gift for making things around you feel warm and well provided for: a meal, a room, a kind question at the right moment. Your care is thoroughly practical, and everyone near you feels held up by it. Remember that you belong inside that circle of care too.',
      rev: "You look after everyone so thoroughly that nothing is left for you, or home and outside work are pulling against each other until you're worn out. Worry about money may also make it hard to see that you have enough. Tending to yourself first isn't selfish; it is how the love keeps flowing.",
    },
    love: {
      up: 'Love is expressed through tangible care: cooking something good, remembering a habit, making a warm place to come back to. You or your partner bring a very real sense of security to the relationship.',
      rev: 'You look after the other person so much that your own needs get forgotten, or care has turned into overprotection that leaves them stifled. Let there be room for both of you to be looked after.',
    },
    career: {
      up: 'You manage your work deftly, use resources sensibly and create a pleasant atmosphere for those around you. Practicality paired with a generous heart is helping both the work and the people near you to thrive.',
      rev: "The line between work and private life is blurring, and you are shouldering too many responsibilities on others' behalf. Review how you spend your time and money, then set some of it aside for your own needs.",
    },
    advice: {
      up: 'Look after the place you live and the people you love with one small, concrete act today.',
      rev: 'Before you take care of anyone else, ask whether you have eaten well and rested enough today.',
    },
  },

  // King of Pentacles
  'pentacles-14': {
    essence: 'Steady as the earth, generous with what you have built',
    keywords: {
      up: ['prosperity', 'steadiness', 'good stewardship', 'generosity'],
      rev: ['workaholism', 'stubbornness', 'materialism', 'controlling'],
    },
    general: {
      up: 'You stand where someone stands who has built a foundation and knows how to look after it. That steadiness comes from experience, discipline and years of practical decisions. Your strength now lies in using what you have to shelter and lift up other people.',
      rev: "Steadiness is leaning towards rigidity: you may be too fixed on wealth and achievement, want the final say on everything, or measure people's worth in material terms. Or the way things are managed is looser than you care to admit. Real wealth is also time, health and the people at your side.",
    },
    love: {
      up: 'A dependable presence is what stands out in love right now: someone thoughtful, who plans ahead and keeps their word. Affection is shown through protection far more than through fine words.',
      rev: 'Providing has begun to crowd out closeness, or someone uses material things in place of saying they care. The person beside you needs your time and your listening more than any gift.',
    },
    career: {
      up: 'You have a practical outlook and a steady hand at managing, well suited to leading, building or advising others. Keep deciding on the basis of the experience and prudence that earned you your place.',
      rev: 'You may be gripping the work too tightly, finding it hard to delegate, or putting profit ahead of people. Lasting success needs flexibility and trust in those you work with, so try loosening your hold on one task.',
    },
    advice: {
      up: 'Use the stability you have to clear a path for one more person to grow alongside you.',
      rev: "Set work down an hour earlier, and give that hour to something your money can't buy.",
    },
  },
};

export default text;
