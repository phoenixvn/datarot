/** Lời giải bài Ẩn Chính (22 lá, major-00 … major-21) — tiếng Việt. */
import type { CardId, CardText } from '@/core/types';

const text: Record<CardId, CardText> = {
  // Chàng Khờ — The Fool
  'major-00': {
    essence: 'Bước chân đầu tiên vào điều chưa ai kể cho bạn nghe',
    keywords: {
      up: ['khởi đầu mới', 'tự do', 'hồn nhiên', 'dám liều'],
      rev: ['liều lĩnh', 'chần chừ', 'thiếu chuẩn bị', 'sợ bắt đầu'],
    },
    general: {
      up: 'Một trang giấy trắng đang mở ra trước mắt, và bạn chưa cần biết hết đường đi mới được phép bước. Năng lượng lúc này nhẹ tênh, tò mò, sẵn lòng thử điều mình chưa từng làm. Cứ tin vào sự hồn nhiên ấy, vì chính nó đưa bạn đến những nơi mà mọi tính toán kỹ lưỡng đều bỏ lỡ.',
      rev: 'Cú nhảy bạn muốn thực hiện đang lệch về một trong hai phía: hoặc lao đi mà không nhìn xuống chân, hoặc chôn chân mãi ở vạch xuất phát vì sợ sai. Sự tự do vẫn ở đó, chỉ là nó cần thêm một chút tỉnh táo. Hãy phân biệt đâu là liều có suy nghĩ, đâu là trốn chạy trách nhiệm.',
    },
    love: {
      up: 'Tình cảm đến theo cách bất ngờ và trong trẻo, như lần đầu biết rung động. Nếu đang có đôi, hai bạn được mời cùng nhau thử một điều mới mẻ, bỏ lại sau lưng những kịch bản cũ.',
      rev: 'Bạn dễ lao vào một mối quan hệ khi chưa kịp hiểu người kia, hoặc ngược lại, cứ giữ mọi thứ ở mức vui chơi vì ngại gắn bó. Chậm lại một nhịp để xem mình thật sự muốn gì.',
    },
    career: {
      up: 'Một hướng đi mới, một dự án riêng hay một ngành hoàn toàn khác đang vẫy gọi. Kinh nghiệm chưa nhiều, nhưng sự háo hức và dám thử lúc này quý hơn một bản kế hoạch hoàn hảo.',
      rev: 'Quyết định nghỉ việc hay rót tiền theo cảm hứng nhất thời có thể khiến bạn hụt chân. Ý tưởng không sai, chỉ là phần chuẩn bị còn mỏng; hãy tìm hiểu kỹ hơn trước khi đặt cược.',
    },
    advice: {
      up: 'Cứ bước bước đầu tiên đi, ngay cả khi bạn chưa nhìn thấy cả con đường.',
      rev: 'Trước khi nhảy, bạn hãy nhìn xuống một lần, rồi quyết định bằng sự tỉnh táo chứ không phải bằng nỗi sợ.',
    },
  },

  // Nhà Ảo Thuật — The Magician
  'major-01': {
    essence: 'Mọi thứ bạn cần đã nằm sẵn trong tay bạn',
    keywords: {
      up: ['ý chí', 'kỹ năng', 'tập trung', 'hiện thực hóa'],
      rev: ['thao túng', 'tài năng bỏ ngỏ', 'phân tán', 'nói suông'],
    },
    general: {
      up: 'Bạn đang ở thời điểm mà ý tưởng và khả năng gặp nhau. Kiến thức, kỹ năng, các mối quan hệ, tất cả đã đủ để biến điều bạn hình dung thành một thứ có thật. Thứ duy nhất còn thiếu là quyết định dồn sức vào một việc và bắt tay làm.',
      rev: 'Tài năng vẫn còn nguyên, nhưng đang bị bỏ ngỏ hoặc dùng sai chỗ. Có thể bạn ôm quá nhiều việc nên chẳng việc nào thành hình, cũng có thể lời nói đang chạy trước việc làm. Để ý cả những ai khéo miệng quanh bạn, kể cả chính mình, khi sự khéo léo trượt thành dắt mũi người khác.',
    },
    love: {
      up: 'Bạn có sức hút rõ rệt và biết cách nói đúng điều mình nghĩ. Chủ động ngỏ lời, lên kế hoạch cho buổi hẹn, nói ra mong muốn của mình sẽ làm mối quan hệ chuyển động.',
      rev: 'Lời hay ý đẹp chưa chắc đi cùng sự chân thành. Hãy xem ai đó, hoặc chính bạn, có đang dùng sự duyên dáng để giành phần hơn thay vì để đến gần nhau thật lòng.',
    },
    career: {
      up: 'Đây là lúc trình bày ý tưởng, ra mắt sản phẩm, đàm phán hay bắt đầu việc riêng. Bạn có đủ công cụ và sự lanh lợi để biến một bản phác thảo thành kết quả cầm nắm được.',
      rev: 'Kế hoạch nghe rất hay nhưng mãi nằm trên giấy, hoặc năng lực của bạn chưa được dùng đúng chỗ. Cẩn thận với những lời hứa hẹn bóng bẩy và đọc kỹ điều mình sắp gật đầu.',
    },
    advice: {
      up: 'Hãy chọn một mục tiêu và dùng hết những gì bạn đang có cho nó, ngay từ hôm nay.',
      rev: 'Bớt nói về điều bạn sẽ làm, và hoàn thành một việc nhỏ cho thật trọn.',
    },
  },

  // Nữ Tư Tế — The High Priestess
  'major-02': {
    essence: 'Câu trả lời nằm trong khoảng lặng, không nằm trong lời nói',
    keywords: {
      up: ['trực giác', 'bí ẩn', 'tĩnh lặng', 'tiềm thức'],
      rev: ['nghi ngờ linh cảm', 'điều giấu kín', 'nhiễu loạn', 'xa rời chính mình'],
    },
    general: {
      up: 'Có những điều bạn đã biết từ lâu, chỉ là chưa dám gọi tên. Giai đoạn này không dành cho hành động vội vàng mà dành cho việc lắng nghe: giấc mơ, linh cảm, cái cảm giác khó tả trong lòng. Chưa phải mọi thứ đều lộ ra, và bạn không cần ép nó phải lộ.',
      rev: 'Tiếng nói bên trong vẫn đang thì thầm, nhưng xung quanh quá ồn nên bạn không nghe được, hoặc nghe rồi vẫn gạt đi vì nó thiếu lý lẽ. Cũng có thể có điều đang bị giấu, kể cả điều bạn tự giấu với chính mình. Hãy tìm lại một khoảng yên tĩnh trước khi tin vào ý kiến của bất kỳ ai.',
    },
    love: {
      up: 'Sức hút lần này đến từ những gì chưa nói ra: ánh nhìn, sự im lặng dễ chịu, cảm giác hiểu nhau không cần giải thích. Đừng vội đòi lời khẳng định; cứ để mối quan hệ tự hé mở.',
      rev: 'Có điều chưa được nói thật giữa hai người, hoặc bạn đang lờ đi cảm giác bất an của chính mình. Thay vì đoán già đoán non, hãy hỏi thẳng và tin vào điều bạn cảm nhận được.',
    },
    career: {
      up: 'Chưa phải lúc ký kết hay công bố. Hãy quan sát, thu thập thêm thông tin và chú ý đến linh cảm của bạn về con người, về thời điểm; nó thường đúng hơn bạn nghĩ.',
      rev: 'Thông tin bạn có trong tay chưa đầy đủ, và có thể có chuyện đang diễn ra sau lưng. Đừng quyết định chỉ vì bị thúc ép; nếu thấy gợn trong lòng, hãy tìm hiểu cho rõ.',
    },
    advice: {
      up: 'Bạn cứ ngồi yên với câu hỏi của mình thêm một chút, vì bạn biết nhiều hơn mình tưởng.',
      rev: 'Tắt bớt tiếng ồn bên ngoài rồi hỏi lại xem linh cảm đầu tiên của bạn là gì.',
    },
  },

  // Nữ Hoàng — The Empress
  'major-03': {
    essence: 'Điều gì được chăm bằng yêu thương rồi cũng đơm hoa',
    keywords: {
      up: ['nuôi dưỡng', 'sung túc', 'sáng tạo', 'tận hưởng'],
      rev: ['quên chăm mình', 'bao bọc quá mức', 'cạn ý tưởng', 'phụ thuộc'],
    },
    general: {
      up: 'Cuộc sống đang ở mùa sinh sôi. Điều bạn chăm chút bấy lâu, dù là một ý tưởng, một mái ấm hay chính con người bạn, bắt đầu cho thấy sự đầy đặn của nó. Hãy cho phép mình tận hưởng: ăn ngon, ngủ đủ, gần cây cỏ, và nhận lấy sự dịu dàng mà bạn vẫn hay đem cho người khác.',
      rev: 'Lâu nay bạn cho đi nhiều hơn mức mình có, đến nỗi quên mất bản thân cũng cần được chăm. Sự quan tâm khi quá tay dễ thành bao bọc, còn nguồn sáng tạo thì khô dần vì thiếu nghỉ ngơi. Trước khi lo cho ai thêm nữa, hãy quay về hỏi cơ thể và trái tim mình đang thiếu gì.',
    },
    love: {
      up: 'Tình yêu lúc này ấm áp, nồng nàn và rất đời thường: những bữa cơm chung, cái ôm, sự quan tâm không cần lý do. Mối quan hệ có đất tốt để lớn lên và gắn bó sâu hơn.',
      rev: 'Chăm sóc đang trượt thành kiểm soát hoặc hy sinh một chiều. Nếu bạn luôn là người cho đi, hãy thử nói ra nhu cầu của mình và để người kia có dịp đáp lại.',
    },
    career: {
      up: 'Công việc đòi hỏi sự sáng tạo, thẩm mỹ hay chăm sóc con người đang rất thuận. Những gì bạn kiên nhẫn vun trồng bắt đầu cho quả, và chuyện thu nhập nhờ đó cũng dễ chịu hơn.',
      rev: 'Dự án chững lại vì bạn kiệt sức hoặc cạn ý tưởng chứ không phải vì thiếu năng lực. Xem lại thói quen tiêu tiền để tự an ủi, và cho mình khoảng nghỉ trước khi làm tiếp.',
    },
    advice: {
      up: 'Hãy chăm điều bạn yêu bằng sự kiên nhẫn, và để chính mình cũng được hưởng thành quả.',
      rev: 'Việc đầu tiên bạn cần làm là rót đầy ly của mình, rồi mới nghĩ đến chuyện rót cho người khác.',
    },
  },

  // Hoàng Đế — The Emperor
  'major-04': {
    essence: 'Khuôn khổ không trói bạn, nó cho bạn chỗ đứng vững',
    keywords: {
      up: ['kỷ luật', 'nền nếp', 'vững vàng', 'dẫn dắt'],
      rev: ['cứng nhắc', 'độc đoán', 'thiếu kỷ luật', 'tranh quyền'],
    },
    general: {
      up: 'Đến lúc bạn làm người cầm lái thay vì chờ ai đó sắp xếp hộ. Sự vững vàng lúc này đến từ ranh giới rõ ràng, kế hoạch cụ thể và việc dám chịu trách nhiệm cho lựa chọn của mình. Khi bạn dựng được khuôn khổ đủ chắc, mọi thứ bên trong nó mới yên tâm mà lớn.',
      rev: 'Quyền lực đang bị dùng lệch: hoặc siết quá chặt, muốn mọi thứ theo ý mình, hoặc buông lỏng đến mức không còn nguyên tắc nào. Cũng có thể bạn đang va chạm với một người hay ra lệnh. Hỏi lại xem mình giữ kỷ luật vì điều quan trọng, hay chỉ vì sợ mất quyền kiểm soát.',
    },
    love: {
      up: 'Bạn hoặc người ấy mang đến cảm giác an toàn, đáng tin, nói là làm. Tình cảm bền nhờ sự cam kết và những việc làm thiết thực hơn là lời hoa mỹ; chỉ cần nhớ để chỗ cho sự mềm mại.',
      rev: 'Một người đang nắm quá nhiều quyền quyết định, hoặc cả hai mải hơn thua xem ai đúng. Mối quan hệ cần sự tôn trọng ngang hàng, không cần một người chỉ huy.',
    },
    career: {
      up: 'Vai trò dẫn dắt, quản lý hay tự đứng ra gây dựng rất hợp với bạn lúc này. Lập quy trình, đặt mục tiêu rõ, giữ kỷ luật với tiền bạc, và kết quả sẽ đến một cách chắc chắn.',
      rev: 'Sếp khó tính, quy định cứng nhắc hoặc chính sự cầu toàn của bạn đang bóp nghẹt công việc. Ngược lại, nếu mọi thứ rối tung, thứ bạn thiếu là một khung sườn rõ ràng.',
    },
    advice: {
      up: 'Bạn hãy đặt ra luật chơi cho chính mình và giữ lời với nó trước khi đòi hỏi ở người khác.',
      rev: 'Nới tay ở nơi bạn đang siết quá chặt, và siết lại ở nơi bạn đã buông lơi.',
    },
  },

  // Giáo Hoàng — The Hierophant
  'major-05': {
    essence: 'Điều người đi trước để lại là chiếc cầu, không phải bức tường',
    keywords: {
      up: ['truyền thống', 'người thầy', 'niềm tin chung', 'học hỏi'],
      rev: ['lối đi riêng', 'phá lệ', 'giáo điều', 'rập khuôn'],
    },
    general: {
      up: 'Nhiều con đường đã có người đi trước và để lại chỉ dẫn. Lúc này bạn được lợi khi học một cách bài bản, tìm người thầy đáng tin, hoặc tựa vào những giá trị, nghi thức đã nuôi lớn mình. Thuộc về một cộng đồng chung niềm tin cho bạn chỗ dựa chứ không lấy mất tự do.',
      rev: 'Những khuôn phép từng che chở nay bắt đầu chật. Bạn đang đặt câu hỏi với điều mình được dạy là đúng, và muốn tìm niềm tin theo cách riêng. Đó là dấu hiệu trưởng thành, miễn bạn không đập bỏ tất cả chỉ để chống đối, và cũng đừng nghe theo ai chỉ vì họ nói bằng giọng chắc nịch.',
    },
    love: {
      up: 'Mối quan hệ hướng đến sự nghiêm túc, được gia đình hai bên nhìn nhận, có thể là một bước cam kết chính thức. Hai bạn gắn bó nhờ chung quan niệm sống và những nếp sinh hoạt cùng nhau gìn giữ.',
      rev: 'Tình cảm của bạn có thể không giống khuôn mẫu mà gia đình hay xã hội mong đợi, và điều đó không sao cả. Chỉ cần hai người nói rõ với nhau về luật riêng của mình.',
    },
    career: {
      up: 'Môi trường có tổ chức, có người đi trước kèm cặp là nơi bạn tiến nhanh. Học một khóa bài bản hay làm đúng quy trình sẽ mang lại sự công nhận, còn tiền bạc thì hợp với cách quen thuộc, chắc chắn.',
      rev: 'Cách làm theo kiểu xưa nay vẫn vậy đang kìm chân bạn. Bạn có thể thử một phương pháp mới hoặc rời khỏi nơi quá nặng thủ tục, nhưng hãy hiểu rõ luật trước khi quyết định phá luật.',
    },
    advice: {
      up: 'Tìm cho mình một người thầy hoặc một nền tảng vững, rồi bạn hãy học cho tới nơi tới chốn.',
      rev: 'Hãy giữ lại điều còn đúng với bạn trong những gì được dạy, và nhẹ nhàng đặt phần còn lại xuống.',
    },
  },

  // Đôi Tình Nhân — The Lovers
  'major-06': {
    essence: 'Yêu là chọn, và chọn bằng cả trái tim mình',
    keywords: {
      up: ['gắn kết', 'lựa chọn', 'hòa hợp', 'sống thật lòng'],
      rev: ['lệch nhịp', 'giằng co', 'né lựa chọn', 'trái lòng mình'],
    },
    general: {
      up: 'Một sự gắn kết sâu sắc đang hiện diện, và đi cùng nó là một lựa chọn quan trọng. Không chỉ là chuyện đôi lứa; đây là lúc bạn quyết định mình đứng về phía điều gì, và sống đúng với điều đó. Khi lựa chọn khớp với giá trị của bạn, lòng sẽ nhẹ dù con đường không dễ.',
      rev: 'Hai phía đang cùng kéo bạn, và sự giằng co ấy làm mọi thứ lệch nhịp. Có thể bạn trì hoãn quyết định, hoặc chọn theo điều người khác muốn rồi thấy không yên. Sự bất hòa bên ngoài thường bắt đầu từ chỗ bạn chưa thống nhất được với chính mình.',
    },
    love: {
      up: 'Hai người thật sự nhìn thấy nhau và chọn nhau, không chỉ vì rung động mà vì hợp nhau ở những điều cốt lõi. Nếu còn độc thân, bạn đã sẵn sàng cho một mối duyên có chiều sâu.',
      rev: 'Hai bạn muốn những điều khác nhau mà chưa ai dám nói thẳng. Sự lạnh nhạt, do dự hay một người thứ ba trong tâm trí đều là tín hiệu cần một cuộc trò chuyện thành thật.',
    },
    career: {
      up: 'Một sự hợp tác ăn ý hoặc một ngã rẽ nghề nghiệp đang chờ bạn quyết. Hãy chọn công việc và cộng sự hợp với giá trị của mình; tiền bạc bền hơn khi bạn làm điều mình tin.',
      rev: 'Bạn và cộng sự không còn chung hướng, hoặc bạn đang làm việc trái với điều mình coi trọng. Quyết định về tiền nong đưa ra lúc phân vân rất dễ hối tiếc; hãy chờ đến khi lòng rõ ràng.',
    },
    advice: {
      up: 'Bạn hãy chọn điều cho phép mình được là mình trọn vẹn nhất, rồi cam kết với nó.',
      rev: 'Trước khi trả lời bất kỳ ai, bạn cần thành thật với chính mình về điều mình muốn.',
    },
  },

  // Cỗ Xe — The Chariot
  'major-07': {
    essence: 'Thắng trước hết là cầm chắc dây cương của chính mình',
    keywords: {
      up: ['quyết tâm', 'tiến lên', 'tự chủ', 'chiến thắng'],
      rev: ['mất phương hướng', 'nóng vội', 'giằng xé', 'chững lại'],
    },
    general: {
      up: 'Bạn có đà, có mục tiêu, và có đủ ý chí để đi tới cùng. Những lực kéo trái chiều bên trong, giữa muốn và sợ, giữa lý trí và cảm xúc, không biến mất; bạn chỉ đang học cách ghìm chúng về cùng một hướng. Chiến thắng lần này đến từ sự tập trung bền bỉ, không đến từ may mắn.',
      rev: 'Đà tiến vẫn còn nhưng tay lái đã lỏng: bạn lao đi mà không rõ về đâu, hoặc khựng lại vì hai phía trong mình kéo ngược nhau. Càng cố ép bằng sức, mọi thứ càng trượt. Dừng lại xem mình có còn muốn đích đến ấy không, hay chỉ đang chạy vì không quen dừng.',
    },
    love: {
      up: 'Nhờ bạn dám chủ động và kiên trì vượt qua trở ngại như khoảng cách hay lịch trình, chuyện tình cảm tiến lên rõ rệt. Hai người đi xa được khi cùng nhìn về một hướng dù tính cách khác nhau.',
      rev: 'Một người muốn tiến nhanh, người kia muốn chậm lại, và cuộc giằng co làm cả hai mệt. Đừng cố thắng trong tranh cãi; hãy hỏi xem hai bạn có đang đi chung một đường.',
    },
    career: {
      up: 'Mục tiêu lớn nằm trong tầm tay nếu bạn giữ được kỷ luật và không để mình phân tâm. Thăng tiến, chuyển việc hay những chuyến đi vì công việc đều thuận; thành quả là do bạn tự giành lấy.',
      rev: 'Đẩy quá mạnh hoặc ôm nhiều hướng cùng lúc khiến bạn hao sức mà tiến chậm. Xem lại đích đến, bớt vài cuộc đua không đáng, và tránh những quyết định tiền bạc lúc nóng ruột.',
    },
    advice: {
      up: 'Giữ chắc mục tiêu trong tầm mắt và cứ thế đi tiếp, từng chặng một, bạn nhé.',
      rev: 'Bạn hãy dừng xe, xem lại bản đồ, rồi mới quyết định có nên nhấn ga tiếp hay không.',
    },
  },

  // Sức Mạnh — Strength
  'major-08': {
    essence: 'Dịu dàng mà không lùi bước, đó mới là dũng cảm',
    keywords: {
      up: ['can đảm', 'kiên nhẫn', 'bao dung', 'nội lực'],
      rev: ['thiếu tự tin', 'nóng nảy', 'kìm nén', 'yếu lòng'],
    },
    general: {
      up: 'Thứ nội lực bạn cần lúc này không hề ồn ào. Đó là khả năng ở yên bên nỗi sợ, cơn giận hay ham muốn của mình mà không bị chúng cuốn đi, cũng không phải đè chúng xuống. Bằng sự kiên nhẫn và lòng bao dung, bạn thuần phục được những điều mà sức ép không bao giờ làm nổi.',
      rev: 'Nguồn lực bên trong vẫn còn, nhưng bạn tạm thời không chạm tới được. Sự ngờ vực bản thân khiến bạn co lại, hoặc ngược lại, cảm xúc bị dồn nén lâu ngày bật ra thành nóng nảy. Đừng trách mình yếu đuối; bạn chỉ đang cần được đối xử nhẹ tay hơn, trước hết là từ chính bạn.',
    },
    love: {
      up: 'Sự dịu dàng và kiên nhẫn với những góc chưa hoàn hảo của nhau đang nuôi lớn tình yêu. Bạn đủ vững để lắng nghe mà không phòng thủ, đủ ấm để người kia dám yếu mềm.',
      rev: 'Ghen tuông, tự ti hoặc những cơn bốc đồng đang làm mối quan hệ căng thẳng. Thay vì cố kiểm soát người kia hay nuốt hết vào lòng, hãy nói ra nỗi bất an của mình một cách nhẹ nhàng.',
    },
    career: {
      up: 'Bạn xử lý được người khó tính và tình huống áp lực bằng sự điềm tĩnh. Kiên trì từng bước, thuyết phục thay vì ép buộc, tiêu tiền có chừng mực; đó là cách bạn tiến xa.',
      rev: 'Sự tự tin trong công việc đang xuống thấp, hoặc bạn đã gồng quá lâu nên cạn sức. Đừng để nỗi sợ quyết định thay bạn chuyện việc làm hay tiền bạc; nghỉ lấy hơi rồi hẵng tính tiếp.',
    },
    advice: {
      up: 'Hãy đáp lại điều khó khăn bằng sự điềm tĩnh, vì bạn mạnh hơn cơn sóng trong lòng mình.',
      rev: 'Thử nói với chính mình bằng giọng mà bạn vẫn dùng để an ủi người mình thương.',
    },
  },

  // Ẩn Sĩ — The Hermit
  'major-09': {
    essence: 'Lùi lại một bước để nghe rõ tiếng lòng mình',
    keywords: {
      up: ['chiêm nghiệm', 'một mình', 'soi lại mình', 'sáng suốt'],
      rev: ['thu mình quá lâu', 'cô đơn', 'sợ soi lại', 'lạc lõng'],
    },
    general: {
      up: 'Giữa bao nhiêu tiếng nói xung quanh, bạn cần một khoảng riêng để nghe được tiếng của chính mình. Lùi lại lúc này không phải là trốn chạy; đó là cách bạn soi kỹ điều gì thật sự quan trọng. Câu trả lời đến chậm, từng chút một, như ngọn đèn nhỏ chỉ đủ sáng cho bước kế tiếp.',
      rev: 'Khoảng lặng từng giúp bạn giờ có nguy cơ thành bức tường. Bạn thu mình lâu đến mức thấy lạc lõng, hoặc ngược lại, lấp kín thời gian bằng người và việc để khỏi phải ngồi một mình với suy nghĩ. Hãy tìm lại điểm cân bằng: đủ riêng để hiểu mình, đủ gần để không cô đơn.',
    },
    love: {
      up: 'Bạn cần thời gian riêng để hiểu mình muốn gì trước khi mở lòng, và điều đó hoàn toàn chính đáng. Trong một mối quan hệ, hai người đang học cách tôn trọng khoảng trời riêng của nhau.',
      rev: 'Cửa lòng bạn đã đóng quá lâu vì sợ tổn thương, hoặc bạn thấy cô đơn ngay cả khi có người bên cạnh. Một lời mời nhỏ, một tin nhắn trước, có thể là cách bạn bước ra.',
    },
    career: {
      up: 'Công việc cần sự tập trung, nghiên cứu sâu hoặc làm độc lập sẽ rất hợp. Đây cũng là lúc nhìn lại xem con đường nghề nghiệp có còn ý nghĩa với bạn, và sống giản dị hơn một chút với tiền bạc.',
      rev: 'Làm một mình quá lâu khiến bạn mất kết nối và bỏ lỡ sự giúp đỡ sẵn có. Hãy hỏi ý kiến một người đi trước, hoặc chia sẻ điều bạn đang ấp ủ thay vì giữ kín mãi.',
    },
    advice: {
      up: 'Dành cho mình một khoảng yên tĩnh thật sự, và bạn sẽ thấy câu trả lời tự tìm đến.',
      rev: 'Bạn hãy mở cửa và để một người đáng tin bước vào thế giới của mình.',
    },
  },

  // Bánh Xe Số Phận — Wheel of Fortune
  'major-10': {
    essence: 'Mọi thứ đều xoay vần, và lúc này đang đến lượt bạn',
    keywords: {
      up: ['bước ngoặt', 'vận may', 'chu kỳ', 'thời cơ'],
      rev: ['trắc trở', 'cưỡng lại đổi thay', 'vòng lặp cũ', 'mất kiểm soát'],
    },
    general: {
      up: 'Gió đang đổi chiều, và lần này có vẻ thuận cho bạn. Một cơ hội, một cuộc gặp tình cờ hay một thay đổi bất ngờ mở ra chương mới mà bạn không tự sắp đặt được. Bạn không điều khiển được vòng quay, nhưng chọn được cách đón nó: linh hoạt, tỉnh táo và biết ơn.',
      rev: 'Vòng quay đang ở đoạn đi xuống, và mọi thứ có vẻ không theo ý bạn. Điều này không kéo dài mãi, nhưng càng bám vào cái cũ, bạn càng thấy nặng. Thử nhìn xem có vòng lặp nào mình cứ quay lại hoài; thay đổi cách phản ứng chính là cách bạn bước ra khỏi nó.',
    },
    love: {
      up: 'Một cuộc gặp gỡ như có duyên sắp đặt, hoặc mối quan hệ hiện tại bước sang giai đoạn mới tươi sáng hơn. Hãy cởi mở với những thay đổi; chúng đang đưa hai bạn đến gần điều mình cần.',
      rev: 'Chuyện tình cảm gặp đoạn trồi sụt, hoặc bạn lại rơi vào kiểu quan hệ quen thuộc từng làm mình đau. Thời điểm chưa thuận không có nghĩa là hết; hãy để ý bài học đang lặp lại.',
    },
    career: {
      up: 'Vận hội đổi chiều theo hướng có lợi: lời mời bất ngờ, thị trường khởi sắc, một cánh cửa mở đúng lúc. Hãy nhanh tay nắm lấy, đồng thời nhớ rằng lúc lên cũng là lúc nên dành dụm.',
      rev: 'Công việc hay thu nhập đang qua đoạn bấp bênh do những yếu tố ngoài tầm tay bạn. Tập trung vào phần mình làm chủ được, thu gọn lại, và đừng liều để gỡ gạc.',
    },
    advice: {
      up: 'Nắm lấy cơ hội đang đến, và nhớ rằng chính bạn cũng góp phần làm nên may mắn của mình.',
      rev: 'Thôi chống lại điều đang đổi thay, bạn hãy tìm xem mình còn xoay chuyển được điều gì.',
    },
  },

  // Công Lý — Justice
  'major-11': {
    essence: 'Gieo gì gặt nấy, và sự thật luôn tìm được đường ra',
    keywords: {
      up: ['công bằng', 'sự thật', 'trách nhiệm', 'nhân quả'],
      rev: ['thiên vị', 'né trách nhiệm', 'thiếu trung thực', 'tự trách quá mức'],
    },
    general: {
      up: 'Điều bạn đang nhận về có liên quan trực tiếp đến những gì bạn đã chọn. Đây là lúc nhìn mọi việc bằng con mắt tỉnh táo, cân nhắc đủ hai phía và gọi đúng tên sự thật, kể cả phần không dễ nghe. Khi bạn hành xử ngay thẳng, kết quả sẽ tự cân bằng lại theo cách xứng đáng.',
      rev: 'Cán cân đang lệch. Có thể bạn bị đối xử thiếu công bằng, cũng có thể bạn đang tránh nhìn vào phần trách nhiệm của mình trong chuyện này. Đổ lỗi hay tự dằn vặt đều không giúp gì; điều cần làm là thành thật nhìn lại, sửa điều sửa được và rút ra bài học.',
    },
    love: {
      up: 'Cho và nhận tương xứng, nói thật và giữ lời: đó là nền của một mối quan hệ lành mạnh. Nếu có điều cần làm rõ, một cuộc trò chuyện thẳng thắn, công bằng sẽ giúp hai bạn hiểu mình đang đứng ở đâu.',
      rev: 'Có điều chưa trung thực đang làm hao mòn lòng tin, hoặc một bên gánh nhiều hơn hẳn bên kia. Đừng tính sổ từng lỗi của nhau; hãy xem cả hai có sẵn lòng nhận phần của mình không.',
    },
    career: {
      up: 'Công sức bạn bỏ ra được ghi nhận đúng mức, và những chuyện giấy tờ, thỏa thuận cần sự rõ ràng, sòng phẳng. Hãy quyết định dựa trên dữ kiện, không dựa vào cảm tính hay cả nể.',
      rev: 'Sự phân chia công việc hay quyền lợi chưa hợp lý, hoặc có chi tiết bị bỏ sót trong một thỏa thuận. Đọc kỹ, hỏi rõ, và đừng đi đường tắt dù nó có vẻ tiện.',
    },
    advice: {
      up: 'Hãy nói thật, làm đúng, và nhận lấy phần trách nhiệm của bạn trong câu chuyện này.',
      rev: 'Bạn cần nhìn thẳng vào điều mình còn né tránh, không bào chữa mà cũng không tự kết tội.',
    },
  },

  // Người Treo Ngược — The Hanged Man
  'major-12': {
    essence: 'Buông tay một lúc để thấy đời từ góc khác',
    keywords: {
      up: ['tạm dừng', 'buông tay', 'góc nhìn mới', 'chờ đợi'],
      rev: ['trì hoãn', 'hy sinh vô ích', 'mắc kẹt', 'sợ buông'],
    },
    general: {
      up: 'Mọi thứ đang treo lơ lửng, và cố vùng vẫy lúc này chỉ làm bạn mệt thêm. Khoảng dừng này có lý do của nó: khi không còn gì để làm, bạn mới bắt đầu thấy. Hãy thử lật ngược câu hỏi, nhìn vấn đề từ phía bên kia; điều tưởng là bế tắc có thể chính là lối mở.',
      rev: 'Trạng thái chờ đã kéo dài quá lâu, đến mức sự chờ đợi trở thành cái cớ. Có thể bạn hy sinh mãi cho một điều không đáp lại, hoặc biết cần buông mà tay vẫn nắm. Khoảng lặng đã cho bạn đủ điều cần thấy; giờ là lúc chọn và đặt chân xuống đất.',
    },
    love: {
      up: 'Tình cảm đang ở đoạn lưng chừng, chưa tiến mà cũng chưa lùi. Thay vì ép một câu trả lời, hãy dùng thời gian này để hiểu người kia và hiểu mình hơn; kiên nhẫn lúc này là một cách yêu.',
      rev: 'Bạn chờ một người thay đổi, hoặc cho đi mãi mà không được nhận lại. Hãy tự hỏi sự nhẫn nhịn này đang nuôi dưỡng tình yêu hay chỉ kéo dài điều lẽ ra nên được nói rõ.',
    },
    career: {
      up: 'Dự án đứng yên, quyết định bị hoãn, và bạn chưa thể đẩy nhanh hơn. Dùng khoảng trống này để nghĩ lại cách tiếp cận; với tiền bạc, tạm đứng ngoài quan sát cũng là một lựa chọn.',
      rev: 'Ngại quyết nên bạn cứ dậm chân tại chỗ, hoặc gánh thay phần việc của người khác mà chẳng ai ghi nhận. Đã đến lúc thôi chờ thời điểm hoàn hảo và đưa ra một bước đi cụ thể.',
    },
    advice: {
      up: 'Thôi gồng lên một lúc, và thử nhìn chuyện này theo cách bạn chưa từng nhìn.',
      rev: 'Bạn hãy tự hỏi mình đang chờ điều gì, và liệu điều đó có thật sự đang đến.',
    },
  },

  // Cái Chết — Death
  'major-13': {
    essence: 'Khép lại một chương để chương sau có chỗ bắt đầu',
    keywords: {
      up: ['kết thúc', 'chuyển hóa', 'buông bỏ', 'tái sinh'],
      rev: ['níu kéo', 'sợ thay đổi', 'trì trệ', 'chuyển mình chậm'],
    },
    general: {
      up: 'Một giai đoạn trong đời bạn đã đi hết đường của nó. Có thể là một vai trò, một thói quen, một cách nhìn về bản thân; nó từng đúng, nhưng giờ không còn vừa nữa. Để nó khép lại có thể buồn, song đó là cách dọn đất cho điều mới mọc lên, và bạn không mất đi phần cốt lõi của mình.',
      rev: 'Trong lòng bạn biết có điều đã hết, nhưng vẫn cố giữ vì sợ khoảng trống phía sau. Sự níu kéo ấy khiến mọi thứ ì lại, không cũ hẳn mà cũng chẳng mới được. Thay đổi vẫn đang diễn ra, chỉ là chậm và âm thầm hơn; mỗi thứ bạn chịu đặt xuống sẽ làm bước chuyển nhẹ đi.',
    },
    love: {
      up: 'Một kiểu yêu cũ đang khép lại: có thể là một mối quan hệ đã tròn vai, cũng có thể là cách hai bạn từng đối xử với nhau. Sau lần lột xác này, tình cảm có cơ hội thật hơn và sâu hơn.',
      rev: 'Một mối quan hệ, một kỷ niệm hay một nỗi giận đã qua vẫn được bạn giữ lại vì chưa sẵn sàng nói lời tạm biệt. Chừng nào chưa khép lại, trái tim chưa có chỗ cho điều mới.',
    },
    career: {
      up: 'Công việc, vai trò hay cách kiếm sống hiện tại đang đến hồi khép lại để nhường chỗ cho hướng khác. Đừng xem đó là thất bại; hãy mang theo kinh nghiệm và thu xếp lại tiền bạc cho chặng mới.',
      rev: 'Vì quen và an toàn, bạn ở lại một chỗ đã hết phù hợp. Sự trì trệ đang lấy của bạn nhiều hơn bạn nghĩ; hãy bắt đầu từ việc bỏ một thói quen làm việc hay chi tiêu đã lỗi thời.',
    },
    advice: {
      up: 'Nói lời cảm ơn với điều đã qua rồi để nó đi, vì bạn đang dọn chỗ cho chính mình.',
      rev: 'Hãy chọn một thứ bạn đã giữ quá lâu và đặt nó xuống ngay trong tuần này.',
    },
  },

  // Tiết Chế — Temperance
  'major-14': {
    essence: 'Pha từ tốn, vừa đủ, rồi mọi thứ sẽ hòa vào nhau',
    keywords: {
      up: ['cân bằng', 'điều độ', 'kiên nhẫn', 'dung hòa'],
      rev: ['thái quá', 'mất cân bằng', 'nóng vội', 'lệch nhịp'],
    },
    general: {
      up: 'Bạn đang học nghệ thuật của sự vừa đủ. Thay vì chọn một trong hai thái cực, hãy thử pha chúng lại: làm việc và nghỉ ngơi, lý trí và cảm xúc, cái mình muốn và cái người khác cần. Sự chữa lành và tiến bộ lúc này đến chậm rãi, đều đặn, nhờ những điều chỉnh nhỏ mỗi ngày.',
      rev: 'Đâu đó trong cuộc sống của bạn đang quá liều: làm quá sức, tiêu quá tay, cảm xúc lên xuống thất thường, hoặc muốn có kết quả ngay. Khi nhịp sống lệch, cả người lẫn việc đều dễ va vào nhau. Không cần sửa tất cả cùng lúc; chỉ cần tìm ra chỗ đang nghiêng nhiều nhất và chỉnh lại.',
    },
    love: {
      up: 'Hai người tìm được nhịp chung nhờ lắng nghe và nhường nhau một cách tự nhiên. Tình cảm êm đềm, sâu dần theo thời gian, và những khác biệt trở thành thứ bổ sung thay vì gây mâu thuẫn.',
      rev: 'Tình cảm lúc nóng lúc lạnh, khi thì vồ vập, khi lại xa cách. Hãy nói chậm lại, nghe nhiều hơn, và tìm điểm giữa thay vì cố kéo người kia về phía mình.',
    },
    career: {
      up: 'Tiến độ đều tay hiệu quả hơn những đợt chạy nước rút. Bạn phối hợp tốt với người khác, kết hợp được nhiều kỹ năng, và thu chi có chừng mực nên chuyện tiền bạc ổn định dần.',
      rev: 'Lịch làm việc quá tải, mâu thuẫn trong nhóm hay chi tiêu thất thường cho thấy bạn đang mất nhịp. Sắp xếp lại ưu tiên, bớt ôm đồm, và cho mọi việc thêm thời gian để chín.',
    },
    advice: {
      up: 'Bạn cứ đi chậm mà đều, thêm bớt từng chút một cho đến khi thấy vừa.',
      rev: 'Tìm ra điều bạn đang làm quá tay và thử giảm nó xuống một nửa xem sao.',
    },
  },

  // Ác Quỷ — The Devil
  'major-15': {
    essence: 'Sợi xích lỏng hơn bạn nghĩ, và chìa khóa ở trong tay bạn',
    keywords: {
      up: ['ràng buộc', 'cám dỗ', 'lệ thuộc', 'góc tối'],
      rev: ['tháo gỡ', 'tỉnh ra', 'giành lại tự chủ', 'đối diện góc tối'],
    },
    general: {
      up: 'Có thứ gì đó đang giữ bạn chặt hơn mức bạn muốn thừa nhận: một thói quen, một nỗi sợ, một mối quan hệ hay ham muốn vật chất. Nó dễ chịu trước mắt nhưng lấy đi tự do về lâu dài. Điều cần thấy là sợi xích này không khóa; chính bạn đang tự đeo nó, và cũng chính bạn tháo ra được.',
      rev: 'Thứ từng trói bạn nay đã hiện rõ, và chỉ riêng việc nhìn rõ đã làm nó yếu đi. Quá trình thoát ra có thể không êm ái, vì phải đối diện những góc mình hay giấu. Nhưng mỗi lần nói không với thói quen cũ, bạn lấy lại thêm một phần quyền làm chủ đời mình.',
    },
    love: {
      up: 'Lực hút giữa hai người rất mạnh, nhưng dễ kèm theo ghen tuông, chiếm hữu hoặc cảm giác không thể rời dù biết không tốt cho mình. Hãy phân biệt đam mê với lệ thuộc, và thành thật về điều đang giữ bạn ở lại.',
      rev: 'Bạn đang gỡ mình khỏi một kiểu gắn bó ngột ngạt, hoặc hai người cùng nhau bỏ những thói quen làm tổn thương nhau. Giữ vững ranh giới mới ngay cả khi lòng còn chùng lại.',
    },
    career: {
      up: 'Công việc có thể đang trói bạn chỉ bằng đồng lương, hoặc bạn lao theo tiền bạc và thành tích đến quên mình. Nhìn lại thói tiêu xài và những ràng buộc đang lấy mất tự do của bạn.',
      rev: 'Từng chút một, bạn thoát khỏi một môi trường độc hại, một lối làm việc bào mòn hoặc thói tiêu tiền để lấp chỗ trống. Mỗi bước nhỏ để tự chủ hơn đều đáng giá, đừng nôn nóng.',
    },
    advice: {
      up: 'Hãy gọi đúng tên thứ đang trói bạn, vì chỉ khi gọi được tên thì mới tháo được nó.',
      rev: 'Cứ tiếp tục bước ra, và bạn đừng ngoái lại chỉ vì chỗ cũ có vẻ quen thuộc.',
    },
  },

  // Tòa Tháp — The Tower
  'major-16': {
    essence: 'Cái gì dựng trên nền giả sẽ đổ, để sự thật có chỗ đứng',
    keywords: {
      up: ['biến động', 'vỡ lẽ', 'sụp đổ', 'giải phóng'],
      rev: ['cố trì hoãn', 'xáo trộn bên trong', 'sợ đổ vỡ', 'gượng dậy'],
    },
    general: {
      up: 'Một điều bất ngờ làm rung chuyển thứ bạn tưởng là vững chắc. Đó có thể là một sự thật lộ ra, một kế hoạch đổ bể hay một niềm tin không còn đứng được. Cú sốc là thật, nhưng thứ sụp xuống vốn dựng trên nền không chắc; khi bụi lắng, bạn thấy rõ đâu là điều thật và được tự do xây lại.',
      rev: 'Những vết nứt đã hiện ra, nhưng bạn vẫn cố chống đỡ, mong mọi thứ tự ổn. Cũng có thể cơn chấn động đang diễn ra bên trong, lặng lẽ, khi một niềm tin cũ tự vỡ. Càng trì hoãn, áp lực càng dồn lại; chủ động tháo từng viên gạch vẫn nhẹ nhàng hơn chờ nó tự đổ.',
    },
    love: {
      up: 'Một sự thật vỡ ra hoặc một cuộc cãi vã lớn làm lung lay mối quan hệ. Dù đau, nó phơi ra điều lâu nay bị che giấu, và từ đó hai bạn biết rõ cái gì đáng xây lại, cái gì nên để lại phía sau.',
      rev: 'Để giữ yên ổn bề ngoài, hai bạn đang lờ đi vấn đề, nhưng sự căng thẳng vẫn âm ỉ. Nói ra bây giờ, khi còn bình tĩnh, sẽ đỡ hơn để mọi thứ bung ra vào lúc không ai sẵn sàng.',
    },
    career: {
      up: 'Thay đổi đột ngột ở nơi làm việc, một dự án dừng lại hay một kế hoạch tài chính không như tính toán buộc bạn nhìn lại tất cả. Hãy giữ bình tĩnh, lo điều thiết yếu trước, rồi xây lại trên nền vững hơn.',
      rev: 'Dấu hiệu bất ổn đã hiện ra trước mắt nhưng bạn còn chần chừ chưa hành động. Rà lại những điểm yếu trong công việc và thu chi, chuẩn bị phương án dự phòng, đừng đợi đến khi buộc phải thay đổi.',
    },
    advice: {
      up: 'Để điều không thật rơi xuống, và tin rằng bạn đủ sức xây lại từ những gì còn đứng vững.',
      rev: 'Bạn hãy tự tay sửa điều mình biết là đang lung lay, trước khi cuộc sống sửa thay bạn.',
    },
  },

  // Ngôi Sao — The Star
  'major-17': {
    essence: 'Sau cơn bão, bầu trời lại trong và lòng bạn lại tin',
    keywords: {
      up: ['hy vọng', 'chữa lành', 'niềm tin', 'cảm hứng'],
      rev: ['nản lòng', 'mất niềm tin', 'hoài nghi', 'ánh sáng bị che'],
    },
    general: {
      up: 'Sau một quãng nhiều xáo trộn, bạn bắt đầu thở lại được. Niềm tin trở về không ồn ào, chỉ là cảm giác bình yên rằng mọi thứ rồi sẽ ổn và mình đang đi đúng hướng. Đây là lúc để vết thương lành, để mơ lại những ước mơ từng gác lại, và để mình được là mình một cách chân thật.',
      rev: 'Tin vào điều tốt đẹp lúc này thật khó, như thể ánh sáng dẫn đường của bạn bị mây che. Sự mệt mỏi hay thất vọng khiến bạn nghi ngờ cả những ước mơ từng rất rõ. Ánh sáng ấy chưa tắt; bạn chỉ cần chăm lại mình bằng những việc nhỏ, và niềm tin sẽ từ từ quay về.',
    },
    love: {
      up: 'Trái tim bạn mở ra trở lại sau tổn thương, nhẹ nhàng và không phòng bị. Mối quan hệ lúc này chân thành, an yên, và cả hai có thể nói về tương lai với niềm tin thật sự.',
      rev: 'Những lần thất vọng cũ khiến bạn khó tin mình sẽ được yêu đúng cách. Đừng vội khép cửa; hãy cho mình thêm thời gian để lành, và hạ bớt kỳ vọng về một tình yêu hoàn hảo.',
    },
    career: {
      up: 'Cảm hứng trở lại, và bạn thấy rõ hơn điều mình muốn đóng góp. Công việc sáng tạo, vì cộng đồng hoặc những kế hoạch dài hơi đều được nâng đỡ; chuyện tiền bạc cũng dần dễ thở hơn.',
      rev: 'Công sức chưa được đền đáp khiến bạn chán nản và bắt đầu ngờ con đường mình chọn. Đừng bỏ ngang lúc mệt; hãy chia mục tiêu thành những bước nhỏ và tìm lại lý do ban đầu.',
    },
    advice: {
      up: 'Cho phép mình hy vọng lại, và hôm nay bạn hãy làm một việc nhỏ cho ước mơ ấy.',
      rev: 'Hãy nhớ lại một lần bạn từng vượt qua được, và để ký ức đó nhắc rằng lần này cũng vậy.',
    },
  },

  // Mặt Trăng — The Moon
  'major-18': {
    essence: 'Đi qua màn sương bằng trực giác, không cần thấy hết',
    keywords: {
      up: ['mơ hồ', 'trực giác', 'nỗi sợ ngầm', 'giấc mơ'],
      rev: ['sương tan', 'sáng tỏ', 'buông nỗi sợ', 'tự dối mình'],
    },
    general: {
      up: 'Lúc này chưa có gì rõ ràng, và điều bạn thấy chưa chắc là toàn bộ sự thật. Nỗi lo, ký ức cũ và trí tưởng tượng dễ vẽ ra những cái bóng to hơn thực tế. Đừng vội kết luận; hãy đi chậm, để ý giấc mơ và linh cảm, vì khi lý trí chưa soi tới thì trực giác là thứ dẫn đường.',
      rev: 'Màn sương bắt đầu tan. Điều từng làm bạn hoang mang dần lộ rõ hình dạng, và nỗi sợ cũng nhỏ lại khi được nhìn thẳng. Nếu vẫn còn rối, hãy xem mình có đang tự dối lòng hay gạt đi cảm xúc thật không; sự rõ ràng đến khi bạn thôi tránh né điều mình đã cảm thấy.',
    },
    love: {
      up: 'Cảm xúc sâu nhưng khó đọc, dễ sinh hiểu lầm và suy diễn. Bạn có thể đang yêu hình ảnh mình tưởng tượng hơn là con người thật; hãy hỏi thay vì đoán, và cho mọi thứ thời gian để lộ rõ.',
      rev: 'Hiểu lầm bắt đầu được gỡ, điều mập mờ dần sáng tỏ. Bạn thấy người kia và cả nỗi bất an của mình rõ hơn, nhờ đó quyết định dễ hơn dù sự thật không hẳn như mong đợi.',
    },
    career: {
      up: 'Tình hình công việc thiếu minh bạch, thông tin chưa đủ, hoặc bạn chưa biết mình thật sự muốn gì. Những quyết định lớn về công việc hay tiền bạc nên chờ đến khi bạn nhìn rõ hơn.',
      rev: 'Điều bị che khuất ở chỗ làm dần lộ ra, giúp bạn hiểu mình đang đứng ở đâu. Nỗi lo mơ hồ về sự nghiệp hay tiền bạc dịu xuống khi bạn nhìn vào con số thật thay vì tưởng tượng.',
    },
    advice: {
      up: 'Bạn cứ đi từng bước nhỏ trong bóng tối, và tin linh cảm của mình hơn là nỗi sợ.',
      rev: 'Nhìn thẳng vào điều làm bạn sợ, vì nó nhỏ hơn cái bóng của nó rất nhiều.',
    },
  },

  // Mặt Trời — The Sun
  'major-19': {
    essence: 'Niềm vui giản dị, rực rỡ, không cần lý do',
    keywords: {
      up: ['niềm vui', 'thành công', 'sức sống', 'rạng rỡ'],
      rev: ['vui chưa trọn', 'chậm trễ', 'lạc quan quá đà', 'ngại tỏa sáng'],
    },
    general: {
      up: 'Đây là một trong những quãng sáng sủa nhất: mọi thứ rõ ràng, ấm áp, và bạn tràn đầy sức sống như đứa trẻ được ra sân chơi. Thành công đến tự nhiên khi bạn cứ là mình, không giấu giếm, không gồng. Hãy tận hưởng và để niềm vui ấy lan sang người xung quanh.',
      rev: 'Ánh nắng vẫn ở đó, chỉ là tạm bị mây che: niềm vui đến chậm hơn mong đợi, hoặc bạn khó cho phép mình vui trọn vì còn bận lo và so sánh. Cũng có khi ngược lại, lạc quan quá nên bỏ sót chi tiết. Điều tốt đẹp vẫn đang tới; hãy đón nó bằng con mắt thực tế.',
    },
    love: {
      up: 'Hai bạn thoải mái là chính mình bên nhau, tình cảm ấm áp và đầy tiếng cười. Mối quan hệ có thể bước sang một giai đoạn hạnh phúc, công khai, được mọi người chúc phúc.',
      rev: 'Hai bạn vẫn ổn nhưng thiếu chút lửa, hoặc kỳ vọng quá hồng khiến bạn hụt hẫng trước những ngày bình thường. Hãy tìm lại niềm vui nhỏ cùng nhau thay vì chờ khoảnh khắc hoàn hảo.',
    },
    career: {
      up: 'Nỗ lực của bạn được nhìn thấy và ghi nhận. Dự án suôn sẻ, năng lượng dồi dào, cơ hội tỏa sáng rõ ràng; tình hình tiền bạc cũng tươi tắn hơn nhờ đó.',
      rev: 'Kết quả vẫn đến nhưng chậm hoặc chưa rực rỡ như bạn hình dung. Tránh hứa quá lời hay tính toán quá lạc quan; ghi nhận những bước tiến đã có và chỉnh kỳ vọng cho sát thực tế.',
    },
    advice: {
      up: 'Hãy bước ra chỗ sáng và để mọi người thấy bạn đúng như bạn đang là.',
      rev: 'Bạn thử tự hỏi điều gì đang che mất niềm vui của mình, rồi dời nó sang một bên.',
    },
  },

  // Phán Xét — Judgement
  'major-20': {
    essence: 'Có tiếng gọi vang lên, và bạn đã sẵn sàng trả lời',
    keywords: {
      up: ['thức tỉnh', 'tiếng gọi', 'tha thứ', 'làm lại'],
      rev: ['tự phán xét', 'ngờ vực bản thân', 'lờ tiếng gọi', 'day dứt chuyện cũ'],
    },
    general: {
      up: 'Bạn đang đứng trước một lần thức tỉnh. Nhìn lại quãng đường đã qua, bạn hiểu vì sao mình là mình hôm nay, và nghe rõ lời mời bước sang một cách sống thật hơn. Đây là lúc tha thứ cho chuyện cũ, kể cả cho chính mình, để đáp lại tiếng gọi ấy bằng một quyết định dứt khoát.',
      rev: 'Tiếng gọi vẫn vang, nhưng bạn đang vặn nhỏ nó lại vì sợ phải thay đổi hoặc nghĩ mình chưa xứng. Sự tự phán xét khắt khe giữ bạn mắc lại với lỗi lầm cũ, trong khi bài học thì chưa được rút ra hẳn. Nhìn lại quá khứ bằng con mắt bao dung hơn sẽ giúp bạn nhẹ lòng mà bước tới.',
    },
    love: {
      up: 'Sau khi thành thật nhìn lại và tha thứ cho nhau, hai bạn có cơ hội làm mới mối quan hệ. Cũng có thể bạn nhận ra rõ ràng mình cần gì trong tình yêu, và sẵn sàng chọn theo điều đó.',
      rev: 'Lỗi lầm cũ vẫn bị đem ra trách móc, hoặc bạn tự dằn vặt nên không dám mở lòng lại. Chưa tha thứ được thì chưa bắt đầu lại được; hãy đi từ việc ngừng kết tội.',
    },
    career: {
      up: 'Một công việc có ý nghĩa hơn đang gọi bạn, hoặc bạn được đánh giá xứng đáng sau một chặng nỗ lực. Hãy nhìn lại hành trình, rút kinh nghiệm cả về tiền bạc, rồi mạnh dạn bước sang vai trò mới.',
      rev: 'Biết mình hợp với điều khác mà bạn cứ chần chừ vì sợ sai hoặc sợ bị chê cười. Sự ngờ vực bản thân đang khiến bạn lặp lại những sai lầm cũ trong công việc và chi tiêu.',
    },
    advice: {
      up: 'Đã đến lúc bạn trả lời tiếng gọi mình nghe thấy từ lâu, vì bạn đủ sẵn sàng rồi.',
      rev: 'Hãy tha cho mình chuyện đã qua, vì bạn của hôm nay không còn là người của ngày đó.',
    },
  },

  // Thế Giới — The World
  'major-21': {
    essence: 'Vòng tròn đã khép, và bạn trọn vẹn ở chính giữa',
    keywords: {
      up: ['hoàn thành', 'trọn vẹn', 'thành tựu', 'chân trời mới'],
      rev: ['dang dở', 'chưa khép lại', 'đi đường tắt', 'chậm về đích'],
    },
    general: {
      up: 'Một hành trình dài đang về đích, và bạn xứng đáng dừng lại để nhìn những gì mình đã đi qua. Các mảnh ghép khớp vào nhau; bạn thấy mình đủ đầy, thuộc về, và hòa nhịp với cuộc sống. Hãy ăn mừng cho trọn, vì khi vòng tròn này khép lại, một chân trời rộng hơn sẽ mở ra.',
      rev: 'Chặng đường đã đi gần hết, nhưng còn một đoạn chưa xong, một việc chưa khép lại. Có thể bạn chùn lại ngay trước vạch đích, hoặc muốn đi tắt cho nhanh. Cảm giác thiếu thiếu ấy sẽ còn theo bạn cho đến khi phần dang dở được hoàn tất cho đàng hoàng.',
    },
    love: {
      up: 'Bên người ấy, bạn có cảm giác trọn vẹn như đã về đúng nhà. Mối quan hệ chạm một cột mốc đáng nhớ, hoặc bạn đủ đầy trong chính mình nên sẵn sàng yêu mà không còn thấy thiếu.',
      rev: 'Có chuyện cũ chưa khép lại đang ngăn bạn tiến tới, hoặc mối quan hệ dừng ở lưng chừng dù cả hai đều biết cần một bước nữa. Hãy nói ra điều còn bỏ ngỏ để cùng đi cho tới.',
    },
    career: {
      up: 'Một dự án lớn hoàn thành, một mục tiêu dài hạn đạt được, công sức được công nhận rộng rãi. Cơ hội mở ra ở tầm xa hơn, kể cả với nước ngoài; nền tảng tiền bạc cũng vững vàng.',
      rev: 'Việc sắp xong nhưng còn vài đầu mối lỏng lẻo, hoặc thành quả chưa như kỳ vọng vì làm vội ở khâu cuối. Kiên nhẫn làm cho xong hẳn, đừng nhảy sang việc mới khi việc cũ còn dở.',
    },
    advice: {
      up: 'Dừng lại ăn mừng chặng đường đã đi trước khi bạn nghĩ tới chặng tiếp theo.',
      rev: 'Bạn hãy quay lại hoàn tất điều còn dang dở, vì đích đến chỉ cách một đoạn ngắn nữa thôi.',
    },
  },
};

export default text;
