import { Question } from '../types';

// Bài 18: Cấu tạo và liên kết trong tinh thể kim loại
export const lesson18Questions: Question[] = [
  // --- 6 CÂU NHẬN BIẾT ---
  {
    id: 1801,
    code: '18.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Hầu hết các kim loại ở nhiệt độ phòng (trừ $Hg$) tồn tại ở thể nào và có cấu trúc gì?',
    options: [
      { key: 'A', text: 'Thể rắn, cấu trúc tinh thể' },
      { key: 'B', text: 'Thể lỏng, cấu trúc vô định hình' },
      { key: 'C', text: 'Thể khí, dạng phân tử đơn hạt' },
      { key: 'D', text: 'Thể rắn, cấu trúc vô định hình' }
    ],
    correctOption: 'A',
    explanation: 'Hầu hết kim loại ở nhiệt độ phòng là chất rắn có cấu trúc tinh thể đặc trưng (trừ mercury $Hg$ ở thể lỏng).'
  },
  {
    id: 1802,
    code: '18.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Liên kết kim loại được hình thành do lực hút tĩnh điện giữa',
    options: [
      { key: 'A', text: 'các electron hoá trị tự do với các cation kim loại ở các nút mạng' },
      { key: 'B', text: 'các cation kim loại với các anion phi kim' },
      { key: 'C', text: 'các hạt nhân nguyên tử với cặp electron chung' },
      { key: 'D', text: 'các phân tử kim loại trung hoà điện tích' }
    ],
    correctOption: 'A',
    explanation: 'Định nghĩa liên kết kim loại: hình thành bởi lực hút tĩnh điện giữa các electron tự do chuyển động trong mạng tinh thể với các cation kim loại nằm ở các nút mạng.'
  },
  {
    id: 1803,
    code: '18.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Số electron hoá trị ở lớp ngoài cùng của nguyên tử kim loại thường là',
    options: [
      { key: 'A', text: '1, 2 hoặc 3 electron' },
      { key: 'B', text: '5, 6 hoặc 7 electron' },
      { key: 'C', text: '8 electron' },
      { key: 'D', text: '4 hoặc 8 electron' }
    ],
    correctOption: 'A',
    explanation: 'Hầu hết các nguyên tử kim loại nhóm A chỉ có từ 1 đến 3 electron ở lớp ngoài cùng.'
  },
  {
    id: 1804,
    code: '18.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Mạng tinh thể kim loại kiểu **lập phương tâm khối** ($bcc$) có độ đặc khít xấp xỉ bằng',
    options: [
      { key: 'A', text: '$68\\%' },
      { key: 'B', text: '$74\\%' },
      { key: 'C', text: '$52\\%' },
      { key: 'D', text: '$90\\%' }
    ],
    correctOption: 'A',
    explanation: 'Độ đặc khít của mạng lập phương tâm khối ($bcc$) là $68\\%$, mạng lập phương tâm mặt ($fcc$) và lục phương là $74\\%$.'
  },
  {
    id: 1805,
    code: '18.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Các kim loại như $Li, Na, K, Ba$ kết tinh theo kiểu mạng tinh thể nào sau đây?',
    options: [
      { key: 'A', text: 'Lập phương tâm khối' },
      { key: 'B', text: 'Lập phương tâm mặt' },
      { key: 'C', text: 'Lục phương' },
      { key: 'D', text: 'Mạng phân tử' }
    ],
    correctOption: 'A',
    explanation: 'Kim loại kiềm ($Li, Na, K, Rb, Cs$) và $Ba$ kết tinh dạng lập phương tâm khối.'
  },
  {
    id: 1806,
    code: '18.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Kim loại nào sau đây duy nhất ở điều kiện thường tồn tại ở thể lỏng?',
    options: [
      { key: 'A', text: 'Mercury ($Hg$)' },
      { key: 'B', text: 'Gallium ($Ga$)' },
      { key: 'C', text: 'Sodium ($Na$)' },
      { key: 'D', text: 'Lead ($Pb$)' }
    ],
    correctOption: 'A',
    explanation: 'Mercury ($Hg$, thuỷ ngân) có nhiệt độ nóng chảy rất thấp ($-38,83^{\\circ}C$) nên ở điều kiện thường là thể lỏng.'
  },

  // --- 8 CÂU THÔNG HIỂU ---
  {
    id: 1807,
    code: '18.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'So với các nguyên tử phi kim trong cùng chu kì, nguyên tử kim loại có đặc điểm bán kính nguyên tử ($r$) và điện tích hạt nhân ($Z$) như thế nào?',
    options: [
      { key: 'A', text: 'Bán kính nguyên tử lớn hơn và điện tích hạt nhân nhỏ hơn' },
      { key: 'B', text: 'Bán kính nguyên tử nhỏ hơn và điện tích hạt nhân lớn hơn' },
      { key: 'C', text: 'Cả bán kính và điện tích hạt nhân đều lớn hơn' },
      { key: 'D', text: 'Cả bán kính và điện tích hạt nhân đều nhỏ hơn' }
    ],
    correctOption: 'A',
    explanation: 'Trong cùng chu kì từ trái sang phải, điện tích hạt nhân $Z$ tăng dần làm lực hút tăng $\\Rightarrow$ bán kính $r$ giảm dần. Do đó nguyên tử kim loại đầu chu kì có $Z$ nhỏ hơn và $r$ lớn hơn.'
  },
  {
    id: 1808,
    code: '18.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Tại sao các kim loại nhóm IA ($Na, K$) mềm, dễ cắt bằng dao và có nhiệt độ nóng chảy thấp?',
    options: [
      { key: 'A', text: 'Vì độ đặc khít nhỏ ($68\\%$) và liên kết kim loại yếu do mỗi nguyên tử chỉ đóng góp 1 electron tự do' },
      { key: 'B', text: 'Vì cấu trúc mạng lục phương xốp' },
      { key: 'C', text: 'Vì bán kính nguyên tử nhỏ làm liên kết yếu' },
      { key: 'D', text: 'Vì có chứa nhiều tạp chất phi kim' }
    ],
    correctOption: 'A',
    explanation: 'Kim loại kiềm có mạng lập phương tâm khối độ đặc khít thấp ($68\\%$) và mật độ electron tự do ít (1e/nguyên tử) làm liên kết kim loại yếu.'
  },
  {
    id: 1809,
    code: '18.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Yếu tố quyết định sự khác biệt về tính chất vật lí cơ bản của kim loại (dẫn điện, dẫn nhiệt, dẻo, ánh kim) là sự xuất hiện của',
    options: [
      { key: 'A', text: 'các electron tự do chuyển động trong toàn bộ mạng tinh thể' },
      { key: 'B', text: 'các ion dương cố định ở nút mạng' },
      { key: 'C', text: 'các nguyên tử phi kim xen kẽ' },
      { key: 'D', text: 'liên kết cộng hoá trị phân cực' }
    ],
    correctOption: 'A',
    explanation: 'Sự chuyển động tự do của các electron hoá trị trong toàn bộ mạng tinh thể kim loại sinh ra 4 tính chất vật lí chung.'
  },
  {
    id: 1810,
    code: '18.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Số phối trí (số nguyên tử lân cận gần nhất) của mỗi nguyên tử trong mạng tinh thể lập phương tâm mặt ($fcc$) là',
    options: [
      { key: 'A', text: '12' },
      { key: 'B', text: '8' },
      { key: 'C', text: '6' },
      { key: 'D', text: '4' },
    ],
    correctOption: 'A',
    explanation: 'Trong kiểu mạng lập phương tâm mặt ($fcc$) và lục phương, mỗi nguyên tử tiếp xúc trực tiếp với 12 nguyên tử lân cận gần nhất (số phối trí = 12).'
  },
  {
    id: 1811,
    code: '18.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cấu hình electron nguyên tử của nguyên tử $Al\\ (Z = 13)$ là $[Ne]3s^23p^1$. Vị trí của $Al$ trong bảng tuần hoàn và số electron tự do đóng góp cho liên kết kim loại là',
    options: [
      { key: 'A', text: 'Chu kì 3, nhóm IIIA; đóng góp 3 electron tự do' },
      { key: 'B', text: 'Chu kì 3, nhóm IIA; đóng góp 2 electron tự do' },
      { key: 'C', text: 'Chu kì 2, nhóm IIIA; đóng góp 3 electron tự do' },
      { key: 'D', text: 'Chu kì 4, nhóm IA; đóng góp 1 electron tự do' }
    ],
    correctOption: 'A',
    explanation: '$Al$ có 3 lớp electron $\\rightarrow$ chu kì 3; có 3e lớp ngoài cùng $\\rightarrow$ nhóm IIIA và nhường 3e thành $Al^{3+}$ tạo liên kết kim loại.'
  },
  {
    id: 1812,
    code: '18.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Nhận định nào sau đây **ĐÚNG** khi so sánh cấu trúc tinh thể nguyên tử $C$ (kim cương) và tinh thể kim loại $Cu$?',
    options: [
      { key: 'A', text: 'Kim cương liên kết bằng lực hút tĩnh điện, $Cu$ liên kết cộng hoá trị' },
      { key: 'B', text: 'Kim cương không có electron tự do nên không dẫn điện, $Cu$ có electron tự do nên dẫn điện tốt' },
      { key: 'C', text: 'Cả kim cương và $Cu$ đều có electron tự do di chuyển linh động' },
      { key: 'D', text: 'Kim cương dẻo dễ dát mỏng, $Cu$ rất cứng không thể uốn' }
    ],
    correctOption: 'B',
    explanation: 'Kim cương có liên kết cộng hoá trị định hướng định chỗ không có electron tự do. $Cu$ có mạng tinh thể kim loại với biển electron tự do dẫn điện.'
  },
  {
    id: 1813,
    code: '18.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Nguyên tử kim loại chuyển tiếp dãy thứ nhất (như $Fe, Cu, Cr$) hình thành liên kết kim loại bền vững hơn kim loại kiềm chủ yếu do',
    options: [
      { key: 'A', text: 'Các electron ở phân lớp $3d$ chưa bão hoà cũng tham gia vào liên kết kim loại' },
      { key: 'B', text: 'Bán kính nguyên tử của chúng lớn hơn rất nhiều' },
      { key: 'C', text: 'Khối lượng nguyên tử quá lớn' },
      { key: 'D', text: 'Mạng tinh thể hoàn toàn xốp' }
    ],
    correctOption: 'A',
    explanation: 'Kim loại chuyển tiếp ngoài electron lớp ngoài cùng ($4s$) còn có sự tham gia của các electron phân lớp $3d$ chưa bão hoà giúp tăng độ bền liên kết kim loại.'
  },
  {
    id: 1814,
    code: '18.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cation $M^{2+}$ có cấu hình electron $[Ar]3d^9$. Vị trí nguyên tử $M$ trong bảng tuần hoàn là',
    options: [
      { key: 'A', text: 'Ô số 29, chu kì 4, nhóm IB (Kim loại $Cu$)' },
      { key: 'B', text: 'Ô số 28, chu kì 4, nhóm VIIIBA (Kim loại $Ni$)' },
      { key: 'C', text: 'Ô số 30, chu kì 4, nhóm IIB (Kim loại $Zn$)' },
      { key: 'D', text: 'Ô số 26, chu kì 4, nhóm VIIIBA (Kim loại $Fe$)' }
    ],
    correctOption: 'A',
    explanation: 'Cấu hình $M$: $[Ar]3d^{10}4s^1$ ($Z = 29$, $Cu$). Khi nhường 2e tạo $M^{2+}$ thu được $[Ar]3d^9$. $Cu$ ở ô 29, chu kì 4, nhóm IB.'
  },

  // --- 3 CÂU VẬN DỤNG THỰC TIỄN ---
  {
    id: 1815,
    code: '18.15',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Trong kỹ thuật đúc chuông đồng hoặc đúc tượng, người ta thường pha thêm thiếc ($Sn$) vào đồng ($Cu$) tạo thành đồng thau/đồng điếu. Tác dụng của việc thay đổi cấu trúc tinh thể này là',
    options: [
      { key: 'A', text: 'Làm giảm nhiệt độ nóng chảy, tăng độ cứng và tạo âm thanh ngân vang cho chuông' },
      { key: 'B', text: 'Làm cho hợp kim trở nên mềm dẻo như đất nặn' },
      { key: 'C', text: 'Làm đồng dễ bị ăn mòn và xỉn màu nhanh' },
      { key: 'D', text: 'Làm tăng khả năng dẫn điện của dây dẫn' }
    ],
    correctOption: 'A',
    explanation: 'Pha $Sn$ làm xáo trộn mạng tinh thể $Cu$, làm giảm nhiệt độ nóng chảy để dễ đúc khuôn, đồng thời tăng độ cứng và độ ngân khi gõ.'
  },
  {
    id: 1816,
    code: '18.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Bóng đèn dây tóc incandescence truyền thống sử dụng dây tóc làm bằng kim loại Tungsten ($W$). Lựa chọn này dựa vào đặc tính mạng tinh thể nào của Tungsten?',
    options: [
      { key: 'A', text: 'Nhiệt độ nóng chảy cực kỳ cao ($3410^{\\circ}C$) do liên kết kim loại rất mạnh' },
      { key: 'B', text: 'Mạng tinh thể mềm dễ kéo sợi mảnh' },
      { key: 'C', text: 'Khả năng dẫn điện kém nhất trong các kim loại' },
      { key: 'D', text: 'Tính chống ăn mòn trong nước biển' }
    ],
    correctOption: 'A',
    explanation: 'Tungsten ($W$) có liên kết kim loại rất bền vững làm nhiệt độ nóng chảy cao nhất ($3410^{\\circ}C$), giúp dây tóc phát sáng mà không bị phát nổ/nóng chảy.'
  },
  {
    id: 1817,
    code: '18.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Tại sao khi uốn cong một thanh thiếc ($Sn$) tinh khiết ở nhiệt độ phòng, ta có thể nghe thấy tiếng rắc rắc nhỏ (tiếng "kêu" của thiếc)?',
    options: [
      { key: 'A', text: 'Do sự ma sát và biến dạng va chạm giữa các hạt tinh thể thiếc khi dịch chuyển trượt lên nhau' },
      { key: 'B', text: 'Do không khí bên trong thanh thiếc thoát ra' },
      { key: 'C', text: 'Do thiếc phản ứng với hơi nước trong không khí' },
      { key: 'D', text: 'Do lớp oxit ngoài vỏ bị vỡ vụn' }
    ],
    correctOption: 'A',
    explanation: 'Tiếng kêu của thiếc (tin cry) gây ra do sự trượt và biến dạng cơ học liên kết song tinh của các mạng tinh thể thiếc dưới lực cơ học.'
  },

  // --- 3 CÂU TÍNH TOÁN TƯ DUY ---
  {
    id: 1818,
    code: '18.18',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Một kim loại $M$ kết tinh theo dạng mạng lập phương tâm khối ($bcc$). Biết trong một ô cơ sở ($unit\\ cell$) lập phương tâm khối có chứa số nguyên tử $M$ tương đương bằng',
    options: [
      { key: 'A', text: '2 nguyên tử' },
      { key: 'B', text: '4 nguyên tử' },
      { key: 'C', text: '1 nguyên tử' },
      { key: 'D', text: '6 nguyên tử' }
    ],
    correctOption: 'A',
    explanation: 'Trong ô mạng $bcc$: 8 nguyên tử ở 8 đỉnh $\\times (1/8) = 1$ + 1 nguyên tử ở chính giữa tâm $= 2$ nguyên tử.'
  },
  {
    id: 1819,
    code: '18.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Trong một ô cơ sở của mạng tinh thể lập phương tâm mặt ($fcc$), số nguyên tử kim loại tương đương thuộc về ô cơ sở đó là',
    options: [
      { key: 'A', text: '4 nguyên tử' },
      { key: 'B', text: '2 nguyên tử' },
      { key: 'C', text: '6 nguyên tử' },
      { key: 'D', text: '8 nguyên tử' }
    ],
    correctOption: 'A',
    explanation: 'Trong ô mạng $fcc$: 8 đỉnh $\\times (1/8) = 1$ + 6 mặt $\\times (1/2) = 3 \\Rightarrow$ tổng cộng 4 nguyên tử.'
  },
  {
    id: 1820,
    code: '18.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Khối lượng riêng của kim loại Copper ($Cu$) là $8,96\\ g/cm^3$. Biết $Cu$ có khối lượng nguyên tử $M = 63,55\\ g/mol$ và kết tinh dạng $fcc$ (4 nguyên tử/ô cơ sở). Thể tích của một ô cơ sở tinh thể $Cu$ xấp xỉ là (Cho $N_A = 6,022 \\times 10^{23}$)',
    options: [
      { key: 'A', text: '$4,70 \\times 10^{-23}\\ cm^3$' },
      { key: 'B', text: '$2,35 \\times 10^{-23}\\ cm^3$' },
      { key: 'C', text: '$1,18 \\times 10^{-23}\\ cm^3$' },
      { key: 'D', text: '$9,40 \\times 10^{-23}\\ cm^3$' }
    ],
    correctOption: 'A',
    explanation: 'Khối lượng 1 ô cơ sở $= (4 \\times 63,55) / 6,022 \\times 10^{23} = 4,222 \\times 10^{-22}\\ g$. Thể tích $V = m / D = (4,222 \\times 10^{-22}) / 8,96 = 4,71 \\times 10^{-23}\\ cm^3$.'
  }
];

// Bài 19: Tính chất vật lí và tính chất hoá học của kim loại
export const lesson19Questions: Question[] = [
  // --- 6 CÂU NHẬN BIẾT ---
  {
    id: 1901,
    code: '19.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Dãy các kim loại được sắp xếp theo chiều **GIẢM DẦN** của độ dẫn điện là',
    options: [
      { key: 'A', text: '$Ag > Cu > Au > Al > Fe$' },
      { key: 'B', text: '$Fe > Al > Au > Cu > Ag$' },
      { key: 'C', text: '$Cu > Ag > Al > Au > Fe$' },
      { key: 'D', text: '$Ag > Au > Cu > Al > Fe$' }
    ],
    correctOption: 'A',
    explanation: 'Thứ tự dẫn điện giảm dần chuẩn: Bạc ($Ag$) > Đồng ($Cu$) > Vàng ($Au$) > Nhôm ($Al$) > Sắt ($Fe$).'
  },
  {
    id: 1902,
    code: '19.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Kim loại có độ cứng lớn nhất (có thể cắt được thuỷ tinh) là',
    options: [
      { key: 'A', text: 'Chromium ($Cr$)' },
      { key: 'B', text: 'Tungsten ($W$)' },
      { key: 'C', text: 'Iron ($Fe$)' },
      { key: 'D', text: 'Osmium ($Os$)' }
    ],
    correctOption: 'A',
    explanation: 'Chromium ($Cr$) là kim loại cứng nhất (độ cứng = 9 trên thang Mohs).'
  },
  {
    id: 1903,
    code: '19.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Tính chất hoá học đặc trưng chung của tất cả các kim loại là',
    options: [
      { key: 'A', text: 'Tính khử (dễ bị oxi hoá)' },
      { key: 'B', text: 'Tính oxi hoá (dễ bị khử)' },
      { key: 'C', text: 'Tính lưỡng tính' },
      { key: 'D', text: 'Tính trơ hoá học' }
    ],
    correctOption: 'A',
    explanation: 'Nguyên tử kim loại dễ nhường electron hóa trị $M \\rightarrow M^{n+} + ne$ nên có tính khử đặc trưng.'
  },
  {
    id: 1904,
    code: '19.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Kim loại nào sau đây **BỊ THỤ ĐỘNG HOÁ** (không phản ứng) trong dung dịch $HNO_3$ đặc, nguội và $H_2SO_4$ đặc, nguội?',
    options: [
      { key: 'A', text: '$Al, Fe, Cr$' },
      { key: 'B', text: '$Cu, Ag, Au$' },
      { key: 'C', text: '$Zn, Mg, Ca$' },
      { key: 'D', text: '$Na, K, Ba$' }
    ],
    correctOption: 'A',
    explanation: 'Các kim loại Nhôm ($Al$), Sắt ($Fe$), Crom ($Cr$) bị thụ động hoá trong $HNO_3$ đặc nguội và $H_2SO_4$ đặc nguội tạo màng oxit bảo vệ.'
  },
  {
    id: 1905,
    code: '19.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Kim loại nhẹ nhất (có khối lượng riêng nhỏ nhất $D = 0,534\\ g/cm^3$) là',
    options: [
      { key: 'A', text: 'Lithium ($Li$)' },
      { key: 'B', text: 'Sodium ($Na$)' },
      { key: 'C', text: 'Aluminium ($Al$)' },
      { key: 'D', text: 'Potassium ($K$)' }
    ],
    correctOption: 'A',
    explanation: 'Lithium ($Li$) có $D = 0,534\\ g/cm^3$, là kim loại nhẹ nhất.'
  },
  {
    id: 1906,
    code: '19.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Khi đốt nóng bột aluminium ($Al$) trong khí chlorine ($Cl_2$), sản phẩm muối thu được là',
    options: [
      { key: 'A', text: '$AlCl_3$' },
      { key: 'B', text: '$AlCl_2$' },
      { key: 'C', text: '$AlCl$' },
      { key: 'D', text: '$Al_2Cl_3$' }
    ],
    correctOption: 'A',
    explanation: '$2Al + 3Cl_2 \\xrightarrow{t^{\\circ}} 2AlCl_3$ (Aluminium chloride).'
  },

  // --- 8 CÂU THÔNG HIỂU ---
  {
    id: 1907,
    code: '19.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Dây dẫn điện cao thế ngoài trời thường làm bằng kim loại nhôm ($Al$) thay vì đồng ($Cu$) dù nhôm dẫn điện kém hơn đồng. Lý do chính là',
    options: [
      { key: 'A', text: 'Nhôm nhẹ hơn nhiều (khối lượng riêng nhỏ) và giá thành rẻ hơn đồng' },
      { key: 'B', text: 'Nhôm có độ cứng cao hơn đồng' },
      { key: 'C', text: 'Nhôm không bị không khí ăn mòn' },
      { key: 'D', text: 'Nhôm chịu nhiệt tốt hơn đồng' }
    ],
    correctOption: 'A',
    explanation: 'Nhôm có $D \\approx 2,7\\ g/cm^3$ (nhẹ bằng $1/3$ đồng), giúp giảm tải trọng treo trên cột điện cao thế và tiết kiệm chi phí.'
  },
  {
    id: 1908,
    code: '19.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho dãy các kim loại: $Na, Mg, Fe, Cu, Ag$. Số kim loại trong dãy phản ứng được với dung dịch $HCl$ giải phóng khí $H_2$ là',
    options: [
      { key: 'A', text: '3 kim loại ($Na, Mg, Fe$)' },
      { key: 'B', text: '2 kim loại ($Mg, Fe$)' },
      { key: 'C', text: '4 kim loại ($Na, Mg, Fe, Cu$)' },
      { key: 'D', text: '1 kim loại ($Na$)' }
    ],
    correctOption: 'A',
    explanation: '$Na, Mg, Fe$ đứng trước $H_2$ trong dãy hoạt động hoá học nên tác dụng với $HCl$ giải phóng $H_2$. ($Cu, Ag$ đứng sau $H_2$ không phản ứng).'
  },
  {
    id: 1909,
    code: '19.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Kim loại iron ($Fe$) tác dụng với dung dịch nào sau đây tạo thành muối **Iron(III)**?',
    options: [
      { key: 'A', text: 'Dung dịch $HNO_3$ loãng dư' },
      { key: 'B', text: 'Dung dịch $HCl$ loãng' },
      { key: 'C', text: 'Dung dịch $CuSO_4$' },
      { key: 'D', text: 'Dung dịch $H_2SO_4$ loãng' }
    ],
    correctOption: 'A',
    explanation: '$HNO_3$ loãng dư là chất oxi hoá mạnh $\\rightarrow$ đưa $Fe$ lên số oxi hoá tối đa $+3$: $Fe + 4HNO_3 \\rightarrow Fe(NO_3)_3 + NO + 2H_2O$.'
  },
  {
    id: 1910,
    code: '19.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho mẩu kim loại sodium ($Na$) vào cốc chứa dung dịch $CuSO_4$. Hiện tượng quan sát được là',
    options: [
      { key: 'A', text: 'Sủi bọt khí không màu và xuất hiện kết tủa màu xanh lam $Cu(OH)_2$' },
      { key: 'B', text: 'Kim loại màu đỏ $Cu$ bám trực tiếp vào mẩu sodium' },
      { key: 'C', text: 'Chỉ có mẩu sodium tan dần không có khí' },
      { key: 'D', text: 'Dung dịch bị đổi sang màu da cam' }
    ],
    correctOption: 'A',
    explanation: '$Na$ tác dụng mãnh liệt với $H_2O$ trước: $2Na + 2H_2O \\rightarrow 2NaOH + H_2\\uparrow$. Sau đó $2NaOH + CuSO_4 \\rightarrow Cu(OH)_2\\downarrow + Na_2SO_4$.'
  },
  {
    id: 1911,
    code: '19.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi nhiệt độ tăng lên, độ dẫn điện của hầu hết các kim loại biến đổi như thế nào?',
    options: [
      { key: 'A', text: 'Giảm đi, do các cation ở nút mạng dao động mạnh hơn làm cản trở dòng electron' },
      { key: 'B', text: 'Tăng lên, do electron di chuyển nhanh hơn' },
      { key: 'C', text: 'Không thay đổi' },
      { key: 'D', text: 'Tăng lên sau đó giảm đột ngột' }
    ],
    correctOption: 'A',
    explanation: 'Khi nhiệt độ tăng, các cation kim loại ở nút mạng dao động nhiệt mạnh hơn, va chạm cản trở sự di chuyển hướng dòng của electron tự do $\\Rightarrow$ độ dẫn điện giảm.'
  },
  {
    id: 1912,
    code: '19.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Phản ứng nào sau đây chứng minh tính khử của kim loại $Fe$ mạnh hơn kim loại $Cu$?',
    options: [
      { key: 'A', text: '$Fe + CuSO_4 \\rightarrow FeSO_4 + Cu$' },
      { key: 'B', text: '$Cu + 2FeCl_3 \\rightarrow CuCl_2 + 2FeCl_2$' },
      { key: 'C', text: '$Fe + 2HCl \\rightarrow FeCl_2 + H_2$' },
      { key: 'D', text: '$2Fe + 3Cl_2 \\rightarrow 2FeCl_3$' }
    ],
    correctOption: 'A',
    explanation: 'Phản ứng kim loại tự do $Fe$ đẩy $Cu^{2+}$ ra khỏi dung dịch muối chứng tỏ $Fe$ có tính khử mạnh hơn $Cu$.'
  },
  {
    id: 1913,
    code: '19.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cặp kim loại nào sau đây đều tan hoàn toàn trong dung dịch $NaOH$ dư giải phóng khí $H_2$?',
    options: [
      { key: 'A', text: '$Al$ và $Zn$' },
      { key: 'B', text: '$Fe$ và $Al$' },
      { key: 'C', text: '$Cu$ và $Zn$' },
      { key: 'D', text: '$Mg$ and $Al$' }
    ],
    correctOption: 'A',
    explanation: 'Cả Nhôm ($Al$) và Kẽm ($Zn$) có lớp oxit lưỡng tính tan trong kiềm kiềm tan $NaOH$ giải phóng $H_2$.'
  },
  {
    id: 1914,
    code: '19.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho phản ứng: $Cu + 2H_2SO_4\\ (đặc, nóng) \\rightarrow CuSO_4 + SO_2\\uparrow + 2H_2O$. Vai trò của $H_2SO_4$ trong phản ứng là',
    options: [
      { key: 'A', text: 'Vừa là chất oxi hoá, vừa là môi trường' },
      { key: 'B', text: 'Chỉ là chất oxi hoá' },
      { key: 'C', text: 'Chỉ là chất môi trường' },
      { key: 'D', text: 'Là chất khử' }
    ],
    correctOption: 'A',
    explanation: 'Có 1 mol $H_2SO_4$ nhận electron bị khử thành $SO_2$ (chất oxi hoá) và 1 mol $H_2SO_4$ tạo gốc $SO_4^{2-}$ trong muối $CuSO_4$ (môi trường).'
  },

  // --- 3 CÂU VẬN DỤNG THỰC TIỄN ---
  {
    id: 1915,
    code: '19.15',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Tại sao không nên dùng dụng cụ làm bằng nhôm ($Al$) để chứa đựng vôi ăn, nước vôi trong ($Ca(OH)_2$) hoặc dung dịch xà phòng có tính kiềm?',
    options: [
      { key: 'A', text: 'Lớp màng bảo vệ $Al_2O_3$ bị kiềm hoà tan, sau đó $Al$ phản ứng với kiềm làm hỏng dụng cụ' },
      { key: 'B', text: 'Nhôm bị oxi hoá bởi không khí tạo độc tố' },
      { key: 'C', text: 'Dụng cụ nhôm bị giòn và dễ gãy' },
      { key: 'D', text: 'Nhôm làm mất màu xà phòng' }
    ],
    correctOption: 'A',
    explanation: '$Al_2O_3 + 2OH^{-} \\rightarrow 2AlO_2^{-} + H_2O$. Sau khi mất màng oxit, $Al + OH^{-} + H_2O \\rightarrow AlO_2^{-} + 3/2 H_2$ làm thủng hỏng nồi nhôm.'
  },
  {
    id: 1916,
    code: '19.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Thuỷ ngân ($Hg$) là kim loại rất độc, nếu vô tình làm vỡ nhiệt kế thuỷ ngân trong phòng, cách xử lí hoá học an toàn và nhanh nhất là',
    options: [
      { key: 'A', text: 'Rắc bột lưu huỳnh ($S$) lên giọt thuỷ ngân để tạo thành $HgS$ không độc rồi quét dọn' },
      { key: 'B', text: 'Rưới dung dịch $HCl$ lên nhiệt kế bị vỡ' },
      { key: 'C', text: 'Dùng máy hút bụi hút sạch thuỷ ngân' },
      { key: 'D', text: 'Đổ nước nóng lên để thuỷ ngân bay hơi đi' }
    ],
    correctOption: 'A',
    explanation: 'Thuỷ ngân phản ứng với lưu huỳnh ngay ở nhiệt độ phòng: $Hg + S \\rightarrow HgS\\downarrow$ (Cinnabar) dạng chất rắn không độc, dễ gom dọn.'
  },
  {
    id: 1917,
    code: '19.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Để dát mỏng lá vàng ($Au$) cực kỳ mỏng ứng dụng làm tranh dát vàng hoặc thếp vàng tượng Phật, nghệ nhân tận dụng tính chất vật lí nào nổi bật nhất của vàng?',
    options: [
      { key: 'A', text: 'Tính dẻo cực cao (1 gram vàng có thể kéo thành sợi dài 3km hoặc dát mỏng $0,0001\\ mm$)' },
      { key: 'B', text: 'Độ cứng cao nhất' },
      { key: 'C', text: 'Khả năng dẫn điện tốt nhất' },
      { key: 'D', text: 'Tính dễ bay hơi ở nhiệt độ thấp' }
    ],
    correctOption: 'A',
    explanation: 'Vàng ($Au$) là kim loại có tính dẻo cao nhất trong tất cả các kim loại.'
  },

  // --- 3 CÂU TÍNH TOÁN TƯ DUY ---
  {
    id: 1918,
    code: '19.18',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Hòa tan hoàn toàn $5,4\\ g$ bột nhôm ($Al$) vào dung dịch $HCl$ dư. Thể tích khí $H_2$ (đkc, $25^{\\circ}C, 1\\ bar$, giả thiết $1\\ mol = 24,79\\ L$) thu được là',
    options: [
      { key: 'A', text: '$7,437\\ L$' },
      { key: 'B', text: '$4,958\\ L$' },
      { key: 'C', text: '$3,7185\\ L$' },
      { key: 'D', text: '$2,479\\ L$' }
    ],
    correctOption: 'A',
    explanation: '$n_{Al} = 5,4 / 27 = 0,2\\ mol$. $2Al + 6HCl \\rightarrow 2AlCl_3 + 3H_2 \\Rightarrow n_{H_2} = 1,5 \\times 0,2 = 0,3\\ mol$. $V_{H_2} = 0,3 \\times 24,79 = 7,437\\ L$.'
  },
  {
    id: 1919,
    code: '19.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho $10\\ g$ hỗn hợp gồm $Fe$ và $Cu$ tác dụng với dung dịch $HCl$ dư thu được $2,479\\ L$ khí $H_2$ (đkc). Phần trăm khối lượng của $Cu$ trong hỗn hợp ban đầu là (Cho $Fe = 56, Cu = 64$)',
    options: [
      { key: 'A', text: '$44,0\\%' },
      { key: 'B', text: '$56,0\\%' },
      { key: 'C', text: '$32,0\\%' },
      { key: 'D', text: '$68,0\\%' }
    ],
    correctOption: 'A',
    explanation: 'Chỉ $Fe$ phản ứng với $HCl$: $Fe + 2HCl \\rightarrow FeCl_2 + H_2$. $n_{H_2} = 2,479 / 24,79 = 0,1\\ mol \\Rightarrow n_{Fe} = 0,1\\ mol \\Rightarrow m_{Fe} = 5,6\\ g$. $m_{Cu} = 10 - 5,6 = 4,4\\ g \\Rightarrow \\%Cu = 44,0\\%$.'
  },
  {
    id: 1920,
    code: '19.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Khử hoàn toàn $16\\ g$ $Fe_2O_3$ bằng khí $CO$ dư ở nhiệt độ cao. Khối lượng kim loại $Fe$ thu được là (Cho $Fe = 56, O = 16$)',
    options: [
      { key: 'A', text: '$11,2\\ g$' },
      { key: 'B', text: '$5,6\\ g$' },
      { key: 'C', text: '$8,4\\ g$' },
      { key: 'D', text: '$14,0\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{Fe_2O_3} = 16 / 160 = 0,1\\ mol$. $Fe_2O_3 + 3CO \\xrightarrow{t^{\\circ}} 2Fe + 3CO_2$. $n_{Fe} = 2 \\times 0,1 = 0,2\\ mol \\Rightarrow m_{Fe} = 0,2 \\times 56 = 11,2\\ g$.'
  }
];

// Bài 20: Kim loại trong tự nhiên và phương pháp tách kim loại
export const lesson20Questions: Question[] = [
  // --- 6 CÂU NHẬN BIẾT ---
  {
    id: 2001,
    code: '20.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Thành phần hoá học chính của quặng bauxite dùng để sản xuất nhôm là',
    options: [
      { key: 'A', text: '$Al_2O_3\\cdot 2H_2O$' },
      { key: 'B', text: '$Fe_2O_3$' },
      { key: 'C', text: '$Fe_3O_4$' },
      { key: 'D', text: '$CuFeS_2$' }
    ],
    correctOption: 'A',
    explanation: 'Quặng bauxite chứa thành phần chính là Aluminium oxide nhậm nước $Al_2O_3\\cdot nH_2O$.'
  },
  {
    id: 2002,
    code: '20.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Phương pháp nhiệt luyện thường dùng các chất khử như $CO, C, H_2, Al$ để khử các oxide kim loại ở nhiệt độ cao. Phương pháp này áp dụng điều chế kim loại',
    options: [
      { key: 'A', text: 'mức độ hoạt động trung bình và yếu (sau $Al$)' },
      { key: 'B', text: 'hoạt động mạnh ($Na, K, Ca, Al$)' },
      { key: 'C', text: 'tất cả các kim loại' },
      { key: 'D', text: 'chỉ riêng kim loại kiềm' }
    ],
    correctOption: 'A',
    explanation: 'Phương pháp nhiệt luyện chỉ dùng để tách các kim loại mức độ hoạt động trung bình và yếu (đứng sau $Al$ trong dãy hoạt động).'
  },
  {
    id: 2003,
    code: '20.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Quặng hematite đỏ chứa thành phần hợp chất chính của sắt là',
    options: [
      { key: 'A', text: '$Fe_2O_3$' },
      { key: 'B', text: '$Fe_3O_4$' },
      { key: 'C', text: '$FeCO_3$' },
      { key: 'D', text: '$FeS_2$' }
    ],
    correctOption: 'A',
    explanation: 'Quặng hematite đỏ chứa $Fe_2O_3$ khan, hematite nâu chứa $Fe_2O_3\\cdot nH_2O$.'
  },
  {
    id: 2004,
    code: '20.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Phương pháp thuỷ luyện (hoà tan bằng dung dịch rồi dùng kim loại mạnh đẩy kim loại yếu) thích hợp điều chế kim loại',
    options: [
      { key: 'A', text: 'Hoạt động yếu (như $Cu, Ag, Au$)' },
      { key: 'B', text: 'Hoạt động rất mạnh ($Na, K$)' },
      { key: 'C', text: 'Kim loại kiềm thổ ($Ca, Ba$)' },
      { key: 'D', text: 'Tất cả kim loại trong bảng tuần hoàn' }
    ],
    correctOption: 'A',
    explanation: 'Phương pháp thuỷ luyện dùng để tách các kim loại hoạt động yếu như $Cu, Ag, Au$.'
  },
  {
    id: 2005,
    code: '20.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Các kim loại quý như $Au, Pt$ thường tồn tại trong tự nhiên ở dạng nào?',
    options: [
      { key: 'A', text: 'Đơn chất (kim loại tự do)' },
      { key: 'B', text: 'Hợp chất oxide' },
      { key: 'C', text: 'Hợp chất sulfide' },
      { key: 'D', text: 'Hợp chất silicate' }
    ],
    correctOption: 'A',
    explanation: 'Vàng ($Au$) và Bạch kim ($Pt$) rất kém hoạt động hoá học nên tồn tại trong tự nhiên dưới dạng đơn chất.'
  },
  {
    id: 2006,
    code: '20.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Nguyên tắc chung để điều chế kim loại từ hợp chất của nó là',
    options: [
      { key: 'A', text: 'Khử cation kim loại thành nguyên tử kim loại ($M^{n+} + ne \\rightarrow M$)' },
      { key: 'B', text: 'Oxi hoá cation kim loại thành nguyên tử' },
      { key: 'C', text: 'Nhiệt phân huỷ hoàn toàn kim loại' },
      { key: 'D', text: 'Oxi hoá nguyên tử kim loại thành ion' }
    ],
    correctOption: 'A',
    explanation: 'Nguyên tắc điều chế kim loại là giảm số oxi hoá của ion kim loại $M^{n+}$ về 0 bằng quá trình khử.'
  },

  // --- 8 CÂU THÔNG HIỂU ---
  {
    id: 2007,
    code: '20.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Phản ứng nhiệt nhôm dùng để hàn đường ray tàu hoả là phản ứng giữa bột nhôm ($Al$) với',
    options: [
      { key: 'A', text: '$Fe_2O_3$' },
      { key: 'B', text: '$CuO$' },
      { key: 'C', text: '$MgO$' },
      { key: 'D', text: '$CaO$' }
    ],
    correctOption: 'A',
    explanation: '$2Al + Fe_2O_3 \\xrightarrow{t^{\\circ}} Al_2O_3 + 2Fe$ (sắt nóng chảy nhiệt độ cao nung chảy nối liền đường ray).'
  },
  {
    id: 2008,
    code: '20.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi thổi khí $CO$ qua ống sứ nung nóng chứa hỗn hợp $Al_2O_3, CuO, Fe_2O_3, MgO$, chất rắn còn lại trong ống sứ sau phản ứng gồm',
    options: [
      { key: 'A', text: '$Al_2O_3, Cu, Fe, MgO$' },
      { key: 'B', text: '$Al, Cu, Fe, Mg$' },
      { key: 'C', text: '$Al_2O_3, Cu, Fe_2O_3, MgO$' },
      { key: 'D', text: '$Al_2O_3, CuO, Fe, MgO$' }
    ],
    correctOption: 'A',
    explanation: 'Khí $CO$ chỉ khử được các oxide kim loại đứng sau $Al$ (đó là $CuO \\rightarrow Cu$ và $Fe_2O_3 \\rightarrow Fe$). $Al_2O_3$ và $MgO$ giữ nguyên.'
  },
  {
    id: 2009,
    code: '20.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Để thu hồi $Ag$ từ dung dịch phế liệu $AgNO_3$ bằng phương pháp thuỷ luyện, kim loại thích hợp nên chọn là',
    options: [
      { key: 'A', text: 'Bột sắt ($Fe$) hoặc bột đồng ($Cu$)' },
      { key: 'B', text: 'Mẩu sodium ($Na$)' },
      { key: 'C', text: 'Mẩu calcium ($Ca$)' },
      { key: 'D', text: 'Bột vàng ($Au$)' }
    ],
    correctOption: 'A',
    explanation: 'Nên dùng kim loại mạnh hơn $Ag$ nhưng không tác dụng với nước ở điều kiện thường như $Fe$ hoặc $Cu$ để đẩy $Ag^{+}$ ra khỏi dung dịch.'
  },
  {
    id: 2010,
    code: '20.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Tại sao kim loại kẽm ($Zn$) có thể được điều chế bằng phương pháp nhiệt luyện ($ZnO + C \\xrightarrow{t^{\\circ}} Zn + CO$), còn magnesium ($Mg$) thì không thể điều chế bằng cách dùng $C$ khử $MgO$?',
    options: [
      { key: 'A', text: 'Vì $Mg$ là kim loại hoạt động mạnh hơn $Al$, liên kết $Mg-O$ quá bền không bị $C$ khử' },
      { key: 'B', text: 'Vì $Zn$ là kim loại phi kim' },
      { key: 'C', text: 'Vì $MgO$ dễ bay hơi' },
      { key: 'D', text: 'Vì $C$ phản ứng với $Mg$ tạo hợp chất độc' }
    ],
    correctOption: 'A',
    explanation: 'Nhiệt luyện chỉ áp dụng cho oxide kim loại đứng sau $Al$. $Mg$ đứng trước $Al$ nên $MgO$ không bị $C$ hay $CO$ khử.'
  },
  {
    id: 2011,
    code: '20.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Phương pháp tái chế nhôm phế liệu tiêu sinh bao nhiêu năng lượng so với sản xuất nhôm mới từ quặng bauxite?',
    options: [
      { key: 'A', text: 'Chỉ tiêu tốn khoảng $5\\%$ năng lượng so với sản xuất từ quặng bauxite' },
      { key: 'B', text: 'Tiêu tốn $50\\%$ năng lượng' },
      { key: 'C', text: 'Tiêu tốn gấp đôi năng lượng' },
      { key: 'D', text: 'Bằng $100\\%$ năng lượng' }
    ],
    correctOption: 'A',
    explanation: 'Tái chế nhôm chỉ cần nấu chảy nhôm phế liệu, tiết kiệm tới $95\\%$ năng lượng điện so với điện phân chảy $Al_2O_3$.'
  },
  {
    id: 2012,
    code: '20.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Trong lò cao luyện gang, đá vôi ($CaCO_3$) được thêm vào nhằm mục đích chính là',
    options: [
      { key: 'A', text: 'Tạo xỉ $CaSiO_3$ để loại bỏ tạp chất xỉ $SiO_2$ có trong quặng' },
      { key: 'B', text: 'Cung cấp $O_2$ đốt cháy than coke' },
      { key: 'C', text: 'Trực tiếp khử $Fe_2O_3$ thành $Fe$' },
      { key: 'D', text: 'Giảm nhiệt độ trong lò cao' }
    ],
    correctOption: 'A',
    explanation: '$CaCO_3 \\rightarrow CaO + CO_2$. Sau đó $CaO + SiO_2 \\rightarrow CaSiO_3$ (xỉ nhẹ nổi lên trên bảo vệ gang lỏng).'
  },
  {
    id: 2013,
    code: '20.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi điều chế magnesium ($Mg$) trong công nghiệp, người ta tiến hành điện phân nóng chảy hợp chất nào?',
    options: [
      { key: 'A', text: '$MgCl_2$' },
      { key: 'B', text: '$MgO$' },
      { key: 'C', text: '$MgCO_3$' },
      { key: 'D', text: '$Mg(NO_3)_2$' }
    ],
    correctOption: 'A',
    explanation: 'Điện phân nóng chảy $MgCl_2 \\xrightarrow{dpnc} Mg + Cl_2\\uparrow$. (MgO có nhiệt độ nóng chảy quá cao nên không chọn).'
  },
  {
    id: 1014,
    code: '20.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khí $CO$ được dùng để khử $Fe_2O_3$ trong lò cao. Phương trình hóa học của phản ứng là',
    options: [
      { key: 'A', text: '$Fe_2O_3 + 3CO \\xrightarrow{t^{\\circ}} 2Fe + 3CO_2$' },
      { key: 'B', text: '$Fe_2O_3 + CO \\xrightarrow{t^{\\circ}} 2FeO + CO_2$' },
      { key: 'C', text: '$Fe_2O_3 + 3C \\xrightarrow{t^{\\circ}} 2Fe + 3CO$' },
      { key: 'D', text: '$Fe_2O_3 + 2CO \\xrightarrow{t^{\\circ}} 2Fe + 2CO_2$' }
    ],
    correctOption: 'A',
    explanation: 'Khí $CO$ khử $Fe_2O_3$ ở nhiệt độ cao thành $Fe$ và $CO_2$.'
  },

  // --- 3 CÂU VẬN DỤNG THỰC TIỄN ---
  {
    id: 2015,
    code: '20.15',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Tách vàng ($Au$) từ quặng quặng vàng nghèo bằng phương pháp xyanua hoá ($Cyanidation$) dựa trên phản ứng tạo phức tan $K[Au(CN)_2]$ sau đó dùng chất nào để thu hồi vàng rắn?',
    options: [
      { key: 'A', text: 'Bột kẽm ($Zn$)' },
      { key: 'B', text: 'Bột đồng ($Cu$)' },
      { key: 'C', text: 'Khí $CO$' },
      { key: 'D', text: 'Dung dịch $HCl$' }
    ],
    correctOption: 'A',
    explanation: '$2K[Au(CN)_2] + Zn \\rightarrow K_2[Zn(CN)_4] + 2Au\\downarrow$. Bột kẽm đẩy vàng ra khỏi phức chất cyanide.'
  },
  {
    id: 2016,
    code: '20.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Bùn đỏ (Red mud) là chất thải nguy hại phát sinh từ quá trình tinh chế quặng bauxite bằng công nghệ Bayer để sản xuất nhôm. Độ độc hại nguy hiểm nhất của bùn đỏ là',
    options: [
      { key: 'A', text: 'Tính kiềm rất cao ($pH \\approx 11 - 13$) chứa $NaOH$ dư và oxit sắt kim loại nặng' },
      { key: 'B', text: 'Chứa chất phóng xạ nguyên tử' },
      { key: 'C', text: 'Dễ cháy nổ tự phát' },
      { key: 'D', text: 'Phát ra khí độc $SO_2$' }
    ],
    correctOption: 'A',
    explanation: 'Bùn đỏ rửa ra từ dung dịch $NaOH$ có độ kiềm cao, nguy cơ gây hoại tử đất và nguồn nước nếu tràn rò rỉ.'
  },
  {
    id: 2017,
    code: '20.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Hiện nay nhiều quốc gia khuyến khích gom phân loại rác thải đồ lon bia nhôm, vỏ hộp sữa, dây điện sắt thép. Lợi ích môi trường lớn nhất của tái chế kim loại là',
    options: [
      { key: 'A', text: 'Tiết kiệm tài nguyên khoáng sản quặng, giảm lượng khí phát thải $CO_2$ và rác thải bãi lấp' },
      { key: 'B', text: 'Làm tăng giá bán kim loại mới' },
      { key: 'C', text: 'Tạo ra các kim loại có tính chất hóa học mới' },
      { key: 'D', text: 'Không tốn bất kỳ chi phí nào' }
    ],
    correctOption: 'A',
    explanation: 'Tái chế kim loại giảm khai thác quặng thô, hạn chế tàn phá rừng cạn kiệt tài nguyên và cắt giảm $CO_2$.'
  },

  // --- 3 CÂU TÍNH TOÁN TƯ DUY ---
  {
    id: 2018,
    code: '20.18',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Để điều chế được $11,2\\ tonnes$ kim loại sắt ($Fe$) từ quặng chứa $80\\%$ $Fe_2O_3$ về khối lượng (hiệu suất quá trình đạt $100\\%$), khối lượng quặng cần dùng là (Cho $Fe = 56, O = 16$)',
    options: [
      { key: 'A', text: '$20,0\\ tonnes$' },
      { key: 'B', text: '$16,0\\ tonnes$' },
      { key: 'C', text: '$25,0\\ tonnes$' },
      { key: 'D', text: '$12,8\\ tonnes$' }
    ],
    correctOption: 'A',
    explanation: '$m_{Fe_2O_3} = 11,2 \\times (160 / 112) = 16\\ tonnes$. $m_{quặng} = 16 / 0,8 = 20,0\\ tonnes$.'
  },
  {
    id: 2019,
    code: '20.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Nhiệt nhôm hoàn toàn $a$ gram hỗn hợp gồm $Al$ và $Fe_2O_3$ thu được chất rắn $Y$. Cho $Y$ tác dụng với dung dịch $NaOH$ dư thu được $3,7185\\ L$ khí $H_2$ (đkc). Khối lượng $Al$ còn dư trong $Y$ là',
    options: [
      { key: 'A', text: '$2,7\\ g$' },
      { key: 'B', text: '$5,4\\ g$' },
      { key: 'C', text: '$1,35\\ g$' },
      { key: 'D', text: '$4,05\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{H_2} = 3,7185 / 24,79 = 0,15\\ mol$. $Al_{dư} + NaOH + H_2O \\rightarrow NaAlO_2 + 1,5 H_2 \\Rightarrow n_{Al\\ dư} = 0,15 / 1,5 = 0,1\\ mol \\Rightarrow m_{Al\\ dư} = 0,1 \\times 27 = 2,7\\ g$.'
  },
  {
    id: 2020,
    code: '20.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Khử hoàn toàn $m$ gram hỗn hợp gồm $CuO$ và $Fe_2O_3$ bằng khí $CO$ dư ở nhiệt độ cao thu được $13,6\\ g$ hỗn hợp kim loại $Cu, Fe$ và $4,958\\ L$ khí $CO_2$ (đkc). Giá trị của $m$ là',
    options: [
      { key: 'A', text: '$16,8\\ g$' },
      { key: 'B', text: '$15,2\\ g$' },
      { key: 'C', text: '$18,4\\ g$' },
      { key: 'D', text: '$20,0\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{CO_2} = 4,958 / 24,79 = 0,2\\ mol = n_{O\\ trong\\ oxide}$. $m = m_{kim\\ loại} + m_{O} = 13,6 + 0,2 \\times 16 = 13,6 + 3,2 = 16,8\\ g$.'
  }
];

// Bài 21: Hợp kim
export const lesson21Questions: Question[] = [
  // --- 6 CÂU NHẬN BIẾT ---
  {
    id: 2101,
    code: '21.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Hợp kim là vật liệu kim loại có chứa một kim loại cơ bản và',
    options: [
      { key: 'A', text: 'một số kim loại khác hoặc phi kim' },
      { key: 'B', text: 'chỉ các chất khí trơ' },
      { key: 'C', text: 'chỉ các hợp chất hữu cơ' },
      { key: 'D', text: 'duy nhất một phi kim' }
    ],
    correctOption: 'A',
    explanation: 'Định nghĩa hợp kim: chứa một kim loại gốc và một hay nhiều kim loại hoặc phi kim khác.'
  },
  {
    id: 2102,
    code: '21.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Thép không gỉ (Inox) dùng chế tạo dụng cụ y tế và đồ bếp có chứa hàm lượng kim loại nào chính giúp chống ăn mòn?',
    options: [
      { key: 'A', text: 'Chromium ($Cr \\ge 10,5\\%$) và Nickel ($Ni$)' },
      { key: 'B', text: 'Copper ($Cu$) và Zinc ($Zn$)' },
      { key: 'C', text: 'Aluminium ($Al$) và Magnesium ($Mg$)' },
      { key: 'D', text: 'Lead ($Pb$) và Tin ($Sn$)' }
    ],
    correctOption: 'A',
    explanation: 'Inox là hợp kim của sắt chứa ít nhất $10,5\\%$ Chromium ($Cr$) và Nickel ($Ni$) tạo màng thụ động chống gỉ.'
  },
  {
    id: 2103,
    code: '21.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Đồng thau (Brass) là hợp kim phổ biến của hai kim loại nào?',
    options: [
      { key: 'A', text: 'Copper ($Cu$) và Zinc ($Zn$)' },
      { key: 'B', text: 'Copper ($Cu$) và Tin ($Sn$)' },
      { key: 'C', text: 'Iron ($Fe$) và Carbon ($C$)' },
      { key: 'D', text: 'Aluminium ($Al$) và Copper ($Cu$)' }
    ],
    correctOption: 'A',
    explanation: 'Đồng thau là hợp kim của Đồng ($Cu$) và Kẽm ($Zn$).'
  },
  {
    id: 2104,
    code: '21.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Thành phần phần trăm khối lượng carbon ($C$) trong **Gang** (Cast iron) là',
    options: [
      { key: 'A', text: 'Từ $2\\%$ đến $5\\%$' },
      { key: 'B', text: 'Dưới $2\\%$' },
      { key: 'C', text: 'Trên $10\\%$' },
      { key: 'D', text: 'Từ $0,01\\%$ đến $0,1\\%$' }
    ],
    correctOption: 'A',
    explanation: 'Gang là hợp kim $Fe - C$ chứa $2\\% - 5\\%$ khối lượng carbon (Thép chứa $< 2\\% C$).'
  },
  {
    id: 2105,
    code: '21.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Duralumin (Đuy-ra) là hợp kim siêu nhẹ, bền dùng làm vỏ máy bay có thành phần kim loại chính là',
    options: [
      { key: 'A', text: 'Aluminium ($Al \\approx 94\\%$) kết hợp $Cu, Mg, Mn$' },
      { key: 'B', text: 'Iron ($Fe \\approx 90\\%$) kết hợp $Cr$' },
      { key: 'C', text: 'Titanium ($Ti$) kết hợp $Au$' },
      { key: 'D', text: 'Zinc ($Zn$) kết hợp $Pb$' }
    ],
    correctOption: 'A',
    explanation: 'Duralumin là hợp kim của Nhôm ($Al$) với $Cu, Mg, Mn$ siêu nhẹ và chịu lực rất cao.'
  },
  {
    id: 2106,
    code: '21.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'So với kim loại nguyên chất ban đầu, hợp kim thường có đặc tính gì nổi bật hơn?',
    options: [
      { key: 'A', text: 'Độ cứng cao hơn, nhiệt độ nóng chảy thấp hơn và độ bền cơ học tốt hơn' },
      { key: 'B', text: 'Độ dẫn điện tốt hơn rất nhiều' },
      { key: 'C', text: 'Mềm dẻo hơn dễ nóng chảy hơn' },
      { key: 'D', text: 'Tính khử hóa học mạnh hơn' }
    ],
    correctOption: 'A',
    explanation: 'Sự xuất hiện các nguyên tử khác làm sai lệch mạng tinh thể, làm hợp kim cứng hơn, bền hơn và nhiệt độ nóng chảy thấp hơn.'
  },

  // --- 8 CÂU THÔNG HIỂU ---
  {
    id: 2107,
    code: '21.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Sự khác biệt chính về thành phần và tính chất giữa Gang và Thép là',
    options: [
      { key: 'A', text: 'Gang chứa nhiều carbon hơn ($2-5\\%$) nên cứng và giòn; Thép chứa ít carbon hơn ($<2\\%$) nên dẻo và đàn hồi tốt hơn' },
      { key: 'B', text: 'Gang chứa đồng, thép chứa nhôm' },
      { key: 'C', text: 'Gang dẻo hơn thép' },
      { key: 'D', text: 'Gang chống gỉ tốt hơn thép' }
    ],
    correctOption: 'A',
    explanation: 'Hàm lượng Carbon quyết định: Carbon càng cao (Gang) thì càng cứng và giòn; Carbon thấp (Thép) thì dẻo và dễ gia công cơ khí.'
  },
  {
    id: 2108,
    code: '21.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Tại sao hợp kim solder (thiếc chì) lại được dùng để hàn các mạch điện tử?',
    options: [
      { key: 'A', text: 'Vì có nhiệt độ nóng chảy thấp (khoảng $183^{\\circ}C$) thấp hơn cả thiếc và chì nguyên chất, dễ nóng chảy bằng mỏ hàn' },
      { key: 'B', text: 'Vì không dẫn điện' },
      { key: 'C', text: 'Vì có màu vàng sáng' },
      { key: 'D', text: 'Vì độ cứng cực kỳ lớn' }
    ],
    correctOption: 'A',
    explanation: 'Hợp kim eutectic $Sn - Pb$ có nhiệt độ nóng chảy thấp giúp tan chảy nhanh khi đưa mỏ hàn vào mà không làm hỏng linh kiện bán dẫn.'
  },
  {
    id: 2109,
    code: '21.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Thành phần hợp kim Vàng 18K (18 Karat) dùng làm đồ trang sức có tỉ lệ vàng nguyên chất ($Au$) chiếm',
    options: [
      { key: 'A', text: '$75,0\\%$' },
      { key: 'B', text: '$99,99\\%$' },
      { key: 'C', text: '$50,0\\%' },
      { key: 'D', text: '$24,0\\%' }
    ],
    correctOption: 'A',
    explanation: 'Vàng 24K là $100\\%$ tinh khiết. Vàng 18K có tỉ lệ $18/24 = 75\\%$ vàng nguyên chất, $25\\%$ là $Cu, Ag$ để tăng độ cứng.'
  },
  {
    id: 2110,
    code: '21.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Trong công nghiệp luyện kim, nguyên liệu chính để sản xuất Thép trong lò Betxme/LĐ là',
    options: [
      { key: 'A', text: 'Gang trắng (hoặc gang xám), thép phế liệu và khí $O_2$' },
      { key: 'B', text: 'Quặng bauxite và cryolite' },
      { key: 'C', text: 'Quặng hematite và than chì' },
      { key: 'D', text: 'Đồng phế liệu và kẽm' }
    ],
    correctOption: 'A',
    explanation: 'Sản xuất thép là quá trình oxy hoá bớt hàm lượng Carbon trong Gang lỏng từ $2-5\\%$ xuống dưới $2\\%$ nhờ khí $O_2$.'
  },
  {
    id: 2111,
    code: '21.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Hợp kim Nitinol ($Ti - Ni$) thuộc loại vật liệu thông minh có tính chất đặc biệt nào?',
    options: [
      { key: 'A', text: 'Khả năng ghi nhớ hình dạng (Shape memory alloy) trở lại hình dạng ban đầu khi gia nhiệt' },
      { key: 'B', text: 'Tự phát sáng trong đêm' },
      { key: 'C', text: 'Độ dẫn điện siêu dẫn ở nhiệt độ phòng' },
      { key: 'D', text: 'Khả năng biến thành chất lỏng ở $0^{\\circ}C$' }
    ],
    correctOption: 'A',
    explanation: 'Nitinol là hợp kim ghi nhớ hình dạng, ứng dụng làm stent mạch máu y tế và gọng kính thông minh.'
  },
  {
    id: 2112,
    code: '21.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Hợp kim của đồng với thiếc ($Cu - Sn$) có màu nâu sẫm, độ bền cao dùng đúc tượng và chuông được gọi là',
    options: [
      { key: 'A', text: 'Đồng điếu (Bronze)' },
      { key: 'B', text: 'Đồng thau (Brass)' },
      { key: 'C', text: 'Inox' },
      { key: 'D', text: 'Gang xám' }
    ],
    correctOption: 'A',
    explanation: '$Cu - Sn$ là Đồng điếu (Bronze), khác với $Cu - Zn$ là Đồng thau (Brass).'
  },
  {
    id: 2113,
    code: '21.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Tính chất hoá học của hợp kim phụ thuộc vào',
    options: [
      { key: 'A', text: 'Tính chất hoá học của các đơn chất tham gia tạo nên hợp kim' },
      { key: 'B', text: 'Chỉ riêng kim loại gốc' },
      { key: 'C', text: 'Hoàn toàn thay đổi biến mất tính chất ban đầu' },
      { key: 'D', text: 'Chỉ các phi kim tham gia' }
    ],
    correctOption: 'A',
    explanation: 'Tính chất hoá học của hợp kim tương tự tính chất hoá học của các kim loại/phi kim thành phần.'
  },
  {
    id: 2114,
    code: '21.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Gang xám khác với Gang trắng ở chỗ carbon trong gang xám tồn tại ở dạng',
    options: [
      { key: 'A', text: 'Graphite (than chì) tự do, làm gang xám dễ gia công gọt gọt' },
      { key: 'B', text: 'Hợp chất $Fe_3C$ (Cementite)' },
      { key: 'C', text: 'Khí $CO_2$ hòa tan' },
      { key: 'D', text: 'Kim cương cực cứng' }
    ],
    correctOption: 'A',
    explanation: 'Gang xám chứa carbon ở dạng vảy graphite tự do nên mềm hơn gang trắng (chứa $Fe_3C$), dễ đúc bệ máy.'
  },

  // --- 3 CÂU VẬN DỤNG THỰC TIỄN ---
  {
    id: 2115,
    code: '21.15',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Răng giả cấy ghép Implant y tế cao cấp được làm từ hợp kim Titanium ($Ti$) nhờ ưu điểm vượt trội nào?',
    options: [
      { key: 'A', text: 'Trơ hoá học hoàn toàn, độ tương thích sinh học cao không bị cơ thể thải ghép' },
      { key: 'B', text: 'Giá thành rẻ nhất' },
      { key: 'C', text: 'Dễ bị tan trong nước bọt' },
      { key: 'D', text: 'Có khả năng phát sáng' }
    ],
    correctOption: 'A',
    explanation: 'Titanium có màng oxit trơ tuyệt đối, không gây dị ứng, tích hợp hoàn hảo với xương hàm con người.'
  },
  {
    id: 2116,
    code: '21.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Vỏ thân máy bay chở khách hiện đại Boeing 787 dùng nhiều hợp kim Duralumin ($Al-Cu-Mg$). Ưu điểm quan trọng nhất giúp tiết kiệm nhiên liệu bay là',
    options: [
      { key: 'A', text: 'Tỉ xẩu giữa độ bền cơ học và khối lượng riêng rất lớn (siêu nhẹ mà cực kỳ cứng)' },
      { key: 'B', text: 'Không bị nóng lên khi bay' },
      { key: 'C', text: 'Giá rẻ hơn thép thường' },
      { key: 'D', text: 'Có thể tự động thay đổi màu sắc' }
    ],
    correctOption: 'A',
    explanation: 'Duralumin có khối lượng riêng nhẹ bằng $1/3$ thép nhưng độ bền tương đương thép, giúp máy bay giảm trọng lượng cất cánh.'
  },
  {
    id: 2117,
    code: '21.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Để làm vỏ đồng hồ đeo tay sang trọng chống xước cao, người ta dùng thép Inox 316L. Kí hiệu 316L chứa hàm lượng molipden ($Mo$) giúp chống ăn mòn đặc biệt trong môi trường nào?',
    options: [
      { key: 'A', text: 'Nước biển mặn và mồ hôi muối của con người' },
      { key: 'B', text: 'Axit $H_2SO_4$ đặc nóng' },
      { key: 'C', text: 'Môi trường kiềm đậm đặc' },
      { key: 'D', text: 'Khí flo độc hại' }
    ],
    correctOption: 'A',
    explanation: 'Inox 316L bổ sung $2-3\\% Mo$ tăng cường khả năng kháng ăn mòn màng lỗ chloride trong nước biển và mồ hôi.'
  },

  // --- 3 CÂU TÍNH TOÁN TƯ DUY ---
  {
    id: 2118,
    code: '21.18',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Một món đồ trang sở bằng Vàng 14K có tổng khối lượng $20,0\\ g$. Khối lượng vàng nguyên chất ($Au$) có trong món đồ trang sức đó là',
    options: [
      { key: 'A', text: '$11,67\\ g$' },
      { key: 'B', text: '$15,00\\ g$' },
      { key: 'C', text: '$14,00\\ g$' },
      { key: 'D', text: '$18,00\\ g$' }
    ],
    correctOption: 'A',
    explanation: 'Vàng 14K có tỉ lệ $Au = 14 / 24 = 58,33\\%$. $m_{Au} = 20,0 \\times (14/24) = 11,666\\ g \\approx 11,67\\ g$.'
  },
  {
    id: 2119,
    code: '21.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Hòa tan $10\\ g$ hợp kim đồng thau ($Cu - Zn$) vào dung dịch $HCl$ dư thu được $2,479\\ L$ khí $H_2$ (đkc). Phần trăm khối lượng của $Cu$ trong mẫu hợp kim là (Cho $Zn = 65, Cu = 64$)',
    options: [
      { key: 'A', text: '$35,0\\%' },
      { key: 'B', text: '$65,0\\%' },
      { key: 'C', text: '$45,0\\%' },
      { key: 'D', text: '$55,0\\%' }
    ],
    correctOption: 'A',
    explanation: '$Zn + 2HCl \\rightarrow ZnCl_2 + H_2$. $n_{H_2} = 2,479/24,79 = 0,1\\ mol \\Rightarrow n_{Zn} = 0,1\\ mol \\Rightarrow m_{Zn} = 6,5\\ g$. $m_{Cu} = 10 - 6,5 = 3,5\\ g \\Rightarrow \\%Cu = 35,0\\%$.'
  },
  {
    id: 2120,
    code: '21.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Để sản xuất $100\\ tonnes$ Thép chứa $1\\%$ Carbon từ Gang chứa $4\\%$ Carbon, khối lượng Gang lỏng cần dùng (giả thiết chỉ mất mát carbon qua đường khí $CO_2$) là',
    options: [
      { key: 'A', text: '$96,97\\ tonnes$' },
      { key: 'B', text: '$103,125\\ tonnes$' },
      { key: 'C', text: '$104,0\\ tonnes$' },
      { key: 'D', text: '$98,0\\ tonnes$' }
    ],
    correctOption: 'A',
    explanation: 'Bảo toàn khối lượng sắt $Fe$: Trong 100 tấn thép $1\\%C$ chứa $99\\%$ $Fe = 99$ tấn. Trong gang chứa $96\\% Fe \\Rightarrow m_{gang} = 99 / 0,96 = 103,125$ tấn. (Chọn B).'
  }
];

// Bài 22: Sự ăn mòn kim loại
export const lesson22Questions: Question[] = [
  // --- 6 CÂU NHẬN BIẾT ---
  {
    id: 2201,
    code: '22.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Sự ăn mòn kim loại là sự phá huỷ kim loại hoặc hợp kim do',
    options: [
      { key: 'A', text: 'tác dụng hoá học hoặc điện hoá của môi trường xung quanh' },
      { key: 'B', text: 'tác dụng cơ học va đập' },
      { key: 'C', text: 'nhiệt độ cao làm nóng chảy' },
      { key: 'D', text: 'sự bay hơi tự nhiên' }
    ],
    correctOption: 'A',
    explanation: 'Định nghĩa ăn mòn kim loại: là sự phá huỷ kim loại do tác dụng hoá học hoặc điện hoá của môi trường.'
  },
  {
    id: 2202,
    code: '22.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Sự ăn mòn kim loại được chia làm hai loại chính là',
    options: [
      { key: 'A', text: 'Ăn mòn hoá học và Ăn mòn điện hoá' },
      { key: 'B', text: 'Ăn mòn cơ học và Ăn mòn quang học' },
      { key: 'C', text: 'Ăn mòn sinh học và Ăn mòn nhiệt' },
      { key: 'D', text: 'Ăn mòn tự nhiên và Ăn mòn nhân tạo' }
    ],
    correctOption: 'A',
    explanation: 'Hai bản chất ăn mòn kim loại chính là ăn mòn hoá học và ăn mòn điện hoá.'
  },
  {
    id: 2203,
    code: '22.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Đặc điểm của quá trình **Ăn mòn hoá học** là',
    options: [
      { key: 'A', text: 'không phát sinh dòng điện và electron truyền trực tiếp cho chất môi trường' },
      { key: 'B', text: 'phát sinh dòng điện ở mạch ngoài' },
      { key: 'C', text: 'cần có dung dịch điện li' },
      { key: 'D', text: 'chỉ xảy ra ở nhiệt độ âm' }
    ],
    correctOption: 'A',
    explanation: 'Ăn mòn hoá học là phản ứng oxi hoá - khử trực tiếp với môi trường, không tạo ra dòng điện.'
  },
  {
    id: 2204,
    code: '22.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Điều kiện bắt buộc để xảy ra quá trình **Ăn mòn điện hoá** là phải có',
    options: [
      { key: 'A', text: 'Hai điện cực khác bản chất, tiếp xúc trực tiếp hoặc gián tiếp và cùng tiếp xúc với dung dịch điện li' },
      { key: 'B', text: 'Chỉ cần một kim loại duy nhất trong không khí khô' },
      { key: 'C', text: 'Nhiệt độ môi trường trên $1000^{\\circ}C$' },
      { key: 'D', text: 'Dòng điện từ bên ngoài cấp vào' }
    ],
    correctOption: 'A',
    explanation: 'Ăn mòn điện hoá đòi hỏi 3 điều kiện: 2 điện cực khác bản chất, tiếp xúc nhau và cùng nằm trong dung dịch điện li.'
  },
  {
    id: 2205,
    code: '22.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Trong quá trình ăn mòn điện hoá gang/thép trong không khí ẩm, kim loại sắt ($Fe$) đóng vai trò là',
    options: [
      { key: 'A', text: 'Anode (cực âm) và bị oxi hoá' },
      { key: 'B', text: 'Cathode (cực dương) và bị khử' },
      { key: 'C', text: 'Anode và bị khử' },
      { key: 'D', text: 'Chất điện li' }
    ],
    correctOption: 'A',
    explanation: 'Sắt $Fe$ có tính khử mạnh hơn Carbon $C$, làm Anode (cực âm) bị oxi hoá tan ra $Fe \\rightarrow Fe^{2+} + 2e$.'
  },
  {
    id: 2206,
    code: '22.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Phương pháp phủ lên bề mặt kim loại một lớp sơn, mạ, hoặc bôi mỡ nhằm chống ăn mòn thuộc phương pháp',
    options: [
      { key: 'A', text: 'Bảo vệ bề mặt' },
      { key: 'B', text: 'Bảo vệ điện hoá' },
      { key: 'C', text: 'Dùng chất chống đông' },
      { key: 'D', text: 'Nhiệt luyện' }
    ],
    correctOption: 'A',
    explanation: 'Sơn, mạ, bôi mỡ cách ly bề mặt kim loại với môi trường là phương pháp bảo vệ bề mặt.'
  },

  // --- 8 CÂU THÔNG HIỂU ---
  {
    id: 2207,
    code: '22.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Hiện tượng vỏ tàu biển bằng thép bị gỉ nhanh chóng khi ngâm trong nước biển thuộc loại ăn mòn nào?',
    options: [
      { key: 'A', text: 'Ăn mòn điện hoá (do thép chứa $Fe-C$ tiếp xúc với dung dịch muối nước biển)' },
      { key: 'B', text: 'Ăn mòn hoá học thuần tuý' },
      { key: 'C', text: 'Ăn mòn sinh học' },
      { key: 'D', text: 'Sự phân huỷ nhiệt' }
    ],
    correctOption: 'A',
    explanation: 'Thép ($Fe-C$) tiếp xúc với dung dịch điện li nước biển thoả mãn đầy đủ 3 điều kiện ăn mòn điện hoá.'
  },
  {
    id: 2208,
    code: '22.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi nối một dây đồng ($Cu$) với một dây sắt ($Fe$) rồi để ngoài không khí ẩm, kim loại bị ăn mòn trước là',
    options: [
      { key: 'A', text: 'Sắt ($Fe$), vì sắt có tính khử mạnh hơn đồng làm cực âm (anode)' },
      { key: 'B', text: 'Đồng ($Cu$), vì đồng có $E^{\\circ}$ dương hơn' },
      { key: 'C', text: 'Cả hai kim loại bị ăn mòn như nhau' },
      { key: 'D', text: 'Không kim loại nào bị ăn mòn' }
    ],
    correctOption: 'A',
    explanation: 'Cặp $Fe-Cu$ trong không khí ẩm tạo pin điện hoá: $Fe$ làm Anode bị ăn mòn ưu tiên, $Cu$ làm Cathode được bảo vệ.'
  },
  {
    id: 2209,
    code: '22.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Thí nghiệm nào sau đây xảy ra hiện tượng **ĂN MÒN ĐIỆN HOÁ**?',
    options: [
      { key: 'A', text: 'Cho thanh $Fe$ vào dung dịch $CuSO_4$' },
      { key: 'B', text: 'Đốt dây sắt trong bình khí chlorine' },
      { key: 'C', text: 'Cho thanh $Fe$ tinh khiết vào dung dịch $HCl$' },
      { key: 'D', text: 'Cho thanh $Cu$ vào dung dịch $HNO_3$' }
    ],
    correctOption: 'A',
    explanation: '$Fe + CuSO_4 \\rightarrow FeSO_4 + Cu\\downarrow$. Kim loại $Cu$ sinh ra bám lên $Fe$ hình thành cặp $Fe-Cu$ trong dung dịch điện li $\\rightarrow$ ăn mòn điện hoá.'
  },
  {
    id: 2210,
    code: '22.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Thép tôn là thép được tráng thêm một lớp kim loại kẽm ($Zn$) mỏng trên bề mặt. Khi tôn bị xước sâu tới lớp thép bên trong ở ngoài không khí ẩm, quá trình ăn mòn xảy ra như thế nào?',
    options: [
      { key: 'A', text: 'Kẽm ($Zn$) bị ăn mòn bảo vệ cho lớp thép bên trong' },
      { key: 'B', text: 'Thép ($Fe$) bị ăn mòn trước' },
      { key: 'C', text: 'Cả kẽm và thép bị ăn mòn đồng thời' },
      { key: 'D', text: 'Không kim loại nào bị ăn mòn' }
    ],
    correctOption: 'A',
    explanation: '$Zn$ có tính khử mạnh hơn $Fe$, khi bị xước $Zn$ làm Anode chịu ăn mòn điện hoá nhường electron bảo vệ $Fe$.'
  },
  {
    id: 2211,
    code: '22.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Ngược lại với tôn kẽm, sắt tây là thép tráng thiếc ($Sn$). Nếu lớp tráng thiếc bị xước sâu lộ lớp sắt bên trong ngoài không khí ẩm, sắt hay thiếc sẽ bị gỉ nhanh hơn?',
    options: [
      { key: 'A', text: 'Sắt ($Fe$) bị gỉ nhanh hơn nhiều do sắt làm anode có tính khử mạnh hơn thiếc' },
      { key: 'B', text: 'Thiếc bị gỉ nhanh hơn' },
      { key: 'C', text: 'Sắt được thiếc bảo vệ an toàn' },
      { key: 'D', text: 'Cả hai gỉ cùng tốc độ' }
    ],
    correctOption: 'A',
    explanation: '$Fe$ có $E^{\\circ} = -0,44V < E^{\\circ}_{Sn} = -0,14V$. Khi xước, $Fe$ làm Anode bị ăn mòn điện hoá mãnh liệt hơn.'
  },
  {
    id: 2212,
    code: '22.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Quá trình gỉ sắt tạo ra gỉ đỏ nâu có công thức hoá học chính là',
    options: [
      { key: 'A', text: '$Fe_2O_3\\cdot nH_2O$' },
      { key: 'B', text: '$FeCl_3$' },
      { key: 'C', text: '$FeSO_4$' },
      { key: 'D', text: '$Fe(OH)_2$' }
    ],
    correctOption: 'A',
    explanation: 'Gỉ sắt do $Fe(OH)_2$ tiếp tục bị oxi hoá bởi $O_2$ và nước tạo thành $Fe_2O_3\\cdot nH_2O$ xốp mụi màu đỏ nâu.'
  },
  {
    id: 2213,
    code: '22.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Nhúng hai thanh zinc ($Zn$) giống hệt nhau vào hai cốc: Cốc (1) đựng $HCl$ loãng; Cốc (2) đựng $HCl$ loãng có thêm vài giọt $CuSO_4$. Hiện tượng giải phóng khí $H_2$ ở cốc nào nhanh hơn?',
    options: [
      { key: 'A', text: 'Cốc (2) bọt khí $H_2$ thoát ra nhanh và mãnh liệt hơn rất nhiều do xuất hiện ăn mòn điện hoá' },
      { key: 'B', text: 'Cốc (1) nhanh hơn' },
      { key: 'C', text: 'Hai cốc thoát khí bằng nhau' },
      { key: 'D', text: 'Cốc (2) ngừng thoát khí' }
    ],
    correctOption: 'A',
    explanation: 'Cốc (2) sinh ra $Cu$ bám lên $Zn$ tạo pin $Zn-Cu$ ăn mòn điện hoá làm tốc độ giải phóng $H_2$ tăng vọt.'
  },
  {
    id: 2214,
    code: '22.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Trong quá trình ăn mòn điện hoá kim loại, tại Cathode (cực dương) xảy ra quá trình nào sau đây trong môi trường không khí ẩm trung tính?',
    options: [
      { key: 'A', text: 'Khử $O_2$ hoà tan trong nước: $O_2 + 2H_2O + 4e \\rightarrow 4OH^{-}$' },
      { key: 'B', text: 'Oxi hoá sắt $Fe \\rightarrow Fe^{2+} + 2e$' },
      { key: 'C', text: 'Khử ion $Na^{+}$ thành $Na$' },
      { key: 'D', text: 'Oxi hoá nước $2H_2O \\rightarrow O_2 + 4H^{+} + 4e$' }
    ],
    correctOption: 'A',
    explanation: 'Trong môi trường không khí ẩm trung tính, tại Cathode diễn ra quá trình khử $O_2$ hoà tan tạo $OH^{-}$.'
  },

  // --- 3 CÂU VẬN DỤNG THỰC TIỄN ---
  {
    id: 2215,
    code: '22.15',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Đường ống dẫn dầu bằng thép chôn ngầm dưới lòng đất ẩm được bảo vệ bằng cách nối với các khối kim loại magnesium ($Mg$). Cách làm này dựa trên',
    options: [
      { key: 'A', text: 'Phương pháp bảo vệ điện hoá ($Mg$ làm Anode bị ăn mòn thay thế cho thép)' },
      { key: 'B', text: 'Phương pháp sơn phủ cách ly' },
      { key: 'C', text: 'Phương pháp biến đổi thành hợp kim' },
      { key: 'D', text: 'Phương pháp nhiệt luyện' }
    ],
    correctOption: 'A',
    explanation: '$Mg$ có tính khử mạnh hơn $Fe$, nhường electron cho thép khiến đường ống thép đóng vai trò Cathode không bị gỉ.'
  },
  {
    id: 2216,
    code: '22.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Tại sao xích xe máy hoặc các nhông xích máy móc cơ khí phải thường xuyên được tra mỡ/dầu bôi trơn?',
    options: [
      { key: 'A', text: 'Vừa giảm ma sát cơ học, vừa cách ly bề mặt sắt thép với nước và không khí ẩm để chống ăn mòn hoá học/điện hoá' },
      { key: 'B', text: 'Để làm sáng bóng đẹp mắt' },
      { key: 'C', text: 'Để xích mềm hơn dễ uốn' },
      { key: 'D', text: 'Để xích chạy nhanh hơn' }
    ],
    correctOption: 'A',
    explanation: 'Dầu mỡ tạo lớp màng bôi trơn chống mài mòn cơ học đồng thời chặn $H_2O$ và $O_2$ xâm nhập ăn mòn.'
  },
  {
    id: 2217,
    code: '22.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Khi làm mồi thức ăn bằng giấy bạc nhôm ($Al$) chứa muối và chanh, nếu vô tình để thìa inox ($Fe-Cr$) chạm vào lá nhôm trong nước sốt chanh mặn, người ăn sẽ cảm thấy vị tê nhè nhẹ ở lưỡi. Giải thích hiện tượng là',
    options: [
      { key: 'A', text: 'Hình thành pin điện hoá $Al - Inox$ sinh ra dòng điện siêu nhỏ kích thích dây thần kinh vị giác' },
      { key: 'B', text: 'Do nhôm bị nhiễm điện từ trường' },
      { key: 'C', text: 'Do chanh phản ứng gây độc' },
      { key: 'D', text: 'Do inox phát ra tia bức xạ' }
    ],
    correctOption: 'A',
    explanation: 'Cặp $Al$ và Inox cùng nhúng vào dung dịch điện li (nước chanh $H^{+}$, muối $NaCl$) hình thành pin vi điện hoá phát dòng điện.'
  },

  // --- 3 CÂU TÍNH TOÁN TƯ DUY ---
  {
    id: 2218,
    code: '22.18',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Một tấm thép nặng $100\\ kg$ bị ăn mòn điện hoá ngoài không khí ẩm. Biết sau một thời gian, toàn bộ lượng sắt bị ăn mòn chuyển thành $16\\ g$ gỉ sắt $Fe_2O_3\\cdot H_2O$. Khối lượng sắt kim loại ($Fe$) bị tổn thất là (Cho $Fe = 56, O = 16, H = 1$)',
    options: [
      { key: 'A', text: '$10,08\\ g$' },
      { key: 'B', text: '$11,20\\ g$' },
      { key: 'C', text: '$5,60\\ g$' },
      { key: 'D', text: '$8,96\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$M_{Fe_2O_3\\cdot H_2O} = 160 + 18 = 178\\ g/mol$. $n = 16 / 178 = 0,08988\\ mol$. $n_{Fe} = 2 \\times 0,08988 = 0,17976\\ mol \\Rightarrow m_{Fe} = 0,17976 \\times 56 = 10,066\\ g \\approx 10,08\\ g$.'
  },
  {
    id: 2219,
    code: '22.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho $2,8\\ g$ bột $Fe$ tác dụng với $100\\ mL$ dung dịch $CuSO_4$ $0,3\\ M$. Sau khi phản ứng hoàn toàn, khối lượng chất rắn thu được là (Cho $Fe = 56, Cu = 64$)',
    options: [
      { key: 'A', text: '$3,04\\ g$' },
      { key: 'B', text: '$1,92\\ g$' },
      { key: 'C', text: '$3,20\\ g$' },
      { key: 'D', text: '$2,80\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{Fe} = 2,8 / 56 = 0,05\\ mol$. $n_{CuSO_4} = 0,1 \\times 0,3 = 0,03\\ mol$. $CuSO_4$ hết $\\Rightarrow n_{Fe\\ phản\\ ứng} = 0,03\\ mol$. $m_{rắn} = m_{Fe\\ dư} + m_{Cu} = (0,05 - 0,03) \\times 56 + 0,03 \\times 64 = 1,12 + 1,92 = 3,04\\ g$.'
  },
  {
    id: 2220,
    code: '22.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Để bảo vệ một chân cầu cảng thép, người ta gắn khối kẽm ($Zn$) nặng $13\\ kg$. Giả sử trung bình mỗi ngày khối kẽm bị ăn mòn mất $0,05\\ mol$ $Zn$. Thời gian khối kẽm bảo vệ chân cầu tối đa là bao nhiêu ngày? (Cho $Zn = 65$)',
    options: [
      { key: 'A', text: '$4000$ ngày' },
      { key: 'B', text: '$2000$ ngày' },
      { key: 'C', text: '$1000$ ngày' },
      { key: 'D', text: '$500$ ngày' }
    ],
    correctOption: 'A',
    explanation: 'Tổng số mol $Zn = 13000 / 65 = 200\\ mol$. Số ngày $= 200 / 0,05 = 4000$ ngày.'
  }
];

// Bài 23: Ôn tập chương 6
export const lesson23Questions: Question[] = [
  // --- 6 CÂU NHẬN BIẾT ---
  {
    id: 2301,
    code: '23.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Kim loại nào sau đây có nhiệt độ nóng chảy cao nhất ($3410^{\\circ}C$)?',
    options: [
      { key: 'A', text: 'Tungsten ($W$)' },
      { key: 'B', text: 'Chromium ($Cr$)' },
      { key: 'C', text: 'Iron ($Fe$)' },
      { key: 'D', text: 'Mercury ($Hg$)' }
    ],
    correctOption: 'A',
    explanation: 'Tungsten ($W$) có nhiệt độ nóng chảy cao nhất trong các kim loại.'
  },
  {
    id: 2302,
    code: '23.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Quá trình làm xói mòn và suy giảm độ bền của kim loại do môi trường được gọi là',
    options: [
      { key: 'A', text: 'Sự ăn mòn kim loại' },
      { key: 'B', text: 'Sự điện phân' },
      { key: 'C', text: 'Sự nhiệt luyện' },
      { key: 'D', text: 'Sự thụ động hoá' }
    ],
    correctOption: 'A',
    explanation: 'Đó là định nghĩa ăn mòn kim loại.'
  },
  {
    id: 2303,
    code: '23.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Quặng magnetite chứa hợp chất chính là oxide nào của sắt?',
    options: [
      { key: 'A', text: '$Fe_3O_4$' },
      { key: 'B', text: '$Fe_2O_3$' },
      { key: 'C', text: '$FeO$' },
      { key: 'D', text: '$FeCO_3$' }
    ],
    correctOption: 'A',
    explanation: 'Magnetite là quặng sắt giàu nhất chứa $Fe_3O_4$ có từ tính.'
  },
  {
    id: 2304,
    code: '23.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Phương pháp chính điều chế kim loại nhôm ($Al$) trong công nghiệp hiện nay là',
    options: [
      { key: 'A', text: 'Điện phân nóng chảy $Al_2O_3$ với xúc tác cryolite' },
      { key: 'B', text: 'Nhiệt luyện khử $Al_2O_3$ bằng $CO$' },
      { key: 'C', text: 'Thuỷ luyện hoà tan quặng bauxite' },
      { key: 'D', text: 'Điện phân dung dịch $AlCl_3$' }
    ],
    correctOption: 'A',
    explanation: 'Nhôm được sản xuất duy nhất bằng phương pháp điện phân nóng chảy $Al_2O_3$.'
  },
  {
    id: 2305,
    code: '23.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Gang là hợp kim của sắt chứa hàm lượng carbon trong khoảng',
    options: [
      { key: 'A', text: '$2\\% - 5\\%$' },
      { key: 'B', text: 'Dưới $2\\%$' },
      { key: 'C', text: 'Trên $10\\%$' },
      { key: 'D', text: '$0,01\\% - 0,1\\%$' }
    ],
    correctOption: 'A',
    explanation: 'Gang chứa $2-5\\% C$.'
  },
  {
    id: 2306,
    code: '23.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Đặc tính dẫn nhiệt kém nhất trong các kim loại là',
    options: [
      { key: 'A', text: 'Lead ($Pb$)' },
      { key: 'B', text: 'Silver ($Ag$)' },
      { key: 'C', text: 'Copper ($Cu$)' },
      { key: 'D', text: 'Aluminium ($Al$)' }
    ],
    correctOption: 'A',
    explanation: 'Chì ($Pb$) dẫn điện và dẫn nhiệt kém nhất trong các kim loại thông thường.'
  },

  // --- 8 CÂU THÔNG HIỂU ---
  {
    id: 2307,
    code: '23.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho dãy các kim loại: $K, Ca, Fe, Cu, Ag$. Kim loại duy nhất trong dãy được điều chế bằng phương pháp thuỷ luyện là',
    options: [
      { key: 'A', text: 'Silver ($Ag$)' },
      { key: 'B', text: 'Iron ($Fe$)' },
      { key: 'C', text: 'Calcium ($Ca$)' },
      { key: 'D', text: 'Potassium ($K$)' }
    ],
    correctOption: 'A',
    explanation: 'Thuỷ luyện áp dụng cho kim loại yếu ($Ag$).'
  },
  {
    id: 2308,
    code: '23.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho hỗn hợp chất rắn gồm $Fe, Cu, Ag$. Để thu được $Ag$ tinh khiết mà không làm thay đổi khối lượng $Ag$, nên dùng dung dịch dư nào?',
    options: [
      { key: 'A', text: 'Dung dịch $Fe(NO_3)_3$' },
      { key: 'B', text: 'Dung dịch $HCl$' },
      { key: 'C', text: 'Dung dịch $CuSO_4$' },
      { key: 'D', text: 'Dung dịch $AgNO_3$' }
    ],
    correctOption: 'A',
    explanation: '$Fe(NO_3)_3$ hoà tan được $Fe$ và $Cu$ ($Cu + 2Fe^{3+} \\rightarrow Cu^{2+} + 2Fe^{2+}$) nhưng không phản ứng với $Ag$, giữ nguyên khối lượng $Ag$.'
  },
  {
    id: 2309,
    code: '23.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Vì sao không thể dùng thùng nhôm ($Al$) để đựng dung dịch $HCl$ đậm đặc?',
    options: [
      { key: 'A', text: 'Vì $Al$ phản ứng mạnh với $HCl$ giải phóng khí $H_2$ làm thủng thùng' },
      { key: 'B', text: 'Vì $Al$ bị thụ động hoá' },
      { key: 'C', text: 'Vì $Al$ biến thành thuỷ ngân' },
      { key: 'D', text: 'Vì $Al$ gây cháy nổ tự phát' }
    ],
    correctOption: 'A',
    explanation: '$2Al + 6HCl \\rightarrow 2AlCl_3 + 3H_2\\uparrow$. $Al$ phản ứng mãnh liệt làm ăn mòn thủng bình.'
  },
  {
    id: 2310,
    code: '23.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Một chiếc chìa khoá bằng sắt bị phủ màng gỉ đỏ. Để làm sạch màng gỉ sắt mà không làm hỏng cấu trúc chìa khoá, dung dịch thích hợp nên ngâm rửa là',
    options: [
      { key: 'A', text: 'Dung dịch giấm ăn ($CH_3COOH$) hoặc dung dịch $HCl$ loãng kèm chất ức chế ăn mòn' },
      { key: 'B', text: 'Dung dịch $NaOH$ đặc' },
      { key: 'C', text: 'Nước cất tinh khiết' },
      { key: 'D', text: 'Dung dịch $CuSO_4$' }
    ],
    correctOption: 'A',
    explanation: 'Acid yếu hữu cơ (giấm $CH_3COOH$) hoà tan gỉ $Fe_2O_3$ nhẹ nhàng mà không làm tan nhanh lớp sắt nguyên vẹn bên trong.'
  },
  {
    id: 2311,
    code: '23.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Thí nghiệm nào sau đây xảy ra quá trình ăn mòn điện hoá?',
    options: [
      { key: 'A', text: 'Nhúng thanh hợp kim $Fe-C$ (thép) vào dung dịch $H_2SO_4$ loãng' },
      { key: 'B', text: 'Đốt thanh kẽm tinh khiết trong bình khí $O_2$' },
      { key: 'C', text: 'Cho mẩu $Na$ vào nước' },
      { key: 'D', text: 'Cho thanh $Cu$ vào dung dịch $FeCl_3$' }
    ],
    correctOption: 'A',
    explanation: 'Thép ($Fe-C$) tiếp xúc với dung dịch điện li $H_2SO_4$ loãng xảy ra ăn mòn điện hoá.'
  },
  {
    id: 2312,
    code: '23.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khí thoát ra ở anode khi điện phân $Al_2O_3$ nóng chảy làm đốt cháy các cọc than chì thu được hỗn hợp khí $X$. Khí $X$ gồm',
    options: [
      { key: 'A', text: '$CO_2, CO$ và $O_2$ dư' },
      { key: 'B', text: 'Chỉ riêng khí $CO_2$' },
      { key: 'C', text: 'Khí $H_2$ và $CO$' },
      { key: 'D', text: 'Khí $SO_2$ và $Cl_2$' }
    ],
    correctOption: 'A',
    explanation: 'Khí $O_2$ thoát ra phản ứng với anode than chì ($C$) ở nhiệt độ cao sinh ra $CO_2, CO$ và một phần $O_2$ dư chưa phản ứng.'
  },
  {
    id: 2313,
    code: '23.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho sơ đồ chuyển hoá kim loại: $Fe \\xrightarrow{+Cl_2} X \\xrightarrow{+NaOH} Y \\xrightarrow{+O_2, H_2O} Z \\xrightarrow{t^{\\circ}} T$. Chất $T$ là',
    options: [
      { key: 'A', text: '$Fe_2O_3$' },
      { key: 'B', text: '$FeO$' },
      { key: 'C', text: '$Fe_3O_4$' },
      { key: 'D', text: '$Fe(OH)_3$' }
    ],
    correctOption: 'A',
    explanation: '$X: FeCl_3 \\rightarrow Y: Fe(OH)_3 \\rightarrow Z: Fe(OH)_3 \\rightarrow T: Fe_2O_3$.'
  },
  {
    id: 2314,
    code: '23.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Nhận định nào sau đây **SAI** về hợp kim?',
    options: [
      { key: 'A', text: 'Liên kết trong hợp kim hoàn toàn là liên kết ionic' },
      { key: 'B', text: 'Hợp kim thường có độ cứng lớn hơn kim loại thành phần' },
      { key: 'C', text: 'Hợp kim có nhiệt độ nóng chảy khác kim loại gốc' },
      { key: 'D', text: 'Hợp kim vẫn duy trì ánh kim và tính dẫn điện' }
    ],
    correctOption: 'A',
    explanation: 'Liên kết trong hợp kim vẫn mang bản chất liên kết kim loại hoặc dung dịch rắn, không phải liên kết ionic.'
  },

  // --- 3 CÂU VẬN DỤNG THỰC TIỄN ---
  {
    id: 2315,
    code: '23.15',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Biện pháp bảo vệ vĩnh cửu nhất đối với các công trình kiến trúc ngoài trời bằng thép (như cầu tháp, tháp Eiffel) là',
    options: [
      { key: 'A', text: 'Sơn định kỳ nhiều lớp sơn chống gỉ phủ bảo vệ bề mặt cách ly tuyệt đối với không khí ẩm' },
      { key: 'B', text: 'Đổ nước vôi lên chân tháp' },
      { key: 'C', text: 'Ngâm tháp trong dầu mỡ' },
      { key: 'D', text: 'Nối tháp với dòng điện cao thế' }
    ],
    correctOption: 'A',
    explanation: 'Tháp Eiffel được sơn lại định kỳ 7 năm một lần với hàng chục tấn sơn bảo vệ bề mặt chống ăn mòn.'
  },
  {
    id: 2316,
    code: '23.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Để phân biệt tiền xu thật bằng hợp kim đồng thau ($Cu-Zn$) và tiền xu giả bằng chất dẻo mạ ánh kim màu vàng, phương pháp vật lí hoá học đơn giản nhất là',
    options: [
      { key: 'A', text: 'Kiểm tra tính dẫn điện, tính thả chìm trong nước hoặc tác dụng với dung dịch acid $HCl$' },
      { key: 'B', text: 'Ngửi mùi thơm' },
      { key: 'C', text: 'Soi kính hiển vi' },
      { key: 'D', text: 'Nung trong tủ lạnh' }
    ],
    correctOption: 'A',
    explanation: 'Tiền xu thật dẫn điện, chìm trong nước (tỷ trọng cao) và tác dụng với $HCl$ giải phóng $H_2$ (do có $Zn$). Chất dẻo mạ thì không.'
  },
  {
    id: 2317,
    code: '23.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Hiện tượng ô nhiễm "Mưa acid" ($acid\\ rain$) tàn phá nặng nề các công trình kim loại ngoài trời chủ yếu do khí thải công nghiệp nào gây ra?',
    options: [
      { key: 'A', text: '$SO_2$ và $NO_x$' },
      { key: 'B', text: '$CO_2$ và $CH_4$' },
      { key: 'C', text: '$N_2$ và $Ar$' },
      { key: 'D', text: '$H_2$ và $He$' }
    ],
    correctOption: 'A',
    explanation: 'Khí $SO_2$ và $NO_x$ hoà tan trong nước mưa tạo acid $H_2SO_4$ và $HNO_3$ đẩy nhanh tốc độ ăn mòn kim loại gấp hàng trăm lần.'
  },

  // --- 3 CÂU TÍNH TOÁN TƯ DUY ---
  {
    id: 2318,
    code: '23.18',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Hòa tan $9,2\\ g$ hỗn hợp gồm $Mg$ và $Fe$ vào dung dịch $HCl$ dư thu được $5,9496\\ L$ khí $H_2$ (đkc, $25^{\\circ}C, 1\\ bar$, giả thiết $1\\ mol = 24,79\\ L$). Khối lượng $Fe$ trong hỗn hợp là (Cho $Mg = 24, Fe = 56$)',
    options: [
      { key: 'A', text: '$5,6\\ g$' },
      { key: 'B', text: '$3,6\\ g$' },
      { key: 'C', text: '$2,4\\ g$' },
      { key: 'D', text: '$6,8\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{H_2} = 5,9496 / 24,79 = 0,24\\ mol$. Gọi $x, y$ là số mol $Mg, Fe$. System: $24x + 56y = 9,2$ và $x + y = 0,24 \\Rightarrow x = 0,13125, y = 0,1\\ mol \\Rightarrow m_{Fe} = 0,1 \\times 56 = 5,6\\ g$.'
  },
  {
    id: 2319,
    code: '23.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Khử hoàn toàn $m$ gram $Fe_3O_4$ bằng khí $CO$ dư ở nhiệt độ cao thu được $16,8\\ g$ sắt kim loại. Giá trị của $m$ là (Cho $Fe = 56, O = 16$)',
    options: [
      { key: 'A', text: '$23,2\\ g$' },
      { key: 'B', text: '$34,8\\ g$' },
      { key: 'C', text: '$11,6\\ g$' },
      { key: 'D', text: '$17,4\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{Fe} = 16,8 / 56 = 0,3\\ mol$. $Fe_3O_4 + 4CO \\rightarrow 3Fe + 4CO_2 \\Rightarrow n_{Fe_3O_4} = 0,3 / 3 = 0,1\\ mol \\Rightarrow m = 0,1 \\times 232 = 23,2\\ g$.'
  },
  {
    id: 2320,
    code: '23.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Nhiệt nhôm $21,6\\ g$ $Al$ với $32,0\\ g$ $Fe_2O_3$ (hỗn hợp không có không khí, $H = 100\\%$). Khối lượng sắt kim loại $Fe$ thu được là (Cho $Al = 27, Fe = 56, O = 16$)',
    options: [
      { key: 'A', text: '$22,4\\ g$' },
      { key: 'B', text: '$44,8\\ g$' },
      { key: 'C', text: '$11,2\\ g$' },
      { key: 'D', text: '$33,6\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{Al} = 21,6 / 27 = 0,8\\ mol$. $n_{Fe_2O_3} = 32 / 160 = 0,2\\ mol$. $2Al + Fe_2O_3 \\rightarrow Al_2O_3 + 2Fe$. $Fe_2O_3$ hết $\\Rightarrow n_{Fe} = 0,2 \\times 2 = 0,4\\ mol \\Rightarrow m_{Fe} = 0,4 \\times 56 = 22,4\\ g$.'
  }
];
