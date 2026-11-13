/**
 * The "big three" of a natal chart — Sun, Moon and Ascendant through the 12 signs (English).
 * Sun: identity and vitality · Moon: emotional needs · Ascendant: first impression and way into life.
 */
import type { SignId } from '@/core/types';
import type { PlacementTexts } from './types';

const placements: PlacementTexts = {
  sun: {
    aries:
      'You feel most alive going first: opening a road, taking a dare, saying what nobody else would. Your vitality lives in action, so begin and adjust along the way. That courage is at its most radiant when it serves something bigger than winning.',
    taurus:
      'Steadiness is your core: you know what you value and tend it patiently until it grows. Very real things — a good meal, green places, work done by hand — refill your energy. People come to you for a calm they can rely on.',
    gemini:
      'Curiosity is your heartbeat; while you are learning, asking and telling, you feel exactly like yourself. Every new idea, and every person to trade it with, wakes you up. Your gift is turning tangled things into plain words that help people understand one another.',
    cancer:
      'Who you are is bound up with what you care for and keep: a home, your people, a good memory. You are strong when your heart is settled, so respect the tides of your moods. Your sensitivity is loveliest when it becomes a place others can lean on.',
    leo:
      'Self-expression is what you are made for: creating, playing, loving wholeheartedly and leading with warmth. Do the things that make you proud of yourself — healthy pride is your fuel. Your spotlight is widest when it also lights up the talent standing next to you.',
    virgo:
      'At your centre is the wish to be useful: noticing what is off and quietly making it better. A day with a clear rhythm and meaningful work for your hands is when you feel most vital. Dedication makes you valuable, and you remain valuable before anything is perfect.',
    libra:
      'You discover yourself through other people: in dialogue, in collaboration, in lovely things made together. Harmonious surroundings and fair relationships keep you full of life. Your talent is helping two sides understand each other — worth even more when you hold on to your own view.',
    scorpio:
      'Skimming the surface is not you; whatever you care about, you need to follow to the bottom. Your life force is intense and self-renewing: after each letting-go you return stronger. Use that penetrating insight to heal and transform, not to control.',
    sagittarius:
      'You are a seeker: of new horizons, of meaning, of a truth wide enough to believe in. Hope raises you, while repetition slowly wilts you. When you share what the road has taught you, you rekindle faith in the people around you.',
    capricorn:
      'You know who you are by what you have built and the promises you have kept. Long-range goals give you rare stamina, and you grow lighter and more confident with every year. That maturity is a support and an example for those coming after you.',
    aquarius:
      'Free to think differently, act differently and stand for what you believe is right — that is when you are most yourself. Ideas energise you, as does belonging to a community with a shared purpose. Your unusual angle is most valuable when it opens a way for many.',
    pisces:
      'The line between you and the world is thin, so you sense more than the eye can see. Imagination, art, inner life and stretches of quiet solitude are your wellspring. Your empathy reaches people most deeply when you also know how to come back and tend yourself.',
  },
  moon: {
    aries:
      'Your feelings arrive fast and hot, then pass like a summer downpour. You feel at ease when you can show them honestly, without holding back or talking around it. When you are churned up, moving your body or starting one small task settles you faster than any advice.',
    taurus:
      'Your heart needs stability: an even rhythm, a familiar room, people who stay the same from one day to the next. Home, for you, is good food, a warm blanket and nobody rushing you. When uneasy, you soothe yourself with things you can hold — cooking, plants, a very long hug.',
    gemini:
      'Words are how you untangle feelings: only once they are spoken, written or texted to someone does your chest loosen. Belonging comes from conversations that never quite end and a person willing to hear you think aloud. When restless, try a journal or a walk around the block so the thoughts can settle.',
    cancer:
      'Your inner life runs deep and moves like the tide; you remember for years the feeling of being looked after. Home is your centre — a familiar corner, childhood food, loved ones close by. When tired, you need to retreat to the nest for a while so your heart can mend.',
    leo:
      'Love has to be shown to you plainly: a sincere compliment, a proud look meant for you. You feel at home in the middle of warm arms, free to spoil the people you care about. When low, play, sing, make something — childlike delight freshens you fastest.',
    virgo:
      "Order calms you: when things are in their place, feelings breathe more easily too. You feel loved through small attentions and care for others the same way. When worried, tidying a corner of the desk or writing a list helps — just don't let it turn into blaming yourself.",
    libra:
      'Only when the atmosphere is kind are you at ease; tension between people costs you more sleep than your own troubles. A beautiful space and someone to share it with is what your heart calls home. When off balance, turn to music and beauty, and ask yourself: what do I actually want?',
    scorpio:
      'You feel everything intensely yet rarely show it; trust is something you hand over slowly. Safety, for you, is one person discreet and real enough that you can drop your guard. In heavy moments, privacy and naming the feeling precisely help you recover.',
    sagittarius:
      'Confined, you suffocate; free, you are wonderfully warm — your feelings need room. Home can be anywhere with an open sky, laughter and something new to discover. When sad, a change of scene, some fresh air or a broader perspective is how you lift yourself back up.',
    capricorn:
      "You are used to carrying things alone and seldom let feelings interrupt what needs doing. Certainty settles you: a clear plan, reliable people, a foundation that doesn't shake. When wobbly, you steady yourself by putting things back in order; remember that being cared for is a legitimate need too.",
    aquarius:
      "You tend to step back and understand a feeling before actually feeling it, which can look like distance. You are most comfortable among friends who respect your difference and don't ask too much. When overloaded, some space of your own and an interesting idea bring you back into balance.",
    pisces:
      "Like a sponge, you soak up other people's feelings, and their joys and sorrows easily become yours. Where you belong is somewhere gentle: low music, soft light, a person who doesn't judge. When your heart turns cloudy, water, sleep, art and minutes alone help it run clear again.",
  },
  asc: {
    aries:
      'People meet your energy first: a quick stride, plain speech, eyes that look ready. Your instinct in any situation is to dive in, try it, and work out the rest afterwards. The front door of your chart has “dare” written on it — just add one breath before reacting.',
    taurus:
      "The first impression you leave is calm and pleasant; your voice and manner put others at ease. You approach life unhurriedly: look closely, think it over, then take solid steps. That slow tempo is a strength, provided you don't stand still too long in front of something new.",
    gemini:
      'You walk into a room with a question and a smile; people read you as bright, youthful and easy to talk to. Your natural reflex is to find out, connect and try several directions at once. This entrance opens very wide — choose a few rooms to stay in longer.',
    cancer:
      'At first glance you seem soft-spoken and a little reserved; you like to sense the mood before you speak. Intuition leads the way: you circle and test the ground, then come closer. Whoever gets past the first shell meets someone unusually warm and protective.',
    leo:
      'Your presence is hard to miss: upright posture, a wide smile, a charming touch of drama. You greet life wholeheartedly and generously, as if each day deserved a celebration. Others naturally look your way — use that pull to encourage them.',
    virgo:
      'People tend to see you as neat, courteous and alert to the smallest detail. Faced with anything, you observe, analyse and look for where you can help. Behind the polish is a wish to get it right; sometimes just step in before everything is perfect.',
    libra:
      'Grace and good manners are what people notice first; you know how to make others comfortable. Whatever comes up, you look for common ground and weigh each side before choosing a path. This doorway invites companionship — remember your own wishes need a place in it too.',
    scorpio:
      'You make a strong impression without saying much: a deep gaze, privacy, a magnetism that is hard to name. You hear what goes unsaid and give your trust only once you understand a person well. That caution protects you, while selective openness leads you to connections that deserve you.',
    sagittarius:
      'Openness and a hearty laugh arrive a step ahead of you; everyone finds you approachable and glad to be alive. You live as though on an adventure, trusting it will work out and that there is always something good to learn. With a little more attention to detail, your journeys become more complete.',
    capricorn:
      'On first meeting you come across as serious and composed, sometimes older than your years. Everything, for you, is like climbing a mountain: look at the peak, plan the route, then keep going step by step. The better people know you, the more they find deadpan humour and a dependable heart behind the stern look.',
    aquarius:
      'Your distinctive note shows from the first minute; people find you friendly yet interestingly detached. You habitually look at things from another angle and are willing to try what nobody has tried. Keep that independence, and leave the door ajar for others to come closer.',
    pisces:
      'There is something dreamy and gentle about you that makes people open up; you are like a soft mirror reflecting whoever you are talking with. You go with the current and trust what you sense rather than force things your way. A few clear boundaries let you stay tender without losing yourself.',
  },
} satisfies Record<'sun' | 'moon' | 'asc', Record<SignId, string>>;

export default placements;
