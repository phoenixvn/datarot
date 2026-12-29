/**
 * Suit of Cups — Water: emotion, love, intuition, relationships, healing.
 * English reading copy for all 14 cards, in the Rider–Waite–Smith tradition, spoken to the reader as "you".
 * Reversed is never simply "the opposite": it is the same feeling blocked, turned inward,
 * overflowing its banks, or in the middle of being released.
 */
import type { CardId, CardText } from '@/core/types';

const text: Record<CardId, CardText> = {
  // Ace of Cups
  'cups-01': {
    essence: 'A heart filling up, and wanting to be shared',
    keywords: {
      up: ['new love', 'overflowing feeling', 'intuition', 'openness'],
      rev: ['closed heart', 'held-back feelings', 'emptiness', 'self-neglect'],
    },
    general: {
      up: "Something has just touched your heart and softened it: a new affection, a simple joy, or the sense of being back in contact with yourself. The feeling is rising on its own. You don't have to understand all of it yet; just make room and let it in.",
      rev: 'There is still plenty of feeling in you, but it is being kept behind a half-closed door. Perhaps an old hurt makes opening up feel risky, or you have given so much that you forgot to refill. Your heart is not empty; it is asking for your own care first.',
    },
    love: {
      up: 'A new affection is budding, or the relationship you have is moving into a gentler, closer season. Let yourself be honestly moved; sincerity is more attractive right now than any polished line.',
      rev: 'You want love but guard your heart too closely, or you are giving more than is coming back. Before hoping someone else will fill the gap, try being tender with yourself first.',
    },
    career: {
      up: 'Work is reminding you what you actually love: a project that fits, a kind workplace, a creative idea that has just surfaced. When your heart is in it, you will find you have far more to give.',
      rev: 'You are getting things done, but your heart has cooled and the work is only being ticked off. Look for the part of it that used to please you, and hold off on big money decisions while your feelings are tangled.',
    },
    advice: {
      up: 'Open up to the good thing that is arriving, and let yourself enjoy it without bracing.',
      rev: 'Fill your own cup first, with sleep, quiet, and the things that make you feel loved.',
    },
  },

  // Two of Cups
  'cups-02': {
    essence: 'Two hearts meeting halfway',
    keywords: {
      up: ['connection', 'mutual attraction', 'trust', 'give and take'],
      rev: ['out of step', 'imbalance', 'misunderstanding', 'distance'],
    },
    general: {
      up: 'There is a rare kind of harmony between you and another person: you see each other, respect each other, and both want to come closer. It may be love, a deep friendship, or a partnership built on trust. The bond holds because both of you give and both of you receive.',
      rev: 'The bond is still there, but the rhythm of giving and receiving has slipped out of balance. One of you is trying harder, or things left unsaid are quietly building distance. Most of this can be untangled in one honest, gentle conversation, while you both still want to listen.',
    },
    love: {
      up: "The feeling runs both ways, warm and equal. If you're together, you are coming to know each other more deeply; if you're single, a meeting may feel like recognising someone you already knew.",
      rev: 'You care for each other but show it in different ways, so pride and hurt feelings flare easily. Instead of waiting to be read, say plainly what you need and ask them the same.',
    },
    career: {
      up: 'A good collaboration is taking shape: a well-matched partner, a colleague you click with, an agreement that serves both sides. Mutual trust is the most valuable asset you have right now.',
      rev: 'Something in a working relationship is not quite fair: uneven workloads, mismatched expectations, or trust that has taken a knock. Clarify roles and what each side gets before you go any further.',
    },
    advice: {
      up: 'Take one step towards them, and leave them room to take one towards you.',
      rev: 'Say what has been sitting uneasily with you, in the voice of someone who wants to understand rather than win.',
    },
  },

  // Three of Cups
  'cups-03': {
    essence: 'Joy grows larger when it is shared',
    keywords: {
      up: ['friendship', 'celebration', 'sharing', 'community'],
      rev: ['overindulgence', 'gossip', 'feeling left out', 'withdrawing'],
    },
    general: {
      up: "There are people around you who are truly glad for you, and this is a time to be with them. A gathering, a piece of shared good news, or simply a long, noisy chat is enough to lighten you. Let friendship hold you up; you don't have to be happy alone.",
      rev: 'Lately the fun has been leaving you more tired than warmed. You may be overdoing the social round, caught up in talk behind backs, or standing outside a circle that was once close. You still need your people; it is simply time to choose the ones who let you be yourself.',
    },
    love: {
      up: "Love comes with laughter and the support of friends and family. If you're single, a connection may grow out of your own circle or a cheerful get-together.",
      rev: 'Too many outside opinions are crowding into your relationship, or a third person is unsettling the trust between you. Keep private things between the two of you, and be honest with each other first.',
    },
    career: {
      up: 'Team spirit is strong, and what you have achieved together deserves to be marked. Collaborating, connecting and creating side by side will carry you further than shouldering everything alone.',
      rev: 'Cliques or office chatter are pulling your attention away, or the fun is crowding out the real work. Keep a comfortable distance from the gossip, and take another look at what the socialising is costing you.',
    },
    advice: {
      up: 'Call the friends you treasure and celebrate something together, however small it is.',
      rev: 'Step back from the crowd for a beat and notice which friendships still nourish you.',
    },
  },

  // Four of Cups
  'cups-04': {
    essence: 'Feeling goes quiet while something new waits to be noticed',
    keywords: {
      up: ['apathy', 'contemplation', 'boredom', 'looking inward'],
      rev: ['waking up', 'accepting an offer', 'renewed interest', 'long withdrawal'],
    },
    general: {
      up: 'Everything around you is fine, and yet it all tastes flat, as if nothing could quite move you. This quiet stretch is not a bad thing: it gives you time to ask what you actually want. Just remember that while you are lost in thought, a kind offer may be very close by.',
      rev: 'The fog of indifference is lifting, and you are starting to want to step out, try again, and accept what you once passed over. Or you have kept to yourself for so long that returning to people feels awkward. Either way, the curiosity stirring in you is a welcome sign.',
    },
    love: {
      up: 'Love feels a little stale, or nobody seems to stir you. Before deciding the spark is gone, check whether you have simply grown too used to something good that is right beside you.',
      rev: 'After a closed-off spell, you are becoming willing to let care in again. Tell them how long your heart has been absent, and that you would like to be present now.',
    },
    career: {
      up: "Routine has you working without feeling much, and the opportunities put in front of you hold little appeal. Don't wave them all away; rest a little, then look again at which offer deserves real thought.",
      rev: 'Some enthusiasm is returning, and you feel ready to take on new work or learn something new. A chance you let slip may come back in another form, so stay alert and speak up.',
    },
    advice: {
      up: 'Allow yourself to be still for a while, then look up and see what life is offering you.',
      rev: 'Say yes to one small thing this week, as a reminder that you still live among other people.',
    },
  },

  // Five of Cups
  'cups-05': {
    essence: 'The loss is real, and so is what remains',
    keywords: {
      up: ['loss', 'regret', 'grief', 'what remains'],
      rev: ['acceptance', 'forgiveness', 'recovery', 'moving on'],
    },
    general: {
      up: 'Something you treasured is no longer what it was, and that sorrow deserves to be acknowledged. For now you can only see what has broken, which is entirely understandable. When you are ready, turn and look: there are things still whole and waiting for you, and a way forward.',
      rev: 'The grief has begun to settle, and you are starting to see what you still have. You are learning to forgive, both others and yourself. It may also be that the pain is still hidden away and unspoken; once it is shared, it will weigh a good deal less.',
    },
    love: {
      up: "A parting, a hurtful word or a hope that fell through is lying heavy on you. Give yourself time to be sad, but don't let regret hide the love that is still around you.",
      rev: 'An old wound is healing, and you can think about what happened without the same sting. Forgiveness, whether spoken aloud or kept in your heart, makes room for new feeling.',
    },
    career: {
      up: 'A plan that collapsed or a shortfall has you seeing nothing but damage. Disappointment is natural; afterwards, take stock of what is still usable, because your experience and your relationships are intact.',
      rev: "You are getting back on your feet after a stumble, taking the lesson and working out how to begin again. Don't be shy about asking someone more experienced; what was lost does not decide what you can do next.",
    },
    advice: {
      up: 'Grieve it fully, then turn gently towards the things that are still here with you.',
      rev: 'Tell someone you trust how you feel, and let yourself move on without carrying the self-blame.',
    },
  },

  // Six of Cups
  'cups-06': {
    essence: 'A tender memory of how open-hearted you once were',
    keywords: {
      up: ['nostalgia', 'childhood', 'innocence', 'old kindness'],
      rev: ['clinging to the past', 'rose-tinted memory', 'growing up', 'releasing memories'],
    },
    general: {
      up: 'Something from earlier days is coming back: a familiar face, a well-loved place, or just the warmth of remembering. The memory arrives to remind you of the innocence and kindness you still carry. Receive it as a gift, then bring that warmth into the present.',
      rev: 'You are looking over your shoulder more than you need to, and the past in your memory may be prettier than it truly was. Measuring today against back then makes it hard to see the good you have now. Honouring a memory does not mean living in it; you have outgrown the old story.',
    },
    love: {
      up: 'Someone from the past may reappear, or your present relationship finds its way back to the freshness of the early days. Simple, uncalculated kindness brings you closer now than anything else.',
      rev: 'You tend to compare someone new with an old flame, or want to go back because you miss it rather than because it fits. Ask yourself whether you love the real person or a memory.',
    },
    career: {
      up: 'Old experience and old contacts are proving useful again: a former colleague, a past trade, a childhood interest. Bringing a sense of play to your work will make you more inventive.',
      rev: 'You hold on to the old way of working because it is familiar, though circumstances have changed a great deal. Keep what still has value, and boldly update the rest of your skills and outlook.',
    },
    advice: {
      up: 'Do one thing you adored as a child, and remember what joy without a reason feels like.',
      rev: 'Thank the old days once, wholeheartedly, then turn your face to what is waiting in this one.',
    },
  },

  // Seven of Cups
  'cups-07': {
    essence: 'Many dreams beckon, and not all of them are real',
    keywords: {
      up: ['many choices', 'daydreaming', 'illusion', 'temptation'],
      rev: ['clarity', 'sober judgment', 'choosing a direction', 'choice overload'],
    },
    general: {
      up: 'A great many possibilities lie in front of you, and every one of them glitters. A rich imagination is a gift, but right now it can keep you dreaming instead of choosing, or trusting what is only lovely on the surface. Study each option with clear eyes before you give your heart to it.',
      rev: 'The haze is clearing and you are beginning to tell what is real from what is only wished for. You are ready to choose one direction and put your energy behind it. If too many paths still confuse you, narrow them with one question: which fits my values best?',
    },
    love: {
      up: 'You may be in love with an idea more than a person, or torn between several people. Look at how they actually treat you rather than listening only to what they promise.',
      rev: 'You are coming to understand what you need from a relationship and have stopped chasing fantasies. That clarity lets you choose with your heart and your good sense together.',
    },
    career: {
      up: 'Ideas and invitations are arriving all at once, which makes it hard to focus. The easier an offer sounds, the more closely it deserves to be examined; choose by the real conditions, not the shine.',
      rev: 'You have sifted out the far-fetched plans and kept a few workable ones. Now is the time to turn one dream into concrete steps, with a deadline and clear resources.',
    },
    advice: {
      up: 'Write every option down on paper, then cross out the ones that are only beautiful in your imagination.',
      rev: 'Choose just one thing, and give it your undivided attention for the coming month.',
    },
  },

  // Eight of Cups
  'cups-08': {
    essence: 'Leaving, because your heart needs something deeper',
    keywords: {
      up: ['walking away', 'letting go', 'seeking meaning', 'setting out'],
      rev: ['hesitation', 'fear of change', 'staying from habit', 'turning back'],
    },
    general: {
      up: 'There is something you have poured a great deal of yourself into, and it no longer leaves you feeling full. You have not failed; you have grown, and you need something deeper. Leaving now takes courage, and that courage comes from daring to be honest with yourself.',
      rev: 'You know your heart has already moved elsewhere, yet your feet cannot quite follow. Fear of wasted effort, fear of the empty space ahead, or leaving only to return again is wearing you out. Perhaps what you need is not to go but to come back with new eyes; only you know.',
    },
    love: {
      up: 'You are realising that a relationship, or a familiar way of loving, no longer nourishes you. Choosing to step away in search of a truer bond is an act of self-respect, not selfishness.',
      rev: 'You stay out of habit or fear of being alone, or you are thinking of returning to something that ended. Be honest about what has actually changed, so that your choice comes from love and not from fear.',
    },
    career: {
      up: 'The job is stable but has stopped meaning anything to you, and the wish to find another direction keeps growing clearer. If you decide to go, prepare thoroughly so the change is gentler on your spirits and your wallet.',
      rev: 'You keep wavering between going and staying, so neither gets your full effort. Try setting a date to decide by, or look for ways to renew your current role before thinking about leaving.',
    },
    advice: {
      up: 'Trust the inner voice telling you it is time, and walk on without bitterness.',
      rev: 'Ask yourself whether you would stay or go if you were not afraid, and listen to the first answer.',
    },
  },

  // Nine of Cups
  'cups-09': {
    essence: 'Content with what you have, and grateful for it',
    keywords: {
      up: ['contentment', 'a wish fulfilled', 'gratitude', 'enjoyment'],
      rev: ['never quite enough', 'complacency', 'overindulgence', 'hollow feeling'],
    },
    general: {
      up: 'One of your wishes is taking shape, and you have every reason to feel at ease. This is a season for enjoying what you have earned: good food, sound sleep, and a smile for yourself. You built this satisfaction, so receive it without any guilt.',
      rev: 'You have a good many of the things you once wanted, and still something feels missing. You may be seeking satisfaction on the surface, in indulgence or in how others see you. It is a fine moment to ask again what truly makes you feel you have enough, from the inside.',
    },
    love: {
      up: "Love is giving you warmth and the feeling of being cherished. If you're single, you are at your most likeable: happy in your own life, which is exactly what draws people in.",
      rev: 'You may be hoping your partner will make you happy without telling them what you need, or paying too much attention to appearances. Shared joy is fuller when each of you tends your own.',
    },
    career: {
      up: 'Your effort is paying off: work is flowing, money is less tight, and you are proud of what you have made. Give yourself a fitting reward and acknowledge how far you have come.',
      rev: 'The achievements are there but feel less satisfying than you expected, or comfort is making you coast. Check that your goals still match what you value, and keep spending on treats within reason.',
    },
    advice: {
      up: 'Pause to savour what you already have, and say your thanks out loud.',
      rev: 'Find pleasure in something nobody will praise you for, and remember how enough feels from within.',
    },
  },

  // Ten of Cups
  'cups-10': {
    essence: 'Peace is being loved among the people you love',
    keywords: {
      up: ['happiness', 'family', 'harmony', 'fulfilment'],
      rev: ['discord', 'drifting apart', 'unrealistic ideals', 'disconnection'],
    },
    general: {
      up: 'You are in, or drawing close to, a warm and emotionally complete chapter of your life. Harmony at home, sincere relationships, the sense of belonging somewhere: all of it is real. This happiness is a quiet one, and it deepens when you are fully present to receive it.',
      rev: 'The ties within your family, or among those closest to you, have gone a little slack. Everyone may be busy in a different direction, or you are comparing your life with a picture that is too perfect. The love is still there; it needs more time together and more honest words.',
    },
    love: {
      up: "The relationship feels like coming home: secure, happy, and looking towards the long term. If you're single, you are ready for a love built on commitment and sharing.",
      rev: 'You love each other but want different things for the future, or family on either side is adding pressure. Talk about what happiness looks like to each of you, rather than following a ready-made pattern.',
    },
    career: {
      up: 'You work within a harmonious group where you feel supported and your contribution matters. Work and private life are sustaining each other, bringing peace of mind to the whole household.',
      rev: 'Work is eating into time meant for the people you love, or the team lacks any real sense of connection. Reorder your priorities; success is far sweeter with someone to share it with.',
    },
    advice: {
      up: 'Tell the people you love how much they matter to you, and do it today.',
      rev: 'Give your family one meal with no phones on the table, and listen more than you explain.',
    },
  },

  // Page of Cups
  'cups-11': {
    essence: 'A young heart arriving with a gentle message',
    keywords: {
      up: ['tender news', 'sensitivity', 'curiosity', 'dreaminess'],
      rev: ['easily hurt', 'avoiding feelings', 'immaturity', 'blocked inspiration'],
    },
    general: {
      up: "Something sweet is on its way: a message, an invitation, or a sudden idea that makes you smile. Your intuition is sharper than usual, and the dreamer in you wants a say. Meet it with a beginner's curiosity and you will be led to some delightful surprises.",
      rev: 'Your feelings have been easily shaken lately, and a careless remark is enough to sting. You may be avoiding what you really feel, or dreaming a great deal without daring to act. That sensitivity is still a strength; it only needs you to listen to it rather than brush it aside.',
    },
    love: {
      up: 'A confession, an unexpected message, or attention that is clumsy but sincere is coming your way. Answer with openness; the feeling is young at this point, and very real.',
      rev: 'You or the other person are expressing things through sulking and testing rather than plain words. Love gets much easier when you both dare to name your feelings simply.',
    },
    career: {
      up: "Creative inspiration is visiting, along with a small chance to learn or to try a new direction. Take feedback in the spirit of an apprentice, and don't be shy about offering an unusual idea.",
      rev: 'You have good ideas but lose heart quickly when criticised, or keep putting off the start. Treat comments as material for doing better, and finish one small thing first.',
    },
    advice: {
      up: 'Listen to what your intuition is whispering, then answer it with one small action.',
      rev: 'Name the feeling accurately before you react, and be gentle with the tender part of you.',
    },
  },

  // Knight of Cups
  'cups-12': {
    essence: 'Following the call of the heart, with all sincerity',
    keywords: {
      up: ['romance', 'an invitation', 'following the heart', 'idealism'],
      rev: ['unrealistic dreams', 'moodiness', 'empty promises', 'disillusionment'],
    },
    general: {
      up: 'A lovely invitation is finding its way to you, or you are the one who longs to pursue what makes your heart leap. For now you act from feeling, from ideals, and with grace. Let your heart lead, as long as you bring sincerity to each thing you do.',
      rev: 'Your moods are rising and falling unpredictably and dragging your decisions along with them. You fall for a beautiful vision and feel let down when reality differs, or promise more than you can keep. Your dreams are still precious; they only need their feet on the ground.',
    },
    love: {
      up: 'Someone is approaching you with thoughtfulness and romance, or you are the one ready to speak up. It is a beautiful moment for gestures from the heart, provided honesty comes with them.',
      rev: 'Sweet words are not necessarily matched by actions, and feelings that run hot then cold are tiring you. Look for steadiness and consistency, in them and in yourself, before giving your full trust.',
    },
    career: {
      up: 'An offer that appeals to your spirit is arriving: creative work, or a project in tune with your values. Follow what you love, and ask careful questions about the practical terms attached.',
      rev: 'You change direction on a whim, starting much and finishing little, or trust an invitation with nothing solid behind it. Wait to see a clear commitment in writing before you pour yourself in.',
    },
    advice: {
      up: 'Speak up about what your heart is hoping for, openly and with nothing hidden.',
      rev: 'Before you promise, ask whether you would still do it on the days the mood has gone.',
    },
  },

  // Queen of Cups
  'cups-13': {
    essence: 'Understanding deeply without losing yourself',
    keywords: {
      up: ['empathy', 'deep intuition', 'caring', 'gentleness'],
      rev: ["carrying others' pain", 'oversensitivity', 'emotional exhaustion', 'weak boundaries'],
    },
    general: {
      up: 'You are able to sense things very finely just now, in yourself and in other people. Your gentleness helps those near you feel safe, and your intuition deserves to be trusted. Your strength lies in daring to listen deeply while staying steady in your own heart.',
      rev: 'You are carrying too many feelings that are not yours, and you are slowly running dry. Out of love you forget that you have limits too, or moods sweep you along without your knowing why. Your compassion is precious; it lasts longer when you care for yourself as you care for others.',
    },
    love: {
      up: 'You love with understanding and attentiveness, and you deserve the same in return. A relationship in which you can both be yourselves and both be heard is within your reach.',
      rev: "You worry so much about the other person's feelings that you forget to ask what you need, or suffer in silence and then feel hurt. Voicing your own needs is a way of tending the relationship too.",
    },
    career: {
      up: 'Your gift for listening and reading people makes you stand out in work that calls for sensitivity: caring, advising, creating, guiding. Trust your instinct when you size up a situation or an offer.',
      rev: "You take on extra work, and your colleagues' moods as well, so burnout comes easily. Set clear limits on your time, and don't let reluctance to say no steer your money decisions.",
    },
    advice: {
      up: 'Trust what you are sensing, and treat your gentleness as a form of strength.',
      rev: 'Ask yourself whose feeling this is, then hand back the part that does not belong to you.',
    },
  },

  // King of Cups
  'cups-14': {
    essence: 'A heart as deep as the sea, with a calm surface',
    keywords: {
      up: ['composure', 'generosity of heart', 'emotional maturity', 'balance'],
      rev: ['suppressed feelings', 'volatility', 'coldness', 'emotional manipulation'],
    },
    general: {
      up: 'You are steady enough to feel everything fully without being swept away by it. Your calm and your generosity make you someone others lean on, especially in rough weather. You lead with a clear head and a warm heart together, and that is the most lasting kind of authority.',
      rev: 'A composed exterior is having to cover a great deal that has never been said. Feelings held down for too long tend to burst out as irritability, coldness, or roundabout ways of steering other people. Real maturity begins when you let yourself feel, and only then choose how to respond.',
    },
    love: {
      up: 'Love is steady, generous and trustworthy at the moment. You, or the person beside you, can listen without judging and stay calm when the two of you disagree.',
      rev: 'One of you is closing off, or using silence and sulking to gain the upper hand. Make it safe to be honest; closeness only exists where both people dare to show what they feel.',
    },
    career: {
      up: 'You handle tense situations with calm and tact, which is why people rely on you. It is a good time to lead, to mediate, or to make an important decision that balances reason with feeling.',
      rev: 'Bottled-up pressure is making you short-tempered, or leading you to dodge conversations that need to happen. Find a healthy outlet for the strain, and let yourself settle before deciding anything big.',
    },
    advice: {
      up: 'Be the still point in the swell: listen first, and speak afterwards.',
      rev: 'Give your feelings a decent way out, before they find a different one on their own.',
    },
  },
};

export default text;
