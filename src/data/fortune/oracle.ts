/** Crystal-ball answers: short, atmospheric, and unambiguous in tone. Authored as vi/en pairs so both stay parallel. */
import type { Locale } from '@/core/types';
import type { OracleAnswer } from './types';

type Tone = OracleAnswer['tone'];

/** [tone, vi, en] */
const PAIRS: readonly (readonly [Tone, string, string])[] = [
  ['yes', 'Có. Sao trời đang nghiêng về phía bạn.', 'Yes. The stars are leaning your way.'],
  ['yes', 'Chắc chắn rồi, cứ bước tới.', 'Certainly. Step forward.'],
  ['yes', 'Sương đã tan, câu trả lời là có.', 'The mist has cleared: yes.'],
  ['yes', 'Trăng gật đầu với điều bạn hỏi.', 'The moon nods to your question.'],
  ['yes', 'Đúng vậy, và sớm hơn bạn nghĩ.', 'Yes, and sooner than you think.'],
  ['yes', 'Cánh cửa ấy đang mở chờ bạn.', 'That door stands open for you.'],
  ['yes', 'Có, trái tim bạn đã biết từ lâu.', 'Yes. Your heart has known for a while.'],
  ['yes', 'Gió thuận rồi, hãy giương buồm.', 'The wind is fair. Raise the sail.'],
  ['yes', 'Ngọn lửa trong cầu sáng rực: được.', 'The flame in the glass burns bright: yes.'],
  ['yes', 'Mọi dấu hiệu đều nói có.', 'Every sign says yes.'],
  ['yes', 'Hãy tin, điều ấy sẽ thành.', 'Trust it. This will come to pass.'],
  ['yes', 'Có, hãy bắt đầu ngay hôm nay.', 'Yes, so begin today.'],
  ['yes', 'Vì sao sáng nhất vừa trả lời: có.', 'The brightest star just answered: yes.'],

  ['no', 'Không. Đêm nay các vì sao im lặng.', 'No. The stars are silent tonight.'],
  ['no', 'Không phải bằng con đường này.', 'Not by this road.'],
  ['no', 'Quả cầu tối lại: không nên.', 'The glass darkens: better not.'],
  ['no', 'Không, hãy để điều ấy trôi qua.', 'No. Let this one pass.'],
  ['no', 'Trăng quay mặt đi, câu trả lời là không.', 'The moon turns away: no.'],
  ['no', 'Cánh cửa này đã khép.', 'This door is closed.'],
  ['no', 'Đừng, bạn xứng đáng với điều khác.', "Don't. You deserve something else."],
  ['no', 'Không, và như thế lại là may.', 'No, and that is a mercy.'],
  ['no', 'Gió ngược rồi, hãy quay thuyền.', 'The wind is against it. Turn the boat.'],
  ['no', 'Mọi dấu hiệu đều khuyên dừng lại.', 'Every sign says stop.'],
  ['no', 'Không phải lần này.', 'Not this time.'],
  ['no', 'Ngọn lửa tắt lịm: không.', 'The flame gutters out: no.'],
  ['no', 'Hãy buông, điều ấy không dành cho bạn.', 'Let go. This is not meant for you.'],

  ['maybe', 'Sương còn dày, hãy hỏi lại sau.', 'The mist is thick. Ask again later.'],
  ['maybe', 'Chưa rõ, câu trả lời vẫn đang thành hình.', 'Unclear. The answer is still taking shape.'],
  ['maybe', 'Tùy vào bước tiếp theo của bạn.', 'It depends on your next step.'],
  ['maybe', 'Có thể, nếu bạn đủ kiên nhẫn.', 'Perhaps, if you are patient.'],
  ['maybe', 'Trăng mới nửa vầng, chưa thể nói.', 'The moon is half-lit. Too soon to say.'],
  ['maybe', 'Quả cầu xoay mãi chưa dừng.', 'The glass keeps turning and will not settle.'],
  ['maybe', 'Hãy đợi thêm một con trăng.', 'Wait one more moon.'],
  ['maybe', 'Câu hỏi này cần được hỏi khác đi.', 'This question wants asking another way.'],
  ['maybe', 'Hai lối đều mở, bạn là người chọn.', 'Both paths are open. You choose.'],
  ['maybe', 'Còn một điều bạn chưa biết.', 'There is one thing you do not know yet.'],
  ['maybe', 'Các vì sao còn đang bàn bạc.', 'The stars are still conferring.'],
  ['maybe', 'Lòng bạn chưa yên nên chưa thấy rõ.', 'Your heart is unsettled. The view is clouded.'],
  ['maybe', 'Thời gian sẽ trả lời thay tôi.', 'Time will answer in my place.'],
];

export const ORACLE: Record<Locale, OracleAnswer[]> = {
  vi: PAIRS.map(([tone, text]) => ({ tone, text })),
  en: PAIRS.map(([tone, , text]) => ({ tone, text })),
};
