/**
 * Bộ Cốc (Cups) — nguyên tố Nước: cảm xúc, tình yêu, trực giác, các mối quan hệ, sự chữa lành.
 * Lời giải bài tiếng Việt cho 14 lá, theo truyền thống Rider–Waite–Smith, xưng hô với người đọc là "bạn".
 * Lá ngược không phải là "nghĩa trái ngược": đó là cùng một dòng cảm xúc đang bị chặn, chảy vào trong,
 * tràn quá đà hoặc đang dần được buông ra.
 */
import type { CardId, CardText } from '@/core/types';

const text: Record<CardId, CardText> = {
  // Át Cốc (Ace of Cups)
  'cups-01': {
    essence: 'Trái tim đầy lên, và muốn được trao đi',
    keywords: {
      up: ['tình yêu mới', 'cảm xúc dâng tràn', 'trực giác', 'mở lòng'],
      rev: ['khép lòng', 'kìm nén', 'trống trải', 'quên thương mình'],
    },
    general: {
      up: 'Có điều gì đó vừa chạm vào lòng bạn và làm nó mềm lại: một tình cảm mới, một niềm vui giản dị, hay cảm giác được nối lại với chính mình. Cảm xúc đang dâng lên rất tự nhiên. Bạn chưa cần hiểu hết nó ngay; chỉ cần để lòng mình rộng ra mà đón nhận.',
      rev: 'Cảm xúc trong bạn vẫn đầy, nhưng đang bị giữ lại sau một cánh cửa khép hờ. Có thể bạn từng tổn thương nên ngại mở lòng, hoặc đã cho đi quá nhiều mà quên rót lại cho mình. Lòng bạn không cạn; nó chỉ đang cần được chính bạn chăm sóc trước.',
    },
    love: {
      up: 'Một tình cảm mới chớm nở, hoặc mối quan hệ hiện tại bước vào quãng dịu dàng và gần gũi hơn. Cứ để mình rung động thật thà; sự chân thành lúc này có sức hút hơn mọi lời hoa mỹ.',
      rev: 'Bạn muốn yêu nhưng lại giữ lòng mình quá kỹ, hoặc đang trao đi nhiều hơn những gì nhận về. Trước khi mong ai đó lấp đầy khoảng trống, hãy thử dịu dàng với chính mình trước đã.',
    },
    career: {
      up: 'Công việc gợi lại cho bạn niềm yêu thích thật sự: một dự án hợp lòng, một môi trường tử tế, một ý tưởng sáng tạo vừa nảy ra. Khi làm bằng cả tấm lòng, bạn sẽ thấy sức mình dồi dào hơn hẳn.',
      rev: 'Bạn làm việc đều tay nhưng lòng thì nguội, như thể chỉ còn làm cho xong. Thử tìm lại phần việc từng khiến bạn thấy vui, và khoan quyết chuyện tiền bạc lớn trong lúc lòng còn rối.',
    },
    advice: {
      up: 'Hãy mở lòng đón điều tốt đẹp đang đến, và cho phép mình vui mà không cần phải dè chừng.',
      rev: 'Bạn hãy rót đầy cho mình trước, bằng giấc ngủ, sự tĩnh lặng và những điều khiến bạn thấy được yêu thương.',
    },
  },

  // Hai Cốc (Two of Cups)
  'cups-02': {
    essence: 'Hai tấm lòng gặp nhau ở giữa đường',
    keywords: {
      up: ['gắn kết', 'đồng điệu', 'tin cậy', 'có qua có lại'],
      rev: ['lệch nhịp', 'mất cân bằng', 'hiểu lầm', 'xa cách'],
    },
    general: {
      up: 'Giữa bạn và một người khác đang có sự đồng điệu hiếm gặp: hai bên nhìn thấy nhau, tôn trọng nhau và cùng muốn bước lại gần. Đó có thể là tình yêu, một tình bạn sâu, hay một mối hợp tác đầy tin cậy. Mối dây này bền vì cả hai cùng cho và cùng nhận.',
      rev: 'Sự gắn bó vẫn còn, nhưng nhịp cho và nhận giữa hai người đang lệch nhau. Một bên cố gắng nhiều hơn, hoặc những điều chưa nói thành lời đang dựng nên khoảng cách. Phần lớn chuyện này gỡ được bằng một cuộc trò chuyện thẳng thắn mà dịu dàng, khi cả hai còn muốn lắng nghe.',
    },
    love: {
      up: 'Tình cảm đến từ cả hai phía, ấm áp và bình đẳng. Nếu đang yêu, đây là lúc hai bạn hiểu nhau sâu hơn; nếu còn một mình, một cuộc gặp có thể khiến bạn thấy như đã quen từ lâu.',
      rev: 'Hai người thương nhau nhưng mỗi người lại bày tỏ một kiểu, nên dễ giận hờn và tự ái. Thay vì chờ người kia đoán ý, bạn hãy nói rõ mình cần gì và hỏi lại họ điều tương tự.',
    },
    career: {
      up: 'Một mối cộng tác tốt đang hình thành: đối tác hợp ý, đồng nghiệp ăn ý, một thỏa thuận mà đôi bên cùng có lợi. Sự tin tưởng lẫn nhau lúc này chính là vốn quý nhất của bạn.',
      rev: 'Quan hệ công việc có chỗ chưa sòng phẳng: phân chia việc lệch, kỳ vọng mỗi người một kiểu, hoặc lòng tin vừa bị sứt mẻ. Hãy nói lại cho rõ vai trò và quyền lợi trước khi đi tiếp.',
    },
    advice: {
      up: 'Bạn cứ bước về phía người ấy một bước, và để họ có chỗ bước về phía bạn.',
      rev: 'Nói ra điều đang lấn cấn trong lòng bạn, bằng giọng của người muốn hiểu chứ không phải muốn thắng.',
    },
  },

  // Ba Cốc (Three of Cups)
  'cups-03': {
    essence: 'Niềm vui lớn gấp bội khi có người cùng chia',
    keywords: {
      up: ['bạn bè', 'ăn mừng', 'sẻ chia', 'tình thân'],
      rev: ['vui quá đà', 'thị phi', 'lạc lõng', 'thu mình'],
    },
    general: {
      up: 'Quanh bạn đang có những người thật lòng mừng cho bạn, và đây là lúc để ở bên họ. Một dịp họp mặt, một tin vui chung, hay chỉ là buổi chuyện trò rôm rả cũng đủ làm lòng bạn nhẹ đi. Hãy để tình thân nâng đỡ mình; bạn không cần phải vui một mình.',
      rev: 'Những cuộc vui dạo này để lại cho bạn cảm giác mệt nhiều hơn là ấm. Có thể bạn đang giao du quá đà, vướng vào lời ra tiếng vào, hoặc thấy mình đứng ngoài một nhóm từng rất thân. Bạn vẫn cần bè bạn; chỉ là đã đến lúc chọn lại những người khiến bạn được là mình.',
    },
    love: {
      up: 'Tình cảm có thêm tiếng cười và sự ủng hộ của bạn bè, người thân. Nếu còn độc thân, một mối duyên có thể đến từ chính vòng quen biết hay một buổi tụ họp vui vẻ.',
      rev: 'Chuyện hai người đang bị xen vào bởi quá nhiều ý kiến bên ngoài, hoặc bởi một người thứ ba khiến lòng tin lung lay. Hãy giữ điều riêng tư ở giữa hai bạn và nói thật với nhau trước.',
    },
    career: {
      up: 'Tinh thần đồng đội đang rất tốt, và thành quả chung đáng được ghi nhận. Cộng tác, kết nối, cùng nhau sáng tạo sẽ đưa bạn đi xa hơn là tự mình ôm hết mọi việc.',
      rev: 'Nơi làm việc có chút bè phái hay chuyện bàn tán khiến bạn mất tập trung, hoặc bạn đang mải vui mà lơ việc chính. Giữ khoảng cách vừa phải với thị phi, và để ý lại những khoản chi cho các cuộc vui.',
    },
    advice: {
      up: 'Hãy gọi cho những người bạn quý, và mừng cùng nhau một điều dù nhỏ thôi cũng được.',
      rev: 'Bạn thử lùi lại một nhịp khỏi đám đông, để xem mối quan hệ nào còn nuôi dưỡng mình.',
    },
  },

  // Bốn Cốc (Four of Cups)
  'cups-04': {
    essence: 'Lòng lặng đi, và điều mới đang chờ bạn ngẩng lên',
    keywords: {
      up: ['thờ ơ', 'trầm tư', 'chán chường', 'nhìn vào trong'],
      rev: ['tỉnh lại', 'đón cơ hội', 'hứng khởi lại', 'thu mình lâu'],
    },
    general: {
      up: 'Mọi thứ quanh bạn vẫn ổn, vậy mà lòng lại thấy nhạt, như chẳng điều gì đủ sức làm bạn rung động. Quãng lặng này không xấu: nó cho bạn thời gian để hỏi mình thật sự muốn gì. Chỉ cần nhớ rằng trong lúc bạn mải nghĩ, có thể một lời mời tốt lành đang ở rất gần.',
      rev: 'Lớp sương thờ ơ bắt đầu tan, và bạn dần muốn bước ra, muốn thử lại, muốn nhận lấy điều mình từng bỏ qua. Cũng có khi bạn đã thu mình lâu đến mức ngại quay lại với mọi người. Dù ở phía nào, sự tò mò vừa nhen lên trong bạn là dấu hiệu đáng mừng.',
    },
    love: {
      up: 'Bạn thấy tình cảm hơi nhàm, hoặc chẳng ai làm mình xao xuyến. Trước khi kết luận là hết duyên, hãy xem có phải bạn đang quá quen với điều tốt đẹp ngay bên cạnh hay không.',
      rev: 'Sau một thời gian khép kín, bạn bắt đầu sẵn lòng đón nhận sự quan tâm trở lại. Hãy cho người ấy biết lòng bạn đã vắng mặt bao lâu, và rằng giờ bạn muốn có mặt.',
    },
    career: {
      up: 'Công việc đều đều khiến bạn làm mà chẳng thấy gì, và những cơ hội được đưa tới cũng không hấp dẫn. Đừng vội gạt hết đi; hãy nghỉ một chút rồi nhìn lại xem đề nghị nào thật ra đáng cân nhắc.',
      rev: 'Bạn tìm lại được chút hào hứng và sẵn sàng nhận việc mới, học điều mới. Một cơ hội từng bị bỏ lỡ có thể quay lại dưới hình thức khác, nên bạn cứ để mắt và chủ động ngỏ lời.',
    },
    advice: {
      up: 'Cho phép mình được lặng một lúc, rồi ngẩng lên xem cuộc sống đang mời bạn điều gì.',
      rev: 'Hãy nhận lời một điều nho nhỏ trong tuần này, để nhắc mình rằng bạn vẫn đang sống giữa mọi người.',
    },
  },

  // Năm Cốc (Five of Cups)
  'cups-05': {
    essence: 'Mất mát là thật, và điều còn lại cũng là thật',
    keywords: {
      up: ['mất mát', 'nuối tiếc', 'đau buồn', 'điều còn lại'],
      rev: ['chấp nhận', 'tha thứ', 'hồi phục', 'bước tiếp'],
    },
    general: {
      up: 'Một điều bạn trân quý đã không còn như trước, và nỗi buồn ấy xứng đáng được bạn thừa nhận. Lúc này mắt bạn chỉ thấy những gì đã đổ vỡ, điều đó rất dễ hiểu. Khi nào sẵn sàng, bạn hãy quay lại nhìn: vẫn còn những điều nguyên vẹn đang đợi bạn, và một lối để đi tiếp.',
      rev: 'Nỗi buồn đã bắt đầu lắng, và bạn dần nhìn thấy những gì mình còn giữ được. Bạn đang học cách tha thứ, cho người khác và cho cả chính mình. Cũng có thể nỗi đau còn bị giấu kín chưa nói với ai; khi được sẻ chia, nó sẽ nhẹ đi nhiều.',
    },
    love: {
      up: 'Một cuộc chia xa, một lời làm đau, hay kỳ vọng không thành đang đè nặng lòng bạn. Hãy cho mình thời gian để buồn, nhưng đừng để nuối tiếc che mất những yêu thương vẫn đang ở quanh bạn.',
      rev: 'Vết thương cũ đang lành dần, và bạn có thể nghĩ về chuyện đã qua mà không còn nhói như trước. Sự tha thứ, dù nói ra hay chỉ giữ trong lòng, sẽ mở lại chỗ cho tình cảm mới.',
    },
    career: {
      up: 'Một kế hoạch đổ bể hay một khoản hụt khiến bạn chỉ thấy toàn thiệt hại. Thất vọng là điều tự nhiên; sau đó, hãy kiểm lại những gì còn dùng được, vì kinh nghiệm và các mối quan hệ của bạn vẫn còn đó.',
      rev: 'Bạn bắt đầu gượng dậy sau một lần vấp, rút ra bài học và tính đường làm lại. Đừng ngại nhờ người đi trước góp ý; điều đã mất không quyết định việc bạn sẽ làm được gì tiếp theo.',
    },
    advice: {
      up: 'Bạn cứ buồn cho trọn, rồi nhẹ nhàng quay lại nhìn những điều vẫn còn ở bên mình.',
      rev: 'Hãy kể nỗi lòng với một người bạn tin, và để mình bước tiếp mà không mang theo lời tự trách.',
    },
  },

  // Sáu Cốc (Six of Cups)
  'cups-06': {
    essence: 'Ký ức dịu dàng nhắc bạn mình từng trong trẻo thế nào',
    keywords: {
      up: ['hoài niệm', 'tuổi thơ', 'hồn nhiên', 'ân tình cũ'],
      rev: ['níu quá khứ', 'tô hồng chuyện cũ', 'đã lớn khôn', 'buông ký ức'],
    },
    general: {
      up: 'Một điều gì đó từ ngày cũ đang trở về: một gương mặt quen, một nơi chốn thân thuộc, hay chỉ là cảm giác ấm áp khi nhớ lại. Ký ức ấy đến để nhắc bạn về sự hồn nhiên và lòng tốt mà bạn vẫn mang trong mình. Hãy đón nó như một món quà, rồi mang hơi ấm ấy vào hiện tại.',
      rev: 'Bạn đang ngoái về phía sau nhiều hơn mức cần thiết, và quá khứ trong trí nhớ có khi đẹp hơn sự thật. Mải so hôm nay với ngày xưa khiến bạn khó thấy điều tốt đang có. Trân trọng kỷ niệm không có nghĩa là phải sống ở đó; bạn đã lớn hơn câu chuyện cũ rồi.',
    },
    love: {
      up: 'Một người cũ có thể xuất hiện lại, hoặc tình cảm hiện tại tìm về sự trong trẻo của buổi đầu. Những cử chỉ quan tâm giản dị, không toan tính, lúc này gắn kết hai người hơn mọi thứ.',
      rev: 'Bạn dễ đem người mới ra so với một hình bóng cũ, hoặc muốn quay lại chỉ vì nhớ chứ chưa chắc vì hợp. Hãy hỏi lòng xem bạn đang thương con người thật hay thương một kỷ niệm.',
    },
    career: {
      up: 'Kinh nghiệm và các mối quen biết cũ đang có ích trở lại: một đồng nghiệp xưa, một nghề từng làm, một sở thích thuở nhỏ. Làm việc với tinh thần vui chơi sẽ giúp bạn sáng tạo hơn.',
      rev: 'Bạn bám vào cách làm cũ vì nó quen, dù hoàn cảnh đã khác nhiều. Giữ lại điều còn giá trị, còn lại thì mạnh dạn cập nhật kỹ năng và cách nhìn cho hợp với hôm nay.',
    },
    advice: {
      up: 'Hãy làm một việc bạn từng mê hồi nhỏ, và nhớ lại cảm giác vui mà chẳng cần lý do.',
      rev: 'Cảm ơn ngày cũ một lần cho trọn, rồi bạn quay mặt về phía những điều đang chờ ở hôm nay.',
    },
  },

  // Bảy Cốc (Seven of Cups)
  'cups-07': {
    essence: 'Nhiều giấc mơ vẫy gọi, nhưng không phải cái nào cũng thật',
    keywords: {
      up: ['nhiều lựa chọn', 'mơ mộng', 'ảo tưởng', 'cám dỗ'],
      rev: ['tỉnh táo', 'rõ ràng', 'chọn một hướng', 'rối vì lựa chọn'],
    },
    general: {
      up: 'Trước mặt bạn là rất nhiều khả năng, cái nào trông cũng lấp lánh. Trí tưởng tượng phong phú là món quà, nhưng lúc này nó dễ khiến bạn mải mơ mà chưa chọn, hoặc tin vào điều chỉ đẹp ở bề ngoài. Hãy xem kỹ từng lựa chọn bằng con mắt tỉnh táo trước khi đặt lòng mình vào đó.',
      rev: 'Màn sương đang tan và bạn bắt đầu thấy rõ điều gì là thật, điều gì chỉ là mong ước. Bạn sẵn sàng chọn một hướng và dồn sức cho nó. Nếu vẫn còn rối vì quá nhiều ngả đường, hãy thu hẹp lại bằng một câu hỏi: điều nào hợp với giá trị của mình nhất?',
    },
    love: {
      up: 'Bạn có thể đang yêu một hình dung nhiều hơn là một con người, hoặc phân vân giữa vài đối tượng. Hãy nhìn vào cách họ thật sự đối xử với bạn, chứ đừng chỉ nghe những lời hứa hẹn.',
      rev: 'Bạn dần hiểu rõ mình cần gì ở một mối quan hệ và thôi đuổi theo những điều viển vông. Sự rõ ràng này giúp bạn chọn bằng cả trái tim lẫn sự tỉnh táo.',
    },
    career: {
      up: 'Nhiều ý tưởng và lời mời cùng đến một lúc khiến bạn khó tập trung. Đề nghị nào nghe quá dễ dàng thì càng nên tìm hiểu kỹ; hãy chọn theo điều kiện thực tế, đừng theo vẻ hào nhoáng.',
      rev: 'Bạn đã lọc bớt những kế hoạch xa vời và giữ lại vài việc làm được. Giờ là lúc biến một giấc mơ thành các bước cụ thể, có thời hạn và nguồn lực rõ ràng.',
    },
    advice: {
      up: 'Viết hết các lựa chọn của bạn ra giấy, rồi gạch đi những điều chỉ đẹp trong tưởng tượng.',
      rev: 'Bạn hãy chọn một điều thôi, và trao cho nó sự chú tâm trọn vẹn trong một tháng tới.',
    },
  },

  // Tám Cốc (Eight of Cups)
  'cups-08': {
    essence: 'Rời đi khi lòng biết mình cần điều sâu hơn',
    keywords: {
      up: ['rời đi', 'buông bỏ', 'tìm ý nghĩa', 'lên đường'],
      rev: ['lưỡng lự', 'sợ thay đổi', 'ở lại vì quen', 'quay về'],
    },
    general: {
      up: 'Có một điều bạn đã dành nhiều tâm sức, nhưng nó không còn làm lòng bạn thấy đủ đầy. Bạn không thất bại; bạn chỉ lớn lên và cần một điều sâu sắc hơn. Rời đi lúc này cần can đảm, và sự can đảm ấy đến từ việc bạn dám thành thật với chính mình.',
      rev: 'Bạn biết lòng mình đã ở chỗ khác, nhưng chân vẫn chưa nỡ bước. Sợ tiếc công, sợ khoảng trống phía trước, hay cứ đi rồi lại quay về khiến bạn mỏi mệt. Cũng có thể điều bạn cần không phải là rời đi, mà là trở lại với một cách nhìn khác; chỉ bạn mới biết câu trả lời.',
    },
    love: {
      up: 'Bạn nhận ra một mối quan hệ, hay một kiểu yêu quen thuộc, không còn nuôi dưỡng mình. Chọn bước ra để tìm sự gắn bó chân thật hơn là một cách thương bản thân, không phải ích kỷ.',
      rev: 'Bạn ở lại vì thói quen hay vì sợ cô đơn, hoặc đang cân nhắc quay về với chuyện đã cũ. Hãy thành thật xem điều gì đã đổi khác, để lựa chọn của bạn đến từ tình thương chứ không từ nỗi sợ.',
    },
    career: {
      up: 'Công việc ổn định nhưng không còn ý nghĩa với bạn, và ý muốn tìm hướng khác ngày một rõ. Nếu quyết đi, hãy chuẩn bị chu đáo để bước chuyển này nhẹ nhàng hơn cho cả tinh thần lẫn túi tiền.',
      rev: 'Bạn chần chừ mãi giữa đi và ở, nên chẳng dồn được sức cho bên nào. Thử đặt một mốc thời gian để quyết, hoặc tìm cách làm mới vai trò hiện tại trước khi tính chuyện rời đi.',
    },
    advice: {
      up: 'Hãy tin vào tiếng nói bên trong bảo bạn rằng đã đến lúc, và bước đi mà không cần oán trách.',
      rev: 'Bạn thử hỏi mình: nếu không sợ, mình sẽ ở hay đi, rồi lắng nghe câu trả lời đầu tiên.',
    },
  },

  // Chín Cốc (Nine of Cups)
  'cups-09': {
    essence: 'Mãn nguyện với điều mình có, và biết ơn vì điều đó',
    keywords: {
      up: ['mãn nguyện', 'ước nguyện thành', 'biết ơn', 'tận hưởng'],
      rev: ['chưa thấy đủ', 'tự mãn', 'hưởng thụ quá đà', 'trống rỗng'],
    },
    general: {
      up: 'Một mong ước của bạn đang thành hình, và lòng bạn có lý do để thấy dễ chịu. Đây là quãng thời gian để tận hưởng thành quả, ăn ngon, ngủ yên và mỉm cười với chính mình. Niềm hài lòng này do bạn vun nên, nên cứ đón nhận nó mà không cần áy náy.',
      rev: 'Bạn có khá nhiều thứ từng mong, vậy mà lòng vẫn thấy thiêu thiếu. Có thể bạn đang tìm sự thỏa mãn ở bề ngoài, ở việc hưởng thụ hay ở ánh nhìn của người khác. Đây là dịp tốt để hỏi lại: điều gì thật sự làm mình thấy đủ, từ bên trong?',
    },
    love: {
      up: 'Tình cảm đem lại cho bạn cảm giác ấm áp và được trân trọng. Nếu còn một mình, bạn đang ở trạng thái dễ mến nhất: vui với cuộc sống của mình, và chính điều đó thu hút người khác.',
      rev: 'Bạn có thể đang mong người kia làm mình hạnh phúc mà chưa nói rõ mình cần gì, hoặc quá chú ý đến hình thức. Niềm vui chung sẽ đầy hơn khi mỗi người tự biết vun cho niềm vui riêng.',
    },
    career: {
      up: 'Công sức của bạn được đền đáp: việc thuận, thu nhập dễ thở hơn, và bạn thấy tự hào về điều mình làm ra. Hãy cho mình một phần thưởng xứng đáng và ghi nhận quãng đường đã qua.',
      rev: 'Thành tích có đó nhưng không vui như bạn tưởng, hoặc sự dễ dãi đang khiến bạn chững lại. Xem lại mục tiêu có còn đúng với điều bạn coi trọng, và giữ chi tiêu cho các thú vui ở mức vừa phải.',
    },
    advice: {
      up: 'Bạn hãy dừng lại để thưởng thức điều mình đang có, và nói lời cảm ơn thành tiếng.',
      rev: 'Hãy tìm niềm vui ở một việc không cần ai khen, để nhớ lại cảm giác đủ đầy tự bên trong.',
    },
  },

  // Mười Cốc (Ten of Cups)
  'cups-10': {
    essence: 'Bình yên là được thương, giữa những người mình thương',
    keywords: {
      up: ['hạnh phúc', 'gia đình', 'hòa thuận', 'viên mãn'],
      rev: ['bất hòa', 'xa mặt cách lòng', 'kỳ vọng quá cao', 'thiếu kết nối'],
    },
    general: {
      up: 'Bạn đang ở trong, hoặc đang tiến gần, một quãng đời ấm áp và trọn vẹn về mặt tình cảm. Sự hòa thuận trong nhà, những mối quan hệ chân thành, cảm giác mình thuộc về một nơi nào đó: tất cả đều là thật. Hạnh phúc này không ồn ào, và nó càng sâu khi bạn có mặt trọn vẹn để nhận lấy.',
      rev: 'Sợi dây gắn bó trong gia đình hay giữa những người thân thiết đang có chỗ chùng xuống. Có thể mỗi người bận một hướng, hoặc bạn đang so cuộc sống của mình với một hình mẫu quá hoàn hảo. Tình thương vẫn còn; nó chỉ cần thêm thời gian bên nhau và những lời nói thật lòng.',
    },
    love: {
      up: 'Mối quan hệ đem lại cảm giác như được về nhà: an tâm, vui vẻ và cùng nhìn về lâu dài. Nếu còn một mình, bạn đang sẵn sàng cho một tình yêu gắn với sự cam kết và sẻ chia.',
      rev: 'Hai bạn thương nhau nhưng đang mong những điều khác nhau cho tương lai, hoặc chuyện gia đình hai bên gây áp lực. Hãy cùng nói về hình dung hạnh phúc của từng người, thay vì theo một khuôn mẫu có sẵn.',
    },
    career: {
      up: 'Bạn làm việc trong một tập thể hòa hợp, nơi mình được ủng hộ và thấy việc mình làm có ý nghĩa. Công việc và đời sống riêng đang nâng đỡ lẫn nhau, đem lại sự yên tâm cho cả nhà.',
      rev: 'Việc làm đang lấn sang thời gian dành cho người thân, hoặc không khí trong nhóm thiếu sự gắn kết. Hãy sắp xếp lại ưu tiên, vì thành công sẽ trọn hơn nhiều khi có người để cùng chia vui.',
    },
    advice: {
      up: 'Hãy nói cho những người thân yêu biết họ quan trọng với bạn thế nào, ngay trong hôm nay.',
      rev: 'Bạn thử dành một bữa cơm không điện thoại cho người thân, và lắng nghe nhiều hơn là giải thích.',
    },
  },

  // Tiểu Đồng Cốc (Page of Cups)
  'cups-11': {
    essence: 'Trái tim non trẻ, mang đến một lời nhắn dịu dàng',
    keywords: {
      up: ['tin vui tình cảm', 'nhạy cảm', 'tò mò', 'mơ mộng'],
      rev: ['dễ tổn thương', 'né cảm xúc', 'thiếu chín chắn', 'tắc cảm hứng'],
    },
    general: {
      up: 'Một điều dễ thương đang ghé đến: một lời nhắn, một lời ngỏ, hay một ý tưởng bất chợt làm bạn mỉm cười. Trực giác của bạn đang nhạy hơn thường lệ, và phần mơ mộng trong bạn muốn được lên tiếng. Cứ đón nhận bằng sự tò mò của người mới bắt đầu, bạn sẽ gặp những bất ngờ thú vị.',
      rev: 'Cảm xúc của bạn dạo này dễ dao động, chỉ một lời nói vô tình cũng đủ làm bạn chạnh lòng. Có thể bạn đang né điều mình thật sự cảm thấy, hoặc mơ nhiều mà chưa dám làm. Sự nhạy cảm ấy vẫn là điểm mạnh; nó chỉ cần được bạn lắng nghe thay vì gạt đi.',
    },
    love: {
      up: 'Một lời tỏ bày, một tin nhắn bất ngờ, hay sự quan tâm vụng về mà chân thành đang đến với bạn. Hãy đáp lại bằng sự cởi mở; tình cảm lúc này còn non nhưng rất thật.',
      rev: 'Bạn hoặc người ấy đang bày tỏ theo kiểu giận dỗi, thử lòng, thay vì nói thẳng. Tình cảm sẽ dễ chịu hơn nhiều khi cả hai dám gọi tên cảm xúc của mình một cách đơn giản.',
    },
    career: {
      up: 'Cảm hứng sáng tạo đang ghé thăm, kèm theo một cơ hội nhỏ để học hỏi hay thử một hướng mới. Hãy đón nhận góp ý với tinh thần của người học việc, và đừng ngại đưa ra ý tưởng khác thường.',
      rev: 'Bạn có ý tưởng hay nhưng dễ nản khi bị chê, hoặc cứ lần lữa chưa chịu bắt tay vào. Coi lời nhận xét là chất liệu để làm tốt hơn, và hoàn thành một việc nhỏ trước đã.',
    },
    advice: {
      up: 'Hãy lắng nghe điều trực giác đang thì thầm với bạn, rồi đáp lại nó bằng một hành động nhỏ.',
      rev: 'Bạn hãy gọi đúng tên cảm xúc của mình trước khi phản ứng, và dịu dàng với phần non nớt trong lòng.',
    },
  },

  // Kỵ Sĩ Cốc (Knight of Cups)
  'cups-12': {
    essence: 'Đi theo tiếng gọi của trái tim, bằng tất cả chân thành',
    keywords: {
      up: ['lãng mạn', 'lời ngỏ', 'theo trái tim', 'lý tưởng'],
      rev: ['mơ mộng viển vông', 'thất thường', 'hứa suông', 'vỡ mộng'],
    },
    general: {
      up: 'Một lời mời đẹp đang tìm đến bạn, hoặc chính bạn đang muốn theo đuổi điều làm tim mình rung lên. Lúc này bạn hành động bằng cảm xúc, bằng lý tưởng và bằng sự tinh tế. Cứ để trái tim dẫn đường, miễn là bạn mang theo sự chân thành trong từng việc mình làm.',
      rev: 'Cảm xúc đang lên xuống thất thường và kéo các quyết định của bạn đi theo. Bạn dễ say mê một viễn cảnh đẹp rồi hụt hẫng khi thực tế không như vậy, hoặc hứa nhiều hơn điều mình giữ được. Ước mơ của bạn vẫn đáng quý; nó chỉ cần thêm đôi chân chạm đất.',
    },
    love: {
      up: 'Ai đó đang đến với bạn bằng sự chu đáo và lãng mạn, hoặc chính bạn muốn ngỏ lời. Đây là lúc đẹp cho những cử chỉ từ trái tim, miễn là chúng đi cùng sự thật lòng.',
      rev: 'Lời nói ngọt ngào chưa chắc đi cùng hành động, và cảm xúc lúc nóng lúc lạnh khiến bạn mệt. Hãy nhìn vào sự đều đặn và nhất quán, ở người ấy và ở chính bạn, trước khi trao trọn niềm tin.',
    },
    career: {
      up: 'Một đề nghị hấp dẫn về mặt tinh thần đang đến: công việc sáng tạo, dự án hợp với giá trị của bạn. Hãy theo đuổi điều mình yêu, đồng thời hỏi kỹ các điều kiện thực tế đi kèm.',
      rev: 'Bạn dễ đổi hướng theo hứng, bắt đầu rất nhiều mà ít khi làm tới cùng, hoặc tin vào một lời mời chưa có gì bảo đảm. Hãy chờ thấy cam kết rõ ràng trên giấy trắng mực đen rồi mới dốc sức.',
    },
    advice: {
      up: 'Bạn hãy ngỏ lời về điều lòng mình mong, một cách đàng hoàng và không giấu giếm.',
      rev: 'Trước khi hứa, hãy tự hỏi bạn có sẵn lòng làm điều ấy cả vào những ngày hết hứng hay không.',
    },
  },

  // Hoàng Hậu Cốc (Queen of Cups)
  'cups-13': {
    essence: 'Thấu hiểu thật sâu mà vẫn giữ được lòng mình',
    keywords: {
      up: ['thấu cảm', 'trực giác sâu', 'chăm sóc', 'dịu dàng'],
      rev: ['ôm nỗi người khác', 'quá nhạy cảm', 'kiệt sức', 'thiếu ranh giới'],
    },
    general: {
      up: 'Bạn đang có khả năng cảm nhận rất tinh, cả ở mình lẫn ở người khác. Sự dịu dàng của bạn giúp người bên cạnh thấy an toàn, và trực giác của bạn đáng được tin cậy. Sức mạnh lúc này nằm ở việc bạn dám lắng nghe sâu mà vẫn đứng vững trong lòng mình.',
      rev: 'Bạn đang mang quá nhiều cảm xúc không phải của mình, và dần thấy cạn sức. Vì thương, bạn dễ quên rằng mình cũng có giới hạn, hoặc để tâm trạng cuốn đi mà không biết vì sao. Lòng trắc ẩn của bạn rất quý; nó sẽ bền hơn khi bạn cũng chăm cho mình như đã chăm cho người.',
    },
    love: {
      up: 'Bạn yêu bằng sự thấu hiểu và chăm chút, và xứng đáng được nhận lại đúng như thế. Một mối quan hệ nơi cả hai được là mình và được lắng nghe đang trong tầm tay bạn.',
      rev: 'Bạn lo cho cảm xúc của người kia nhiều đến mức quên hỏi mình cần gì, hoặc im lặng chịu đựng rồi tủi thân. Nói ra nhu cầu của mình cũng là một cách vun cho tình cảm.',
    },
    career: {
      up: 'Khả năng lắng nghe và nắm bắt lòng người giúp bạn nổi bật trong các việc cần sự tinh tế: chăm sóc, tư vấn, sáng tạo, dẫn dắt. Hãy tin linh cảm của mình khi đánh giá một tình huống hay một lời đề nghị.',
      rev: 'Bạn gánh thêm việc và cả tâm trạng của đồng nghiệp nên dễ kiệt sức. Hãy đặt giới hạn rõ ràng cho thời gian của mình, và đừng để sự cả nể chi phối các quyết định về tiền bạc.',
    },
    advice: {
      up: 'Hãy tin vào điều bạn cảm nhận được, và dùng sự dịu dàng như một sức mạnh.',
      rev: 'Bạn hãy tự hỏi cảm xúc này là của ai, rồi trả lại phần không thuộc về mình.',
    },
  },

  // Vua Cốc (King of Cups)
  'cups-14': {
    essence: 'Lòng sâu như biển, mà mặt nước vẫn yên',
    keywords: {
      up: ['điềm tĩnh', 'bao dung', 'chín chắn', 'cân bằng'],
      rev: ['dồn nén', 'nóng lạnh thất thường', 'lạnh lùng', 'thao túng cảm xúc'],
    },
    general: {
      up: 'Bạn đang đủ vững để cảm nhận trọn vẹn mà không bị cảm xúc cuốn đi. Sự điềm tĩnh và bao dung giúp bạn trở thành chỗ dựa cho người khác, nhất là trong lúc sóng gió. Bạn dẫn dắt bằng cả cái đầu sáng lẫn trái tim ấm, và đó là thứ uy tín bền nhất.',
      rev: 'Vẻ ngoài bình thản đang phải che đi quá nhiều điều chưa được nói ra. Cảm xúc bị dồn nén lâu ngày dễ bật ra thành cáu gắt, lạnh nhạt, hay những cách tác động vòng vo lên người khác. Sự chín chắn thật sự bắt đầu khi bạn cho phép mình cảm nhận, rồi mới chọn cách đáp lại.',
    },
    love: {
      up: 'Tình cảm lúc này vững vàng, rộng lượng và đáng tin. Bạn, hoặc người bên cạnh, biết lắng nghe mà không phán xét, và giữ được bình tĩnh khi hai người bất đồng.',
      rev: 'Một trong hai người đang khép lòng, hoặc dùng im lặng và giận dỗi để giành phần hơn. Hãy tạo một khoảng an toàn để nói thật, vì sự gần gũi chỉ có khi cả hai dám để lộ điều mình cảm thấy.',
    },
    career: {
      up: 'Bạn xử lý các tình huống căng thẳng bằng sự bình tĩnh và khéo léo, nên được mọi người tin cậy. Đây là lúc hợp để dẫn dắt, hòa giải, hoặc đưa ra quyết định quan trọng với cái nhìn cân bằng giữa lý và tình.',
      rev: 'Áp lực dồn nén khiến bạn dễ nóng nảy hoặc né những cuộc trao đổi cần thiết. Hãy tìm một lối xả lành mạnh cho căng thẳng, và đợi lòng lắng lại rồi mới quyết những việc lớn.',
    },
    advice: {
      up: 'Bạn hãy là chỗ lặng giữa cơn sóng, lắng nghe trước rồi mới lên tiếng.',
      rev: 'Hãy cho cảm xúc của bạn một lối ra tử tế, trước khi nó tự tìm lấy một lối khác.',
    },
  },
};

export default text;
