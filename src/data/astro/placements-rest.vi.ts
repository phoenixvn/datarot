/**
 * Luận giải "hành tinh trong cung" cho các điểm còn lại của bản đồ sao (vi) — chiêm tinh nhiệt đới phương Tây.
 * Mỗi mục 1–2 câu, nói với "bạn". Sao Thiên Vương, Hải Vương, Diêm Vương đi chậm nên cả một thế hệ dùng chung;
 * các mục ấy nhắc nhẹ điều đó rồi mới nói đến cách từng người mang dòng chảy chung.
 */
import type { PlacementTexts } from './types';

const placements: PlacementTexts = {
  // Tư duy, cách học và cách nói
  mercury: {
    aries:
      'Ý nghĩ của bạn bật ra nhanh như que diêm quẹt lửa: nói thẳng, quyết gọn, học bằng cách lao vào làm thử. Chỉ cần chậm một nhịp để nghe hết câu của người đối diện, sự sắc bén ấy sẽ thuyết phục hơn hẳn.',
    taurus:
      'Bạn nghĩ chậm mà chắc, cần sờ tận tay, làm đi làm lại rồi mới tin là mình hiểu; bù lại, điều gì đã vào đầu thì ở lại rất lâu. Giọng nói điềm đạm của bạn khiến người nghe yên tâm, nhất là khi bạn vẫn để ngỏ cửa cho một ý tưởng lạ.',
    gemini:
      'Đầu óc bạn như một trình duyệt mở hàng chục thẻ cùng lúc: tò mò, lanh lợi, bắt chuyện với ai cũng được và xâu chuỗi những điều thoạt nhìn chẳng liên quan. Thỉnh thoảng hãy đóng bớt vài thẻ để đi đến tận cùng một điều bạn thật sự thích.',
    cancer:
      'Bạn nhớ bằng cảm xúc: một câu nói, một mùi hương, nét mặt ai đó hôm ấy đều được cất kỹ trong lòng. Lời bạn nói ra thường dịu và biết che chở; khi tâm trạng dâng lên, hãy tự hỏi đâu là sự việc, đâu là cảm giác của riêng mình.',
    leo:
      'Kể chuyện là năng khiếu trời cho: bạn nói bằng cả trái tim, có hình ảnh, có lửa, và người nghe dễ bị cuốn theo. Tư duy của bạn thích bức tranh lớn hơn tiểu tiết, nên hãy tập đón nhận góp ý như một món quà chứ không phải lời chê.',
    virgo:
      'Con mắt của bạn bắt được lỗi sai mà người khác lướt qua, và bạn chỉ thấy yên khi mọi thứ được sắp xếp rành mạch, dùng được ngay. Trí óc phân tích ấy rất quý; đừng để nó quay sang soi chính bạn gắt đến mức không dám cất lời.',
    libra:
      'Trước khi kết luận, bạn luôn đặt hai phía lên bàn cân, và suy nghĩ rõ nhất khi được trò chuyện với ai đó. Cách nói khéo léo, dễ nghe giúp bạn hòa giải rất giỏi; phần cần tập là nói ra chính kiến của mình dù có người không vừa lòng.',
    scorpio:
      'Bề mặt chưa bao giờ đủ với bạn: bạn đọc khoảng lặng giữa các câu chữ, đào đến gốc rễ vấn đề và giữ bí mật rất kín. Lời bạn ít nhưng trúng; hãy cho người thân biết bạn đang nghĩ gì thay vì để họ phải đoán.',
    sagittarius:
      'Tâm trí bạn thích những câu hỏi lớn: vì sao, để làm gì, ngoài kia còn gì nữa. Bạn học nhanh nhất khi được đi, được thấy, và nói thật đến mức đôi khi hơi phũ; thêm chút kiên nhẫn với chi tiết sẽ giúp những ý tưởng đẹp của bạn đứng vững.',
    capricorn:
      'Suy nghĩ của bạn giống cách người ta xây nhà: có móng, có khung, từng bước một, và chỉ lên tiếng khi đã chắc. Sự chín chắn cùng chút hài hước tỉnh khô khiến lời bạn có trọng lượng; lâu lâu cứ cho phép mình mơ mộng vu vơ mà chẳng cần ra kết quả gì.',
    aquarius:
      'Nhìn sự việc từ trên cao, khách quan, bạn sẵn sàng hỏi ngược lại điều mà ai cũng cho là đương nhiên, nên ý tưởng thường đi trước thời điểm vài bước. Khi tranh luận, hãy nhớ trước mặt mình là một con người chứ không chỉ là một quan điểm.',
    pisces:
      'Trực giác đến trước lời giải thích: suy nghĩ của bạn hiện ra thành hình ảnh, giai điệu, ẩn dụ, và bạn thấm bầu không khí của một căn phòng rất nhanh. Viết ra giấy là chiếc neo giúp những ý thơ ấy thành điều người khác nắm được.',
  },

  // Cách yêu, điều trân quý và cái đẹp
  venus: {
    aries:
      'Khi đã thích, bạn chủ động bước tới, bày tỏ thẳng và yêu rất nồng nhiệt; sự can đảm và bất ngờ với bạn chính là cái đẹp. Tình yêu sẽ bền hơn khi bạn học cách thương cả những ngày bình lặng, lúc ngọn lửa đầu đã thành than ấm.',
    taurus:
      'Bạn yêu bằng năm giác quan: một bữa cơm ngon, cái ôm thật lâu, sự có mặt đều đặn mỗi ngày. Chung thủy và trân quý những gì bền, đẹp, thật, bạn chỉ cần nhớ nắm tay khác với nắm giữ: người mình thương cũng cần khoảng trời riêng.',
    gemini:
      'Trái tim bạn rung lên trước một cuộc trò chuyện hay: người hợp với bạn phải khiến bạn cười, khiến bạn tò mò và luôn có điều mới để kể. Sự nhẹ nhàng, tinh nghịch là nét duyên riêng; đôi lúc hãy để câu chuyện nán lại ở những điều thật lòng hơn.',
    cancer:
      'Yêu, với bạn, là chăm: nhớ người kia thích ăn gì, để đèn chờ khi họ về muộn, giữ gìn từng kỷ niệm nhỏ. Bạn cần cảm giác an toàn mới mở lòng; lúc tủi thân, nói ra điều mình cần sẽ ấm hơn nhiều so với lặng lẽ thu mình.',
    leo:
      'Hào phóng như nắng giữa trưa, bạn thích chiều chuộng, tạo bất ngờ và tự hào về người mình chọn. Được trân trọng khiến bạn rạng rỡ hẳn lên; tình cảm sâu nhất đến khi bạn vui thật lòng lúc người kia cũng được tỏa sáng.',
    virgo:
      'Tình cảm của bạn nằm trong việc nhỏ: sửa giúp cái khóa kéo, nhắc uống nước, nhớ lịch hẹn của người kia. Bạn kín đáo, tận tụy và quý sự chân thành hơn lời hoa mỹ; hãy tin rằng bạn đáng được thương ngay cả khi chưa làm gì cho ai.',
    libra:
      'Có đôi có cặp là lúc bạn đẹp nhất: tinh tế, biết lắng nghe, và có gu thẩm mỹ khiến không gian quanh mình luôn dễ chịu. Sự hài hòa là điều bạn quý nhất, nhưng một lần bất đồng nói ra tử tế còn gắn kết hai người hơn mười lần im lặng nhường nhịn.',
    scorpio:
      'Hoặc trọn vẹn, hoặc thôi: bạn không biết yêu nửa vời. Chung thủy mãnh liệt, bạn cần sự thật và sự riêng tư tuyệt đối; thay vì thử lòng người kia, hãy để họ thấy phần mềm yếu của mình, vì sự gần gũi bạn khao khát bắt đầu từ đó.',
    sagittarius:
      'Người bạn thương trước hết phải là bạn đồng hành: cùng đi xa, cùng cười to, cùng bàn chuyện trên trời dưới biển. Bạn yêu thẳng thắn và cần nhiều không gian; rồi bạn sẽ nhận ra ở lại và lớn lên cùng một người cũng là một chuyến phiêu lưu.',
    capricorn:
      'Chậm trao lòng, nhưng một khi đã chọn thì bạn nghiêm túc và bền bỉ, thương bằng trách nhiệm và những việc làm cụ thể. Sự đáng tin là món quà lớn của bạn; đừng ngại nói thêm vài lời âu yếm, vì người kia cần được nghe chứ không chỉ được lo.',
    aquarius:
      'Làm bạn trước rồi mới yêu là cách của bạn: hai người bình đẳng, tôn trọng sự khác biệt, không ai phải gọt mình cho vừa khuôn. Bạn hợp với những mối quan hệ không theo lối mòn; cứ để cảm xúc được ấm lên, gần gũi không lấy mất tự do của bạn.',
    pisces:
      'Dịu dàng và bao dung như nước, bạn sẵn lòng tan vào người mình thương; âm nhạc, thơ ca, những khoảnh khắc mơ màng nuôi trái tim bạn. Lòng trắc ẩn ấy đẹp nhất khi có một ranh giới rõ ràng, để bạn thương người thật chứ không phải hình bóng mình tô vẽ.',
  },

  // Động lực, ham muốn, cách tranh đấu và theo đuổi
  mars: {
    aries:
      'Năng lượng của bạn bùng lên tức thì: thấy mục tiêu là lao tới, thích dẫn đầu và càng bị thách thức càng hăng. Cơn nóng đến nhanh rồi tan nhanh, không để bụng; điều đáng luyện là giữ được lửa đến tận vạch đích chứ không chỉ ở phát súng xuất phát.',
    taurus:
      'Bạn khởi động chậm, nhưng đã bắt tay vào thì bền bỉ như trâu kéo cày, khó ai lay chuyển. Bạn theo đuổi sự vững vàng, đủ đầy và hiếm khi nổi nóng; lúc sức ì níu chân, một bước nhỏ ngay hôm nay tốt hơn chờ thời điểm hoàn hảo.',
    gemini:
      'Động lực của bạn chạy bằng sự tò mò: làm vài việc một lúc, đổi hướng nhanh, và khi cần tranh đấu thì vũ khí chính là lời nói sắc sảo. Sức bạn dễ bị chia nhỏ; mỗi lần chỉ chọn một mặt trận để dồn sức, bạn sẽ ngạc nhiên vì mình đi được xa đến thế.',
    cancer:
      'Khi có ai đó cần được bảo vệ, bạn mạnh mẽ và kiên trì đến không ngờ, nhất là vì gia đình, người thân. Cơn giận hay đi đường vòng, thành im lặng hoặc dỗi hờn; nói thẳng điều làm mình tổn thương sẽ giúp sức mạnh ấy khỏi quay vào trong.',
    leo:
      'Làm gì bạn cũng muốn làm cho ra tấm ra món, có khí thế, có dấu ấn riêng, và truyền được lửa cho cả đội. Lòng tự trọng là động cơ mạnh; lúc bị chạm tự ái, hãy để thành quả lên tiếng thay cho cơn giận, bạn sẽ được nể trọng hơn.',
    virgo:
      'Sức mạnh của bạn nằm ở sự chính xác: làm đâu gọn đấy, cải tiến từng chút và ít khi bỏ sót việc gì. Bực bội thường hiện ra thành lời bắt bẻ, với người khác lẫn chính mình; cho phép một việc được xong thay vì hoàn hảo cũng là một cách chiến thắng.',
    libra:
      'Khéo léo là cách bạn tiến lên: tìm đồng minh, cân nhắc thiệt hơn, và nổi giận nhất trước điều bất công. Vì ngại va chạm, đôi khi bạn chần chừ quá lâu; dám chọn và dám nói “tôi muốn” là bước giúp ý chí của bạn thật sự có lực.',
    scorpio:
      'Ý chí của bạn lặng mà sâu: đã muốn điều gì thì dồn toàn bộ tâm sức, kiên nhẫn chờ thời và không bỏ cuộc giữa chừng. Bạn nhớ lâu cả ơn lẫn oán; đem sức tập trung ấy vào việc tự làm mới mình sẽ đáng giá hơn giữ một mối hận.',
    sagittarius:
      'Phải có một chân trời để hướng tới thì bạn mới bật dậy đầy hào hứng: một niềm tin, một lý tưởng hay chuyến đi sắp đến. Bạn tranh đấu cho điều mình cho là đúng, thẳng và nhiệt; mũi tên chỉ trúng đích khi bạn ngắm một mục tiêu đủ lâu trước khi buông dây.',
    capricorn:
      'Như người leo núi đường dài, bạn tính toán sức lực, đi từng chặng và không để cảm xúc nhất thời làm chệch hướng. Kỷ luật là thế mạnh hiếm có của bạn; nhớ dừng lại ngắm cảnh, vì nghỉ ngơi cũng là một phần của hành trình lên đỉnh.',
    aquarius:
      'Điều khiến bạn hành động là một lý tưởng lớn hơn bản thân: bạn dám đi ngược số đông, thử cách chưa ai làm và chiến đấu vì tập thể. Tinh thần nổi loạn ấy mạnh nhất khi dùng để dựng nên cái mới, chứ không chỉ để phản đối cái cũ.',
    pisces:
      'Có ngày tràn đầy cảm hứng, có ngày chỉ muốn lặng yên: sức lực của bạn lên xuống như thủy triều. Bạn hành động vì lòng thương, vì cái đẹp, và tránh đối đầu trực diện; nương theo nhịp riêng ấy cùng một mục tiêu rõ ràng, bạn sẽ đi rất xa mà không kiệt sức.',
  },

  // Nơi sự phát triển, may mắn và niềm tin đến dễ dàng
  jupiter: {
    aries:
      'May mắn thường tìm đến khi bạn dám đi trước: mở đầu một dự án, nhận phần việc khó, tin vào bản năng của mình. Niềm tin nơi chính bạn là nguồn vốn lớn; mỗi lần can đảm bắt đầu, cuộc đời lại mở thêm cho bạn một cánh cửa.',
    taurus:
      'Sự đủ đầy đến với bạn chậm rãi mà chắc chắn: qua đôi tay chăm chỉ, sự kiên nhẫn vun trồng và khả năng tận hưởng những niềm vui giản dị. Bạn có duyên với những gì bền vững; càng biết ơn điều đang có, bạn càng thấy mình giàu.',
    gemini:
      'Cơ hội của bạn nằm trong những cuộc gặp gỡ và trang sách: một câu hỏi đúng lúc, một người quen mới, một kỹ năng vừa học đều có thể mở lối. Bạn lớn lên nhờ ham hiểu biết; gom những mẩu kiến thức rời rạc thành một cái nhìn riêng, bạn sẽ thấy mình vững hơn.',
    cancer:
      'Lòng tốt là nơi vận may của bạn nảy mầm: bạn rộng mở hơn khi chăm sóc ai đó, khi có một mái nhà ấm để trở về và những người coi nhau như ruột thịt. Sự bao bọc bạn trao đi thường quay lại gấp bội, đúng lúc bạn cần chỗ dựa nhất.',
    leo:
      'Bạn nở rộ khi được là chính mình một cách rực rỡ: sáng tạo, đứng ra dẫn dắt, hào phóng với lời khen và niềm vui. Trái tim rộng rãi ấy kéo người tốt, việc tốt về phía bạn; cứ chơi hết mình, và nhớ để sân khấu có chỗ cho người khác.',
    virgo:
      'Điều tốt lành đến với bạn qua những việc nhỏ làm tử tế: rèn một tay nghề, giúp người khác một cách thiết thực, chăm chút nếp sống hằng ngày. Bạn tìm thấy ý nghĩa trong sự hữu ích; chỉ cần đừng mải soi từng chi tiết mà quên ngẩng lên nhìn cả con đường mình đã đi.',
    libra:
      'Quý nhân của bạn thường xuất hiện dưới dạng một người đồng hành: bạn đời, cộng sự, người bạn tâm giao. Bạn mở rộng mình qua sự hợp tác, lòng công bằng và con mắt yêu cái đẹp; cho và nhận cân bằng thì các mối quan hệ sẽ nâng bạn lên rất cao.',
    scorpio:
      'Sau mỗi lần đi qua vùng tối, bạn lại lớn thêm: mất mát, khủng hoảng hay một sự thật khó nghe đều để lại cho bạn sức mạnh mới. Niềm tin của bạn không ngây thơ mà được tôi luyện; khả năng nhìn sâu và hồi sinh chính là phúc phần riêng.',
    sagittarius:
      'Lạc quan gần như là bẩm sinh: bạn tin ngày mai rộng hơn hôm nay, và niềm tin ấy thường đúng. Những chuyến đi xa, việc học cao, một triết lý sống để theo đuổi đều làm bạn phát triển; hãy chia sẻ điều mình hiểu như một người bạn đường, không phải người giảng đạo.',
    capricorn:
      'Phần thưởng của bạn hiếm khi rơi từ trên trời xuống, mà được trả dần theo năm tháng cho sự nghiêm túc và trách nhiệm. Những mục tiêu dài hơi hợp với bạn, và càng lớn tuổi bạn càng vững; đôi khi hãy tin rằng không phải điều tốt nào cũng phải đổi bằng vất vả.',
    aquarius:
      'Bạn bè và cộng đồng là mảnh đất lành của bạn: cơ hội thường đến qua một nhóm chung chí hướng hoặc một ý tưởng đi trước thời đại. Bạn tin vào tiến bộ và sự bình đẳng; càng dám khác biệt và nghĩ cho số đông, con đường của bạn càng rộng.',
    pisces:
      'Dường như có một bàn tay vô hình vẫn đỡ bạn vào những lúc chông chênh nhất. Bạn phát triển qua lòng trắc ẩn, đời sống tâm linh và trí tưởng tượng; trực giác là la bàn tốt, chỉ cần thêm chút tỉnh táo để lòng tin không bị đặt nhầm chỗ.',
  },

  // Bài học, nỗi sợ và kỷ luật chín dần thành bản lĩnh
  saturn: {
    aries:
      'Nỗi e ngại của bạn nằm ở khoảnh khắc phải tự mình bước lên trước: sợ sai, sợ bị cho là ích kỷ. Bài học là rèn sự chủ động có kỷ luật; theo năm tháng, bạn trở thành người dám quyết, tự đứng vững và biết khi nào nên xông tới, khi nào nên chờ.',
    taurus:
      'Cảm giác thiếu thốn, sợ không đủ, có thể theo bạn từ sớm và khiến bạn bám chặt vào những gì chắc chắn. Điều bạn học dần là giá trị của mình không đo bằng thứ mình sở hữu; từ đó, bạn xây được một nền tảng vững vàng mà vẫn thong thả tận hưởng.',
    gemini:
      'Có lúc bạn ngại lên tiếng vì sợ mình nói chưa đủ hay, hiểu chưa đủ sâu. Chính sự cẩn trọng ấy, khi được rèn giũa, biến bạn thành người suy nghĩ chặt chẽ và diễn đạt rõ ràng; càng học có hệ thống, bạn càng tin vào tiếng nói của mình.',
    cancer:
      'Chuyện gia đình hoặc nhu cầu được chở che có thể là nơi bạn sớm phải gồng mình mạnh mẽ, nên bạn ngại để ai thấy mình cần họ. Hành trình của bạn là học cách tự vỗ về, dựng một mái ấm bên trong; rồi bạn sẽ là chỗ dựa vững chãi cho cả nhà.',
    leo:
      'Khao khát được công nhận nhưng lại dè dặt dưới ánh đèn, bạn hay cư xử như thể niềm vui và sự nổi bật là điều phải xin phép. Việc cần tập là sáng tạo và thể hiện mình mà không chờ tiếng vỗ tay; sự tự tin đến muộn nhưng rất thật, và bạn dẫn dắt bằng tấm lòng.',
    virgo:
      'Tiêu chuẩn bạn đặt cho mình rất cao, và một sai sót nhỏ cũng đủ làm bạn bứt rứt cả ngày. Khi học được cách làm việc kỹ mà không tự hành hạ, bạn trở thành người thợ lành nghề thực thụ: tỉ mỉ, đáng tin và bình thản.',
    libra:
      'Các mối quan hệ là lớp học nghiêm túc nhất của bạn: bạn cân nhắc lâu trước khi gắn bó và sợ làm mất lòng hay bị bỏ lại. Qua thời gian, bạn học được sự công bằng thật sự, gồm cả công bằng với chính mình, và trở thành người bạn đời, cộng sự đáng tin hiếm có.',
    scorpio:
      'Niềm tin không đến dễ với bạn: bạn giữ kín điều sâu nhất và muốn nắm chắc mọi thứ để khỏi bị tổn thương. Lúc dám buông sự kiểm soát và nhìn thẳng vào nỗi sợ mất mát, bạn có được một nội lực bền bỉ, đủ để cùng người khác đi qua những đoạn khó nhất.',
    sagittarius:
      'Một niềm tin chỉ vì người khác bảo thế thì bạn không nhận; bạn phải tự kiểm chứng, và có lúc hoài nghi cả ý nghĩa con đường mình đi. Cuộc tìm tòi nghiêm cẩn này cho bạn một triết lý sống của riêng mình, đủ chắc để truyền lại cho lớp sau.',
    capricorn:
      'Từ nhỏ bạn đã quen gánh trách nhiệm và tự hỏi mình đã đủ giỏi chưa; áp lực phải thành công có khi nặng hơn mức cần thiết. Sự bền chí là tài sản thật của bạn: rồi bạn sẽ có được uy tín do chính mình gây dựng, và học được cách nhẹ tay hơn với bản thân.',
    aquarius:
      'Giữa đám đông, bạn có thể từng thấy mình lạc lõng: vừa muốn thuộc về, vừa sợ phải giống mọi người. Điều cần rèn là giữ nguyên tắc riêng mà vẫn góp sức cho tập thể; dần dần, bạn thành người dựng nên những cấu trúc mới cho cộng đồng mình tin tưởng.',
    pisces:
      'Những nỗi lo mơ hồ, khó gọi tên, hay cảm giác phải gánh nỗi buồn của người khác có thể khiến bạn mệt mà không rõ vì sao. Đặt được ranh giới dịu dàng và cho giấc mơ một hình hài cụ thể rồi, lòng trắc ẩn của bạn sẽ vững chãi, biết giúp mà không chìm theo.',
  },

  // Hành tinh thế hệ: sự thức tỉnh
  uranus: {
    aries:
      'Những người sinh cùng quãng năm với bạn đều mang chung một ngọn lửa muốn mở đường mới. Ở riêng bạn, nó hiện ra thành những quyết định táo bạo đến bất ngờ: bạn thức tỉnh mỗi lần dám làm theo cách của mình, không chờ ai cho phép.',
    taurus:
      'Thế hệ của bạn có chung một nhiệm vụ: nghĩ lại về giá trị, về của cải và cách con người sống cùng đất. Phần của bạn là dám thay đổi một thói quen an toàn đã cũ; cứ nới lỏng được một điều tưởng không thể thiếu, bạn lại thấy mình tự do thêm.',
    gemini:
      'Lứa của bạn làm mới cách con người nói chuyện, học hỏi và truyền tin cho nhau. Trong bạn, dòng chảy ấy là một trí óc không chịu ngồi yên, hay lóe lên những ý nghĩ lạ; bạn bừng tỉnh khi cho phép mình nghĩ khác và nói điều chưa ai nói.',
    cancer:
      'Cùng với bạn bè đồng trang lứa, bạn thuộc về một lớp người định nghĩa lại hai chữ gia đình. Bạn mang điều đó bằng cách tự chọn nơi mình gọi là nhà và nhẹ nhàng gỡ những nếp cũ không còn hợp; sự giải phóng của bạn bắt đầu ngay từ căn bếp, mái hiên.',
    leo:
      'Bạn chào đời giữa một làn sóng đòi được thể hiện cá tính, yêu và sáng tạo theo cách riêng, cùng bao người đồng tuổi. Ngọn sóng ấy ở trong bạn thành niềm thôi thúc làm điều gì đó thật “mình”; khi dám nổi bật mà không xin lỗi, bạn đánh thức cả những người xung quanh.',
    virgo:
      'Đây là dấu ấn chung của cả một lớp người đã thay đổi cách làm việc, chăm sóc cơ thể và đưa kỹ thuật vào đời thường. Với bạn, sự đổi mới nằm trong chi tiết: bạn thấy mình sống động khi tìm ra một cách làm gọn hơn, lành hơn cho việc hằng ngày.',
    libra:
      'Bạn lớn lên cùng những người đã viết lại luật chơi của hôn nhân, sự bình đẳng và lẽ công bằng. Điều ấy sống trong bạn qua nhu cầu vừa gắn bó vừa tự do: những mối quan hệ không theo khuôn mẫu chính là nơi bạn hiểu ra mình là ai.',
    scorpio:
      'Chung với cả lớp người sinh quanh thời bạn là sự gan dạ chạm vào những điều cấm kỵ: quyền lực, cái chết, bản năng. Bạn mang nó như một khả năng lột xác bất ngờ; dám nói thật về điều ai cũng né, bạn giải phóng chính mình trước tiên.',
    sagittarius:
      'Đường biên mở tung dưới tay những người cùng thời với bạn: đi xa hơn, học rộng hơn, dám chất vấn các niềm tin có sẵn. Trong đời riêng, bạn như được đánh thức mỗi khi gặp một nền văn hóa, một cách nghĩ hoàn toàn khác; tự do tư tưởng là không khí bạn cần để thở.',
    capricorn:
      'Bạn cùng lứa với những người lặng lẽ tháo dỡ rồi dựng lại các thể chế, từ công sở đến quan niệm về thành đạt. Phần bạn đóng góp là tự vẽ lại con đường sự nghiệp theo nhịp của mình; bạn đổi mới bằng cách xây, kiên nhẫn và có trách nhiệm.',
    aquarius:
      'Lớp người của bạn coi sự khác biệt là điều bình thường và tin rằng cộng đồng là thứ có thể tự tay tạo nên, bất kể khoảng cách. Bạn mang tinh thần ấy trong cái nhìn hướng về tương lai; nét lập dị của bạn chính là món quà cho tập thể.',
    pisces:
      'Nhạy với nỗi đau chung, những ai chào đời gần thời điểm với bạn tìm tự do trong nghệ thuật, tâm linh và trí tưởng tượng. Sự thức tỉnh của bạn đến êm như một giấc mơ sáng rõ: một linh cảm bất chợt, một bản nhạc, rồi bạn nhìn đời bằng con mắt khác.',
  },

  // Hành tinh thế hệ: giấc mơ
  neptune: {
    aries:
      'Một người dũng cảm có thể đổi hướng cả dòng chảy: đó là điều thế hệ bạn tin, khi cùng mơ về những khởi đầu mới tinh. Giấc mơ ấy ở trong bạn như một lời gọi lên đường; hãy để nó thành hành động có tâm, thay vì cuộc chiến cho một ảo ảnh.',
    taurus:
      'Giấc mộng của lứa bạn là một đời sống hài hòa với đất đai, nơi vật chất cũng có linh hồn. Bạn chạm vào điều thiêng liêng qua những thứ rất thật: khu vườn, đôi bàn tay làm ra cái đẹp, sự bình yên của một bữa ăn chậm rãi.',
    gemini:
      'Ngôn từ, câu chuyện và sức lan truyền của ý tưởng làm mê đắm những người sinh cùng thời bạn. Bạn mang giấc mơ đó trong một trí tưởng tượng biết kể, biết viết; chỉ cần giữ thói quen phân biệt điều mình mong là thật với điều thật sự đang diễn ra.',
    cancer:
      'Một mái nhà lý tưởng, một quê hương để thương nhớ: người cùng tuổi bạn ai cũng mang hình ảnh ấy trong tim. Ở bạn, nó thành nỗi hoài niệm dịu dàng và trực giác mạnh về cội nguồn; bạn chữa lành bằng cách tạo ra cảm giác “được về nhà” cho người khác.',
    leo:
      'Bạn chia sẻ với cả một lứa người niềm say mê ánh hào quang: những chuyện tình lớn, sân khấu, thần tượng. Nguồn mộng mơ này cho bạn trí tưởng tượng sáng tạo dồi dào; hãy dùng nó để làm nghệ thuật và yêu hết lòng, mà vẫn nhớ mình là ai khi màn nhung khép lại.',
    virgo:
      'Lý tưởng của thế hệ bạn là phụng sự: chữa lành, làm việc tận tâm, hy sinh vì điều có ích. Bạn sống giấc mơ ấy qua những việc giúp đỡ cụ thể, coi việc thường ngày như một nghi thức; lòng nhân của bạn trọn vẹn hơn khi biết tha thứ cho sự chưa hoàn hảo.',
    libra:
      'Hòa bình và tình yêu là ước vọng mà cả lớp người quanh năm sinh của bạn cùng ôm ấp. Riêng bạn mang nó thành khát khao một mối quan hệ đẹp như thơ và một cảm quan nghệ thuật tinh tế; tình thương bền khi bạn nhìn người kia đúng như họ là.',
    scorpio:
      'Bí ẩn có sức hút lạ với những người đồng niên của bạn: chiều sâu tâm lý, sự sống và cái chết, những gì nằm dưới bề mặt. Bạn giữ dòng chảy ấy như một trực giác xuyên thấu; đi vào bóng tối để hiểu và chữa lành, chứ không phải để trốn, là cách bạn dùng nó đẹp nhất.',
    sagittarius:
      'Điều mà bạn bè cùng thời với bạn hằng mơ là một thế giới không biên giới, nơi mọi tôn giáo và nền văn hóa học lẫn nhau. Trong bạn có một người tìm đạo lãng mạn, luôn nghe tiếng gọi của miền xa; niềm tin của bạn sáng nhất khi nó rộng mở chứ không thành giáo điều.',
    capricorn:
      'Hoài nghi các thể chế cũ mà vẫn mơ dựng nên một trật tự tử tế hơn, bạn và người cùng lứa mang một kiểu lý tưởng rất tỉnh táo. Giấc mơ ấy đi vào đời bạn theo lối thực tế: muốn công việc có ý nghĩa, muốn lý tưởng có hình hài; sự kiên trì chính là đời sống tâm linh của bạn.',
    aquarius:
      'Bạn và những người cùng thời mơ về một nhân loại kết nối, nơi ai cũng có tiếng nói và công nghệ phục vụ điều thiện. Lý tưởng đó ở trong bạn như một sự đồng cảm với cả những người chưa từng gặp; hãy nuôi nó bằng tình bạn ngoài đời thật, có hơi ấm.',
    pisces:
      'Sự nhạy cảm sâu thẳm là nét chung của lớp người sinh cùng quãng với bạn: dễ rung động, giàu lòng thương và gần gũi với thế giới vô hình. Bạn cảm được nỗi niềm của người khác như của chính mình; nghệ thuật, sự tĩnh lặng và ranh giới lành mạnh giữ cho tấm lòng ấy luôn trong.',
  },

  // Hành tinh thế hệ: sự chuyển hóa
  pluto: {
    aries:
      'Cả một thời của bạn được gọi tên bởi những cuộc khai phá dữ dội, nơi cái tôi cũ phải mất đi để cái mới ra đời. Sức chuyển hóa ấy trong bạn là một ý chí sống mãnh liệt; mỗi lần bắt đầu lại từ con số không, bạn mạnh hơn trước.',
    taurus:
      'Thời đại sinh ra bạn làm đảo lộn quan niệm về đất đai, tài sản và điều gì mới thật đáng giá. Bạn mang dấu ấn đó trong sức bền ghê gớm và một sự gắn bó sâu với những gì mình có; biết buông đúng lúc là cách bạn tái sinh.',
    gemini:
      'Tri thức và cách truyền tin thay đổi tận gốc trước mắt những người cùng thời với bạn. Ở bạn, làn sóng ấy là một bộ óc không ngừng đào xới và lời nói có sức xoay chuyển; bạn lột xác khi can đảm bỏ một cách nghĩ cũ để học lại từ đầu.',
    cancer:
      'Những biến động lớn chạm đến tận mái nhà, quê hương và cảm giác an toàn là trải nghiệm chung của lớp người sinh cùng bạn. Bạn thừa hưởng từ đó một sức chịu đựng tình cảm phi thường và bản năng che chở mạnh mẽ; chữa lành những vết thương của dòng họ là phần việc thầm lặng của bạn.',
    leo:
      'Ý chí cá nhân rất lớn và niềm tin rằng ai cũng có quyền tự làm nên đời mình là điều thế hệ bạn mang sẵn trong máu. Trong bạn, năng lượng đó là sức sáng tạo có tầm ảnh hưởng; nó đẹp nhất khi quyền lực được dùng để nâng người khác lên chứ không để ngự trị.',
    virgo:
      'Cùng trang lứa với bạn là những người thay đổi tận nền cách lao động, y tế và mối quan tâm đến môi trường. Bạn sống dòng chảy đó bằng khát khao làm cho mọi thứ tốt lên, từng chút một; sự chuyển hóa của bạn diễn ra âm thầm trong kỷ luật hằng ngày.',
    libra:
      'Bạn thuộc lớp người lớn lên khi hôn nhân, luật lệ và các thỏa ước xã hội bị đem ra xét lại. Vì thế các mối quan hệ thân thiết thường là lò luyện của bạn: qua yêu thương và va chạm, bạn học được thế nào là cân bằng quyền lực giữa hai con người.',
    scorpio:
      'Sinh giữa một thời kỳ mà những điều thầm kín nhất bị đưa ra ánh sáng, bạn cùng thế hệ mình không sợ nhìn vào bóng tối. Bạn mang sức tái sinh hiếm có: cứ qua một lần đổ vỡ, bạn lại đứng dậy khác đi, sâu sắc và thật hơn, nhờ dám trung thực với phần khuất của mình.',
    sagittarius:
      'Niềm tin, nền giáo dục và ranh giới giữa các nền văn hóa đều bị xáo trộn dữ dội trong những năm lứa bạn lớn lên. Bạn mang trong mình khát khao tìm sự thật đến cùng; khi một niềm tin cũ sụp đổ, đó là lúc bạn dựng lại ý nghĩa đời mình trên nền chắc hơn.',
    capricorn:
      'Các thiết chế lớn, từ kinh tế đến bộ máy quyền lực, lung lay và được dựng lại trong quãng thời gian bạn cùng bạn bè đồng lứa ra đời. Bạn mang dáng dấp một tâm hồn già dặn, nghiêm túc với trách nhiệm; sức mạnh của bạn là xây lại từ nền móng, bằng sự liêm chính.',
    aquarius:
      'Thời của bạn là thời xã hội, khoa học và ý niệm về quyền con người được định hình lại hoàn toàn. Phần bạn gánh trong cuộc đổi thay ấy là sức mạnh của ý tưởng và của tập thể; bạn biến đổi thế giới quanh mình khi giữ được tính người giữa những tiến bộ.',
    pisces:
      'Nhiều người cùng quãng đời với bạn cảm thấy một thế giới cũ đang tan đi, và tìm lối mới trong nghệ thuật, đức tin, lòng trắc ẩn. Sự chuyển hóa ở bạn diễn ra qua buông bỏ: khi thôi chống lại dòng nước, bạn tìm thấy sức mạnh chữa lành cho mình và cho người.',
  },

  // Hướng lớn lên của linh hồn (và vùng quen thuộc của cung đối diện đang được bỏ lại)
  northNode: {
    aries:
      'Dám đứng một mình, dám muốn và dám đi trước là hướng lớn lên của bạn trong kiếp này. Thói quen nhường nhịn, giữ hòa khí và nhìn sang người khác để quyết định đã cũ rồi; mỗi lần chọn theo lòng mình, bạn đang đi đúng đường.',
    taurus:
      'Sóng gió, những mối ràng buộc căng thẳng và thói quen sống trong khủng hoảng là vùng nước bạn đã bơi quá lâu. Linh hồn bạn giờ hướng về sự bình yên: tự đứng trên đôi chân mình, tin vào giá trị riêng và cho phép cuộc sống được giản dị, êm ả.',
    gemini:
      'Bạn dễ tin rằng mình đã nắm được chân lý và thích tự do rong ruổi một mình với những ý niệm lớn. Con đường mới mời bạn tò mò trở lại: đặt câu hỏi, lắng nghe người ngay bên cạnh, và tìm thấy sự thông thái trong những cuộc trò chuyện thường ngày.',
    cancer:
      'Gồng gánh, kiểm soát và đo mình bằng thành tích là chiếc áo giáp bạn mặc đã thành quen. Điều tâm hồn bạn cần học lúc này là sự mềm mại: chăm chút một mái ấm, gọi đúng tên cảm xúc của mình và để người khác được lo cho bạn.',
    leo:
      'Cuộc đời cứ gọi bạn bước ra giữa sân: sáng tạo, yêu bằng cả trái tim và dám nhận mình có điều đặc biệt để trao. Chỗ quen thuộc cần rời là góc khuất trong tập thể, nơi bạn quan sát từ xa và giữ cảm xúc ở khoảng cách an toàn.',
    virgo:
      'Trôi theo dòng, mơ mộng và hòa tan vào cảm xúc của người khác từng là nơi trú ẩn quen thuộc. Bước tiến của bạn nằm ở những điều cụ thể: một nếp sinh hoạt ngăn nắp, một việc làm có ích mỗi ngày, và khả năng phân định điều gì thật sự thuộc về mình.',
    libra:
      'Tự làm, tự quyết, đi nhanh một mình là phản xạ đã ăn sâu, và bạn giỏi việc đó thật. Nhưng chặng đường này dạy bạn nghệ thuật của chữ “chúng ta”: lắng nghe, hợp tác, cân nhắc nhu cầu của người kia, để thấy đi cùng nhau không hề làm bạn nhỏ lại.',
    scorpio:
      'Sự yên ổn, những gì quen tay và cảm giác “thế này là đủ rồi” giữ bạn lại trong vùng dễ chịu. Tâm hồn bạn muốn đi sâu hơn thế: dám thay đổi, dám tin và chia sẻ với một người khác đến tận đáy lòng, kể cả khi phải buông vài thứ mình đang giữ chặt.',
    sagittarius:
      'Nhìn xa hơn là lời mời dành cho bạn: tin vào trực giác, tìm cho mình một lẽ sống, và lên đường cho một chuyến đi lớn của thân hay của trí. Điều níu chân bạn là thói thu thập mãi thông tin, hỏi ý kiến mọi người và cân nhắc không dứt giữa các lựa chọn.',
    capricorn:
      'Vòng tay gia đình, nỗi nhớ chuyện cũ và mong muốn được ai đó che chở là chiếc kén ấm bạn ngại rời. Phía trước là việc tự cầm lái: đặt mục tiêu của riêng mình, nhận lấy trách nhiệm và bước ra đời như một người trưởng thành mà người khác có thể tin cậy.',
    aquarius:
      'Được chú ý, được khen và làm trung tâm của câu chuyện là điều bạn đã quá rành. Bài học mới là đem ánh sáng của mình góp vào một điều lớn hơn: làm việc vì cộng đồng, coi mọi người ngang hàng và tìm niềm vui trong thành công chung.',
    pisces:
      'Phân tích, sửa lỗi và lo xa từng li từng tí giúp bạn thấy an tâm, nhưng cũng khiến bạn khó thả lỏng. Đời này bạn tập tin vào dòng chảy: bớt phán xét, thêm bao dung, nghe theo trực giác và chấp nhận rằng có những điều đẹp vì không hoàn hảo.',
  },

  // Thiên hướng nghề nghiệp, hình ảnh trước công chúng, điều bạn đến để xây
  mc: {
    aries:
      'Trước mắt mọi người, bạn là người dám mở lối: quyết đoán, nhanh nhẹn, hợp với vai trò khởi xướng hơn là theo sau. Sự nghiệp của bạn cần thử thách và quyền tự quyết; điều bạn đến để xây là một con đường chưa ai đi, để người khác có thêm can đảm.',
    taurus:
      'Người ngoài nhìn vào thấy ở bạn sự điềm tĩnh và đáng tin, kiểu người làm việc gì cũng chắc tay. Bạn hợp với những nghề tạo ra giá trị sờ được, thấy được: cái đẹp, sự tiện nghi, sản phẩm bền; công trình đời bạn lớn lên chậm nhưng đứng được rất lâu.',
    gemini:
      'Thiên hướng nghề nghiệp của bạn gắn với chữ nghĩa và kết nối: viết, dạy, truyền thông, buôn bán, hoặc vài công việc song song cùng lúc. Mọi người nhớ đến bạn như người lanh lợi, nói đâu hiểu đấy; bạn có mặt để làm chiếc cầu đưa ý tưởng từ nơi này sang nơi khác.',
    cancer:
      'Trong công việc, bạn giống một người chăm sóc: đồng nghiệp tìm đến bạn khi cần được lắng nghe, khách hàng thấy mình được quan tâm. Những lĩnh vực nuôi dưỡng, giáo dục, ẩm thực, nhà cửa rất hợp với bạn; điều bạn gây dựng là một nơi khiến người ta thấy mình thuộc về.',
    leo:
      'Sân khấu, theo nghĩa nào đó, là nơi làm việc tự nhiên của bạn: dù ở lĩnh vực gì, bạn cũng nổi bật, có sức hút và được trông đợi đứng ra dẫn dắt. Bạn cần một sự nghiệp cho phép sáng tạo và để lại dấu ấn cá nhân, truyền cảm hứng cho những người đang dõi theo.',
    virgo:
      'Danh tiếng của bạn được xây bằng chất lượng công việc chứ không bằng lời quảng bá: tỉ mỉ, có phương pháp, luôn làm tốt hơn mức được giao. Những nghề cần phân tích, chăm sóc, biên tập hay tổ chức đều hợp; bạn ở đây để tạo ra thứ thật sự chạy tốt và giúp được người.',
    libra:
      'Bạn bước vào đời sống công chúng với phong thái nhã nhặn, công bằng và có gu, nên rất dễ được lòng người. Thiết kế, nghệ thuật, tư vấn, đàm phán hay bất cứ nghề nào cần đưa các bên lại gần nhau đều là đất của bạn; di sản của bạn là sự hài hòa mà bạn tạo ra.',
    scorpio:
      'Ấn tượng bạn để lại là sự sâu sắc và kín đáo, một người có nội lực mà người khác không dễ đọc hết. Những công việc đi vào phần chìm rất vừa với bạn: nghiên cứu, tâm lý, điều tra, xử lý khủng hoảng; sứ mệnh nghề nghiệp của bạn là giúp một điều gì đó được tái sinh.',
    sagittarius:
      'Con đường sự nghiệp của bạn cần rộng như một chuyến viễn du: giảng dạy, xuất bản, du lịch, công việc quốc tế, hay bất cứ nơi nào bạn được học mãi. Người ta thấy ở bạn một người dẫn đường lạc quan, thẳng thắn; bạn đến để mở rộng chân trời cho những ai gặp mình.',
    capricorn:
      'Tham vọng của bạn nghiêm túc và dài hơi: bạn sẵn lòng đi từ bậc thấp nhất và mỗi năm lại cao thêm một nấc. Hình ảnh trước công chúng là người chững chạc, có năng lực và giữ lời; việc của đời bạn là dựng một cơ đồ vững chãi mà người đi sau còn dùng được.',
    aquarius:
      'Một lộ trình nghề nghiệp đúng khuôn không dành cho bạn: công việc tự do, công nghệ, khoa học, hoạt động xã hội hay một ngành còn chưa có tên đều có thể là chỗ của bạn. Thiên hạ biết đến bạn như người độc lập, đi trước; công trình của bạn phục vụ tương lai chung.',
    pisces:
      'Nghề của bạn giống một tiếng gọi hơn là một kế hoạch: nghệ thuật, âm nhạc, chữa lành, công việc thiện nguyện hay bất cứ điều gì chạm đến tâm hồn. Trong mắt người khác bạn dịu dàng và có phần khó nắm bắt; món quà bạn trao cho đời là niềm an ủi và cảm hứng.',
  },
};

export default placements;
