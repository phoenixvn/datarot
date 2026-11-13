/**
 * Bộ Tiền (Pentacles) — nguyên tố Đất: thân thể, công việc, tiền bạc, nhà cửa, tay nghề, sự an ổn lâu dài.
 * Lời giải bài tiếng Việt cho 14 lá, theo truyền thống Rider–Waite–Smith, xưng hô với người đọc là "bạn".
 * Lá ngược không phải là "nghĩa trái ngược": đó là cùng một nguồn năng lượng đang bị chặn, chậm lại,
 * quay vào trong, đi quá đà hoặc đang được buông ra. Chuyện tiền bạc chỉ nói ở mức chung, không phải lời khuyên tài chính.
 */
import type { CardId, CardText } from '@/core/types';

const text: Record<CardId, CardText> = {
  // Át Tiền (Ace of Pentacles)
  'pentacles-01': {
    essence: 'Một hạt giống tốt vừa được đặt vào tay bạn',
    keywords: {
      up: ['cơ hội thực tế', 'khởi đầu vững', 'hạt giống', 'thịnh vượng'],
      rev: ['lỡ cơ hội', 'thiếu chuẩn bị', 'nền chưa vững', 'chậm nảy mầm'],
    },
    general: {
      up: 'Một cơ hội rất thực tế đang đến với bạn: một công việc, một nguồn thu, một thói quen tốt hay một nơi chốn để bắt rễ. Nó còn nhỏ như hạt giống, nhưng đất đang tốt và thời điểm đang thuận. Điều nó cần ở bạn là sự chăm chút đều tay chứ không phải phép màu.',
      rev: 'Cơ hội có đó nhưng chưa bén rễ được: có thể bạn chưa kịp chuẩn bị, kế hoạch còn thiếu nền, hoặc bạn mải lo xa nên chưa dám gieo. Cũng có khi một lời hứa nghe hấp dẫn lại chưa đủ chắc chắn. Hạt giống chưa mất đi đâu cả; nó chỉ cần bạn xem lại đất trước khi trồng.',
    },
    love: {
      up: 'Một mối quan hệ có nền tảng thật đang bắt đầu, hoặc tình cảm hiện tại bước sang giai đoạn vững vàng và thiết thực hơn. Tình yêu lúc này được thể hiện qua việc làm cụ thể nhiều hơn lời nói.',
      rev: 'Tình cảm có tiềm năng nhưng chưa có đất để lớn, có thể vì ai đó quá bận hoặc chưa sẵn lòng đầu tư thời gian. Hãy xem mình có đang đợi sự chắc chắn tuyệt đối rồi mới chịu mở lòng không.',
    },
    career: {
      up: 'Một lời mời làm việc, một hợp đồng hay một nguồn thu mới đang mở ra, và nền của nó khá chắc. Hãy đón nhận bằng sự nghiêm túc: tìm hiểu kỹ, bắt đầu gọn gàng và vun đắp từng chút một.',
      rev: 'Một cơ hội trôi qua vì bạn chần chừ, hoặc một dự định chưa đủ nền để triển khai. Trước khi bước tiếp, hãy xem lại kế hoạch và thói quen chi tiêu của mình, rồi bắt đầu lại từ một việc nhỏ mà chắc.',
    },
    advice: {
      up: 'Hãy nhận lấy cơ hội này và làm ngay một việc cụ thể để nó có chỗ bén rễ trong đời sống của bạn.',
      rev: 'Bạn đừng vội gieo khi đất chưa sẵn; dành tuần này để chuẩn bị cho kỹ rồi hãy bắt đầu.',
    },
  },

  // Hai Tiền (Two of Pentacles)
  'pentacles-02': {
    essence: 'Giữ nhịp giữa những điều cùng lúc cần đến bạn',
    keywords: {
      up: ['cân bằng', 'linh hoạt', 'xoay xở', 'ưu tiên'],
      rev: ['quá tải', 'rối việc', 'mất nhịp', 'ôm đồm'],
    },
    general: {
      up: 'Bạn đang cùng lúc giữ nhiều thứ trên tay: công việc, gia đình, các khoản phải lo, và cả thời gian cho riêng mình. Mọi thứ vẫn ổn vì bạn đủ linh hoạt để xoay theo từng nhịp lên xuống. Bí quyết lúc này là nhẹ tay và vui vẻ, chứ đừng gồng lên mà giữ.',
      rev: 'Nhịp tung hứng đang nhanh hơn sức của bạn, và vài thứ bắt đầu rơi: một lời hẹn bị quên, một khoản chi vượt tay, một giấc ngủ bị cắt bớt. Bạn không kém đi; chỉ là bạn đang ôm nhiều hơn mức một người có thể giữ. Đặt bớt xuống một thứ là cách lấy lại nhịp, không phải thua cuộc.',
    },
    love: {
      up: 'Hai bạn đang học cách dành chỗ cho nhau giữa lịch làm việc và trăm thứ phải lo. Chút linh hoạt và khiếu hài hước sẽ giúp tình cảm vẫn nhẹ nhàng dù ngày nào cũng bận.',
      rev: 'Tình cảm đang bị xếp sau quá nhiều việc khác, và người kia bắt đầu thấy mình chỉ còn là một mục trong danh sách. Hãy nói thật về quỹ thời gian của bạn rồi cùng nhau sắp lại thứ tự ưu tiên.',
    },
    career: {
      up: 'Nhiều đầu việc, nhiều vai trò hoặc thu chi lên xuống đang đòi bạn xoay xở khéo. Bạn làm được, miễn là theo dõi sát dòng tiền ra vào và giữ cho mình một khoảng dự phòng để thở.',
      rev: 'Lịch làm việc chồng chéo và chuyện thu chi bắt đầu rối vì bạn nhận quá nhiều thứ một lúc. Hãy ghi hết ra giấy, chọn việc nào quan trọng nhất, rồi mạnh dạn hoãn hoặc từ chối phần còn lại.',
    },
    advice: {
      up: 'Giữ cho mình mềm mại như nước; việc nào đến lượt thì bạn dồn tâm cho việc ấy, từng thứ một.',
      rev: 'Hôm nay bạn hãy đặt xuống một thứ không thật sự cần, để đôi tay kịp giữ chắc những thứ còn lại.',
    },
  },

  // Ba Tiền (Three of Pentacles)
  'pentacles-03': {
    essence: 'Việc lớn thành hình khi nhiều bàn tay cùng góp',
    keywords: {
      up: ['hợp tác', 'tay nghề', 'học hỏi', 'được công nhận'],
      rev: ['lệch pha', 'làm ẩu', 'thiếu phối hợp', 'cái tôi'],
    },
    general: {
      up: 'Tay nghề của bạn đang được nhìn thấy, và công việc tiến xa hơn khi bạn làm cùng người khác. Mỗi người góp một phần hiểu biết, và kết quả vững hơn hẳn những gì một mình ai làm được. Đây là lúc tốt để học từ người giỏi và để người khác góp ý cho việc của bạn.',
      rev: 'Mỗi người đang kéo một hướng, hoặc công việc bị làm cho xong chứ chưa được làm cho tới. Có thể bạn thấy công sức mình không ai ghi nhận, hay ngược lại, khó mở lòng nghe góp ý. Chất lượng sẽ trở lại khi mọi người thống nhất được đang cùng xây điều gì.',
    },
    love: {
      up: 'Tình cảm lúc này được xây bằng những việc làm chung: cùng lên kế hoạch, cùng chia việc nhà, cùng vun một mục tiêu. Nếu còn độc thân, bạn dễ gặp người hợp ý qua công việc hoặc một lớp học.',
      rev: 'Một người đang gánh phần nhiều hơn trong việc vun vén, còn người kia chưa thật sự góp tay. Thay vì trách móc, hãy nói rõ mỗi người mong nhận được gì và sẵn lòng góp vào những gì.',
    },
    career: {
      up: 'Năng lực của bạn được đồng nghiệp và cấp trên ghi nhận, và các dự án chung đang chạy tốt. Hãy tiếp tục trau dồi nghề, chủ động hỏi người đi trước và coi trọng phần việc của từng người trong nhóm.',
      rev: 'Nhóm thiếu ăn ý, vai trò chưa rõ ràng, hoặc bạn đang làm việc dưới mức mình có thể. Một buổi ngồi lại để phân việc cho minh bạch và thống nhất tiêu chuẩn sẽ gỡ được nhiều hơn bạn nghĩ.',
    },
    advice: {
      up: 'Bạn hãy mời thêm một người cùng nhìn vào việc mình đang làm; góc nhìn của họ sẽ làm nó tốt hơn.',
      rev: 'Trước khi làm tiếp, bạn nên hỏi lại cả nhóm xem mọi người có đang hình dung cùng một kết quả không.',
    },
  },

  // Bốn Tiền (Four of Pentacles)
  'pentacles-04': {
    essence: 'Nắm cho chắc, nhưng nhớ chừa chỗ cho điều mới',
    keywords: {
      up: ['giữ gìn', 'tiết kiệm', 'an toàn', 'kiểm soát'],
      rev: ['nới tay', 'buông bớt', 'tiêu quá tay', 'sợ thiếu'],
    },
    general: {
      up: 'Bạn đang giữ rất chặt những gì mình có: tiền bạc, thói quen, chỗ đứng, hay cả cảm xúc. Sự cẩn trọng ấy đã giúp bạn vững vàng và là điều đáng quý. Chỉ cần để ý xem mình đang giữ gìn hay đang sợ mất, vì bàn tay nắm quá chặt thì cũng khó đón thêm điều gì.',
      rev: 'Bàn tay bạn đang dần nới ra, và điều đó có thể đi theo hai hướng. Có khi bạn học được cách chia sẻ và tin rằng mình vẫn đủ; có khi nỗi sợ thiếu lại khiến bạn tiêu xài để khỏa lấp, hoặc càng bám chặt hơn. Thứ thật sự cần buông là nỗi lo, chứ không phải sự cẩn thận.',
    },
    love: {
      up: 'Bạn giữ lòng mình khá kín vì sợ tổn thương, hoặc muốn nắm chắc người kia cho yên tâm. An toàn là nhu cầu chính đáng, nhưng tình cảm cần chút khoảng trống thì mới thở và lớn lên được.',
      rev: 'Bạn bắt đầu hạ bớt hàng rào và để người khác đến gần hơn, dù còn ngập ngừng. Nếu trong mối quan hệ đang có sự chiếm hữu hay ghen tuông, đây là lúc nói về lòng tin thay vì siết chặt thêm.',
    },
    career: {
      up: 'Bạn đang ở thế vững và muốn giữ nguyên như vậy: chi tiêu cẩn thận, tránh rủi ro, bảo vệ vị trí. Điều đó hợp lý, miễn là sự dè dặt không khiến bạn từ chối học cái mới hay chia sẻ việc với người khác.',
      rev: 'Cách bạn nhìn về tiền bạc và sự ổn định đang thay đổi: hoặc thoải mái hơn, hoặc lỏng tay quá mức. Hãy thành thật xem các quyết định gần đây đến từ sự tin tưởng hay từ nỗi bất an.',
    },
    advice: {
      up: 'Bạn cứ giữ lấy điều thật sự quan trọng, rồi thử nới tay với một thứ mình chỉ giữ vì sợ.',
      rev: 'Tự hỏi xem bao nhiêu thì bạn thấy là đủ, rồi để câu trả lời ấy dẫn đường thay cho nỗi lo.',
    },
  },

  // Năm Tiền (Five of Pentacles)
  'pentacles-05': {
    essence: 'Giữa mùa đông vẫn có một cánh cửa đang sáng đèn',
    keywords: {
      up: ['thiếu thốn', 'lạc lõng', 'giai đoạn khó', 'cần giúp đỡ'],
      rev: ['hồi phục', 'nhận giúp đỡ', 'qua cơn khó', 'tự cô lập'],
    },
    general: {
      up: 'Bạn đang đi qua một quãng khó: thiếu trước hụt sau, sức lực xuống thấp, hoặc cảm giác mình bị bỏ lại bên ngoài trong khi người khác ấm êm. Nỗi vất vả này là thật, nhưng nó là một mùa chứ không phải cả cuộc đời. Sự giúp đỡ ở gần hơn bạn nghĩ, chỉ cần bạn ngẩng lên và lên tiếng.',
      rev: 'Cái lạnh bắt đầu dịu đi: một khoản thu trở lại, một bàn tay chìa ra, hoặc đơn giản là bạn thấy mình không còn đơn độc. Cũng có thể hoàn cảnh đã khá hơn mà lòng vẫn giữ cảm giác thiếu thốn, không dám nhận phần của mình. Hãy cho phép mình bước vào chỗ ấm.',
    },
    love: {
      up: 'Bạn thấy cô đơn hoặc bị bỏ rơi, kể cả khi đang ở trong một mối quan hệ, hay hai người đang cùng chịu áp lực cơm áo. Lúc khó khăn chính là lúc cần nắm tay nhau thay vì mỗi người tự chịu một mình.',
      rev: 'Sau một thời gian lạnh nhạt, hơi ấm đang trở lại, hoặc bạn bắt đầu tin rằng mình xứng đáng được yêu thương. Nếu bấy lâu bạn tự khép mình vì tủi thân, hãy thử để một người quan tâm đến gần.',
    },
    career: {
      up: 'Công việc hoặc thu nhập đang bấp bênh và nỗi lo cơm áo đè nặng lên bạn. Hãy tập trung vào những nhu cầu thiết yếu trước, và đừng ngại hỏi người thân, đồng nghiệp hay các nguồn hỗ trợ quanh mình.',
      rev: 'Giai đoạn chật vật đang dần khép lại: có việc trở lại, có người giới thiệu, có lối ra cho điều từng bế tắc. Hãy đi từng bước vững, gây dựng lại từ từ và ghi nhớ điều mùa khó này đã dạy bạn.',
    },
    advice: {
      up: 'Bạn không cần phải tự mình gánh hết; hôm nay hãy nói với một người đáng tin rằng bạn đang cần giúp.',
      rev: 'Khi có bàn tay chìa ra, bạn cứ nhận lấy; đón nhận sự giúp đỡ cũng là một cách mạnh mẽ.',
    },
  },

  // Sáu Tiền (Six of Pentacles)
  'pentacles-06': {
    essence: 'Cho đi và nhận lại, một dòng chảy cần được thông suốt',
    keywords: {
      up: ['hào phóng', 'sẻ chia', 'được giúp đỡ', 'công bằng'],
      rev: ['cho có điều kiện', 'mất cân bằng', 'mắc nợ', 'cho quá sức'],
    },
    general: {
      up: 'Của cải, thời gian và sự quan tâm đang chảy từ nơi dư sang nơi thiếu, và bạn có mặt trong dòng chảy ấy. Có lúc bạn là người chìa tay ra, có lúc là người được nâng đỡ, và cả hai vai đều đáng trân trọng. Sự rộng lòng lúc này làm mọi thứ quanh bạn cân bằng trở lại.',
      rev: 'Chuyện cho và nhận đang lệch về một phía. Có thể bạn cho đi nhiều đến mức cạn sức, hoặc món quà nào đó đi kèm điều kiện ngầm khiến người nhận thấy mắc nợ. Cũng có khi bạn ngại nhận vì sợ phải mang ơn. Hãy nhìn lại xem sự trao đổi này có còn tự nguyện từ cả hai bên.',
    },
    love: {
      up: 'Hai người biết cho và biết nhận: lúc người này yếu thì người kia đỡ, rồi lại đổi vai. Nếu còn độc thân, sự tử tế chân thành của bạn chính là điều khiến người khác muốn ở gần.',
      rev: 'Một người luôn cho còn người kia luôn nhận, và sự lệch ấy đang âm thầm bào mòn tình cảm. Yêu thương không nên là món nợ phải trả, nên hãy nói thẳng về điều mỗi người cần được đáp lại.',
    },
    career: {
      up: 'Bạn có thể nhận được sự hỗ trợ đúng lúc: một người dìu dắt, một khoản thưởng, một cơ hội được trao. Nếu bạn đang ở vị thế dư dả hơn, việc chia sẻ kinh nghiệm hay nguồn lực sẽ đem lại nhiều hơn bạn tưởng.',
      rev: 'Công sức bỏ ra và phần nhận về chưa tương xứng, hoặc một sự giúp đỡ đi kèm ràng buộc khiến bạn khó xử. Hãy rõ ràng về các điều khoản vay mượn, ân tình và quyền lợi trước khi gật đầu.',
    },
    advice: {
      up: 'Hãy cho đi trong khả năng của bạn và đón nhận với lòng biết ơn, không cần đếm xem ai hơn ai.',
      rev: 'Bạn thử xem lại mình đang cho vì muốn hay vì ngại từ chối, và đặt một giới hạn dịu dàng.',
    },
  },

  // Bảy Tiền (Seven of Pentacles)
  'pentacles-07': {
    essence: 'Ngừng tay một nhịp để xem vườn mình lớn đến đâu',
    keywords: {
      up: ['kiên nhẫn', 'nhìn lại', 'vun trồng lâu dài', 'chờ kết quả'],
      rev: ['sốt ruột', 'công chưa thành', 'dồn sức sai chỗ', 'nản lòng'],
    },
    general: {
      up: 'Bạn đã bỏ nhiều công sức và giờ đang ở quãng giữa: quả chưa chín, nhưng cây đã lớn thấy rõ. Đây là lúc dừng tay để nhìn lại xem điều gì đang cho kết quả, điều gì cần chăm thêm. Thành quả bền thường đến chậm, và sự kiên nhẫn của bạn lúc này chính là một phần của công việc.',
      rev: 'Bạn thấy sốt ruột vì làm mãi mà chưa thấy gì, hoặc bắt đầu ngờ rằng mình đã dồn sức vào nhầm chỗ. Có khi chỉ là thiếu kiên nhẫn; có khi đúng là mảnh đất này không còn hợp. Đừng bỏ đi trong lúc nản; hãy xem lại cho kỹ để biết nên chăm tiếp hay trồng ở nơi khác.',
    },
    love: {
      up: 'Tình cảm đang lớn chậm mà chắc, và cần thời gian hơn là những bước vội vàng. Hãy nhìn lại quãng đường hai người đã đi cùng nhau để thấy mình đã vun được bao nhiêu.',
      rev: 'Bạn tự hỏi công sức mình vun vén liệu có được đáp lại, hoặc đang nôn nóng muốn mối quan hệ phải rõ ràng ngay. Hãy thành thật xem tình cảm này đang lớn chậm hay đã đứng yên từ lâu.',
    },
    career: {
      up: 'Dự án dài hơi của bạn đang đi đúng hướng dù kết quả chưa về hết. Đây là lúc đánh giá giữa chặng: giữ lại điều đang hiệu quả, chỉnh điều chưa ổn, và tiếp tục nghĩ cho đường dài thay vì lợi trước mắt.',
      rev: 'Công sức bỏ ra chưa đem về điều bạn mong, khiến bạn muốn buông hoặc cố thêm trong mệt mỏi. Hãy xem lại cách làm và nơi mình đang dồn sức, vì đôi khi chỉ cần đổi hướng chứ không cần làm nhiều hơn.',
    },
    advice: {
      up: 'Bạn hãy lùi lại một bước, ghi nhận những gì đã lớn lên, rồi quyết định sẽ chăm tiếp phần nào.',
      rev: 'Đừng đo công sức của bạn bằng kết quả của một tuần; hãy hỏi xem hướng đi này có còn đáng không.',
    },
  },

  // Tám Tiền (Eight of Pentacles)
  'pentacles-08': {
    essence: 'Mỗi ngày làm kỹ thêm một chút, tay nghề thành hình',
    keywords: {
      up: ['chăm chỉ', 'rèn nghề', 'tỉ mỉ', 'tiến bộ'],
      rev: ['cầu toàn', 'làm cho xong', 'lặp lại nhàm chán', 'thiếu tập trung'],
    },
    general: {
      up: 'Bạn đang ở giai đoạn cúi đầu vào việc, làm đi làm lại cho đến khi thật thạo. Không có gì hào nhoáng ở đây, chỉ có sự chuyên tâm và niềm vui lặng lẽ khi thấy mình khá lên từng ngày. Kỹ năng bạn rèn lúc này sẽ là thứ nuôi bạn lâu dài.',
      rev: 'Sự chăm chỉ đang lệch nhịp: hoặc bạn làm cho có, tâm trí để ở đâu đâu, hoặc bạn mài mãi một chi tiết vì sợ chưa hoàn hảo. Cũng có thể công việc lặp lại đã mất ý nghĩa và chỉ còn là guồng quay. Hãy nhớ lại mình rèn điều này để làm gì, rồi chỉnh lại cách làm.',
    },
    love: {
      up: 'Tình cảm được vun bằng sự chăm chút mỗi ngày: nhớ điều người kia thích, lắng nghe cho trọn, sửa điều mình còn vụng. Những việc nhỏ làm đều đặn sẽ nói thay rất nhiều lời hứa lớn.',
      rev: 'Bạn mải miết với công việc đến mức quên dành tâm trí cho người bên cạnh, hoặc đòi hỏi mối quan hệ phải hoàn hảo. Tình cảm cần sự có mặt thật lòng hơn là cần làm đúng từng li.',
    },
    career: {
      up: 'Đây là lúc rất tốt để học nghề, luyện kỹ năng hay nhận những việc đòi hỏi sự tỉ mỉ. Sự bền bỉ của bạn đang được tích lũy thành tay nghề thật, thứ sẽ mở thêm nhiều cánh cửa về sau.',
      rev: 'Bạn làm nhiều mà không thấy tiến, có thể vì việc quá lặp lại, thiếu định hướng, hoặc vì cầu toàn nên mãi chưa xong. Thử tìm một thử thách mới hay một người góp ý để công sức của bạn lại có chỗ lớn lên.',
    },
    advice: {
      up: 'Bạn cứ chuyên tâm vào việc trước mắt và làm nó tốt hơn hôm qua một chút, thế là đủ.',
      rev: 'Hãy cho phép mình làm tốt vừa đủ, rồi dành phần sức còn lại cho điều bạn thật sự muốn giỏi.',
    },
  },

  // Chín Tiền (Nine of Pentacles)
  'pentacles-09': {
    essence: 'Thong thả tận hưởng khu vườn do chính tay bạn vun',
    keywords: {
      up: ['tự chủ', 'sung túc', 'tận hưởng', 'độc lập'],
      rev: ['làm quá sức', 'phô trương', 'thiếu tự tin', 'phụ thuộc'],
    },
    general: {
      up: 'Bạn đã tự gây dựng cho mình một cuộc sống đủ đầy, và giờ là lúc thong thả hưởng thành quả ấy. Sự an ổn này đến từ kỷ luật và những lựa chọn khôn ngoan của chính bạn, nên bạn có quyền tự hào. Hãy cho phép mình vui với cái đẹp, sự tiện nghi và những giờ phút một mình bình yên.',
      rev: 'Bên ngoài trông đủ đầy nhưng bên trong bạn chưa thấy yên: có thể bạn làm việc đến quên cả sống, hoặc dựa vào vật chất để thấy mình có giá trị. Cũng có khi sự tự lập còn chông chênh, hay đã biến thành bức tường khiến bạn lẻ loi. Giá trị của bạn không nằm ở những thứ bạn sở hữu.',
    },
    love: {
      up: 'Bạn thấy trọn vẹn ngay cả khi một mình, và chính điều đó khiến bạn chọn người đồng hành vì muốn chứ không vì cần. Trong một mối quan hệ, hai người tôn trọng khoảng trời riêng của nhau.',
      rev: 'Sự độc lập đang thành lớp vỏ khiến người khác khó đến gần, hoặc ngược lại, bạn đang dựa vào ai đó nhiều hơn mình muốn. Để một người bước vào đời mình không làm bạn kém tự chủ đi.',
    },
    career: {
      up: 'Công sức nhiều năm đang cho bạn sự vững vàng và quyền tự quyết về thời gian của mình. Hãy tận hưởng thành quả một cách thư thái, và tiếp tục giữ những thói quen kỷ luật đã đưa bạn tới đây.',
      rev: 'Bạn đang đánh đổi quá nhiều sức lực và niềm vui để giữ một hình ảnh thành đạt, hoặc chi tiêu vượt mức để theo kịp người khác. Hãy xem lại thế nào là đủ đầy với riêng bạn, chứ không phải trong mắt ai.',
    },
    advice: {
      up: 'Hôm nay bạn hãy tự thưởng cho mình một điều thật đẹp, và nhận nó mà không thấy áy náy.',
      rev: 'Bạn thử bớt một việc chỉ làm để giữ hình ảnh, và dành khoảng trống đó cho điều khiến mình thật sự dễ chịu.',
    },
  },

  // Mười Tiền (Ten of Pentacles)
  'pentacles-10': {
    essence: 'Những gì bạn vun hôm nay sẽ che mát cho người đi sau',
    keywords: {
      up: ['gia đình', 'di sản', 'bền vững', 'sung túc lâu dài'],
      rev: ['mâu thuẫn gia đình', 'gánh nặng kỳ vọng', 'nền lung lay', 'chuyện thừa kế'],
    },
    general: {
      up: 'Bạn đang được đứng trên một nền móng vững: gia đình, truyền thống, những giá trị và của cải được vun qua nhiều năm. Sự đủ đầy ở đây không chỉ dành cho riêng bạn mà còn cho những người bạn thương. Hãy nghĩ về điều mình muốn gìn giữ và trao lại, vì bạn đang xây một thứ sống lâu hơn mình.',
      rev: 'Nền móng chung đang có chỗ rạn: bất đồng trong nhà về tiền bạc hay trách nhiệm, kỳ vọng của gia đình đè nặng, hoặc một sự ổn định lâu năm bỗng lung lay. Có khi bạn đang tự hỏi mình có phải sống theo nếp cũ mãi không. Bạn có quyền giữ điều tốt đẹp và viết tiếp theo cách của mình.',
    },
    love: {
      up: 'Mối quan hệ này có nền để đi đường dài: hai người nghĩ đến chuyện nhà cửa, gia đình và tương lai chung. Sự ủng hộ từ người thân hai bên làm tình cảm thêm vững vàng.',
      rev: 'Chuyện gia đình hai bên, tiền bạc hay khác biệt về nếp sống đang chen vào giữa hai người. Hãy cùng nhau thống nhất điều gì là của riêng hai bạn, trước khi cố làm vừa lòng tất cả mọi người.',
    },
    career: {
      up: 'Công việc đem lại sự ổn định lâu dài, hoặc bạn đang góp phần vào một tổ chức, một cơ nghiệp gia đình có nền tảng vững. Đây là lúc nghĩ về giá trị bền hơn là cái lợi nhanh.',
      rev: 'Một nền tảng tưởng chắc đang lộ ra điểm yếu, hoặc chuyện làm ăn và chuyện tình thân đang lẫn vào nhau gây khó xử. Hãy minh bạch trong các thỏa thuận chung, và đừng đánh đổi sự bền vững lấy cái lợi trước mắt.',
    },
    advice: {
      up: 'Hãy làm một việc hôm nay mà mười năm nữa bạn và người thân vẫn còn được hưởng.',
      rev: 'Bạn hãy chọn ra điều đáng giữ từ những gì được trao lại, và nhẹ nhàng đặt xuống phần không còn hợp.',
    },
  },

  // Tiểu Đồng Tiền (Page of Pentacles)
  'pentacles-11': {
    essence: 'Người học trò chăm chú trước một điều mới mẻ',
    keywords: {
      up: ['ham học', 'mục tiêu mới', 'thực tế', 'siêng năng'],
      rev: ['trì hoãn', 'thiếu tập trung', 'mơ nhiều làm ít', 'nản sớm'],
    },
    general: {
      up: 'Một điều mới đang khiến bạn tò mò và muốn học cho đến nơi đến chốn: một kỹ năng, một khóa học, một kế hoạch cho tương lai. Bạn chưa giỏi ngay, nhưng bạn có sự chăm chú và nghiêm túc của người mới bắt đầu. Cứ đi từng bước nhỏ và chắc, vì ước mơ này cần đôi chân chạm đất.',
      rev: 'Bạn có ý định tốt nhưng cứ lần lữa mãi, hoặc bắt đầu hào hứng rồi bỏ dở khi thấy đường còn dài. Có thể mục tiêu còn mơ hồ, hay bạn mải nghĩ về kết quả mà quên việc phải làm hôm nay. Niềm ham học vẫn còn đó; nó chỉ cần một kế hoạch vừa sức và một giờ cố định mỗi ngày.',
    },
    love: {
      up: 'Tình cảm chớm nở một cách chậm rãi và chân thành, với sự quan tâm thể hiện qua những việc nhỏ mà thật. Nếu đã có đôi, hai bạn đang cùng học cách chăm sóc nhau cho chu đáo hơn.',
      rev: 'Lời nói thì nhiều mà việc làm chưa theo kịp, hoặc ai đó chưa sẵn sàng cho một mối quan hệ nghiêm túc. Đừng vội thất vọng; hãy nhìn vào sự đều đặn trong cách người ấy hiện diện.',
    },
    career: {
      up: 'Một cơ hội học việc, một khóa đào tạo hay một dự định mới đang chờ bạn bắt tay vào. Hãy đặt mục tiêu rõ ràng, chịu khó học từ những việc nhỏ, và tập thói quen để dành dù chỉ một ít.',
      rev: 'Việc học hay kế hoạch nghề nghiệp đang bị trì hoãn, hoặc bạn bị cuốn theo những lối tắt nghe có vẻ nhanh. Hãy quay về với một mục tiêu duy nhất và chia nó ra thành những phần nhỏ làm được ngay.',
    },
    advice: {
      up: 'Bạn hãy chọn một điều muốn giỏi lên và dành cho nó nửa giờ thật tập trung mỗi ngày.',
      rev: 'Thôi nghĩ về cả con đường; việc của bạn hôm nay chỉ là làm xong một bài học đầu tiên.',
    },
  },

  // Kỵ Sĩ Tiền (Knight of Pentacles)
  'pentacles-12': {
    essence: 'Chậm mà chắc, từng bước đều đặn đưa bạn tới nơi',
    keywords: {
      up: ['bền bỉ', 'đáng tin cậy', 'trách nhiệm', 'kỷ luật'],
      rev: ['trì trệ', 'cứng nhắc', 'nhàm chán', 'làm việc quá mức'],
    },
    general: {
      up: 'Đây là lúc của sự đều đặn: làm đúng việc, đúng giờ, ngày này qua ngày khác, không cần ai thúc. Bạn có thể không đi nhanh nhất, nhưng điều bạn nhận thì bạn làm cho xong, và người khác tin bạn vì thế. Kết quả đang đến theo nhịp chậm rãi và chắc chắn của người biết mình đi đâu.',
      rev: 'Sự đều đặn đang biến thành lối mòn. Có thể bạn làm theo thói quen mà không còn biết vì sao, ngại thay đổi dù cách cũ đã hết hợp, hoặc ngược lại, thấy ì ạch và chẳng muốn động tay. Bền bỉ là điều tốt; chỉ cần thêm chút linh hoạt để nó không thành cứng nhắc.',
    },
    love: {
      up: 'Một người chân thành, đáng tin và nghiêm túc với chuyện lâu dài đang hiện diện trong chuyện tình cảm của bạn. Tình yêu này không ồn ào mà được chứng minh qua sự có mặt bền bỉ.',
      rev: 'Mối quan hệ an toàn nhưng đang thiếu sức sống, ngày nào cũng giống ngày nào. Hoặc ai đó chậm mở lòng đến mức người kia mỏi mệt. Một thay đổi nhỏ trong nếp quen có thể đánh thức lại sự gần gũi.',
    },
    career: {
      up: 'Sự chăm chỉ và đáng tin cậy là thế mạnh lớn nhất của bạn lúc này. Hãy cứ làm đều tay, theo sát kế hoạch và tích lũy từng chút; con đường dài này hợp với người kiên trì như bạn.',
      rev: 'Công việc thành một vòng lặp tẻ nhạt, hoặc bạn làm quá nhiều đến mức chẳng còn gì ngoài việc. Cũng có khi sự thận trọng khiến bạn bỏ qua những cải tiến cần thiết. Hãy thử đổi một cách làm cũ trong tuần này.',
    },
    advice: {
      up: 'Bạn cứ giữ nhịp đều của mình và làm trọn việc đã nhận; sự bền bỉ sẽ tự lên tiếng.',
      rev: 'Bạn hãy đổi một thói quen đã cũ, để nhớ rằng mình đang đi tới chứ không chỉ đi vòng.',
    },
  },

  // Hoàng Hậu Tiền (Queen of Pentacles)
  'pentacles-13': {
    essence: 'Bàn tay ấm áp khiến nơi nào cũng thành tổ ấm',
    keywords: {
      up: ['chăm sóc', 'ấm áp', 'tháo vát', 'đủ đầy'],
      rev: ['quên chăm mình', 'ôm việc nhà', 'lo toan quá mức', 'mất cân bằng'],
    },
    general: {
      up: 'Bạn có khả năng làm cho mọi thứ quanh mình trở nên ấm cúng và đủ đầy: một bữa cơm, một căn phòng, một lời hỏi han đúng lúc. Sự chăm sóc của bạn rất thực tế và ai ở gần cũng thấy được nâng đỡ. Hãy nhớ rằng chính bạn cũng thuộc về vòng tay chăm sóc ấy.',
      rev: 'Bạn lo cho mọi người chu toàn đến mức chẳng còn gì cho bản thân, hoặc việc nhà và việc ngoài đang giằng co khiến bạn kiệt sức. Cũng có khi nỗi lo về tiền bạc làm bạn khó thấy mình đang có đủ. Chăm sóc mình trước không phải ích kỷ; đó là cách để dòng yêu thương không cạn.',
    },
    love: {
      up: 'Tình yêu được thể hiện qua sự chăm chút cụ thể: nấu một bữa ngon, nhớ một thói quen, tạo một chốn về ấm áp. Bạn hoặc người ấy đem đến cảm giác an tâm rất thật cho mối quan hệ.',
      rev: 'Bạn chăm người kia nhiều đến mức quên mất nhu cầu của mình, hoặc sự quan tâm đã thành bao bọc khiến đối phương ngột ngạt. Hãy để tình cảm có chỗ cho cả hai cùng được chăm sóc.',
    },
    career: {
      up: 'Bạn quán xuyến công việc khéo léo, biết dùng nguồn lực hợp lý và tạo được không khí dễ chịu cho người xung quanh. Sự thực tế đi cùng tấm lòng rộng rãi đang giúp cả việc lẫn người quanh bạn cùng phát triển.',
      rev: 'Ranh giới giữa công việc và đời sống riêng đang nhòe đi, và bạn ôm quá nhiều trách nhiệm thay người khác. Hãy xem lại cách mình dùng thời gian và tiền bạc, rồi dành lại một phần cho chính nhu cầu của bạn.',
    },
    advice: {
      up: 'Hãy chăm cho nơi bạn sống và người bạn thương bằng một việc nhỏ, cụ thể, ngay trong hôm nay.',
      rev: 'Trước khi lo cho ai khác, bạn hãy tự hỏi hôm nay mình đã ăn ngon và nghỉ đủ chưa.',
    },
  },

  // Vua Tiền (King of Pentacles)
  'pentacles-14': {
    essence: 'Vững như đất, rộng lòng với những gì mình gây dựng',
    keywords: {
      up: ['thịnh vượng', 'vững chãi', 'quản lý giỏi', 'rộng rãi'],
      rev: ['tham công tiếc việc', 'bảo thủ', 'coi nặng vật chất', 'kiểm soát'],
    },
    general: {
      up: 'Bạn đang ở thế của người đã gây dựng được nền tảng và biết cách gìn giữ nó. Sự vững vàng ấy đến từ kinh nghiệm, kỷ luật và những quyết định thực tế qua nhiều năm. Giờ đây sức mạnh của bạn nằm ở chỗ biết dùng những gì mình có để che chở và nâng đỡ người khác.',
      rev: 'Sự vững chãi đang ngả sang cứng nhắc: bạn có thể quá chú tâm vào của cải và thành tích, muốn nắm quyền quyết định mọi thứ, hoặc đo giá trị con người bằng vật chất. Cũng có khi cách quản lý đang lỏng lẻo hơn bạn muốn thừa nhận. Giàu có thật sự còn là thời gian, sức khỏe và những người ở bên bạn.',
    },
    love: {
      up: 'Chỗ dựa vững vàng là điều nổi bật trong chuyện tình cảm lúc này: một người chu đáo, biết lo xa và giữ trọn lời đã hứa. Tình yêu được thể hiện bằng sự che chở nhiều hơn bằng lời hoa mỹ.',
      rev: 'Việc lo cho đủ đầy đang lấn chỗ của sự gần gũi, hoặc ai đó dùng vật chất để thay cho lời nói yêu thương. Người bên bạn cần thời gian và sự lắng nghe hơn bất cứ món quà nào.',
    },
    career: {
      up: 'Bạn có tầm nhìn thực tế và khả năng quản lý vững tay, phù hợp để dẫn dắt, gây dựng hoặc cố vấn cho người khác. Hãy tiếp tục quyết định dựa trên kinh nghiệm và sự thận trọng đã làm nên chỗ đứng của bạn.',
      rev: 'Bạn có thể đang ôm việc quá chặt, khó giao quyền, hoặc đặt lợi nhuận lên trên con người. Thành công bền cần cả sự linh hoạt lẫn lòng tin vào người cùng làm, nên hãy thử nới tay ở một việc.',
    },
    advice: {
      up: 'Bạn hãy dùng sự vững vàng mình có để mở đường cho thêm một người khác cùng lớn lên.',
      rev: 'Thử đặt công việc xuống sớm hơn một giờ, và dành giờ ấy cho điều mà tiền bạc của bạn không mua được.',
    },
  },
};

export default text;
