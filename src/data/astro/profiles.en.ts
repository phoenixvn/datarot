/** Profiles of the 12 zodiac signs (Western tropical astrology) — English. */
import type { SignId } from '@/core/types';
import type { SignProfile } from './types';

const profiles: Record<SignId, SignProfile> = {
  aries: {
    tagline: 'The first spark of the zodiac',
    summary:
      "Aries is cardinal fire that waits for nobody's green light: you see a road and take it, see a task and start. You live fast, direct and honest, trusting instinct over long calculation. That energy is at its best when it is spent on something you truly believe in.",
    strengths: ['Brave beginnings', 'Honest in word and deed', 'Full of enthusiasm', 'Decisive when it counts'],
    challenges: ['Growing more patient', 'Listening before reacting', 'Finishing what you start', 'Cooling down when angry'],
    love: "In love you take the lead and bring heat, preferring to say what you feel than leave anyone guessing. The bond lasts longer when you give each other quiet spells, so the fire doesn't burn through too fast.",
    work: 'You suit work that needs someone to go first, decide quickly and take the hard part. Find teammates who are good at finishing so your ideas make it over the line.',
    mantra: 'I dare to begin, and I have the patience to keep going.',
  },
  taurus: {
    tagline: 'A steady garden that blooms in season',
    summary:
      "Unhurried, solid and made to savour — Taurus is earth at its most fixed. You build things layer by layer and trust what can be touched, tasted and kept. Your calm is a shelter for many people, as long as it doesn't harden into reluctance to change.",
    strengths: ['Steady and dependable', 'Practical, good with resources', 'Knows how to enjoy life', 'Calm in rough weather'],
    challenges: ['Opening up to change', 'Loosening a stubborn grip', 'Sharing instead of holding tight', 'Trying life outside the comfort zone'],
    love: 'You love by showing up: a warm meal, a long hug, a promise kept. You take your time opening your heart, and once you have chosen you attach very deeply.',
    work: 'Persistence, an eye for beauty and skilled hands are your working capital. A steady rhythm carries you far, especially if you test a new method now and then.',
    mantra: 'I am grounded, and I allow myself to change.',
  },
  gemini: {
    tagline: 'A curious breeze carrying a thousand stories',
    summary:
      'With the quality of mutable air, Gemini is quick-witted, hungry to understand and never short of one more question. You link idea to idea and person to person, and life is most alive while there is still something to learn. Having many interests is a gift once you choose which deserve a longer stay.',
    strengths: ['Quick mind, fast learner', 'Charming communicator', 'Adapts on the spot', 'Funny, a natural connector'],
    challenges: ['Focusing on one thing', 'Going deep, not just wide', 'Keeping your word', 'Letting the mind rest'],
    love: 'You fall for conversation: someone who makes you laugh and think at once is reason enough to stay. Affection grows when you share the hard-to-say things as well as the entertaining ones.',
    work: 'Writing, teaching, selling, media — wherever words and quick reflexes matter, you have a stage. A very short priority list stops your own ideas from pulling you in every direction.',
    mantra: 'I stay curious about the world and fully present in this moment.',
  },
  cancer: {
    tagline: 'Moonlight that shows the way home',
    summary:
      'In Cancer, water does not sit still; it moves on its own initiative toward whoever needs shelter — that is the cardinal side of this sign. You remember long, love deeply and sense with fine accuracy what others need. The hard shell is simply how you look after a soft heart.',
    strengths: ['Tender and nurturing', 'Finely tuned intuition', 'Devoted to loved ones', 'Makes people feel safe'],
    challenges: ['Saying what you need', 'Letting old stories go gently', 'Staying open when hurt', 'Caring for yourself too'],
    love: 'Attentive care is your love language, and you need to feel safe before opening all the way. Say what you need out loud instead of hoping silence will explain it.',
    work: 'Work that nurtures people, keeps memory alive or builds a team that feels like family suits you well. Your read on people is an advantage, especially once your boundaries are clear.',
    mantra: 'I shelter others without leaving myself behind.',
  },
  leo: {
    tagline: 'A small sun that warms the whole room',
    summary:
      "Leo's fire is fixed fire: warm, radiant and very long-burning. You are here to create, to lead from the heart and to remind everyone that joy is serious business. Your light becomes truly generous once there is nothing left to prove.",
    strengths: ['Generous and warm', 'Confident, inspiring', 'Vividly creative', 'Loyal to your people'],
    challenges: ['Sharing the stage', 'Taking feedback lightly', 'Self-belief without applause', 'Softening when pride is stung'],
    love: 'Lavish and romantic, you like making the one you love feel truly special. You need to be seen and cherished too — say so; there is nothing to be shy about.',
    work: 'Leading, performing or any place that calls for confidence and vision is your home ground. A fine leader also knows how to make the whole team glow.',
    mantra: 'I shine from the heart and invite others to shine too.',
  },
  virgo: {
    tagline: 'Careful hands that make small things precious',
    summary:
      'Observant, practical and forever finding a way to make things a little better: Virgo is mutable earth. You catch details others miss and show you care through concrete acts. That analytical mind serves best when you are as gentle with yourself as you are with everyone else.',
    strengths: ['Thorough and thoughtful', 'Sharp analysis', 'Devoted helper', 'Humble and reliable'],
    challenges: ['Settling for good enough', 'Easing self-criticism', 'Asking for help when overloaded', 'Seeing the whole picture'],
    love: 'Your affection lives in small, lasting things: remembering habits, handling the hard part early, turning up on time. Let your person love the parts of you that you consider unfinished.',
    work: 'Precision, clear process and a spirit of service bring out your best. Knowing when good enough is enough saves your strength for what truly needs your thoroughness.',
    mantra: 'I do small things well and treat myself gently.',
  },
  libra: {
    tagline: 'The scales that keep harmony between differences',
    summary:
      'Libra begins things with an invitation, a conversation, a handshake — that is cardinal air. Sensitive to beauty and to fairness, you keep trying to see a question from both sides. The harmony you look for is more complete when your own voice is part of it.',
    strengths: ['Tactful, a good listener', 'Fair-minded and reasonable', 'Refined sense of beauty', 'Natural mediator'],
    challenges: ['Deciding more firmly', 'Daring to say no', 'Fearing friction less', 'Valuing your own needs'],
    love: 'Partnership is what you do most naturally: talking things through, making a shared life beautiful. Love grows sturdier when you voice your disagreement instead of keeping the peace at any price.',
    work: 'Where tact and a balanced eye are needed — negotiation, design, counsel — you work with natural ease. Giving your choices a deadline keeps you from weighing them forever.',
    mantra: 'I choose harmony and still keep my own voice.',
  },
  scorpio: {
    tagline: 'Deep water, quiet and powerful',
    summary:
      'Deep, still and slow to change course: fixed water gives Scorpio its backbone. You want the whole truth rather than the surface, and you will walk through the dark to find it. Your greatest strength is the ability to renew yourself after every breaking point.',
    strengths: ['Deep and resilient', 'Fiercely loyal', 'Sees to the core', 'Steady in a crisis'],
    challenges: ['Trusting a little at a time', 'Loosening control', 'Forgiving to feel lighter', 'Asking instead of testing'],
    love: 'When you love, you love all the way and hope for a bond with nothing half-hearted in it. Real intimacy arrives when you let your person see the tender parts instead of watching from behind armour.',
    work: 'Research, investigation, psychology, crisis work: you are strong wherever intense focus and steady nerves are required. Spend that stamina on goals worth having, not on winning for its own sake.',
    mantra: 'I release what is finished and grow from my own depth.',
  },
  sagittarius: {
    tagline: 'An arrow loosed toward the horizon',
    summary:
      'Free-spirited and optimistic, Sagittarius carries a mutable fire that always faces the next horizon. You look for meaning through long journeys, good books and frank conversation. Your freedom runs deeper when there is something worth coming back to.',
    strengths: ['Optimistic and open', 'Loves to learn and explore', 'Frank and honest', 'Wide-angle vision'],
    challenges: ['Seeing commitments through', 'Telling the truth kindly', 'Minding the details', 'Staying when things slow down'],
    love: 'You are looking for a fellow traveller, not a keeper: someone to laugh, roam and grow with. Commitment takes nothing from your freedom when each of you leaves the other some open sky.',
    work: 'Teaching, travel, publishing or starting ventures suit you because they let you look far and say what you believe. Break big goals into short stages so the enthusiasm lasts the distance.',
    mantra: 'I trust the journey and learn from every stretch of road.',
  },
  capricorn: {
    tagline: "Time's patient mountain climber",
    summary:
      'In Capricorn, earth turns cardinal: it starts with a plan and finishes with discipline. You take responsibility seriously, respect time and believe anything worthwhile takes effort. The summit means more when you let yourself pause and take in the view.',
    strengths: ['Disciplined and persistent', 'Responsible', 'Practical long-range planner', 'Steadier as it gets harder'],
    challenges: ['Allowing yourself to rest', 'Being less hard on yourself', 'Showing more feeling', 'Enjoying the climb itself'],
    love: 'Slow and sure, you show love through commitment and concrete acts more than pretty words. With a little softness and a few things said aloud, your person can feel what you have been quietly building.',
    work: "You have a foundation-builder's gifts: managing, planning, making something that lasts. Success comes more naturally when achievement is not the only measure of your worth.",
    mantra: "I keep climbing step by step and take pride in how far I've come.",
  },
  aquarius: {
    tagline: "Bringing tomorrow's ideas into today",
    summary:
      'Aquarius is fixed air — an independent mind, far-sighted and loyal to its ideals. You care about the collective and enjoy questioning what everyone else takes for granted. Your difference reaches people more easily when it travels with a warm heart.',
    strengths: ['Inventive and original', 'Independent thinker', 'Humane, community-minded', 'Open to the new'],
    challenges: ['Getting closer to feelings', 'Flexing toward other views', 'Standing less apart from people', 'Turning ideas into action'],
    love: "Friend first, lover second: you need someone who respects freedom and shares your ideals. Things warm up when you leave the observer's seat and put your feelings into words.",
    work: 'Vision and innovation are what you bring, whether in technology, science or social causes. Big ideas need real people to carry them; take the time to understand yours.',
    mantra: 'I am fully myself and I contribute to something larger than me.',
  },
  pisces: {
    tagline: 'A dream that swims between two shores',
    summary:
      'The mutable water of Pisces is soft, imaginative and quick to absorb the feeling around it. You pick up what nobody has said and turn it into compassion, music or a story. A small daily anchor keeps the sea inside you from carrying you off.',
    strengths: ['Compassionate and selfless', 'Rich imagination', 'Keen intuition', 'Adaptable and forgiving'],
    challenges: ['Holding clear boundaries', 'Facing things, not drifting away', 'Staying anchored in reality', 'Trusting your own choices'],
    love: 'Once you fall for someone, you readily see their best and give without keeping count. Love who they really are as well, and keep a corner of your own in which to recharge.',
    work: 'Your rare empathy is precious in art, healing, care and any work that needs imagination. Set hours and a few fixed habits help inspiration become finished pieces.',
    mantra: 'I trust my intuition and keep my feet on the ground.',
  },
};

export default profiles;
