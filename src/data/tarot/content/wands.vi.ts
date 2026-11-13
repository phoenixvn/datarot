/**
 * Bộ Gậy (Wands) — nguyên tố Lửa: ý chí, đam mê, sáng tạo, tham vọng, phiêu lưu.
 * Lời giải bài tiếng Việt cho 14 lá, theo truyền thống Rider–Waite–Smith, xưng hô với người đọc là "bạn".
 * Lá ngược không phải là "nghĩa trái ngược": đó là cùng một nguồn năng lượng đang bị chặn, chậm lại,
 * quay vào trong, đi quá đà hoặc đang được buông ra.
 */
import type { CardId, CardText } from '@/core/types';

const text: Record<CardId, CardText> = {
  // Át Gậy (Ace of Wands)
  'wands-01': {
    essence: 'Tia lửa đầu tiên, chỉ chờ bạn dám bước theo',
    keywords: {
      up: ['cảm hứng', 'khởi đầu mới', 'năng lượng mới', 'tiềm năng'],
      rev: ['chần chừ', 'thiếu động lực', 'bí ý tưởng', 'khởi đầu trễ'],
    },
    general: {
      up: 'Một luồng năng lượng mới đang tìm đến bạn: một ý tưởng, một thôi thúc, một lời mời khiến lòng bạn rộn ràng. Chưa có gì thành hình, nhưng khao khát ấy là thật và là của riêng bạn. Việc bạn làm trong vài ngày tới sẽ quyết định tia lửa này có bùng thành ngọn lửa hay không.',
      rev: 'Tia lửa vẫn ở đó nhưng cứ chập chờn mãi chưa bén. Có thể bạn đang bồn chồn mà chưa biết dồn sức vào đâu, hoặc cứ đợi một thời điểm hoàn hảo rồi mới bắt đầu. Năng lượng không hề mất đi; nó chỉ cần một lối ra rõ ràng hơn và một bước đầu nhỏ hơn.',
    },
    love: {
      up: 'Sức hút đến nhanh và mạnh, hoặc mối quan hệ đang có bỗng được thổi vào một làn gió mới đầy khao khát. Cứ chủ động và tinh nghịch một chút, vì tình cảm lúc này ưu ái người dạn dĩ.',
      rev: 'Cảm xúc còn lưng chừng, hoặc thời điểm cứ lỡ nhịp mãi. Trước khi cố theo đuổi thêm, hãy tự hỏi: đam mê thật sự đã tắt, hay chỉ là chưa có chỗ để cháy?',
    },
    career: {
      up: 'Một cơ hội tốt đang hé mở: dự án mới, vị trí mới, hay một ý tưởng kinh doanh đáng để thử. Hãy bắt tay vào khi nhiệt huyết còn nóng, và giữ chuyện chi tiêu sát với kế hoạch.',
      rev: 'Dự án khựng lại ngay vạch xuất phát, hoặc bạn không còn thấy hào hứng với việc mình đang làm. Thử nhớ lại vì sao bạn từng muốn điều này, rồi thu gọn kế hoạch thành một việc có thể bắt đầu ngay trong tuần.',
    },
    advice: {
      up: 'Hãy làm ngay một việc cụ thể cho ý tưởng ấy trong hôm nay, trước khi nỗi ngờ vực kịp cản bạn lại.',
      rev: 'Đừng đợi đến lúc thấy sẵn sàng; bạn cứ dành cho ý tưởng ấy mười phút thật lòng, rồi đà sẽ tự đến.',
    },
  },

  // Hai Gậy (Two of Wands)
  'wands-02': {
    essence: 'Thế giới rộng hơn nơi bạn đang đứng',
    keywords: {
      up: ['lên kế hoạch', 'tính đường dài', 'lựa chọn', 'khám phá'],
      rev: ['ngại thay đổi', 'vùng an toàn', 'thiếu kế hoạch', 'do dự'],
    },
    general: {
      up: 'Bạn đã có trong tay một nền tảng nhất định, và giờ câu hỏi là: đi tiếp về đâu? Đây là lúc đứng lùi lại để nhìn toàn cảnh, cân nhắc giữa điều quen thuộc và chân trời rộng hơn đang vẫy gọi. Quyền chọn nằm ở bạn, và bạn có đủ sức để chọn.',
      rev: 'Mong muốn đi xa hơn vẫn còn đó, nhưng nỗi e ngại điều chưa biết cứ giữ chân bạn ở chỗ cũ. Cũng có khi kế hoạch còn sơ sài nên bước nào cũng thấy chông chênh. Sự an toàn hôm nay đang dần biến thành giới hạn, và chỉ cần bạn nhìn thẳng vào điều đó là mọi thứ bắt đầu xoay chuyển.',
    },
    love: {
      up: 'Hai người đang đứng trước câu chuyện về tương lai: tiến thêm một bước, về chung một nhà, hay chọn một hướng đi mới. Nếu còn một mình, bạn đang cân nhắc giữa người quen thuộc và một khả năng xa hơn.',
      rev: 'Mối quan hệ cứ giậm chân tại chỗ vì một trong hai ngại nói ra điều mình thật sự mong. Giữ nguyên hiện trạng cho yên ổn cũng là một lựa chọn, chỉ là hãy chọn nó một cách tỉnh táo.',
    },
    career: {
      up: 'Đã đến lúc vạch đường dài: mở rộng thị trường, học thêm một mảng mới, hay nhận lời mời ở nơi khác. Bạn có nhiều lợi thế hơn mình tưởng, nên cứ lập kế hoạch từ thế chủ động chứ đừng từ nỗi lo.',
      rev: 'Bạn nán lại một công việc đã chật vì nó quen và an toàn, hoặc lao vào thay đổi khi chưa tính kỹ. Viết các lựa chọn ra giấy kèm con số cụ thể sẽ giúp bạn thấy nỗi sợ nhỏ hơn mình nghĩ.',
    },
    advice: {
      up: 'Thử vẽ ra ba năm tới của bạn, rồi chọn con đường khiến bạn lớn lên chứ không chỉ con đường dễ đi.',
      rev: 'Gọi đúng tên điều bạn đang sợ, rồi thử một bước nhỏ ra khỏi vùng quen thuộc ngay trong tuần này.',
    },
  },

  // Ba Gậy (Three of Wands)
  'wands-03': {
    essence: 'Điều bạn khởi xướng đang vươn xa hơn bạn nghĩ',
    keywords: {
      up: ['mở rộng', 'nhìn xa', 'tiến triển', 'cơ hội phương xa'],
      rev: ['chậm trễ', 'hụt hẫng', 'tầm nhìn hẹp', 'dang dở'],
    },
    general: {
      up: 'Những nỗ lực trước đây của bạn đang dần có hồi âm, và tầm mắt bạn giờ đã vươn xa hơn nhiều. Việc đã vào guồng; phần của bạn lúc này là kiên nhẫn dõi theo và sẵn sàng đón kết quả đang trên đường về. Hãy nghĩ lớn hơn một chút, vì bạn đang có đà để vươn ra.',
      rev: 'Kết quả bạn chờ đến chậm hơn dự tính, hoặc về không trọn vẹn như mong đợi, khiến bạn nản và muốn thu mình lại. Có thể kế hoạch chưa lường hết trở ngại, hoặc bạn đang tự giới hạn tầm nhìn của mình. Chậm không có nghĩa là hỏng; đây là lúc xem lại lộ trình.',
    },
    love: {
      up: 'Tình cảm đang lớn dần và hai bạn bắt đầu nhìn về cùng một hướng, kể cả khi có khoảng cách địa lý. Nếu còn độc thân, hãy mở rộng vòng bạn bè; người hợp với bạn có thể ở ngoài những chỗ quen.',
      rev: 'Chờ đợi lâu khiến lòng dễ sinh hoài nghi: khoảng cách, lịch trình lệch nhau, hay lời hứa chưa thành. Thay vì đoán ý nhau, hãy hỏi thẳng xem cả hai còn cùng mong một tương lai hay không.',
    },
    career: {
      up: 'Công việc đang trên đà mở rộng: khách hàng mới, đối tác ở xa, cơ hội vượt khỏi phạm vi quen thuộc. Công sức bạn bỏ ra bấy lâu bắt đầu sinh lời, và đây là lúc tốt để tính bước kế tiếp.',
      rev: 'Tiến độ bị chậm, đối tác phản hồi lâu, hoặc một kế hoạch vươn xa chưa đi đến đâu. Đừng vội bỏ; hãy xem mắt xích nào đang tắc và điều chỉnh kỳ vọng về thời gian lẫn chi phí.',
    },
    advice: {
      up: 'Bạn cứ giữ vững hướng đi, chuẩn bị sẵn cho bước tiếp theo và cho phép mình mơ lớn hơn hôm qua.',
      rev: 'Hãy coi sự chậm trễ này là thông tin chứ không phải thất bại, và chỉnh lại lộ trình của bạn cho sát thực tế.',
    },
  },

  // Bốn Gậy (Four of Wands)
  'wands-04': {
    essence: 'Dừng chân, thắp đèn, mừng những gì bạn đã dựng nên',
    keywords: {
      up: ['ăn mừng', 'sum vầy', 'ổn định', 'cột mốc'],
      rev: ['lục đục', 'chông chênh', 'vui chưa trọn', 'thiếu gắn kết'],
    },
    general: {
      up: 'Sau một chặng nỗ lực, bạn đã chạm tới một điểm vững vàng đáng để ăn mừng. Không khí quanh bạn ấm áp: gia đình, bạn bè, những người cùng chung tay đều có lý do để vui. Niềm vui này chưa phải đích cuối, nhưng là nền móng tốt cho mọi thứ sẽ xây tiếp.',
      rev: 'Nơi lẽ ra là chốn bình yên lại đang có chút xáo trộn: không khí trong nhà căng hơn, một dịp vui bị hoãn, hoặc bạn thấy mình lạc lõng giữa những người thân quen. Cũng có thể bạn đang ở giữa một lần chuyển đổi nên chưa thấy vững. Niềm vui vẫn còn đó, chỉ là cần được vun lại.',
    },
    love: {
      up: 'Đây là giai đoạn ấm áp và vững vàng của hai người, đủ để nghĩ tới cam kết lâu dài hay ra mắt hai bên gia đình. Nếu còn độc thân, một buổi tụ họp vui vẻ có thể đưa người phù hợp đến gần bạn.',
      rev: 'Hai bạn thương nhau nhưng chưa thấy thật sự chung một mái nhà, có thể vì khác kỳ vọng hoặc vì người thân chưa ủng hộ. Hãy nói với nhau về điều khiến mỗi người thấy an tâm, trước khi bàn chuyện lớn.',
    },
    career: {
      up: 'Bạn vừa chạm một cột mốc: dự án về đích, hợp đồng ký xong, hay tập thể gắn bó hơn sau quãng đường chung. Hãy ghi nhận công sức của mọi người, vì tinh thần đồng đội lúc này là tài sản quý.',
      rev: 'Môi trường làm việc thiếu ổn định hoặc thiếu sự ghi nhận, khiến thành quả có mà niềm vui không trọn. Nếu đang chuyển việc hay chỗ làm đang xáo trộn, hãy cho mình thời gian để tìm lại chỗ đứng.',
    },
    advice: {
      up: 'Dừng lại để ăn mừng cho trọn, và nói lời cảm ơn với những người đã cùng bạn đi tới đây.',
      rev: 'Trước hết bạn hãy chăm lại nền móng của mình, bắt đầu bằng một cuộc trò chuyện thẳng thắn với người chung mái nhà.',
    },
  },

  // Năm Gậy (Five of Wands)
  'wands-05': {
    essence: 'Va chạm cũng là một cách để lớn lên',
    keywords: {
      up: ['cạnh tranh', 'bất đồng', 'va chạm', 'thử sức'],
      rev: ['né va chạm', 'mâu thuẫn ngầm', 'hạ nhiệt', 'tiếng nói chung'],
    },
    general: {
      up: 'Nhiều tiếng nói, nhiều cái tôi đang cùng lúc muốn được nghe, và không khí vì thế mà ồn ào, căng thẳng. Phần lớn chỉ là va chạm về quan điểm hay ganh đua thường ngày chứ chưa hẳn là thù địch. Nếu giữ được bình tĩnh, bạn sẽ thấy chính sự cọ xát này mài cho mình sắc bén hơn.',
      rev: 'Cuộc tranh cãi đang dịu xuống, hoặc bạn đã mệt đến mức chỉ muốn tránh đi cho yên. Có khi trận chiến thật sự lại nằm bên trong: những mong muốn trái ngược đang giằng co trong chính bạn. Im lặng cho qua chưa chắc là hòa bình; điều cần là tìm được điểm chung thật sự.',
    },
    love: {
      up: 'Những trận cãi vặt, tranh phần đúng đang xuất hiện, hoặc bạn phải cạnh tranh với người khác để được để ý. Chút lửa này có thể làm tình cảm thêm sống động, miễn là đừng ai cố thắng bằng mọi giá.',
      rev: 'Sau những lần to tiếng, cả hai bắt đầu muốn làm lành, hoặc ngược lại, đang nén mọi thứ vào trong để tránh cãi nhau. Điều chưa nói ra sẽ không tự biến mất, nên hãy chọn lúc lòng đã dịu để nói.',
    },
    career: {
      up: 'Chỗ làm đang là một sân đấu: nhiều ý kiến trái chiều, đồng nghiệp ganh đua, hoặc nhiều người cùng nhắm một vị trí. Hãy để năng lực lên tiếng thay cho cái tôi, và biến tranh luận thành ý tưởng tốt hơn.',
      rev: 'Căng thẳng trong nhóm đang lắng xuống và mọi người sẵn lòng ngồi lại hơn. Nếu bấy lâu bạn tránh một cuộc cạnh tranh hay một lần góp ý thẳng, có lẽ đã đến lúc bước vào một cách điềm tĩnh.',
    },
    advice: {
      up: 'Chọn trận đáng để tranh, giữ lời lẽ tôn trọng, và nhớ rằng mục tiêu của bạn là tiến bộ chứ không phải hơn thua.',
      rev: 'Yên ổn mua bằng im lặng thì không bền; bạn hãy nói điều mình cần một lần cho rõ rồi cùng tìm lối ra.',
    },
  },

  // Sáu Gậy (Six of Wands)
  'wands-06': {
    essence: 'Khoảnh khắc được ghi nhận sau bao cố gắng',
    keywords: {
      up: ['chiến thắng', 'được ghi nhận', 'tự hào', 'dẫn đầu'],
      rev: ['thiếu ghi nhận', 'tự ti', 'tự cao', 'thắng thầm lặng'],
    },
    general: {
      up: 'Công sức của bạn đã được nhìn thấy, và lời khen ngợi đang đến một cách xứng đáng. Đây là khoảnh khắc bạn dẫn đầu, được tin tưởng và có người ủng hộ sau lưng. Hãy để mình tự hào cho trọn, vì chính điều đó tiếp thêm tự tin cho chặng sau.',
      rev: 'Bạn làm tốt mà ít ai nhận ra, hoặc thành quả đến nhưng không mang lại cảm giác như bạn tưởng. Cũng có thể bạn đang quá phụ thuộc vào lời khen, hay để chút thành công làm mình xa cách mọi người. Giá trị của bạn không cần đám đông xác nhận, nhưng cũng đừng để cái tôi che mắt.',
    },
    love: {
      up: 'Bạn đang tỏa sáng và điều đó rất thu hút; đây là mối quan hệ khiến bạn tự hào muốn khoe với cả thế giới. Hãy để người ấy cùng chia niềm vui chiến thắng, đừng đứng một mình trên bục.',
      rev: 'Trong lòng bạn đang mong được trân trọng nhiều hơn, hoặc cái tôi của một trong hai đang chiếm quá nhiều chỗ. Tình cảm không phải cuộc thi; hãy nói ra nhu cầu được ghi nhận thay vì âm thầm chấm điểm nhau.',
    },
    career: {
      up: 'Thành tích của bạn được công nhận: lời khen từ cấp trên, một lần thăng tiến, hay khách hàng tìm đến vì tiếng tốt. Đây là lúc tự tin giới thiệu những gì mình làm được và nhận phần thưởng tương xứng.',
      rev: 'Công sức bị xem nhẹ, người khác nhận phần công, hoặc kết quả chưa đạt kỳ vọng làm bạn chùn lại. Hãy chủ động ghi lại và trình bày đóng góp của mình, đừng chờ ai đó tự nhận ra.',
    },
    advice: {
      up: 'Cứ đón nhận lời khen một cách đàng hoàng, và dùng vị thế bạn đang có để nâng cả những người đi cùng.',
      rev: 'Bạn hãy tự ghi nhận mình trước, rồi bình tĩnh cho người khác biết bạn đã đóng góp những gì.',
    },
  },

  // Bảy Gậy (Seven of Wands)
  'wands-07': {
    essence: 'Đứng vững trên điều bạn tin là đúng',
    keywords: {
      up: ['giữ lập trường', 'tự vệ', 'kiên định', 'bị thách thức'],
      rev: ['đuối sức', 'buông xuôi', 'thủ thế', 'nhượng bộ'],
    },
    general: {
      up: 'Vị trí bạn đang giữ khiến người khác muốn thử thách, phản bác hoặc giành lấy. Áp lực đến từ nhiều phía, nhưng bạn có lợi thế của người đã đi trước một bước và biết rõ mình đứng vì điều gì. Lúc này chưa phải lúc lùi; sự kiên định của bạn chính là câu trả lời.',
      rev: 'Chống đỡ liên tục khiến bạn kiệt sức, và ý nghĩ buông tay bắt đầu len vào. Bạn có thể đang thấy mình bị công kích từ mọi phía, hoặc phòng thủ cả với những người không hề chống lại mình. Hãy phân biệt điều thật sự đáng giữ với điều bạn chỉ giữ vì tự ái.',
    },
    love: {
      up: 'Sức ép bên ngoài đang thử thách chuyện tình cảm của bạn: lời bàn tán, sự phản đối, hay một người thứ ba chen vào. Nếu mối quan hệ này xứng đáng, hãy lên tiếng bảo vệ nó thay vì im lặng chịu đựng.',
      rev: 'Bạn mệt vì lúc nào cũng phải giải thích, phải giữ, phải chứng minh tình cảm của mình. Có khi buông bớt thế thủ và cho người ấy thấy sự mềm yếu của bạn lại là cách kéo hai người gần hơn.',
    },
    career: {
      up: 'Chỗ đứng, ý tưởng hay thị phần của bạn đang bị cạnh tranh, và bạn cần chứng tỏ vì sao mình xứng đáng. Hãy chuẩn bị lập luận thật chắc và giữ vững giá trị bạn đã đặt ra cho công sức của mình.',
      rev: 'Quá nhiều mặt trận cùng lúc đang làm bạn đuối sức, hoặc bạn nhượng bộ chỉ để được yên. Hãy xem trận nào đáng theo đến cùng, còn lại có thể thương lượng hoặc nhờ người hỗ trợ.',
    },
    advice: {
      up: 'Nói rõ ranh giới của bạn rồi đứng yên ở đó, không cần to tiếng, chỉ cần không lùi.',
      rev: 'Hãy đặt bớt gánh phòng thủ xuống và tự hỏi điều gì bạn thật sự không thể nhường.',
    },
  },

  // Tám Gậy (Eight of Wands)
  'wands-08': {
    essence: 'Mọi thứ bỗng chuyển động, nhanh và thẳng hướng',
    keywords: {
      up: ['tốc độ', 'tin tức', 'chuyển động', 'thuận đà'],
      rev: ['trì hoãn', 'hấp tấp', 'lệch nhịp', 'tin đến chậm'],
    },
    general: {
      up: 'Quãng chờ đợi đã qua, và mọi việc bỗng tăng tốc: tin nhắn dồn dập, lời hồi đáp đến nhanh, kế hoạch được bật đèn xanh. Dòng chảy đang thuận, và việc của bạn là nương theo thay vì ghìm lại. Hãy gọn gàng và dứt khoát, vì cơ hội lúc này đi rất nhanh.',
      rev: 'Nhịp độ đang trục trặc: lúc chậm đến sốt ruột, lúc nhanh đến mức bạn không kịp trở tay. Tin tức đến trễ, lời nói bị hiểu lệch, kế hoạch đổi vào phút chót. Đừng cố ép tốc độ; hãy kiểm tra lại từng chi tiết và đợi cho nhịp điệu ổn định rồi hẵng quyết.',
    },
    love: {
      up: 'Chuyện tình cảm đang đi rất nhanh: tin nhắn qua lại không dứt, một chuyến đi bất ngờ, hay lời tỏ bày đến sớm hơn bạn nghĩ. Cứ tận hưởng cảm giác cuốn theo ấy, miễn là hai người vẫn nói rõ lòng mình.',
      rev: 'Tin nhắn trả lời chậm, hẹn rồi lại hoãn, hoặc cảm xúc đến quá vội khiến một trong hai thấy ngợp. Trước khi suy diễn, hãy hỏi lại cho rõ; rất có thể chỉ là hai người đang lệch nhịp.',
    },
    career: {
      up: 'Việc dồn về nhanh và trôi chảy: phản hồi đến sớm, dự án được duyệt, có thể kèm một chuyến công tác. Hãy xử lý ngay những gì trong tầm tay và giữ liên lạc thông suốt để không lỡ nhịp.',
      rev: 'Hồ sơ nằm chờ, thư chưa ai hồi âm, hoặc bạn bị giục quyết định khi chưa đủ thông tin. Hãy rà lại giấy tờ và con số, hỏi thêm một lần cho chắc, rồi mới bấm gửi.',
    },
    advice: {
      up: 'Hành động ngay khi cửa còn mở, vì lúc này sự dứt khoát của bạn quý hơn sự hoàn hảo.',
      rev: 'Bạn hãy chậm lại một nhịp, kiểm tra kỹ rồi mới đi tiếp, vì vội lúc này dễ phải làm lại.',
    },
  },

  // Chín Gậy (Nine of Wands)
  'wands-09': {
    essence: 'Mỏi mệt nhưng chưa gục, và bạn đã gần tới nơi',
    keywords: {
      up: ['bền bỉ', 'kiên trì', 'ranh giới', 'cảnh giác'],
      rev: ['kiệt sức', 'đa nghi', 'muốn bỏ cuộc', 'khép mình'],
    },
    general: {
      up: 'Qua bao va vấp, bạn vẫn còn đứng đây, dù người đã mỏi và lòng còn dè chừng. Đích đến gần hơn bạn tưởng; chỉ còn một đoạn nữa cần gom sức. Những gì từng trải không làm bạn yếu đi, chúng dạy bạn biết giữ mình và biết mình bền bỉ đến đâu.',
      rev: 'Sức chịu đựng của bạn đang cạn dần, và việc gồng thêm chỉ làm bạn hao mòn. Bạn có thể đã dựng rào quá cao, nghi ngại cả những bàn tay muốn giúp, hoặc sắp bỏ cuộc ngay trước vạch đích. Nghỉ ngơi và nhận hỗ trợ lúc này không phải là thua, mà là cách để đi tiếp.',
    },
    love: {
      up: 'Vết xước cũ khiến bạn dè dặt, nhưng bạn vẫn chưa thôi tin vào tình cảm. Mối quan hệ đã qua nhiều thử thách và đang cần thêm một lần kiên nhẫn; cứ giữ ranh giới, nhưng hãy chừa một cánh cửa.',
      rev: 'Thế thủ của bạn chặt đến mức người kia không biết làm sao để lại gần, hoặc cả hai đã quá mệt sau những lần cố gắng. Hãy thành thật xem mình đang bảo vệ trái tim hay đang nhốt nó lại.',
    },
    career: {
      up: 'Dự án dài hơi đang ở chặng cuối và bạn đã thấm mệt, nhưng kinh nghiệm tích lũy giúp bạn đủ sức về đích. Giữ kỷ luật thêm một đoạn nữa, và chừa sẵn chút sức cho những bất ngờ phút chót.',
      rev: 'Làm việc trong trạng thái cạn sức khiến bạn dễ nghi ngờ đồng nghiệp, hoặc muốn buông khi chỉ còn chút nữa là xong. Hãy xin lùi hạn, chia bớt việc, và đừng tự mình gánh hết chỉ vì sợ phải nhờ người khác.',
    },
    advice: {
      up: 'Gom sức cho đoạn cuối này nhé, vì bạn đã đi quá xa để dừng lại ở đây.',
      rev: 'Cho phép mình nghỉ và để ai đó đỡ một tay, trước khi bạn quyết định có đi tiếp hay không.',
    },
  },

  // Mười Gậy (Ten of Wands)
  'wands-10': {
    essence: 'Ôm quá nhiều, đôi tay chẳng còn chỗ cho niềm vui',
    keywords: {
      up: ['gánh nặng', 'quá tải', 'trách nhiệm', 'gồng gánh'],
      rev: ['buông bớt', 'san sẻ', 'kiệt quệ', 'ôm đồm'],
    },
    general: {
      up: 'Trên vai bạn lúc này là nhiều hơn sức một người nên mang: công việc, kỳ vọng, cả những phần việc vốn không phải của mình. Thành công và trách nhiệm đã lớn đến mức thành gánh nặng, che mất cả lý do khiến bạn bắt đầu. Đích không còn xa, nhưng bạn không cần tự mình vác hết.',
      rev: 'Dần dần bạn nhận ra mình không thể, và cũng không cần, ôm hết mọi thứ. Có thể bạn đang học cách buông bớt, nhờ cậy, nói lời từ chối; cũng có thể bạn vẫn cố níu cho đến khi rã rời. Đặt xuống một phần không làm bạn kém đi, mà giúp bạn đi được xa hơn.',
    },
    love: {
      up: 'Một người đang gánh phần lớn mối quan hệ, hoặc áp lực cơm áo khiến hai bạn chỉ còn là đồng đội lo việc. Hãy chia lại trách nhiệm và dành riêng một khoảng nhẹ nhàng cho nhau.',
      rev: 'Những điều nén lâu trong lòng cuối cùng cũng được trút ra, hoặc bạn nhận ra mình không thể một mình giữ cho tình cảm này đứng vững. Nói thật về điều quá sức là bước đầu để hai người cùng gánh.',
    },
    career: {
      up: 'Khối lượng việc vượt quá sức, thời hạn chồng lên nhau, và bạn vẫn nhận thêm vì khó nói không. Chuyện tiền nong cũng có thể đang đè nặng; hãy sắp lại thứ tự ưu tiên và giao bớt những gì người khác làm được.',
      rev: 'Bạn bắt đầu giao việc, từ chối bớt, hoặc rời một vai trò đã vắt kiệt mình. Nếu vẫn còn ôm đồm, đây là lúc chọn lại xem việc nào thật sự cần đến bạn và việc nào nên trao đi.',
    },
    advice: {
      up: 'Viết ra mọi thứ bạn đang gánh, rồi chọn ít nhất một việc để giao lại hoặc đặt xuống trong hôm nay.',
      rev: 'Hãy buông điều không còn thuộc về bạn mà đừng áy náy, vì đôi tay trống mới đón được điều mới.',
    },
  },

  // Tiểu Đồng Gậy (Page of Wands)
  'wands-11': {
    essence: 'Trái tim tò mò, sẵn sàng thử bất cứ điều gì mới',
    keywords: {
      up: ['tò mò', 'hào hứng', 'ham học hỏi', 'tin vui'],
      rev: ['mau chán', 'thiếu định hướng', 'ngại bắt đầu', 'bồng bột'],
    },
    general: {
      up: 'Có một sự háo hức rất trẻ đang hiện diện: có thể là một người mang tin vui đến, hoặc chính phần ham khám phá trong bạn vừa thức dậy. Ý tưởng còn non nhưng lòng nhiệt thành thì đầy ắp. Cứ cho mình quyền làm người mới bắt đầu, thử trước rồi giỏi sau.',
      rev: 'Hứng khởi đến nhanh rồi đi cũng nhanh, để lại nhiều thứ mới bắt đầu đã bỏ dở. Đó có thể là một người nói nhiều hơn làm, hoặc là lúc chính bạn có ý tưởng mà cứ loay hoay chưa dám bước. Thứ còn thiếu không phải là tài năng, mà là một hướng đi và chút kiên nhẫn.',
    },
    love: {
      up: 'Những cuộc gặp gỡ vui tươi, tin nhắn tán tỉnh và cảm giác hồi hộp như lần đầu biết thích đang tìm đến bạn. Với người đang yêu, hãy rủ nhau thử một điều chưa từng làm để tình cảm lại mới mẻ.',
      rev: 'Cảm nắng thì nhiều mà chưa ai sẵn sàng nghiêm túc, hoặc người ấy nhiệt tình lúc đầu rồi nguội dần. Đừng vội trao hết lòng; hãy nhìn sự đều đặn trong hành động chứ không chỉ lời nói.',
    },
    career: {
      up: 'Một lời mời, một khóa học, một dự án thử nghiệm đang khơi lại hứng thú của bạn với công việc. Hãy nhận lấy với tinh thần học hỏi; kinh nghiệm thu được lúc này quý hơn khoản thù lao trước mắt.',
      rev: 'Ý tưởng thì dồi dào nhưng kế hoạch còn mơ hồ, hoặc bạn dễ nản khi công việc hết mới mẻ. Hãy chọn một ý duy nhất, đặt thời hạn cụ thể và theo nó cho đến khi ra kết quả đầu tiên.',
    },
    advice: {
      up: 'Hãy nói “có” với điều đang khiến bạn tò mò, và cho phép mình vụng về trong những bước đầu.',
      rev: 'Bạn hãy chọn một ngọn lửa để nuôi cho tới nơi, thay vì thắp mười ngọn rồi bỏ đó.',
    },
  },

  // Kỵ Sĩ Gậy (Knight of Wands)
  'wands-12': {
    essence: 'Lao về phía trước, tim cháy rực, không chờ ai',
    keywords: {
      up: ['hành động', 'đam mê', 'phiêu lưu', 'táo bạo'],
      rev: ['liều lĩnh', 'nóng nảy', 'thiếu kiên nhẫn', 'bỏ dở'],
    },
    general: {
      up: 'Năng lượng lúc này là của người đã quyết thì đi ngay: sôi nổi, cuốn hút, không ngại rủi ro. Đó có thể là một người bước vào đời bạn như cơn gió nóng, hoặc là khí thế đang dâng lên trong bạn. Hãy tận dụng sức bật này cho điều bạn thật sự muốn, nhưng nhớ nhìn đường khi phi nước đại.',
      rev: 'Ngọn lửa đang cháy quá tay: quyết định vội, lời nói nóng, việc gì cũng lao vào rồi bỏ ngang. Cũng có khi bạn bực bội vì bị kìm chân, và năng lượng dồn nén ấy bật ra thành cáu gắt. Hãy hạ nhiệt một nhịp; nhiệt huyết cần có hướng thì mới thành sức mạnh.',
    },
    love: {
      up: 'Yêu nhanh, yêu nồng: một mối tình cuốn bạn đi với những cử chỉ lãng mạn và những chuyến đi bất chợt. Hãy sống trọn sự cuồng nhiệt ấy, và để thời gian cho thấy ngọn lửa này bền đến đâu.',
      rev: 'Người ấy đến ào ạt rồi biến mất cũng nhanh, hoặc những cơn nóng giận đang làm tổn thương cả hai. Sự cuồng nhiệt không thay được sự có mặt đều đặn; hãy xem ai thật sự ở lại khi lửa dịu xuống.',
    },
    career: {
      up: 'Bạn đang có khí thế để bứt phá: nhận dự án táo bạo, đổi việc, đi công tác xa, hay bắt đầu việc riêng của mình. Hãy hành động nhanh nhưng mang theo một kế hoạch đủ rõ để nhiệt tình không thành liều lĩnh.',
      rev: 'Nhảy việc liên tục, bỏ dở dự án, hoặc chi tiêu theo hứng đang khiến bạn hụt hơi. Trước khi lao vào điều mới, hãy hoàn thành một việc còn dang dở và ngủ một đêm trước mọi quyết định lớn.',
    },
    advice: {
      up: 'Cứ để đam mê dẫn đường và lao tới điều bạn muốn, miễn là trong đầu có một điểm đến rõ ràng.',
      rev: 'Đếm đến mười trước khi phản ứng, và dồn sức làm cho xong một việc trước khi bạn bắt đầu việc khác.',
    },
  },

  // Hoàng Hậu Gậy (Queen of Wands)
  'wands-13': {
    essence: 'Tự tin, ấm áp, và rực rỡ theo cách của riêng mình',
    keywords: {
      up: ['tự tin', 'ấm áp', 'cuốn hút', 'độc lập'],
      rev: ['bất an', 'ghen tị', 'hay kiểm soát', 'thu mình'],
    },
    general: {
      up: 'Đây là ngọn lửa đã biết cách cháy đều: tự tin mà không phô trương, ấm áp mà vẫn quyết đoán. Có thể đó là một người rạng rỡ, giàu sức sống đang truyền cảm hứng cho bạn, hoặc chính là con người mà bạn có thể trở thành lúc này. Khi bạn tin vào mình, người khác tự nhiên muốn đến gần.',
      rev: 'Sự tự tin đang tạm lung lay, và ngọn lửa quay vào trong thành tự trách, so sánh hay ghen tị. Cũng có thể bạn đang gồng lên tỏ ra mạnh mẽ trong khi bên trong đã mỏi, hoặc gặp một người hay lấn át, khó chiều. Hãy dịu dàng với mình trước; sức hút thật sẽ trở lại khi bạn thôi phải chứng minh.',
    },
    love: {
      up: 'Bạn hấp dẫn nhất khi là chính mình: tự do, vui tươi và biết rõ mình muốn gì. Trong tình yêu, đây là sự gắn bó nồng ấm giữa hai con người độc lập, biết cổ vũ cho ánh sáng của nhau.',
      rev: 'Nỗi bất an khiến bạn dễ ghen, dễ so sánh mình với người khác, hoặc cố kiểm soát để thấy yên tâm. Thay vì dò xét người ấy, hãy nói ra điều bạn đang sợ và chăm lại niềm vui của riêng mình.',
    },
    career: {
      up: 'Uy tín và nhiệt huyết của bạn đủ để dẫn dắt, kết nối mọi người và biến ý tưởng thành hiện thực. Cứ tự tin đứng ra nhận vai trò lớn hơn; cách bạn truyền lửa cho tập thể chính là thế mạnh.',
      rev: 'Ôm quá nhiều vai khiến bạn cạn năng lượng, hoặc bạn ngại thể hiện vì sợ bị đánh giá. Cũng nên để ý xem mình có đang quá khắt khe với cộng sự không; hãy lấy lại sức trước khi lấy lại sân khấu.',
    },
    advice: {
      up: 'Hãy bước vào căn phòng với tất cả sự ấm áp và tự tin của bạn, không cần xin phép ai để được tỏa sáng.',
      rev: 'Thôi so mình với người khác, và làm một việc nhỏ hôm nay để nhớ lại bạn giỏi điều gì.',
    },
  },

  // Vua Gậy (King of Wands)
  'wands-14': {
    essence: 'Nhìn xa, dám quyết, và khiến người khác muốn đi cùng',
    keywords: {
      up: ['lãnh đạo', 'tầm nhìn', 'quyết đoán', 'truyền cảm hứng'],
      rev: ['độc đoán', 'áp đặt', 'đòi hỏi cao', 'bốc đồng'],
    },
    general: {
      up: 'Tầm nhìn lớn đi cùng bản lĩnh để biến nó thành hiện thực: đó là phẩm chất của người dẫn đầu. Bạn có thể đang gặp một người có uy, hào sảng, dám chịu trách nhiệm, hoặc chính bạn được mời cầm lái. Người khác tin theo không vì bạn ra lệnh, mà vì bạn biết rõ mình đang đi đâu.',
      rev: 'Quyền lực và nhiệt huyết đang trượt sang thái quá: áp đặt, nóng nảy, đòi hỏi mọi thứ phải theo ý mình. Có thể bạn đang chịu sức ép từ một người như thế, hoặc chính bạn đặt kỳ vọng quá cao rồi thất vọng với mọi người. Lãnh đạo thật sự bắt đầu từ việc biết lắng nghe và làm chủ cơn nóng của mình.',
    },
    love: {
      up: 'Tình yêu ở đây trưởng thành, nồng nhiệt và che chở, nơi lời nói đi đôi với việc làm. Dù bạn gặp người như thế hay tự mình trở thành người như thế, mối quan hệ này cần sự chủ động và hào phóng.',
      rev: 'Một trong hai đang muốn nắm quyền quyết định mọi thứ, dễ nổi nóng hoặc xem nhẹ tiếng nói của người kia. Tình cảm cần hai người ngang hàng; hãy nhìn lại xem ai đang lấn át và ai đang phải im lặng.',
    },
    career: {
      up: 'Đây là lúc đứng ra dẫn dắt: khởi xướng dự án, lập đội nhóm, hoặc tự làm chủ một hướng kinh doanh. Tầm nhìn của bạn đủ sức thuyết phục; hãy giao quyền cho người giỏi và giữ mắt ở bức tranh lớn.',
      rev: 'Sếp độc đoán, mục tiêu thiếu thực tế, hoặc chính bạn đang ôm quyền và quyết vội: cách dẫn dắt lúc này đang có vấn đề. Ý tưởng hay vẫn cần người thực hiện và những con số được kiểm chứng.',
    },
    advice: {
      up: 'Hãy cho mọi người biết bạn muốn đi tới đâu, nhận trách nhiệm về mình và mời họ cùng bước.',
      rev: 'Lắng nghe trước khi quyết định, vì sức mạnh thật của bạn nằm ở chỗ biết kiềm ngọn lửa của mình.',
    },
  },
};

export default text;
