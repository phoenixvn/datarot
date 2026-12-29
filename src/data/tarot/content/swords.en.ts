/**
 * Suit of Swords — Air: mind, truth, communication, decisions, conflict, anxiety.
 * English reading copy for all 14 cards, in the Rider–Waite–Smith tradition, spoken to the reader as "you".
 * Reversed is never simply "the opposite": it is the same energy blocked, turned inward, overdone,
 * or in the middle of being released. The heavy cards (3, 9, 10) are told honestly, and always leave a way forward.
 */
import type { CardId, CardText } from '@/core/types';

const text: Record<CardId, CardText> = {
  // Ace of Swords
  'swords-01': {
    essence: 'One clear thought cuts through the fog',
    keywords: {
      up: ['clarity', 'truth', 'breakthrough idea', 'decisiveness'],
      rev: ['confusion', 'vagueness', 'harsh words', 'half-formed thinking'],
    },
    general: {
      up: 'Your mind is clearing: a truth has just surfaced, an idea has taken shape, something long tangled finally has a name. That clarity is a kind of power, and it asks to be used well. Think it through, say it honestly, and decide while you can still see this plainly.',
      rev: "Clarity is close, but too many thoughts are crowding in front of it. You may not have the full picture yet, or you already know the answer and aren't ready to look at it. Mind your words too; a truth spoken in heat can cut. Slow down a beat and the fog lifts on its own.",
    },
    love: {
      up: 'An honest conversation lets the two of you understand each other better than ever. If you are single, you are seeing what you truly need from a relationship, and that clarity is attractive.',
      rev: 'Misunderstandings grow where what was meant and what was heard do not match. Before explaining yourself again, ask how your words landed, and choose slightly gentler ones.',
    },
    career: {
      up: 'A sharp idea, a clean solution or a firm decision is within reach. This is a good moment to write, present and negotiate, and to look over the numbers with a cool head.',
      rev: 'The plan still has blurry edges, or the information reaching you is incomplete. Hold off on big commitments; ask until it is clear, read carefully, and restate the problem in your own words.',
    },
    advice: {
      up: 'Put the truth you have just seen into one short sentence, and let it guide your next decision.',
      rev: "While your head is still noisy, don't rush to a conclusion; ask one more question and wait for the answer.",
    },
  },

  // Two of Swords
  'swords-02': {
    essence: 'Not choosing is a choice too, and it has a price',
    keywords: {
      up: ['stalemate', 'indecision', 'postponement', 'avoidance'],
      rev: ['overwhelm', 'truth revealed', 'hasty choice', 'nowhere to hide'],
    },
    general: {
      up: 'You are standing between two sides that each make sense, so for now you have chosen to lean toward neither. This pause keeps the peace, but it cannot last forever. What you need may not be more arguments; it may be the courage to look at what you have been avoiding feeling.',
      rev: 'A stalemate held too long is starting to crack: new information has come out, or the pressure has grown until you can no longer stand in the middle. It is tempting to choose fast just to be done, or to freeze under all the calculating. Breathe; what has just come to light will make the decision easier.',
    },
    love: {
      up: 'One of you, or both, has closed off to avoid a hard conversation. Things look calm on the surface while the distance quietly grows. Speaking first does not mean losing.',
      rev: 'What was avoided for so long is out in the open, and the two of you have to be honest. Uncomfortable as it is, this is a chance to choose each other clearly, or to part with kindness.',
    },
    career: {
      up: 'Two offers, two directions or two opposing opinions are waiting for your verdict. Do not force a decision while facts are missing; gather something concrete and set yourself a deadline.',
      rev: 'Putting the decision off has started to hold up the people around you as well. A good-enough option now beats a perfect one later, and you can still adjust along the way.',
    },
    advice: {
      up: 'Ask yourself which side you would pick if nobody could be disappointed; your first answer is usually the true one.',
      rev: 'Choose one small step you could still take back, and break the standstill without staking everything.',
    },
  },

  // Three of Swords
  'swords-03': {
    essence: 'Pain tells the truth, and the truth helps you heal',
    keywords: {
      up: ['heartache', 'loss', 'painful truth', 'grief'],
      rev: ['slow healing', 'forgiveness', 'buried hurt', 'old wounds'],
    },
    general: {
      up: 'Something has hurt you: a word, a truth, a parting. This sorrow is real, and there is no need to hurry it away. When you let yourself grieve fully, the pain gradually shows you what mattered to you, and your heart comes out of it seeing more clearly.',
      rev: 'The wound is beginning to close, even if it still stings now and then. Or you may be pushing the sadness deep down, or hurting yourself again by replaying an old story over and over. Healing does not mean forgetting; it means you stop letting that story define you.',
    },
    love: {
      up: 'An honest word, a growing distance or a breakup is weighing on your heart. Do not rush to blame yourself or anyone else; let the sadness speak before you decide how to go on.',
      rev: 'You are learning to forgive, both the other person and yourself. If an old hurt still makes you wary of new affection, go slowly; trust can be rebuilt a little at a time.',
    },
    career: {
      up: 'Harsh criticism, a disappointing result or a parting of ways at work has stung. Let yourself feel it for a while, then separate what you can learn from what was merely hurtful.',
      rev: 'You are getting your spirit back after a letdown at work. Do not let it make you afraid to speak up or try again; the lesson is yours, and the rest can be set down.',
    },
    advice: {
      up: 'Let yourself be sad without having to explain it, and find one person you trust enough to tell.',
      rev: 'Stop reopening the wound each day; tend it gently and let time do its share.',
    },
  },

  // Four of Swords
  'swords-04': {
    essence: 'Stillness, so the mind can gather itself again',
    keywords: {
      up: ['rest', 'stillness', 'recovery', 'stepping back'],
      rev: ['exhaustion', 'restlessness', 'unfinished rest', 'easing back in'],
    },
    general: {
      up: 'After a stretch of strain, your mind is asking for a break. Stepping back now is not giving up; it is the wise way to gather your strength and your clarity. Less noise, less work, fewer arguments inside your head. Everything will still be there when you return, and you will be steadier.',
      rev: 'You know you need rest and still have not allowed yourself to stop, or you have stopped while your mind keeps racing. It may also be that the quiet has lasted long enough and you are reluctant to come back. Listen for what you truly need: more stillness, or a gentle step back into the rhythm of life.',
    },
    love: {
      up: 'The two of you need a quiet spell so each can settle after the tension. If you have just come through something sad, give your heart time to rest before opening it to someone new.',
      rev: 'A temporary distance has gone on longer than it needed to, or you have entered something new before your heart had settled. Be honest about whether you are ready, then come closer step by step.',
    },
    career: {
      up: 'Time to slow the pace: take a few days off, set big decisions aside, let your head empty out. A plan made after real rest is usually far better than one made tired.',
      rev: 'Overwork is wearing down your clear thinking, even as you keep pushing. If you are returning from time away, ease in rather than taking everything on in the first week.',
    },
    advice: {
      up: 'Give yourself one truly quiet stretch today, with no screen and nobody waiting on your reply.',
      rev: "Don't wait for exhaustion to stop you; put rest in your calendar like an appointment you cannot cancel.",
    },
  },

  // Five of Swords
  'swords-05': {
    essence: 'You won the argument; now count what it cost',
    keywords: {
      up: ['point-scoring', 'hollow victory', 'ego', 'wounding words'],
      rev: ['making peace', 'regret', 'old grudges', 'dropping the fight'],
    },
    general: {
      up: 'A confrontation is under way or has just ended, and the winner may not feel much like celebrating. When everyone only wants to be right, what gets left behind is usually trust and respect. Look again at whether what you are fighting for is worth its price; sometimes walking away is the strongest choice.',
      rev: 'The urge to win is settling, and you are starting to want repair more than proof that you were right. Yet old resentment may still smoulder, or you may be blaming yourself for things you said. A sincere apology, or simply deciding to stop fighting, will give you back a lighter heart.',
    },
    love: {
      up: 'You are arguing to win rather than to understand, and words can easily go too far. Nobody gains when one of you wins and the other is hurt; pause before saying more.',
      rev: 'After wounding each other with words, you both begin to want peace. Own your part first, and if something old still rankles, say it once and fully rather than saving it for later.',
    },
    career: {
      up: 'The workplace has taken on an unhealthy rivalry: credit-grabbing, steamrolling, winning at any cost. Keep your integrity, keep clear records, and weigh which battles truly deserve you.',
      rev: 'A conflict at work is closing, and it is time to mend what got chipped. If you once won in a way that was not graceful, a word of credit to the other person goes a long way.',
    },
    advice: {
      up: 'Before you deliver the final argument, ask whether you want to win or to keep this relationship.',
      rev: 'Set down the need to be right, and make the first move toward peace with someone you still value.',
    },
  },

  // Six of Swords
  'swords-06': {
    essence: 'Leaving rough water for somewhere calmer',
    keywords: {
      up: ['transition', 'moving on', 'gradual calm', 'leaving behind'],
      rev: ['clinging', 'unable to release', 'unfinished business', 'reluctant to go'],
    },
    general: {
      up: 'You are leaving a stormy chapter and heading somewhere steadier. This passage is a quiet one, and your heart may still be heavy, but things grow a little calmer with each day. You do not have to carry all of it; choose what is worth keeping and let the rest stay behind.',
      rev: 'You want to turn the page, but something keeps pulling you back: a conversation left unfinished, a fear without a name, or too many old feelings carried along. The crossing is slower and rockier for it. Do not blame yourself; see what needs to be properly closed so you can travel on lighter.',
    },
    love: {
      up: 'Together you are coming through a hard season, and things are slowly softening. If you have just left a relationship, you are on your way to mending; go gently, peace is getting nearer.',
      rev: 'It is hard to leave a relationship that is no longer good for you, or the past keeps following you into new love. Before moving on, give what is over a full goodbye.',
    },
    career: {
      up: 'A change is under way: a new team, a new workplace, or leaving a tense environment for a better fit. The in-between takes patience, but this direction is right for you.',
      rev: 'You know you need a change and still cannot leave, held by old ties or a fuzzy plan for the move. List what remains unfinished and close each item, so the way gradually opens.',
    },
    advice: {
      up: 'Keep moving toward calmer ground, do not look back for too long, and accept help when a hand is offered.',
      rev: 'Ask what is keeping you here, then loosen those ties gently, one at a time.',
    },
  },

  // Seven of Swords
  'swords-07': {
    essence: 'Take the side road, but never lie to yourself',
    keywords: {
      up: ['strategy', 'shortcuts', 'concealment', 'going it alone'],
      rev: ['coming clean', 'guilty conscience', 'being found out', 'changing tactics'],
    },
    general: {
      up: 'This situation calls for finesse rather than a head-on clash. You may be planning a move of your own, keeping part of the plan to yourself, or sensing that someone has not told you everything. Cleverness is a gift; simply ask whether this way of doing things still fits the person you want to be.',
      rev: 'Something hidden wants to come into the light: a secret that is hard to keep, a nagging conscience, or a roundabout method that no longer works. The person you deceive most may even be yourself. Honesty takes courage right now, but it returns a lightness that no clever trick can give you.',
    },
    love: {
      up: 'Something is not being said honestly between you: a hidden feeling, a dodged subject, a wariness that will not fully trust. Do not jump to accusations; watch closely and ask directly, in a calm voice.',
      rev: 'A truth is being spoken, or you yourself want to stop hiding and be loved as you really are. Candour may rock things at first, yet it is the only ground trust can stand on.',
    },
    career: {
      up: 'You need smart strategy more than effort: take the route few have considered, and keep an idea quiet until it is ripe. Still, avoid shortcuts that are less than transparent, and read every term before you agree.',
      rev: 'Working alone or cutting corners is showing its limits. Be open with your team, own any mistake, and ask for input on the plan instead of managing it all in silence.',
    },
    advice: {
      up: 'Use your cleverness, but only do what you would be willing to talk about afterwards.',
      rev: 'Say what you have been hiding, first to yourself, then to the person who needs to know.',
    },
  },

  // Eight of Swords
  'swords-08': {
    essence: 'The door is not as locked as you believe',
    keywords: {
      up: ['self-restriction', 'helplessness', 'limiting beliefs', 'feeling stuck'],
      rev: ['self-release', 'new perspective', 'reclaiming choice', 'lingering self-blame'],
    },
    general: {
      up: 'You feel hemmed in on every side, with no way through. But most of these walls are built of thought: "I can\'t", "I\'m not allowed", "it\'s too late". Your circumstances may truly be hard, yet you have more options than fear is letting you see. Begin by doubting those very thoughts.',
      rev: 'The bindings are loosening because you have begun to see that you have a choice. A fresh perspective, a word of encouragement, or plain weariness with keeping yourself confined has opened a way. If the self-critical voice is still harsh, remember that leaving one small step at a time is freedom too.',
    },
    love: {
      up: 'You feel trapped, in a stifling relationship or in the belief that you do not deserve to be loved differently. Try saying what you need; you have more right to speak than you think.',
      rev: 'You are untangling old beliefs that once made you small in love. Whether you stay or go, this time you are choosing with clear eyes and not out of fear of being alone.',
    },
    career: {
      up: 'Work has you feeling tied hand and foot, as if there were no alternative. Write down every option, including the far-fetched ones; there is at least one path you have not tried.',
      rev: 'You are starting to see a way out of what looked like a dead end: asking for support, learning a new skill, voicing what you need. Use this momentum before hesitation returns.',
    },
    advice: {
      up: 'Find one small thing within your reach and do it now, to remind yourself that you can still move.',
      rev: 'Trade "I can\'t" for "I haven\'t tried yet", and then try once, just to see.',
    },
  },

  // Nine of Swords
  'swords-09': {
    essence: 'At 3 a.m., every worry looks bigger than it is',
    keywords: {
      up: ['anxiety', 'sleepless nights', 'racing thoughts', 'self-reproach'],
      rev: ['easing worry', 'opening up', 'hidden fears', 'first light'],
    },
    general: {
      up: 'Heavy thoughts are circling you, most of all when night falls and nothing is left to distract you. The worry is real, but in the dark the mind enlarges everything many times over. Being afraid does not make you weak. Bring the worry into the light: write it down, tell someone you trust, and it will shrink back to its true size.',
      rev: 'The long night is thinning, and your fears no longer grip you as tightly as before. Or you may be hiding your worry so as not to burden anyone, which only makes it heavier in the silence. The worst you imagine is rarely what happens; let yourself feel lighter, and let others hold you up.',
    },
    love: {
      up: 'You lie awake spinning stories about love: what they think, where you went wrong, what comes next. Ask instead of guessing; most fears survive only while nobody has spoken.',
      rev: 'Insecurity in love eases once you dare to say what frightens you. If you still blame yourself for the past, treat yourself as gently as you treat the people you love.',
    },
    career: {
      up: 'Work pressure or money worries are following you into your sleep. In the morning, write them all down and separate what you can influence from what you cannot; the real list is usually much shorter.',
      rev: 'You are beginning to see the problem at work with calmer eyes, and it is less frightening than it was at midnight. Stop carrying it alone; talking with someone experienced will show you the next step.',
    },
    advice: {
      up: 'When thoughts spin late at night, write them down and promise to look at them again in daylight.',
      rev: 'Tell someone you trust the thing you have been carrying alone; a worry shared grows lighter.',
    },
  },

  // Ten of Swords
  'swords-10': {
    essence: 'The night has reached its lowest, and dawn begins',
    keywords: {
      up: ['painful ending', 'rock bottom', 'letting go', 'a chapter closes'],
      rev: ['getting back up', 'renewal', 'clinging to the past', 'mending wounds'],
    },
    general: {
      up: 'Something has truly ended, and ended in a way that hurts. There is no need to dress it up: this is heavy, and you are allowed to feel worn out. Yet because it has gone all the way to the end, nothing worse is left to wait for. The hardest part is behind you, and every step from here leads toward the light.',
      rev: 'You are getting back up after a hard fall, a little at a time. Strength returns slowly, and at moments you still want to hold on to what is over, or to keep retelling the story of that pain. Be patient with yourself. The worst really has passed; what remains is allowing yourself to believe you may begin again.',
    },
    love: {
      up: 'A relationship, or an old way of loving, has reached its end and left a lot of pain. Do not try to rescue what has closed; care for yourself first, because something kinder will find this empty space.',
      rev: 'Your heart is recovering from a break, though the scar is still new. Stop going back over whose fault it was, and notice the small signs that you are able to laugh again.',
    },
    career: {
      up: 'A project has collapsed, a role has closed, or a plan can no longer be saved. Accept that this chapter is finished, keep the lesson, and save your energy for the direction about to open instead of patching things up.',
      rev: 'After a major setback you are slowly rebuilding. Do not rush to take on too much to prove a point; each small thing done well now restores your faith in your own ability.',
    },
    advice: {
      up: 'Let what is over be over, and trust that the sky begins to lighten right after its darkest hour.',
      rev: 'Rise at your own pace, and stop telling the old story in a way that makes you smaller.',
    },
  },

  // Page of Swords
  'swords-11': {
    essence: 'Sharp eyes, and a head full of questions',
    keywords: {
      up: ['curiosity', 'quick wits', 'keen observation', 'eager to understand'],
      rev: ['speaking too soon', 'gossip', 'suspicion', 'all talk'],
    },
    general: {
      up: 'A hunger to understand is speaking up: you want to ask, to get to the bottom of things, to see the matter from several sides. It may be a quick-minded young person near you, or your own alertness waking. Watch closely, ask a great deal, and do not be shy about saying you do not know yet; truth favours those who look for it.',
      rev: 'Quickness is running ahead of judgement: words out before they are thought through, news passed on before it is checked, or vigilance tipping into suspicion. You may also have plenty of good ideas and none yet turned into action. Your mind is still sharp; it only needs a little patience and one target to aim at.',
    },
    love: {
      up: 'Affection begins with conversations that never seem to end and real curiosity about each other. Ask sincere questions and listen to the answers, rather than guessing or testing.',
      rev: 'Careless words, or a habit of dissecting every message, are stirring up needless trouble. Rumour and guesswork are not the truth; if you want to know something, ask the person directly.',
    },
    career: {
      up: 'A good time to learn something new, research thoroughly, ask pointed questions and try work that needs writing or analysis. You do not need to know it all; willingness to dig is already an edge.',
      rev: 'You talk about the plan more than you work on it, or speak up before you have the facts. Stay out of office gossip, double-check your information, and finish one thing first.',
    },
    advice: {
      up: 'Ask one more question before you conclude, and stay curious where you might have judged.',
      rev: 'Think before you speak, and pass on only what you have checked for yourself.',
    },
  },

  // Knight of Swords
  'swords-12': {
    essence: 'A mind like a gale, heading straight for the goal',
    keywords: {
      up: ['drive', 'directness', 'quick thinking', 'pursuing a goal'],
      rev: ['haste', 'sharp tongue', 'not listening', 'scattered direction'],
    },
    general: {
      up: 'A strong current of mental energy is pushing you forward: you know what you want and you do not intend to wait. Directness and speed are assets right now, cutting through hesitation and letting you say what needs saying. Just remember to look around as you charge, so your resolve does not knock over the people on your side.',
      rev: 'The pace has outrun your control: decisions made too fast, words too sharp, or leaping into a debate before the other person has finished. Or you are full of will but keep changing course and arrive nowhere. That force is still valuable; slow down a beat so your thinking can catch up with your actions.',
    },
    love: {
      up: 'Someone enters your life full of confidence and says plainly what they want, or you are the one ready to speak without detours. Such clarity is precious, as long as you leave room for the other person’s pace.',
      rev: 'Words that outrun thought can wound someone you love, and warmth that comes and goes too fast leaves people confused. Slow down and listen; winning an argument brings nobody closer.',
    },
    career: {
      up: 'You have the momentum to drive a goal forward: make your case, settle on an approach, clear the backlog for good. Act decisively, but spend a few minutes checking details and figures before you hit send.',
      rev: 'Rushing is producing mistakes, and overly blunt feedback may be making colleagues wary of you. Plan before you run, and ask for other views before treating a decision as settled.',
    },
    advice: {
      up: 'Go forward for what you believe is right, and carry kindness inside every direct word.',
      rev: 'Count to ten before you answer, and ask whether what you are about to say will help.',
    },
  },

  // Queen of Swords
  'swords-13': {
    essence: 'Seeing clearly, speaking truly, staying kind',
    keywords: {
      up: ['clear sight', 'honesty', 'independence', 'firm boundaries'],
      rev: ['coldness', 'bitterness', 'a guarded heart', 'isolation'],
    },
    general: {
      up: 'Experience has given you a clear gaze: you can tell what is real from what is merely well phrased. This is a time to trust your judgement, say plainly what needs saying, and keep healthy boundaries. Your directness is not cold; it comes from a heart that has known pain and therefore values the truth.',
      rev: 'The shield of reason is raised too high: you use sharp words to keep your distance, or close your heart over hurts that have not eased. Bottled-up feeling may also be clouding a judgement that is normally very clear. Your clear-headedness is still your gift; with a little warmth alongside, honest words reach people more easily.',
    },
    love: {
      up: 'You know what you need and will not accept less than sincerity. Single or partnered, be truthful about your needs and limits; the right person will treasure that clarity.',
      rev: 'Afraid of being hurt again, you keep people outside the door or cover sadness with criticism. Try showing a little softness; being understood starts with daring to be seen.',
    },
    career: {
      up: 'A sharp analytical mind and a sense of fairness make your judgement trustworthy, above all in work that demands candour: reviewing, negotiating, editing. Trust your expertise and state your terms clearly.',
      rev: 'Your criticism is accurate, yet the delivery may be making others shrink back, or you set yourself apart believing nobody does it as well. One word of recognition before the feedback changes the whole exchange.',
    },
    advice: {
      up: 'Speak your truth clearly and kindly, then hold the boundary you have set.',
      rev: 'Lower the shield a little, and let compassion speak alongside your reason.',
    },
  },

  // King of Swords
  'swords-14': {
    essence: 'Steady reason, and words that carry weight',
    keywords: {
      up: ['reason', 'fairness', 'credibility', 'clear thinking'],
      rev: ['domineering', 'harsh standards', 'manipulative words', 'rigid logic'],
    },
    general: {
      up: 'This situation calls for a cool head and a clear principle. You are able to separate feeling from fact, weigh each side fairly and reach a decision you are willing to answer for. It may point to a knowledgeable mentor beside you, or to a moment when you should trust your own voice of reason.',
      rev: 'The power of argument is being overused: turning into control, severity, or words used to overpower others. Or you think a great deal and dare not decide, or let principle crowd out compassion. Real wisdom includes knowing how to listen; let fairness lead in place of the need to be in charge.',
    },
    love: {
      up: 'Love now asks for maturity, and for words matched by actions. A calm, dependable person may be at your side; talk through what matters together, with respect and clarity.',
      rev: 'Logic is winning while feeling is left outside the door: too much analysing, judging too quickly, or one person always having to be right. Ask how the other person feels before you reach a conclusion.',
    },
    career: {
      up: 'A time to lead with expertise and clear thinking: decide on the facts, set plain rules, and say what you will do. For anything important, sound out someone experienced before you commit.',
      rev: 'An overly rigid style, or a habit of having to be right, is making people reluctant to speak. Be careful too with anyone using smooth arguments to hurry your decision; ask for everything clearly in writing.',
    },
    advice: {
      up: 'Decide by facts and principles, then stand behind what you have said.',
      rev: 'Use your reason to understand people, not to defeat them, and listen before you judge.',
    },
  },
};

export default text;
