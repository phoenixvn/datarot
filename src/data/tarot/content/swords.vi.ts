/**
 * Bộ Kiếm (Swords) — nguyên tố Khí: lý trí, sự thật, lời nói, quyết định, xung đột, nỗi lo.
 * Lời giải bài tiếng Việt cho 14 lá, theo truyền thống Rider–Waite–Smith, xưng hô với người đọc là "bạn".
 * Lá ngược không phải là "nghĩa trái ngược": đó là cùng một nguồn năng lượng đang bị chặn, quay vào trong,
 * đi quá đà hoặc đang được buông ra. Những lá nặng (3, 9, 10) được nói thật nhưng luôn chừa một lối đi tiếp.
 */
import type { CardId, CardText } from '@/core/types';

const text: Record<CardId, CardText> = {
  // Át Kiếm (Ace of Swords)
  'swords-01': {
    essence: 'Một khoảnh khắc sáng rõ cắt ngang màn sương',
    keywords: {
      up: ['sáng suốt', 'sự thật', 'ý tưởng đột phá', 'quyết đoán'],
      rev: ['rối trí', 'mơ hồ', 'nặng lời', 'chưa nghĩ thông'],
    },
    general: {
      up: 'Đầu óc bạn đang sáng ra: một sự thật vừa lộ diện, một ý tưởng vừa thành hình, một điều bấy lâu rối rắm bỗng gọi được thành tên. Sự rõ ràng này là một sức mạnh và cần được dùng cho đúng. Nghĩ cho thấu, nói cho thật, rồi quyết định khi lòng còn đang sáng.',
      rev: 'Sự sáng suốt vẫn ở gần nhưng đang bị che bởi quá nhiều ý nghĩ chen nhau. Có thể bạn chưa có đủ thông tin, hoặc đã biết câu trả lời mà chưa muốn nhìn thẳng. Cũng nên để ý lời nói, vì sự thật nói ra lúc còn nóng dễ thành vết cứa. Chậm lại một nhịp, màn sương sẽ tự tan.',
    },
    love: {
      up: 'Một cuộc trò chuyện thẳng thắn giúp hai người hiểu nhau rõ hơn bao giờ hết. Nếu còn một mình, bạn đang nhìn ra mình thật sự cần gì ở một mối quan hệ, và sự rõ ràng ấy rất cuốn hút.',
      rev: 'Hiểu lầm nảy sinh vì điều muốn nói và điều được nghe không khớp nhau. Trước khi phân trần thêm, hãy hỏi lại xem người kia đã hiểu ý bạn thế nào, và chọn lời nhẹ hơn một chút.',
    },
    career: {
      up: 'Một ý tưởng sắc bén, một hướng giải quyết gọn gàng hay một quyết định dứt khoát đang trong tầm tay. Đây là lúc tốt để viết, trình bày, thương lượng, và xem lại các con số bằng cái đầu tỉnh táo.',
      rev: 'Kế hoạch còn nhiều chỗ mơ hồ, hoặc thông tin đến tay bạn chưa đầy đủ. Khoan cam kết điều gì lớn; hãy hỏi cho rõ, đọc cho kỹ và viết lại vấn đề bằng lời của chính bạn.',
    },
    advice: {
      up: 'Hãy viết sự thật bạn vừa nhận ra thành một câu thật gọn, rồi để nó dẫn đường cho quyết định sắp tới.',
      rev: 'Khi đầu còn rối, bạn đừng vội kết luận; cứ đặt thêm một câu hỏi nữa và chờ câu trả lời.',
    },
  },

  // Hai Kiếm (Two of Swords)
  'swords-02': {
    essence: 'Chưa chọn cũng là một lựa chọn, và nó có cái giá riêng',
    keywords: {
      up: ['giằng co', 'lưỡng lự', 'tạm hoãn', 'né tránh'],
      rev: ['quá tải', 'lộ sự thật', 'chọn vội', 'hết đường né'],
    },
    general: {
      up: 'Bạn đang đứng giữa hai phía mà bên nào cũng có lý, nên tạm thời chọn cách không nghiêng về đâu cả. Khoảng lặng này giúp bạn giữ bình yên, nhưng nó không kéo dài mãi được. Có lẽ điều bạn cần không phải thêm lý lẽ, mà là dám nhìn vào điều mình đang tránh cảm nhận.',
      rev: 'Thế giằng co giữ lâu đã bắt đầu rạn: thông tin mới lộ ra, hoặc áp lực dồn đến mức bạn không thể đứng giữa thêm nữa. Lúc này dễ chọn vội cho xong, hoặc đông cứng lại vì quá nhiều suy tính. Hãy thở chậm lại; chính điều vừa lộ ra sẽ giúp bạn quyết định dễ hơn.',
    },
    love: {
      up: 'Một trong hai, hoặc cả hai, đang khép lòng để tránh một cuộc nói chuyện khó. Bề ngoài yên ổn, nhưng khoảng cách đang lớn dần. Mở lời trước không có nghĩa là thua.',
      rev: 'Điều bấy lâu tránh né nay đã ra ánh sáng, và hai người buộc phải nói thật với nhau. Dù chưa dễ chịu, đây là cơ hội để chọn nhau một cách rõ ràng, hoặc buông nhau cho tử tế.',
    },
    career: {
      up: 'Hai lời mời, hai hướng đi, hay hai ý kiến trái chiều đang chờ bạn phân xử. Đừng cố quyết khi còn thiếu dữ kiện; hãy tìm thêm thông tin cụ thể và tự đặt cho mình một hạn chót.',
      rev: 'Việc trì hoãn quyết định đã bắt đầu gây ách tắc cho cả những người xung quanh. Chọn một phương án đủ tốt lúc này còn hơn chờ phương án hoàn hảo; bạn vẫn có thể điều chỉnh trên đường đi.',
    },
    advice: {
      up: 'Thử tự hỏi: nếu không sợ làm ai buồn, bạn sẽ chọn bên nào? Câu trả lời đầu tiên thường là thật.',
      rev: 'Bạn cứ chọn một bước nhỏ có thể rút lại được, để phá thế đứng yên mà không phải liều tất cả.',
    },
  },

  // Ba Kiếm (Three of Swords)
  'swords-03': {
    essence: 'Nỗi đau nói thật, và sự thật ấy giúp bạn lành',
    keywords: {
      up: ['đau lòng', 'mất mát', 'sự thật phũ phàng', 'buồn thương'],
      rev: ['dần nguôi ngoai', 'tha thứ', 'nén nỗi đau', 'vết thương cũ'],
    },
    general: {
      up: 'Có điều gì đó đã làm bạn đau: một lời nói, một sự thật, một lần chia xa. Nỗi buồn này là thật và không cần phải vội gạt đi. Khi bạn cho phép mình buồn cho trọn, cơn đau sẽ dần cho bạn biết điều gì từng quan trọng với mình, và lòng bạn nhờ thế mà sáng hơn.',
      rev: 'Vết thương đang bắt đầu khép miệng, dù thỉnh thoảng vẫn còn nhói. Cũng có khi bạn đang nén nỗi buồn xuống thật sâu, hoặc tự làm mình đau thêm khi nghĩ đi nghĩ lại mãi một chuyện cũ. Lành lại không có nghĩa là quên; chỉ là bạn thôi để chuyện ấy định nghĩa mình.',
    },
    love: {
      up: 'Một lời nói thật, một sự xa cách hay một lần đổ vỡ đang khiến tim bạn nặng trĩu. Đừng vội trách mình hay trách người; hãy để nỗi buồn được lên tiếng trước khi quyết định bước tiếp ra sao.',
      rev: 'Bạn đang học cách tha thứ, cho người kia và cho cả chính mình. Nếu vết thương cũ vẫn khiến bạn dè dặt trước tình cảm mới, cứ đi chậm; lòng tin có thể được xây lại từng chút một.',
    },
    career: {
      up: 'Một lời phê bình nặng nề, một kết quả hụt hẫng hay một cuộc chia tay trong công việc làm bạn chạnh lòng. Cứ cho mình buồn một chút, rồi tách điều có thể học được ra khỏi phần chỉ gây tổn thương.',
      rev: 'Bạn đang dần lấy lại tinh thần sau một lần thất vọng ở chỗ làm. Đừng để chuyện cũ khiến bạn ngại lên tiếng hay ngại thử lại; bài học đã nhận rồi, phần còn lại có thể đặt xuống.',
    },
    advice: {
      up: 'Bạn hãy để mình buồn mà không cần giải thích, và tìm một người đủ tin để kể ra.',
      rev: 'Đừng lật lại vết thương mỗi ngày nữa; bạn chăm nó nhẹ nhàng và để thời gian làm phần của mình.',
    },
  },

  // Bốn Kiếm (Four of Swords)
  'swords-04': {
    essence: 'Lặng yên để tâm trí được hồi sức',
    keywords: {
      up: ['nghỉ ngơi', 'tĩnh lặng', 'hồi phục', 'tạm lui'],
      rev: ['kiệt sức', 'bồn chồn', 'nghỉ chưa đủ', 'trở lại nhịp sống'],
    },
    general: {
      up: 'Sau một quãng căng thẳng, tâm trí bạn đang xin được nghỉ. Tạm lui lại lúc này không phải là bỏ cuộc mà là cách khôn ngoan để gom lại sức lực và sự sáng suốt. Bớt tiếng ồn, bớt việc, bớt cả những cuộc tranh luận trong đầu; mọi chuyện vẫn còn đó khi bạn quay lại, còn bạn thì vững hơn.',
      rev: 'Bạn biết mình cần nghỉ mà vẫn chưa cho phép mình dừng, hoặc đã nghỉ mà đầu óc vẫn chạy không ngừng. Cũng có khi quãng lặng đã đủ dài và bạn đang chần chừ chưa muốn trở lại. Hãy lắng nghe xem mình thật sự cần gì: thêm một khoảng yên, hay một bước nhẹ nhàng quay về với nhịp sống.',
    },
    love: {
      up: 'Hai người cần một khoảng lặng để mỗi bên tự lắng lại sau những căng thẳng. Nếu vừa đi qua một chuyện buồn, hãy cho trái tim thời gian nghỉ trước khi mở lòng với ai mới.',
      rev: 'Khoảng cách tạm thời đã kéo dài hơn cần thiết, hoặc bạn bước vào một mối quan hệ mới khi lòng chưa kịp yên. Hãy thành thật xem mình đã sẵn sàng chưa, rồi trở lại gần nhau từng bước.',
    },
    career: {
      up: 'Đây là lúc nên giảm nhịp: xin vài ngày nghỉ, gác lại những quyết định lớn, để đầu óc được trống. Một kế hoạch nghĩ ra sau khi đã nghỉ ngơi thường tốt hơn hẳn kế hoạch nghĩ lúc mệt.',
      rev: 'Làm việc quá sức đang bào mòn sự tỉnh táo của bạn, dù bạn vẫn cố gồng tiếp. Nếu vừa nghỉ một thời gian, hãy trở lại từ tốn thay vì ôm hết việc ngay tuần đầu.',
    },
    advice: {
      up: 'Hãy dành cho mình một khoảng thật sự yên trong hôm nay, không màn hình, không ai cần bạn trả lời.',
      rev: 'Bạn đừng đợi kiệt sức mới chịu dừng; cứ đặt giờ nghỉ vào lịch như một cuộc hẹn không được hủy.',
    },
  },

  // Năm Kiếm (Five of Swords)
  'swords-05': {
    essence: 'Thắng một trận, rồi tự hỏi mình đã mất gì',
    keywords: {
      up: ['hơn thua', 'thắng mà mất', 'cái tôi', 'lời nói làm đau'],
      rev: ['làm hòa', 'hối tiếc', 'hiềm khích cũ', 'thôi tranh thắng'],
    },
    general: {
      up: 'Một cuộc đối đầu đang diễn ra hoặc vừa khép lại, và người thắng chưa chắc đã vui. Khi ai cũng chỉ muốn mình đúng, thứ bị bỏ lại thường là lòng tin và sự tôn trọng. Hãy nhìn lại xem điều bạn đang giành lấy có đáng với cái giá phải trả hay không; đôi khi rút lui lại là lựa chọn mạnh mẽ nhất.',
      rev: 'Cơn hơn thua đang lắng xuống, và bạn bắt đầu muốn hàn gắn hơn là chứng minh mình đúng. Nhưng cũng có thể nỗi ấm ức cũ vẫn còn âm ỉ, hoặc bạn đang tự trách vì những điều đã lỡ nói ra. Một lời xin lỗi thật lòng, hay quyết định thôi không đấu nữa, sẽ trả lại cho bạn sự nhẹ nhõm.',
    },
    love: {
      up: 'Hai người đang cãi để thắng chứ không phải để hiểu, và lời nói ra dễ đi quá xa. Thắng một cuộc cãi vã mà người kia tổn thương thì không ai thật sự được gì; hãy dừng lại trước khi nói thêm.',
      rev: 'Sau những lần làm đau nhau bằng lời, cả hai bắt đầu muốn làm lành. Hãy nhận phần của mình trước, và nếu chuyện cũ vẫn còn cấn, cứ nói ra một lần cho hết thay vì giữ để dùng sau.',
    },
    career: {
      up: 'Chỗ làm đang nhuốm màu ganh đua thiếu lành mạnh: tranh công, lấn lướt, thắng bằng mọi giá. Hãy giữ sự chính trực của bạn, ghi lại mọi việc rõ ràng, và cân nhắc xem cuộc chiến nào thật sự đáng tham gia.',
      rev: 'Một mâu thuẫn ở chỗ làm đang khép lại, và đây là lúc sửa lại các mối quan hệ đã sứt mẻ. Nếu bạn từng thắng theo cách chưa đẹp, một lời ghi nhận dành cho người kia sẽ đi rất xa.',
    },
    advice: {
      up: 'Trước khi tung ra lý lẽ cuối cùng, bạn hãy tự hỏi mình muốn thắng hay muốn giữ mối quan hệ này.',
      rev: 'Đặt xuống nhu cầu phải đúng, và chủ động nói lời làm lành với người bạn còn quý.',
    },
  },

  // Sáu Kiếm (Six of Swords)
  'swords-06': {
    essence: 'Rời vùng sóng dữ, hướng về nơi nước lặng hơn',
    keywords: {
      up: ['chuyển tiếp', 'rời đi', 'dần bình yên', 'bỏ lại phía sau'],
      rev: ['níu kéo', 'chưa buông được', 'chuyện dang dở', 'ngại rời đi'],
    },
    general: {
      up: 'Bạn đang rời khỏi một giai đoạn nhiều sóng gió để đi về phía yên ổn hơn. Cuộc chuyển mình này không ồn ào và lòng bạn có thể vẫn còn nặng, nhưng mỗi ngày trôi qua mọi thứ lại lặng thêm một chút. Không cần mang theo tất cả; hãy chọn điều đáng giữ và để phần còn lại ở lại phía sau.',
      rev: 'Bạn muốn bước sang trang mới nhưng điều gì đó vẫn níu lại: một chuyện chưa nói hết, một nỗi sợ chưa gọi tên, hay quá nhiều cảm xúc cũ mang theo. Cuộc chuyển đổi vì thế mà chậm và tròng trành hơn. Đừng tự trách; hãy xem điều gì cần được khép lại cho xong để bạn có thể đi tiếp nhẹ nhàng.',
    },
    love: {
      up: 'Hai người đang cùng nhau đi qua một giai đoạn khó và mọi thứ dần dịu lại. Nếu vừa rời một mối quan hệ, bạn đang trên đường hồi phục; cứ đi chậm, bình yên đang đến gần.',
      rev: 'Bạn khó rời khỏi một mối quan hệ đã hết lành, hoặc mang chuyện cũ vào tình cảm mới. Trước khi bước tiếp, hãy cho mình một lời tạm biệt trọn vẹn với điều đã qua.',
    },
    career: {
      up: 'Một lần chuyển đổi đang diễn ra: đổi nhóm, đổi chỗ làm, hay rời một môi trường căng thẳng để sang nơi hợp hơn. Giai đoạn giao thời cần kiên nhẫn, nhưng hướng đi này đúng với bạn.',
      rev: 'Bạn biết mình cần thay đổi mà vẫn chưa rời được, vì ràng buộc cũ hoặc vì kế hoạch chuyển tiếp chưa rõ. Hãy liệt kê những việc còn dang dở và giải quyết từng việc, để lối đi dần mở.',
    },
    advice: {
      up: 'Bạn cứ đi tiếp về phía bình yên, đừng ngoái lại quá lâu, và nhận sự giúp đỡ khi có người đưa tay.',
      rev: 'Tự hỏi điều gì đang giữ bạn ở lại, rồi nhẹ nhàng gỡ từng sợi dây một.',
    },
  },

  // Bảy Kiếm (Seven of Swords)
  'swords-07': {
    essence: 'Đi đường vòng cũng được, miễn đừng tự dối mình',
    keywords: {
      up: ['mưu lược', 'đi đường tắt', 'che giấu', 'tự mình xoay xở'],
      rev: ['nói ra sự thật', 'áy náy', 'bị lộ', 'đổi cách làm'],
    },
    general: {
      up: 'Tình thế này đòi hỏi sự khéo léo hơn là đối đầu trực diện. Có thể bạn đang tính một nước đi riêng, giữ kín một phần kế hoạch, hoặc cảm thấy có ai đó chưa nói hết sự thật với mình. Mưu trí là một tài năng; chỉ cần tự hỏi cách làm này có còn hợp với con người bạn muốn trở thành hay không.',
      rev: 'Điều được giấu kín đang muốn ra ánh sáng: một bí mật khó giữ thêm, một cảm giác áy náy, hay một cách làm lắt léo không còn hiệu quả. Cũng có thể người bạn đang dối nhiều nhất lại là chính mình. Nói thật lúc này cần can đảm, nhưng nó trả lại cho bạn sự nhẹ lòng mà không mưu mẹo nào mang lại được.',
    },
    love: {
      up: 'Có điều chưa được nói thật giữa hai người: một cảm xúc giấu đi, một chuyện né tránh, hay sự dè chừng không dám tin hẳn. Đừng vội buộc tội; hãy quan sát kỹ và hỏi thẳng bằng giọng bình tĩnh.',
      rev: 'Một sự thật đang được nói ra, hoặc chính bạn muốn thôi giấu giếm để được yêu như con người thật. Sự thẳng thắn có thể làm chao đảo lúc đầu, nhưng là nền duy nhất cho lòng tin.',
    },
    career: {
      up: 'Bạn cần chiến lược thông minh hơn là sức lực: chọn lối đi ít ai nghĩ tới, giữ kín ý tưởng khi chưa chín. Tuy vậy hãy tránh những đường tắt thiếu minh bạch, và đọc kỹ mọi điều khoản trước khi nhận lời.',
      rev: 'Cách làm một mình hay những lối tắt trước đây đang lộ ra giới hạn. Hãy minh bạch với đồng đội, nhận lỗi nếu có, và xin góp ý cho kế hoạch thay vì tự xoay xở trong im lặng.',
    },
    advice: {
      up: 'Cứ dùng sự khôn khéo của bạn, nhưng chỉ làm điều mà sau này bạn sẵn lòng kể lại.',
      rev: 'Bạn hãy nói ra điều đang giấu, trước hết là với chính mình, rồi với người cần được biết.',
    },
  },

  // Tám Kiếm (Eight of Swords)
  'swords-08': {
    essence: 'Cánh cửa không khóa như bạn vẫn tưởng',
    keywords: {
      up: ['tự trói buộc', 'bất lực', 'suy nghĩ giới hạn', 'mắc kẹt'],
      rev: ['tự giải thoát', 'góc nhìn mới', 'lấy lại quyền chọn', 'còn tự trách'],
    },
    general: {
      up: 'Bạn đang thấy mình bị vây kín, không còn lối nào để đi. Nhưng phần lớn những bức tường này được dựng bằng suy nghĩ: “mình không thể”, “mình không có quyền”, “đã quá muộn rồi”. Hoàn cảnh có thể khó thật, song bạn có nhiều lựa chọn hơn nỗi sợ đang cho bạn thấy. Hãy bắt đầu bằng việc nghi ngờ chính những ý nghĩ ấy.',
      rev: 'Những sợi dây đang lỏng dần, vì bạn bắt đầu nhận ra mình có quyền lựa chọn. Một góc nhìn mới, một lời động viên, hay đơn giản là sự mệt mỏi với việc tự giam mình đã mở ra lối đi. Nếu tiếng tự trách trong đầu vẫn còn gay gắt, hãy nhớ rằng bước ra từng bước nhỏ cũng là tự do.',
    },
    love: {
      up: 'Bạn cảm thấy bị kẹt: trong một mối quan hệ ngột ngạt, hoặc trong niềm tin rằng mình không xứng được yêu theo cách khác. Hãy thử nói ra điều mình cần; bạn có nhiều quyền lên tiếng hơn bạn nghĩ.',
      rev: 'Bạn đang gỡ dần những niềm tin cũ từng khiến mình thu nhỏ lại trong tình cảm. Dù ở lại hay rời đi, lần này bạn chọn bằng sự tỉnh táo chứ không phải vì sợ cô đơn.',
    },
    career: {
      up: 'Công việc khiến bạn thấy bó tay bó chân, như thể không có lựa chọn nào khác. Hãy viết ra mọi phương án, kể cả những phương án nghe có vẻ viển vông; sẽ có ít nhất một lối bạn chưa thử.',
      rev: 'Bạn bắt đầu thấy đường ra khỏi một tình thế tưởng như bế tắc: xin hỗ trợ, học kỹ năng mới, hay dám đề đạt điều mình cần. Hãy tận dụng đà này và bước tiếp trước khi nỗi ngại quay lại.',
    },
    advice: {
      up: 'Tìm một việc nhỏ nằm trong tầm tay bạn và làm nó ngay, để tự nhắc rằng mình vẫn có thể bước.',
      rev: 'Bạn hãy thay câu “mình không thể” bằng “mình chưa thử”, rồi thử một lần cho biết.',
    },
  },

  // Chín Kiếm (Nine of Swords)
  'swords-09': {
    essence: 'Ba giờ sáng, nỗi lo nào cũng lớn hơn sự thật',
    keywords: {
      up: ['lo âu', 'trằn trọc', 'nghĩ quẩn quanh', 'dằn vặt'],
      rev: ['nguôi lo', 'dám chia sẻ', 'nỗi sợ thầm kín', 'trời dần sáng'],
    },
    general: {
      up: 'Những ý nghĩ nặng nề đang quấn lấy bạn, nhất là khi đêm xuống và chẳng còn gì phân tâm. Nỗi lo là thật, nhưng trong bóng tối tâm trí thường phóng to mọi thứ lên nhiều lần. Thấy sợ không có nghĩa là bạn yếu đuối. Hãy mang nỗi lo ra ánh sáng: viết xuống, kể với người mình tin, và nó sẽ co về đúng kích cỡ thật.',
      rev: 'Đêm dài đang nhạt dần, và những nỗi sợ không còn nắm chặt bạn như trước. Cũng có thể bạn đang giấu kín nỗi lo vì ngại làm phiền ai, khiến nó càng nặng thêm trong im lặng. Điều tồi tệ nhất bạn hình dung hiếm khi là điều xảy ra; hãy cho mình được nhẹ lòng và đón nhận sự nâng đỡ.',
    },
    love: {
      up: 'Bạn thao thức vì những suy diễn về tình cảm: người ấy nghĩ gì, mình đã sai ở đâu, rồi sẽ ra sao. Hãy hỏi thẳng thay vì đoán; phần nhiều nỗi sợ chỉ sống được khi chưa ai lên tiếng.',
      rev: 'Nỗi bất an trong tình cảm đang vơi đi khi bạn dám nói ra điều mình sợ. Nếu vẫn còn tự trách về chuyện cũ, hãy đối xử với mình dịu dàng như cách bạn vẫn dành cho người mình thương.',
    },
    career: {
      up: 'Áp lực công việc hay chuyện tiền nong đang theo bạn vào tận giấc ngủ. Sáng mai hãy viết các nỗi lo ra giấy và tách điều bạn có thể tác động khỏi điều không thể; danh sách thật thường ngắn hơn nhiều.',
      rev: 'Bạn bắt đầu nhìn vấn đề ở chỗ làm bằng con mắt bình tĩnh hơn, và nó không còn đáng sợ như lúc nửa đêm. Đừng ôm một mình nữa; chia sẻ với người có kinh nghiệm sẽ giúp bạn thấy bước kế tiếp.',
    },
    advice: {
      up: 'Khi ý nghĩ quay cuồng lúc đêm khuya, bạn hãy viết chúng ra giấy và hẹn sẽ xem lại vào ban ngày.',
      rev: 'Kể cho một người bạn tin nghe điều bạn vẫn giữ một mình; nỗi lo được chia đôi sẽ nhẹ đi.',
    },
  },

  // Mười Kiếm (Ten of Swords)
  'swords-10': {
    essence: 'Đêm đã chạm đáy, và trời bắt đầu hửng sáng',
    keywords: {
      up: ['kết thúc đau đớn', 'chạm đáy', 'buông bỏ', 'hết một chặng'],
      rev: ['gượng dậy', 'hồi sinh', 'níu điều đã hết', 'vết thương đang lành'],
    },
    general: {
      up: 'Một điều gì đó đã thật sự kết thúc, và kết thúc theo cách khiến bạn đau. Không cần tô hồng: chuyện này nặng nề, và bạn có quyền thấy kiệt quệ. Nhưng chính vì đã đến tận cùng nên không còn gì tệ hơn để chờ đợi. Phần khó nhất đã ở sau lưng, và từ đây mỗi bước bạn đi đều là đi về phía sáng.',
      rev: 'Bạn đang gượng dậy sau một cú ngã lớn, từng chút một. Sức lực trở về chậm, và đôi khi bạn vẫn muốn níu lấy điều đã hết hoặc kể mãi câu chuyện về nỗi đau ấy. Hãy kiên nhẫn với mình. Điều tệ nhất đã qua thật rồi; việc còn lại là cho phép bản thân tin rằng mình được bắt đầu lại.',
    },
    love: {
      up: 'Một mối quan hệ, hoặc một cách yêu cũ, đã đi đến hồi kết và để lại nhiều đau đớn. Đừng cố cứu điều đã khép; hãy thương lấy mình trước, vì chỗ trống này rồi sẽ có điều lành hơn tìm đến.',
      rev: 'Trái tim bạn đang hồi phục sau một lần đổ vỡ, dù vết sẹo vẫn còn mới. Hãy thôi ôn lại lỗi của ai, và để ý những dấu hiệu nhỏ cho thấy bạn đã biết cười trở lại.',
    },
    career: {
      up: 'Một dự án đổ bể, một vị trí khép lại, hay một kế hoạch không cứu được nữa. Hãy chấp nhận rằng chương này đã xong, giữ lấy bài học, và dành sức cho hướng đi sắp mở thay vì cố vá víu.',
      rev: 'Sau một thất bại lớn, bạn đang gây dựng lại từ từ. Đừng vội gánh quá nhiều để chứng minh điều gì; mỗi việc nhỏ làm trọn vẹn lúc này đều giúp bạn lấy lại niềm tin vào năng lực của mình.',
    },
    advice: {
      up: 'Hãy để điều đã hết được hết, và tin rằng sau lúc tối nhất là lúc trời bắt đầu sáng.',
      rev: 'Bạn cứ đứng dậy theo nhịp của riêng mình, và thôi kể lại chuyện cũ theo cách khiến mình nhỏ đi.',
    },
  },

  // Tiểu Đồng Kiếm (Page of Swords)
  'swords-11': {
    essence: 'Đôi mắt tinh tường, cái đầu đầy câu hỏi',
    keywords: {
      up: ['tò mò', 'nhanh trí', 'tinh ý quan sát', 'ham tìm hiểu'],
      rev: ['nói trước nghĩ sau', 'ngồi lê đôi mách', 'đa nghi', 'lý thuyết suông'],
    },
    general: {
      up: 'Một tinh thần ham hiểu biết đang lên tiếng: bạn muốn hỏi, muốn tìm cho ra lẽ, muốn nhìn sự việc từ nhiều phía. Đó có thể là một người trẻ nhanh nhạy quanh bạn, hoặc chính phần tỉnh táo trong bạn vừa thức dậy. Cứ quan sát kỹ, hỏi thật nhiều, và đừng ngại nói rằng mình chưa biết; sự thật ưu ái người chịu tìm.',
      rev: 'Sự nhanh nhạy đang chạy trước sự chín chắn: lời nói ra chưa kịp nghĩ, tin chưa kiểm đã vội truyền, hoặc cảnh giác quá mức đến thành đa nghi. Cũng có khi bạn có rất nhiều ý hay mà chưa biến ý nào thành việc làm. Trí óc bạn vẫn sắc; nó chỉ cần thêm chút kiên nhẫn và một mục tiêu để hướng vào.',
    },
    love: {
      up: 'Tình cảm bắt đầu từ những cuộc trò chuyện không dứt và sự tò mò về thế giới của nhau. Hãy hỏi những câu thật lòng và lắng nghe câu trả lời, thay vì đoán ý hay thử lòng.',
      rev: 'Lời nói thiếu cân nhắc hoặc thói quen soi xét từng tin nhắn đang gây ra sóng gió không đáng. Tin đồn và suy diễn không phải là sự thật; muốn biết điều gì, hãy hỏi thẳng người trong cuộc.',
    },
    career: {
      up: 'Đây là lúc tốt để học cái mới, nghiên cứu kỹ, đặt câu hỏi sắc và thử sức ở việc cần viết lách hay phân tích. Bạn chưa cần biết hết; sự chịu khó tìm hiểu đã là lợi thế.',
      rev: 'Bạn nói về kế hoạch nhiều hơn là bắt tay vào làm, hoặc vội phát biểu khi chưa nắm đủ dữ kiện. Hãy tránh xa chuyện bàn tán nơi công sở, kiểm tra lại thông tin, và hoàn thành một việc trước đã.',
    },
    advice: {
      up: 'Bạn hãy hỏi thêm một câu nữa trước khi kết luận, và giữ cho mình sự tò mò thay vì phán xét.',
      rev: 'Nghĩ kỹ rồi mới nói, và chỉ truyền đi điều bạn đã tự mình kiểm chứng.',
    },
  },

  // Kỵ Sĩ Kiếm (Knight of Swords)
  'swords-12': {
    essence: 'Ý nghĩ như gió lốc, lao thẳng về phía mục tiêu',
    keywords: {
      up: ['quyết liệt', 'thẳng thắn', 'nhanh nhạy', 'theo đuổi mục tiêu'],
      rev: ['hấp tấp', 'gay gắt', 'thiếu lắng nghe', 'đổi hướng liên tục'],
    },
    general: {
      up: 'Một nguồn năng lượng trí tuệ rất mạnh đang đẩy bạn tiến tới: bạn biết mình muốn gì và không định chờ thêm. Sự thẳng thắn và tốc độ lúc này là lợi thế, giúp bạn cắt qua do dự và nói điều cần nói. Chỉ cần nhớ nhìn quanh trong lúc lao đi, để lòng quyết tâm không vô tình xô ngã những người cùng phía với bạn.',
      rev: 'Tốc độ đã vượt quá tầm kiểm soát: quyết định quá vội, lời lẽ quá gắt, hoặc lao vào tranh luận mà chưa nghe hết người kia. Cũng có khi bạn đầy ý chí nhưng cứ đổi hướng liên tục nên không tới được đâu. Sức mạnh ấy vẫn quý; hãy chậm lại một nhịp để suy nghĩ kịp theo hành động.',
    },
    love: {
      up: 'Ai đó bước vào đời bạn đầy tự tin và nói thẳng điều mình muốn, hoặc chính bạn đang muốn bày tỏ không vòng vo. Sự rõ ràng này rất đáng quý, miễn là bạn chừa chỗ cho nhịp của người kia.',
      rev: 'Lời nói nhanh hơn suy nghĩ dễ làm người mình thương tổn thương, và sự nồng nhiệt đến rồi đi quá vội khiến người ta hoang mang. Hãy chậm lại để nghe, vì thắng một cuộc tranh luận chẳng làm ai gần nhau hơn.',
    },
    career: {
      up: 'Bạn đang có đà để đẩy nhanh một mục tiêu: trình bày ý kiến, chốt phương án, giải quyết dứt điểm việc tồn đọng. Hãy hành động quyết đoán, nhưng dành vài phút soát lại chi tiết và con số trước khi bấm gửi.',
      rev: 'Làm vội đang sinh ra sai sót, và cách góp ý quá thẳng có thể khiến đồng đội dè chừng bạn. Hãy lập kế hoạch trước khi chạy, và hỏi ý người khác trước khi coi một quyết định là đã xong.',
    },
    advice: {
      up: 'Bạn cứ tiến lên vì điều mình tin là đúng, và mang theo sự tử tế trong từng lời nói thẳng.',
      rev: 'Đếm đến mười trước khi trả lời, và tự hỏi điều bạn sắp nói có giúp được gì không.',
    },
  },

  // Hoàng Hậu Kiếm (Queen of Swords)
  'swords-13': {
    essence: 'Nhìn thấu mọi lẽ, nói thật mà vẫn bao dung',
    keywords: {
      up: ['tỉnh táo', 'trung thực', 'độc lập', 'ranh giới rõ ràng'],
      rev: ['lạnh lùng', 'cay nghiệt', 'khép lòng', 'tự cô lập'],
    },
    general: {
      up: 'Sự từng trải đã cho bạn một cái nhìn trong trẻo: thấy rõ điều gì thật, điều gì chỉ là lời hoa mỹ. Đây là lúc tin vào óc phán đoán của mình, nói thẳng điều cần nói và giữ những ranh giới lành mạnh. Sự thẳng thắn của bạn không lạnh lùng; nó đến từ một trái tim đã hiểu nỗi đau nên biết quý sự thật.',
      rev: 'Tấm khiên lý trí đang dựng quá cao: bạn dùng lời sắc để giữ khoảng cách, hoặc khép lòng lại vì những tổn thương chưa nguôi. Cũng có khi cảm xúc dồn nén đang làm mờ phán đoán vốn rất rõ của bạn. Sự tỉnh táo vẫn là món quà của bạn; thêm chút ấm áp đi cùng, lời thật sẽ dễ đến với người nghe hơn.',
    },
    love: {
      up: 'Bạn biết rõ mình cần gì và không chấp nhận ít hơn sự chân thành. Dù đang một mình hay có đôi, hãy nói thật nhu cầu và giới hạn của mình; người phù hợp sẽ trân trọng sự rõ ràng ấy.',
      rev: 'Vì sợ đau thêm lần nữa, bạn giữ người khác ở ngoài cửa hoặc lấy lời chê trách che cho nỗi buồn. Hãy thử để lộ một chút mềm yếu; được hiểu bắt đầu từ việc dám cho người ta thấy mình.',
    },
    career: {
      up: 'Óc phân tích và sự công tâm giúp bạn đưa ra nhận định đáng tin, nhất là trong việc cần thẳng thắn như đánh giá, thương lượng, biên tập. Hãy tin vào chuyên môn của mình và nói rõ điều kiện bạn cần.',
      rev: 'Lời phê bình của bạn đúng nhưng cách nói có thể đang làm người khác chùn lại, hoặc bạn tự tách mình ra vì nghĩ không ai làm tốt bằng mình. Thêm một lời ghi nhận trước khi góp ý sẽ thay đổi cả cuộc trao đổi.',
    },
    advice: {
      up: 'Hãy nói sự thật của bạn một cách rõ ràng và tử tế, rồi giữ vững ranh giới mình đã đặt ra.',
      rev: 'Bạn thử hạ tấm khiên xuống một chút, và để lòng trắc ẩn lên tiếng cùng lý trí.',
    },
  },

  // Vua Kiếm (King of Swords)
  'swords-14': {
    essence: 'Lý trí vững vàng, lời nói có trọng lượng',
    keywords: {
      up: ['lý trí', 'công bằng', 'uy tín', 'tư duy mạch lạc'],
      rev: ['áp đặt', 'khắt khe', 'thao túng bằng lời', 'lý trí khô cứng'],
    },
    general: {
      up: 'Tình huống này cần một cái đầu lạnh và một nguyên tắc rõ ràng. Bạn có khả năng tách cảm xúc khỏi sự việc, cân nhắc các bên cho công bằng và đưa ra quyết định mà mình sẵn sàng chịu trách nhiệm. Đó có thể là một người cố vấn giàu hiểu biết bên bạn, hoặc là lúc chính bạn nên tin vào tiếng nói lý trí của mình.',
      rev: 'Sức mạnh của lý lẽ đang bị dùng quá tay: biến thành áp đặt, khắt khe, hay dùng lời lẽ để lấn át người khác. Cũng có thể bạn nghĩ rất nhiều mà không dám quyết, hoặc để nguyên tắc che mất tình người. Trí tuệ thật sự gồm cả việc biết lắng nghe; hãy để sự công bằng dẫn đường thay cho nhu cầu phải kiểm soát.',
    },
    love: {
      up: 'Tình cảm lúc này cần sự chín chắn và lời nói đi đôi với việc làm. Một người điềm đạm, đáng tin có thể đang ở bên bạn; hãy cùng nhau bàn chuyện quan trọng bằng sự tôn trọng và rõ ràng.',
      rev: 'Lý lẽ đang thắng thế trong khi cảm xúc bị bỏ ngoài cửa: phân tích quá nhiều, phán xét quá nhanh, hoặc một bên luôn phải là người đúng. Hãy hỏi người kia đang cảm thấy gì trước khi đưa ra kết luận.',
    },
    career: {
      up: 'Đây là lúc dùng chuyên môn và sự mạch lạc để dẫn dắt: quyết định dựa trên dữ kiện, đặt ra quy tắc rõ ràng, nói điều mình sẽ làm. Với việc quan trọng, hãy hỏi ý người có kinh nghiệm rồi mới chốt.',
      rev: 'Cách quản lý quá cứng hoặc thói quen phải đúng đang khiến mọi người ngại nêu ý kiến. Cũng nên cẩn trọng với ai dùng lý lẽ trơn tru để giục bạn quyết vội; cứ đề nghị ghi mọi thứ ra giấy cho rõ ràng.',
    },
    advice: {
      up: 'Bạn hãy quyết định bằng dữ kiện và nguyên tắc, rồi đứng sau lời mình đã nói.',
      rev: 'Dùng lý trí để hiểu người khác chứ không phải để thắng họ, và lắng nghe trước khi phân xử.',
    },
  },
};

export default text;
