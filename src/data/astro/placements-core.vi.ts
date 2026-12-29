/**
 * “Bộ ba lớn” của bản đồ sao — Mặt Trời, Mặt Trăng và Cung Mọc qua 12 cung (bản tiếng Việt).
 * Mặt Trời: bản sắc và sinh lực · Mặt Trăng: nhu cầu cảm xúc · Cung Mọc: ấn tượng đầu và lối vào đời.
 */
import type { SignId } from '@/core/types';
import type { PlacementTexts } from './types';

const placements: PlacementTexts = {
  sun: {
    aries:
      'Bạn thấy mình sống nhất khi được đi trước: mở một con đường, nhận một thử thách, nói câu chưa ai dám nói. Sinh lực của bạn nằm ở hành động, nên cứ bắt đầu rồi điều chỉnh dọc đường. Lòng can đảm ấy rực rỡ nhất khi phục vụ một điều lớn hơn chuyện thắng thua.',
    taurus:
      'Cốt lõi của bạn là sự vững vàng: biết mình quý điều gì và kiên nhẫn vun cho nó lớn lên. Những thứ rất thật — bữa ăn ngon, cây cỏ, việc làm bằng tay — nạp lại năng lượng cho bạn. Người khác tìm đến bạn vì cảm giác bình yên mà họ có thể tin cậy.',
    gemini:
      'Trí tò mò là nhịp tim của bạn; cứ đang học, đang hỏi, đang kể là bạn thấy đúng là mình. Mỗi ý tưởng mới và mỗi người để trao đổi đều khiến bạn bừng tỉnh. Món quà của bạn là biến điều rối rắm thành lời dễ hiểu, giúp mọi người hiểu nhau hơn.',
    cancer:
      'Con người bạn gắn liền với những gì bạn chăm sóc và gìn giữ: một mái nhà, những người thân, một ký ức đẹp. Lòng có yên thì bạn mới mạnh, nên hãy tôn trọng những nhịp lên xuống của cảm xúc. Sự nhạy cảm của bạn đẹp nhất khi trở thành chỗ nương tựa cho người khác.',
    leo:
      'Thể hiện mình là lẽ sống của bạn: sáng tạo, vui chơi, yêu hết lòng và dẫn dắt bằng sự ấm áp. Hãy làm những điều khiến chính bạn thấy hãnh diện — lòng tự hào lành mạnh là nhiên liệu của bạn. Ánh đèn của bạn rộng nhất khi soi rõ cả tài năng của người bên cạnh.',
    virgo:
      'Điều làm nên bạn là mong muốn được có ích: nhìn ra chỗ chưa ổn và lặng lẽ sửa cho tốt hơn. Một ngày có nhịp điệu rõ ràng, đôi tay có việc ý nghĩa là lúc bạn khỏe khoắn nhất. Sự tận tâm khiến bạn đáng quý, và bạn vẫn đáng quý cả khi chưa hoàn hảo.',
    libra:
      'Bạn tìm thấy chính mình qua người khác: trong đối thoại, trong hợp tác, trong những thứ đẹp đẽ cùng nhau tạo ra. Không gian hài hòa và các mối quan hệ công bằng giữ cho bạn tràn đầy sức sống. Tài của bạn là giúp hai phía hiểu nhau — và càng quý hơn khi bạn vẫn giữ chính kiến.',
    scorpio:
      'Sống hời hợt không phải là bạn; điều gì đã quan tâm, bạn cần đi đến tận cùng. Sức sống của bạn mãnh liệt và biết tự hồi sinh: sau mỗi lần buông bỏ, bạn trở lại mạnh mẽ hơn. Hãy dùng sự thấu suốt ấy để chữa lành và chuyển hóa, chứ không phải để kiểm soát.',
    sagittarius:
      'Bạn là người đi tìm: tìm chân trời mới, tìm ý nghĩa, tìm một sự thật đủ rộng để tin. Hy vọng nuôi bạn lớn, còn sự lặp lại khiến bạn héo dần. Khi chia sẻ điều mình học được trên đường, bạn thắp lại niềm tin cho những người xung quanh.',
    capricorn:
      'Bạn hiểu mình là ai qua những gì đã gây dựng và những lời hứa đã giữ. Mục tiêu dài hạn cho bạn sức bền hiếm có, và càng thêm tuổi bạn càng nhẹ nhõm, tự tin. Sự chín chắn ấy là điểm tựa, là tấm gương cho người đi sau.',
    aquarius:
      'Được nghĩ khác, làm khác và đứng về phía điều mình cho là đúng — đó là lúc bạn là chính mình nhất. Ý tưởng tiếp sức cho bạn, cũng như cảm giác thuộc về một cộng đồng cùng chí hướng. Góc nhìn độc đáo của bạn giá trị nhất khi mở lối cho nhiều người.',
    pisces:
      'Ranh giới giữa bạn và thế giới rất mỏng, nên bạn cảm được nhiều hơn những gì mắt thấy. Trí tưởng tượng, nghệ thuật, đời sống tinh thần và những khoảng lặng một mình là nguồn sống của bạn. Lòng đồng cảm ấy chạm tới người khác sâu nhất khi bạn cũng biết quay về chăm sóc mình.',
  },
  moon: {
    aries:
      'Cảm xúc của bạn đến nhanh và nóng, rồi cũng qua nhanh như một cơn mưa rào. Bạn thấy yên tâm khi được bộc lộ thật lòng, không phải nén lại hay vòng vo. Lúc lòng rối, vận động cơ thể hoặc bắt tay làm ngay một việc nhỏ sẽ giúp bạn dịu xuống nhanh hơn mọi lời khuyên.',
    taurus:
      'Trái tim bạn cần sự ổn định: nhịp sống đều, căn phòng quen, những người trước sau như một. Nhà, với bạn, là nơi có đồ ăn ngon, chăn ấm và không ai hối thúc. Khi bất an, bạn tự xoa dịu bằng những thứ cầm nắm được — nấu nướng, cây cối, một cái ôm thật lâu.',
    gemini:
      'Lời nói là cách bạn gỡ rối cảm xúc: phải nói ra, viết ra hoặc nhắn cho ai đó thì lòng mới nhẹ. Cảm giác thân thuộc đến từ những cuộc trò chuyện không dứt và một người chịu nghe bạn nghĩ thành tiếng. Lúc bồn chồn, hãy thử viết nhật ký hay đi bộ một vòng để ý nghĩ lắng lại.',
    cancer:
      'Đời sống nội tâm của bạn sâu và lên xuống như thủy triều; bạn nhớ rất lâu cảm giác được ai đó chở che. Nhà là trung tâm của bạn — một góc quen, món ăn tuổi thơ, những người mình thương ở gần. Khi mệt, bạn cần lui về tổ một chút để lòng lành lại.',
    leo:
      'Tình thương dành cho bạn cần được thể hiện rõ ràng: một lời khen thật lòng, một ánh mắt tự hào. Bạn thấy như ở nhà khi được ở giữa những vòng tay ấm và thoải mái chiều chuộng người mình thương. Buồn thì hãy chơi, hát, sáng tạo — sự hồn nhiên trẻ thơ giúp bạn tươi lại nhanh nhất.',
    virgo:
      'Sự ngăn nắp làm lòng bạn yên: khi mọi thứ đâu vào đấy, cảm xúc cũng dễ thở hơn. Bạn thấy được yêu qua những quan tâm nhỏ và cũng thương người theo cách ấy. Lúc lo lắng, dọn một góc bàn hay lập một danh sách sẽ giúp bạn — miễn đừng quay sang trách mình.',
    libra:
      'Xung quanh êm ấm thì bạn mới dễ chịu; căng thẳng giữa mọi người làm bạn mất ngủ hơn cả chuyện riêng. Một không gian đẹp, một người để sẻ chia là nơi trái tim bạn gọi là nhà. Khi chông chênh, hãy tìm đến âm nhạc, cái đẹp, và tự hỏi: mình thật sự muốn gì?',
    scorpio:
      'Bạn cảm nhận mọi thứ rất mãnh liệt nhưng ít khi để lộ; lòng tin là điều bạn trao rất chậm. Với bạn, an toàn là có một người đủ kín đáo và đủ thật để bạn không phải đề phòng. Những lúc nặng lòng, khoảng riêng tư và việc gọi đúng tên cảm xúc giúp bạn hồi lại.',
    sagittarius:
      'Bị bó buộc là bạn ngột ngạt, còn được tự do thì bạn ấm áp vô cùng — cảm xúc của bạn cần khoảng rộng. Nhà có thể là bất cứ đâu có bầu trời thoáng, tiếng cười và một điều mới để khám phá. Khi buồn, đổi cảnh, ra đường hoặc tìm một góc nhìn rộng hơn là cách bạn tự vực mình dậy.',
    capricorn:
      'Bạn quen tự mình gánh vác và ít khi để cảm xúc chen ngang việc cần làm. Sự chắc chắn làm bạn yên lòng: kế hoạch rõ, người đáng tin, một nền móng không lung lay. Lúc chênh vênh, bạn trấn an mình bằng cách sắp xếp lại mọi thứ; hãy nhớ được ai đó chăm sóc cũng là nhu cầu chính đáng.',
    aquarius:
      'Bạn hay lùi lại một bước để hiểu cảm xúc trước khi thật sự cảm nhận nó, nên đôi khi trông có vẻ xa cách. Nơi bạn thấy thoải mái nhất là giữa những bạn bè tôn trọng nét khác biệt của bạn và không đòi hỏi quá nhiều. Lúc quá tải, một khoảng không gian riêng cùng một ý tưởng thú vị sẽ giúp bạn cân bằng lại.',
    pisces:
      'Như miếng bọt biển, bạn thấm cảm xúc của người khác, vui buồn của họ dễ thành của bạn. Nơi bạn thuộc về là chốn dịu dàng: nhạc khẽ, ánh sáng mềm, một người không phán xét. Lúc lòng vẩn đục, nước, giấc ngủ, nghệ thuật và những phút một mình giúp bạn trong trẻo trở lại.',
  },
  asc: {
    aries:
      'Người ta gặp bạn là thấy ngay năng lượng: bước nhanh, nói thẳng, ánh mắt sẵn sàng. Bản năng của bạn trước mọi tình huống là lao vào thử trước rồi mới tính. Cánh cửa bước vào đời của bạn mang chữ “dám” — chỉ cần thêm một nhịp thở trước khi phản ứng.',
    taurus:
      'Ấn tượng đầu tiên bạn để lại là sự điềm đạm, dễ chịu; giọng nói và dáng vẻ của bạn khiến người khác thấy yên. Bạn tiếp cận cuộc sống từ tốn: nhìn kỹ, nghĩ kỹ, rồi mới bước những bước chắc chắn. Nhịp chậm ấy là thế mạnh, miễn là bạn không đứng yên quá lâu trước điều mới.',
    gemini:
      'Bạn bước vào phòng với một câu hỏi và một nụ cười; người ta thấy bạn lanh lợi, trẻ trung, dễ bắt chuyện. Phản xạ tự nhiên của bạn là tìm hiểu, kết nối, thử nhiều hướng cùng lúc. Lối vào đời này mở rất rộng — hãy chọn vài căn phòng để ở lại lâu hơn.',
    cancer:
      'Thoạt nhìn bạn nhẹ nhàng và hơi dè dặt; bạn cần cảm nhận bầu không khí trước khi mở lời. Trực giác dẫn đường cho bạn: đi vòng thăm dò trước, rồi mới tiến lại gần. Ai vượt qua được lớp vỏ ban đầu sẽ gặp một người ấm áp và che chở hiếm có.',
    leo:
      'Sự hiện diện của bạn khó mà lẫn được: dáng thẳng, nụ cười rộng, thêm chút kịch tính rất duyên. Cách bạn đón cuộc đời là hết mình và hào phóng, như thể mỗi ngày đều đáng được ăn mừng. Người khác tự nhiên nhìn về phía bạn — hãy dùng sức hút ấy để khích lệ họ.',
    virgo:
      'Người đối diện thường thấy bạn gọn gàng, nhã nhặn và tinh ý đến từng chi tiết. Trước việc gì bạn cũng quan sát, phân tích, tìm xem mình giúp được gì. Phía sau vẻ chỉn chu là mong muốn làm cho đúng; đôi khi, hãy cứ bước vào trước khi mọi thứ kịp hoàn hảo.',
    libra:
      'Vẻ duyên dáng và lịch thiệp là điều người ta nhận ra trước tiên ở bạn; bạn biết làm người khác thấy dễ chịu. Gặp chuyện gì bạn cũng tìm điểm chung trước, cân nhắc các phía rồi mới chọn lối đi. Cửa ngõ này mời gọi sự đồng hành — nhớ rằng ý muốn của bạn cũng cần một chỗ ở đó.',
    scorpio:
      'Bạn tạo ấn tượng mạnh mà không cần nói nhiều: ánh nhìn sâu, kín đáo, có sức hút khó gọi tên. Bạn nghe cả những điều không được nói ra và chỉ trao lòng tin khi đã hiểu rõ một người. Sự thận trọng ấy bảo vệ bạn, còn sự cởi mở có chọn lọc sẽ đưa bạn tới những kết nối xứng đáng.',
    sagittarius:
      'Sự cởi mở và tiếng cười sảng khoái đi trước bạn một bước; ai gặp cũng thấy bạn dễ gần, yêu đời. Bạn sống như đang trong một chuyến phiêu lưu, tin rằng mọi chuyện rồi sẽ ổn và luôn có điều hay để học. Thêm chút chú tâm đến chi tiết, những chuyến đi của bạn sẽ trọn vẹn hơn.',
    capricorn:
      'Lần đầu gặp, bạn có vẻ nghiêm túc, chững chạc, đôi khi già dặn hơn tuổi. Mọi việc với bạn giống như leo núi: nhìn đỉnh, tính đường, rồi bền bỉ đi từng bước. Càng quen, người ta càng thấy sau vẻ nghiêm nghị ấy là khiếu hài hước tỉnh bơ và một tấm lòng đáng tin.',
    aquarius:
      'Nét riêng của bạn hiện ra ngay từ phút đầu; người ta thấy bạn thân thiện mà vẫn giữ một khoảng cách thú vị. Bạn hay nhìn mọi thứ từ một góc khác và sẵn lòng thử cách chưa ai thử. Hãy giữ sự độc lập ấy, đồng thời để ngỏ cửa cho người khác bước lại gần.',
    pisces:
      'Ở bạn có vẻ mơ màng, dịu dàng khiến người khác dễ mở lòng; bạn như tấm gương mềm phản chiếu người đang trò chuyện cùng. Bạn thuận theo dòng chảy và tin vào cảm nhận hơn là ép mọi thứ theo ý mình. Vài ranh giới rõ ràng sẽ giúp bạn dịu dàng mà không lạc mất mình.',
  },
} satisfies Record<'sun' | 'moon' | 'asc', Record<SignId, string>>;

export default placements;
