/** Chân dung 12 cung hoàng đạo (chiêm tinh nhiệt đới phương Tây) — bản tiếng Việt. */
import type { SignId } from '@/core/types';
import type { SignProfile } from './types';

const profiles: Record<SignId, SignProfile> = {
  aries: {
    tagline: 'Tia lửa đầu tiên của vòng hoàng đạo',
    summary:
      'Ngọn lửa tiên phong của Bạch Dương không chờ ai bật đèn xanh: thấy đường là đi, thấy việc là bắt tay vào làm. Bạn sống thẳng, nhanh và thật, tin vào bản năng hơn là những toan tính dài dòng. Năng lượng ấy đẹp nhất khi được dành cho điều bạn thực sự tin.',
    strengths: ['Dũng cảm khởi đầu', 'Nói thật, sống thật', 'Giàu nhiệt huyết', 'Quyết đoán khi cần'],
    challenges: ['Tập kiên nhẫn hơn', 'Lắng nghe trước khi phản ứng', 'Làm trọn điều đã bắt đầu', 'Dịu lại khi nóng giận'],
    love: 'Trong tình yêu, bạn chủ động và nồng nhiệt, thích nói thẳng lòng mình hơn là để người kia phải đoán. Mối quan hệ bền hơn khi hai người cho nhau những khoảng lặng, để ngọn lửa không cháy quá nhanh.',
    work: 'Bạn hợp với những việc cần người mở đường, quyết nhanh và dám nhận phần khó. Hãy tìm đồng đội giỏi khâu hoàn thiện để ý tưởng của bạn về được tới đích.',
    mantra: 'Tôi dám bắt đầu và đủ kiên nhẫn để đi tiếp.',
  },
  taurus: {
    tagline: 'Khu vườn vững chãi, nở hoa đúng mùa',
    summary:
      'Chậm rãi, chắc chắn và biết thưởng thức — Kim Ngưu là đất ở dạng kiên định nhất. Bạn xây mọi thứ từng lớp một, tin vào những gì chạm được, nếm được và giữ được lâu. Sự bình thản của bạn là chỗ dựa cho nhiều người, miễn là nó không biến thành nỗi ngại thay đổi.',
    strengths: ['Bền bỉ, đáng tin cậy', 'Thực tế, khéo vun vén', 'Biết tận hưởng cuộc sống', 'Điềm tĩnh trước sóng gió'],
    challenges: ['Cởi mở hơn với thay đổi', 'Nới lỏng sự cố chấp', 'Sẻ chia thay vì giữ chặt', 'Thử rời vùng an toàn'],
    love: 'Bạn yêu bằng sự có mặt: bữa cơm nóng, cái ôm lâu, lời hứa được giữ. Bạn cần thời gian để mở lòng, nhưng một khi đã chọn thì gắn bó rất sâu.',
    work: 'Sự kiên trì, con mắt thẩm mỹ và đôi tay khéo là vốn liếng nghề nghiệp của bạn. Nhịp đều đặn đưa bạn đi xa, nhất là khi thỉnh thoảng bạn chịu thử một cách làm mới.',
    mantra: 'Tôi vững vàng, và tôi cho phép mình đổi thay.',
  },
  gemini: {
    tagline: 'Làn gió tò mò mang theo ngàn câu chuyện',
    summary:
      'Mang chất khí linh hoạt, Song Tử nhanh trí, ham hiểu biết và lúc nào cũng còn một câu hỏi nữa. Bạn nối ý tưởng với ý tưởng, người với người, và thấy đời thú vị nhất khi vẫn còn điều để học. Nhiều mối quan tâm cùng lúc là món quà, một khi bạn chọn được điều đáng ở lại lâu hơn.',
    strengths: ['Nhanh trí, học đâu hiểu đấy', 'Giao tiếp duyên dáng', 'Linh hoạt trước tình huống', 'Hài hước, giỏi kết nối'],
    challenges: ['Tập trung vào một việc', 'Đào sâu thay vì lướt qua', 'Giữ lời đã hứa', 'Cho tâm trí được nghỉ'],
    love: 'Bạn phải lòng qua trò chuyện: một người khiến bạn vừa cười vừa nghĩ là đủ để bạn ở lại. Tình cảm lớn lên khi bạn chia sẻ cả những điều khó nói, không chỉ những điều thú vị.',
    work: 'Viết, dạy, bán hàng, truyền thông — nơi nào cần chữ nghĩa và phản xạ nhanh, bạn đều có đất diễn. Một danh sách ưu tiên thật ngắn sẽ giúp bạn không bị chính ý tưởng của mình kéo đi mọi hướng.',
    mantra: 'Tôi tò mò với thế giới và có mặt trọn vẹn trong hiện tại.',
  },
  cancer: {
    tagline: 'Ánh trăng dịu dàng soi lối về nhà',
    summary:
      'Ở Cự Giải, nước không đứng yên mà chủ động chảy về phía người cần chở che — chất tiên phong của cung này nằm ở đó. Bạn nhớ lâu, thương sâu và có trực giác rất nhạy về điều người khác đang cần. Lớp vỏ cứng chỉ là cách bạn gìn giữ một trái tim mềm.',
    strengths: ['Ân cần, biết chăm sóc', 'Trực giác tinh tế', 'Tận tụy với người thân', 'Mang lại cảm giác an toàn'],
    challenges: ['Nói ra điều mình cần', 'Nhẹ nhàng buông chuyện cũ', 'Bớt thu mình khi tổn thương', 'Chăm mình như chăm người'],
    love: 'Sự chăm sóc tỉ mỉ là ngôn ngữ yêu của bạn, và bạn cần cảm giác an toàn để mở hết lòng. Hãy nói thẳng điều mình cần thay vì mong người ấy tự hiểu qua im lặng.',
    work: 'Những công việc nuôi dưỡng con người, gìn giữ ký ức hay gây dựng một tập thể ấm như nhà rất hợp với bạn. Trực giác về con người là lợi thế, nhất là khi bạn đặt được ranh giới rõ ràng.',
    mantra: 'Tôi chở che người khác mà không bỏ quên chính mình.',
  },
  leo: {
    tagline: 'Mặt trời nhỏ sưởi ấm cả căn phòng',
    summary:
      'Lửa của Sư Tử là lửa kiên định: ấm, rực rỡ và cháy rất lâu. Bạn có mặt để sáng tạo, để dẫn dắt bằng trái tim và để nhắc mọi người rằng niềm vui cũng là việc nghiêm túc. Khi không còn cần chứng tỏ điều gì, ánh sáng của bạn mới thật sự hào phóng.',
    strengths: ['Hào phóng, ấm áp', 'Tự tin, truyền cảm hứng', 'Sáng tạo đầy màu sắc', 'Trung thành với người mình quý'],
    challenges: ['Nhường sân khấu cho người khác', 'Đón nhận góp ý nhẹ nhàng', 'Tin mình không cần lời khen', 'Mềm lại khi tự ái'],
    love: 'Rộng rãi và lãng mạn, bạn thích làm cho người mình thương thấy họ thật đặc biệt. Bạn cũng cần được nhìn thấy và trân trọng — cứ nói ra điều đó, không có gì phải ngại.',
    work: 'Vai trò dẫn dắt, trình diễn hay bất cứ chỗ nào cần sự tự tin và tầm nhìn đều là sân nhà của bạn. Người lãnh đạo giỏi còn biết làm cho cả đội cùng tỏa sáng.',
    mantra: 'Tôi tỏa sáng từ trái tim và mời người khác cùng sáng.',
  },
  virgo: {
    tagline: 'Đôi tay tỉ mỉ biến điều nhỏ thành điều quý',
    summary:
      'Tinh ý, thực tế và luôn tìm cách làm mọi thứ tốt hơn một chút: Xử Nữ là đất linh hoạt. Bạn nhìn ra chi tiết người khác bỏ sót và thể hiện sự quan tâm bằng việc làm cụ thể. Óc phân tích ấy hữu ích nhất khi bạn dịu dàng với chính mình như vẫn dịu dàng với mọi người.',
    strengths: ['Tỉ mỉ, chu đáo', 'Phân tích sắc sảo', 'Tận tâm giúp đỡ', 'Khiêm tốn, đáng tin'],
    challenges: ['Hài lòng với mức đủ tốt', 'Bớt tự trách mình', 'Nhờ giúp khi quá tải', 'Nhìn cả bức tranh lớn'],
    love: 'Tình cảm của bạn nằm trong những điều nhỏ mà bền: nhớ thói quen, lo trước phần khó, có mặt đúng lúc. Hãy để người ấy thương cả những chỗ bạn cho là chưa hoàn hảo.',
    work: 'Việc nào cần độ chính xác, quy trình rõ ràng và tinh thần phục vụ, việc ấy bạn làm rất tốt. Biết dừng ở mức đủ tốt sẽ giữ sức cho những việc thật sự cần sự kỹ lưỡng của bạn.',
    mantra: 'Tôi làm tốt từng việc nhỏ và nhẹ nhàng với bản thân.',
  },
  libra: {
    tagline: 'Cán cân giữ nhịp hài hòa giữa những khác biệt',
    summary:
      'Thiên Bình mở đầu mọi thứ bằng một lời mời, một cuộc trò chuyện, một cái bắt tay — khí tiên phong là vậy. Nhạy với cái đẹp và sự công bằng, bạn luôn cố nhìn vấn đề từ cả hai phía. Sự hài hòa bạn tìm sẽ trọn vẹn hơn khi trong đó có cả tiếng nói của riêng bạn.',
    strengths: ['Khéo léo, biết lắng nghe', 'Công bằng, thấu tình đạt lý', 'Gu thẩm mỹ tinh tế', 'Giỏi hòa giải'],
    challenges: ['Quyết định dứt khoát hơn', 'Dám nói lời từ chối', 'Bớt ngại va chạm', 'Coi trọng nhu cầu của mình'],
    love: 'Đồng hành là điều bạn làm tự nhiên nhất: cùng bàn bạc, cùng làm đẹp cho cuộc sống chung. Tình yêu vững hơn khi bạn dám nói điều mình không đồng ý, thay vì giữ hòa khí bằng mọi giá.',
    work: 'Ở nơi cần sự tinh tế và con mắt cân đối — đàm phán, thiết kế, tư vấn — bạn làm việc rất tự nhiên. Tự đặt hạn chót cho các lựa chọn sẽ giúp bạn khỏi cân nhắc mãi.',
    mantra: 'Tôi chọn sự hài hòa mà vẫn giữ tiếng nói của mình.',
  },
  scorpio: {
    tagline: 'Dòng nước sâu, lặng mà mạnh',
    summary:
      'Sâu, lặng và không dễ đổi dòng: nước kiên định làm nên cốt cách Bọ Cạp. Bạn muốn sự thật trọn vẹn chứ không dừng ở bề mặt, và sẵn sàng đi qua bóng tối để tìm nó. Sức mạnh lớn nhất của bạn là khả năng tự làm mới mình sau mỗi lần đổ vỡ.',
    strengths: ['Sâu sắc, kiên cường', 'Trung thành tuyệt đối', 'Nhìn thấu bản chất', 'Bản lĩnh trước khủng hoảng'],
    challenges: ['Tin tưởng từng chút một', 'Nới tay kiểm soát', 'Tha thứ để nhẹ lòng', 'Hỏi thẳng thay vì thử lòng'],
    love: 'Đã yêu là bạn yêu hết mình và mong một sự gắn kết không nửa vời. Sự thân mật thật sự đến khi bạn để người ấy thấy cả phần dễ tổn thương, thay vì chỉ quan sát từ sau lớp giáp.',
    work: 'Nghiên cứu, điều tra, tâm lý, xử lý khủng hoảng: bạn mạnh ở nơi cần sự tập trung cao và thần kinh vững. Hãy dành sức bền ấy cho mục tiêu đáng giá, không phải cho chuyện hơn thua.',
    mantra: 'Tôi buông điều đã cũ và lớn lên từ chiều sâu của mình.',
  },
  sagittarius: {
    tagline: 'Mũi tên bay về phía chân trời',
    summary:
      'Phóng khoáng và lạc quan, Nhân Mã mang ngọn lửa linh hoạt luôn hướng về chân trời kế tiếp. Bạn đi tìm ý nghĩa qua những chuyến đi xa, những cuốn sách hay và các cuộc trò chuyện thẳng thắn. Tự do của bạn sâu hơn khi có một điều đáng để quay về.',
    strengths: ['Lạc quan, cởi mở', 'Ham học, thích khám phá', 'Thẳng thắn, trung thực', 'Tầm nhìn rộng'],
    challenges: ['Giữ cam kết đến cùng', 'Nói thật một cách khéo léo', 'Để ý đến chi tiết', 'Ở lại khi mọi thứ chậm'],
    love: 'Điều bạn tìm là một người đồng hành chứ không phải người giữ chân: cùng cười, cùng đi, cùng lớn lên. Cam kết không lấy mất tự do khi cả hai để cho nhau một khoảng trời riêng.',
    work: 'Giảng dạy, du lịch, xuất bản hay khởi nghiệp hợp với bạn vì chúng cho phép nhìn xa và nói điều mình tin. Hãy chia mục tiêu lớn thành từng chặng ngắn để nhiệt huyết không tắt giữa đường.',
    mantra: 'Tôi tin vào hành trình và học từ mỗi chặng đường.',
  },
  capricorn: {
    tagline: 'Người leo núi kiên nhẫn của thời gian',
    summary:
      'Với Ma Kết, đất mang tinh thần tiên phong: khởi đầu bằng một kế hoạch, đi đến cùng bằng kỷ luật. Bạn nghiêm túc với trách nhiệm, tôn trọng thời gian và tin rằng điều gì đáng giá cũng cần công sức. Đỉnh núi sẽ ý nghĩa hơn khi bạn cho phép mình nghỉ chân và ngắm cảnh.',
    strengths: ['Kỷ luật, bền chí', 'Có trách nhiệm', 'Thực tế, tính đường dài', 'Càng khó càng vững'],
    challenges: ['Cho phép mình nghỉ ngơi', 'Bớt khắt khe với bản thân', 'Bày tỏ cảm xúc nhiều hơn', 'Tận hưởng ngay trên đường đi'],
    love: 'Chậm mà chắc, bạn thể hiện tình yêu bằng sự cam kết và việc làm cụ thể hơn là lời hoa mỹ. Thêm chút mềm mại và vài lời nói ra thành tiếng, người ấy sẽ cảm được điều bạn vẫn âm thầm vun đắp.',
    work: 'Bạn có tố chất của người xây nền móng: quản lý, hoạch định, gây dựng điều gì đó bền lâu. Thành công đến tự nhiên hơn khi bạn không đo giá trị của mình chỉ bằng thành tích.',
    mantra: 'Tôi kiên trì từng bước và biết tự hào về điều đã làm được.',
  },
  aquarius: {
    tagline: 'Người mang ý tưởng của ngày mai đến hôm nay',
    summary:
      'Bảo Bình là khí kiên định — tư duy độc lập, nhìn xa và trung thành với lý tưởng của mình. Bạn quan tâm đến cộng đồng và thích đặt câu hỏi cho những điều ai cũng coi là hiển nhiên. Sự khác biệt của bạn chạm tới mọi người hơn khi đi cùng một trái tim ấm.',
    strengths: ['Sáng tạo, khác biệt', 'Tư duy độc lập', 'Nhân ái, vì cộng đồng', 'Cởi mở với cái mới'],
    challenges: ['Gần gũi cảm xúc hơn', 'Mềm dẻo với ý kiến khác', 'Bớt tách mình khỏi mọi người', 'Biến ý tưởng thành việc làm'],
    love: 'Tri kỷ trước, người yêu sau: bạn cần một người tôn trọng tự do và cùng chia sẻ lý tưởng. Tình cảm ấm lên khi bạn chịu rời chỗ của người quan sát để nói ra điều mình cảm thấy.',
    work: 'Tầm nhìn và sự đổi mới là thứ bạn mang đến, dù trong công nghệ, khoa học hay hoạt động xã hội. Ý tưởng lớn cần những con người thật cùng thực hiện; hãy dành thời gian hiểu họ.',
    mantra: 'Tôi là chính mình và góp sức cho điều lớn hơn mình.',
  },
  pisces: {
    tagline: 'Giấc mơ biết bơi giữa hai bờ thực ảo',
    summary:
      'Nước linh hoạt của Song Ngư mềm mại, giàu tưởng tượng và thấm rất nhanh cảm xúc xung quanh. Bạn cảm được điều chưa ai nói ra, rồi biến nó thành lòng trắc ẩn, âm nhạc hay một câu chuyện. Một chiếc neo nhỏ mỗi ngày sẽ giúp biển trong bạn không cuốn bạn đi.',
    strengths: ['Giàu trắc ẩn, vị tha', 'Trí tưởng tượng phong phú', 'Trực giác nhạy bén', 'Dễ thích nghi, bao dung'],
    challenges: ['Giữ ranh giới rõ ràng', 'Đối diện thay vì né tránh', 'Gắn mình với thực tế', 'Tin vào lựa chọn của mình'],
    love: 'Khi yêu, bạn dễ nhìn thấy điều đẹp nhất ở người mình thương và trao đi không tính toán. Hãy yêu cả con người thật của họ, và giữ lại một khoảng riêng để nạp lại năng lượng.',
    work: 'Sự đồng cảm hiếm có của bạn rất quý trong nghệ thuật, chữa lành, chăm sóc và mọi việc cần trí tưởng tượng. Giờ giấc rõ ràng và vài thói quen cố định sẽ giúp cảm hứng thành tác phẩm.',
    mantra: 'Tôi tin trực giác của mình và giữ đôi chân trên mặt đất.',
  },
};

export default profiles;
