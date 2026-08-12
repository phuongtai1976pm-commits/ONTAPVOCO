import { Chapter, Question } from '../types';
import { lesson16Questions, lesson17Questions } from './chapter5';
import {
  lesson18Questions,
  lesson19Questions,
  lesson20Questions,
  lesson21Questions,
  lesson22Questions,
  lesson23Questions,
} from './chapter6';
import {
  lesson24Questions,
  lesson25Questions,
  lesson26Questions,
} from './chapter7';
import {
  lesson27Questions,
  lesson28Questions,
  lesson29Questions,
  lesson30Questions,
} from './chapter8';

export const lesson15Questions: Question[] = [
  // --- 6 CÂU NHẬN BIẾT (Level 1) ---
  {
    id: 1501,
    code: '15.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Mối liên hệ giữa dạng oxi hoá và dạng khử của kim loại $M$ biểu diễn bằng quá trình khử $M^{n+} + ne \\rightleftharpoons M$. Dạng kí hiệu cặp oxi hoá – khử chuẩn là',
    options: [
      { key: 'A', text: '$M^{n+}/M$' },
      { key: 'B', text: '$M/M^{n+}$' },
      { key: 'C', text: '$M^{n-}/M$' },
      { key: 'D', text: '$M/M^{n-}$' }
    ],
    correctOption: 'A',
    explanation: 'Theo quy ước IUPAC SGK mới, cặp oxi hoá – khử được viết theo dạng "dạng oxi hoá / dạng khử", tức là $M^{n+}/M$.'
  },
  {
    id: 1502,
    code: '15.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Giá trị thế điện cực chuẩn ($E^{\\circ}$) của cặp oxi hoá – khử nào sau đây được quy ước bằng $0\\ V$ ở điều kiện chuẩn ($25^{\\circ}C, 1\\ bar, 1\\ M$)?',
    options: [
      { key: 'A', text: '$Na^{+}/Na$' },
      { key: 'B', text: '$2H^{+}/H_2$' },
      { key: 'C', text: '$Al^{3+}/Al$' },
      { key: 'D', text: '$Cl_2/2Cl^{-}$' }
    ],
    correctOption: 'B',
    explanation: 'Điện cực hydrogen chuẩn $2H^{+} + 2e \\rightleftharpoons H_2$ được quy ước có thế điện cực chuẩn $E^{\\circ}_{2H^{+}/H_2} = 0,00\\ V$.'
  },
  {
    id: 1503,
    code: '15.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Trong pin điện hoá $Zn - Cu$ (Galvani) đang hoạt động, tại điện cực âm (anode) xảy ra quá trình nào sau đây?',
    options: [
      { key: 'A', text: 'Khử ion $Cu^{2+}$ thành kim loại $Cu$' },
      { key: 'B', text: 'Oxi hoá nguyên tử $Zn$ thành ion $Zn^{2+}$' },
      { key: 'C', text: 'Khử nguyên tử $Zn$ thành ion $Zn^{2+}$' },
      { key: 'D', text: 'Oxi hoá ion $Cu^{2+}$ thành kim loại $Cu$' }
    ],
    correctOption: 'B',
    explanation: 'Ở anode (cực âm của pin Galvani), xảy ra quá trình oxi hoá kim loại kẽm: $Zn \\rightarrow Zn^{2+} + 2e$.'
  },
  {
    id: 1504,
    code: '15.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Cho thế điện cực chuẩn của một số cặp: $E^{\\circ}_{Li^{+}/Li} = -3,040\\ V$, $E^{\\circ}_{Mg^{2+}/Mg} = -2,356\\ V$, $E^{\\circ}_{Zn^{2+}/Zn} = -0,762\\ V$, $E^{\\circ}_{Ag^{+}/Ag} = +0,799\\ V$. Kim loại có tính khử mạnh nhất là',
    options: [
      { key: 'A', text: '$Li$' },
      { key: 'B', text: '$Mg$' },
      { key: 'C', text: '$Zn$' },
      { key: 'D', text: '$Ag$' }
    ],
    correctOption: 'A',
    explanation: 'Thế điện cực chuẩn của cặp $M^{n+}/M$ càng nhỏ (càng âm) thì tính khử của dạng khử $M$ càng mạnh. $Li$ có $E^{\\circ}$ nhỏ nhất nên tính khử mạnh nhất.'
  },
  {
    id: 1505,
    code: '15.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Trong cấu tạo của pin điện hoá Galvani, bộ phận cầu muối (salt bridge) có vai trò quan trọng nhất là',
    options: [
      { key: 'A', text: 'Dẫn trực tiếp các electron di chuyển giữa hai điện cực' },
      { key: 'B', text: 'Khép kín mạch điện và trung hoà điện tích cho dung dịch ở hai bán pin' },
      { key: 'C', text: 'Ngăn cản hoàn toàn dòng ion di chuyển giữa hai nửa pin' },
      { key: 'D', text: 'Cung cấp năng lượng điện cho mạch ngoài' }
    ],
    correctOption: 'B',
    explanation: 'Cầu muối chứa dung dịch điện li (như $KNO_3$ hay $KCl$) có nhiệm vụ cho các ion di chuyển để trung hoà điện tích hai bán pin và khép kín mạch điện.'
  },
  {
    id: 1506,
    code: '15.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Công thức tính sức điện động chuẩn ($E^{\\circ}_{pin}$) của pin Galvani tạo bởi cực âm có $E^{\\circ}_{anode}$ và cực dương có $E^{\\circ}_{cathode}$ là',
    options: [
      { key: 'A', text: '$E^{\\circ}_{pin} = E^{\\circ}_{anode} - E^{\\circ}_{cathode}$' },
      { key: 'B', text: '$E^{\\circ}_{pin} = E^{\\circ}_{cathode} - E^{\\circ}_{anode}$' },
      { key: 'C', text: '$E^{\\circ}_{pin} = E^{\\circ}_{cathode} + E^{\\circ}_{anode}$' },
      { key: 'D', text: '$E^{\\circ}_{pin} = E^{\\circ}_{anode} \\times E^{\\circ}_{cathode}$' }
    ],
    correctOption: 'B',
    explanation: 'Sức điện động của pin điện hoá luôn dương: $E^{\\circ}_{pin} = E^{\\circ}_{dương} - E^{\\circ}_{âm} = E^{\\circ}_{cathode} - E^{\\circ}_{anode}$.'
  },

  // --- 8 CÂU THÔNG HIỂU (Level 2) ---
  {
    id: 1507,
    code: '15.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho giá trị thế điện cực chuẩn: $E^{\\circ}_{Fe^{2+}/Fe} = -0,440\\ V$, $E^{\\circ}_{Na^{+}/Na} = -2,713\\ V$, $E^{\\circ}_{Cu^{2+}/Cu} = +0,340\\ V$, $E^{\\circ}_{Ag^{+}/Ag} = +0,799\\ V$. Ở điều kiện chuẩn, kim loại $Cu$ có thể khử được ion nào sau đây?',
    options: [
      { key: 'A', text: '$Na^{+}$' },
      { key: 'B', text: '$Fe^{2+}$' },
      { key: 'C', text: '$Ag^{+}$' },
      { key: 'D', text: '$Mg^{2+}$' }
    ],
    correctOption: 'C',
    explanation: 'Kim loại $Cu$ chỉ khử được ion kim loại đứng sau nó trong dãy thế điện cực chuẩn (ion có $E^{\\circ} > E^{\\circ}_{Cu^{2+}/Cu} = +0,340\\ V$), đó là $Ag^{+}$ ($+0,799\\ V$).'
  },
  {
    id: 1508,
    code: '15.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho dãy sắp xếp thế điện cực chuẩn: $E^{\\circ}_{Mg^{2+}/Mg} < E^{\\circ}_{Zn^{2+}/Zn} < E^{\\circ}_{2H^{+}/H_2} < E^{\\circ}_{Cu^{2+}/Cu}$. Dãy các kim loại đều phản ứng được với dung dịch $HCl$ $1\\ M$ giải phóng $H_2$ ở điều kiện chuẩn là',
    options: [
      { key: 'A', text: '$Cu, Zn$' },
      { key: 'B', text: '$Mg, Zn$' },
      { key: 'C', text: '$Mg, Cu$' },
      { key: 'D', text: 'Cả $Mg, Zn, Cu$' }
    ],
    correctOption: 'B',
    explanation: 'Các kim loại có thế điện cực chuẩn nhỏ hơn $E^{\\circ}_{2H^{+}/H_2} = 0,00\\ V$ (tức $E^{\\circ} < 0\\ V$) như $Mg$ và $Zn$ mới tác dụng với dung dịch $HCl$ giải phóng khí $H_2$.'
  },
  {
    id: 1509,
    code: '15.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Trong quá trình pin điện hoá $Zn - Cu$ hoạt động tự phát ở mạch ngoài, chiều chuyển dời của hạt mang điện là',
    options: [
      { key: 'A', text: 'Electron dịch chuyển từ cực $Cu$ sang cực $Zn$' },
      { key: 'B', text: 'Electron dịch chuyển từ cực $Zn$ sang cực $Cu$ qua dây dẫn' },
      { key: 'C', text: 'Ion $Zn^{2+}$ di chuyển sang cực $Cu$ qua dây dẫn' },
      { key: 'D', text: 'Ion $Cu^{2+}$ di chuyển sang cực $Zn$ qua dây dẫn' }
    ],
    correctOption: 'B',
    explanation: 'Quá trình nhường electron xảy ra ở anode ($Zn \\rightarrow Zn^{2+} + 2e$), electron giải phóng di chuyển ở mạch ngoài từ cực $Zn$ sang cực $Cu$.'
  },
  {
    id: 1510,
    code: '15.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho hai phản ứng xảy ra tự phát ở điều kiện chuẩn:\n$(1)\\ Zn + Cu^{2+} \\rightarrow Zn^{2+} + Cu$\n$(2)\\ Cu + 2Ag^{+} \\rightarrow Cu^{2+} + 2Ag$\nThứ tự giảm dần tính oxi hoá của các cation là',
    options: [
      { key: 'A', text: '$Zn^{2+} > Cu^{2+} > Ag^{+}$' },
      { key: 'B', text: '$Ag^{+} > Cu^{2+} > Zn^{2+}$' },
      { key: 'C', text: '$Cu^{2+} > Ag^{+} > Zn^{2+}$' },
      { key: 'D', text: '$Ag^{+} > Zn^{2+} > Cu^{2+}$' }
    ],
    correctOption: 'B',
    explanation: 'Chất oxi hoá mạnh phản ứng tạo ra chất oxi hoá yếu hơn. Từ (1): $Cu^{2+} > Zn^{2+}$. Từ (2): $Ag^{+} > Cu^{2+}$. Thứ tự giảm dần tính oxi hoá là $Ag^{+} > Cu^{2+} > Zn^{2+}$.'
  },
  {
    id: 1511,
    code: '15.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Nhúng thanh kẽm ($Zn$) vào cốc đựng dung dịch copper(II) sulfate ($CuSO_4$) $1\\ M$. Nhận định nào sau đây đúng?',
    options: [
      { key: 'A', text: 'Khối lượng thanh kẽm tăng do kẽm bị tan ra' },
      { key: 'B', text: 'Thanh kẽm bị ăn mòn và lớp kim loại $Cu$ màu đỏ bám lên bề mặt thanh kẽm' },
      { key: 'C', text: 'Có khí $H_2$ sủi bọt mãnh liệt trên thanh kẽm' },
      { key: 'D', text: 'Dung dịch chuyển từ màu trong suốt sang màu xanh lam đậm' }
    ],
    correctOption: 'B',
    explanation: '$Zn + CuSO_4 \\rightarrow ZnSO_4 + Cu\\downarrow$. Kẽm tan ra (bị ăn mòn) và $Cu$ màu đỏ da cam giải phóng bám lên thanh kẽm.'
  },
  {
    id: 1512,
    code: '15.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho thế điện cực chuẩn: $E^{\\circ}_{Sn^{2+}/Sn} = -0,137\\ V$ và $E^{\\circ}_{Cd^{2+}/Cd} = -0,403\\ V$. Giá trị sức điện động chuẩn của pin $Cd - Sn$ là',
    options: [
      { key: 'A', text: '$+0,266\\ V$' },
      { key: 'B', text: '$-0,266\\ V$' },
      { key: 'C', text: '$+0,540\\ V$' },
      { key: 'D', text: '$-0,540\\ V$' }
    ],
    correctOption: 'A',
    explanation: '$E^{\\circ}_{pin} = E^{\\circ}_{cathode} - E^{\\circ}_{anode} = E^{\\circ}_{Sn^{2+}/Sn} - E^{\\circ}_{Cd^{2+}/Cd} = -0,137 - (-0,403) = +0,266\\ V$.'
  },
  {
    id: 1513,
    code: '15.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Xét pin điện hoá Galvani $Zn - Cu$ hoạt động một thời gian. Khối lượng của hai điện cực thay đổi như thế nào?',
    options: [
      { key: 'A', text: 'Điện cực $Zn$ tăng khối lượng, điện cực $Cu$ giảm khối lượng' },
      { key: 'B', text: 'Điện cực $Zn$ giảm khối lượng, điện cực $Cu$ tăng khối lượng' },
      { key: 'C', text: 'Cả hai điện cực đều giảm khối lượng' },
      { key: 'D', text: 'Khối lượng cả hai điện cực đều giữ nguyên' }
    ],
    correctOption: 'B',
    explanation: 'Anode ($Zn$): $Zn \\rightarrow Zn^{2+} + 2e$ (tan ra nên khối lượng giảm). Cathode ($Cu$): $Cu^{2+} + 2e \\rightarrow Cu\\downarrow$ (bám vào nên khối lượng tăng).'
  },
  {
    id: 1514,
    code: '15.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho hai cặp oxi hoá – khử có thế điện cực chuẩn: $E^{\\circ}_{Fe^{3+}/Fe^{2+}} = +0,771\\ V$ và $E^{\\circ}_{Cu^{2+}/Cu} = +0,340\\ V$. Phản ứng hoá học xảy ra tự phát ở điều kiện chuẩn là',
    options: [
      { key: 'A', text: '$Cu + 2Fe^{3+} \\rightarrow Cu^{2+} + 2Fe^{2+}$' },
      { key: 'B', text: '$Cu^{2+} + 2Fe^{2+} \\rightarrow Cu + 2Fe^{3+}$' },
      { key: 'C', text: '$Fe^{2+} + Cu^{2+} \\rightarrow Fe^{3+} + Cu$' },
      { key: 'D', text: '$Fe + Cu^{2+} \\rightarrow Fe^{3+} + Cu$' }
    ],
    correctOption: 'A',
    explanation: 'Theo quy tắc alpha $\\alpha$: Chất khử mạnh hơn ($Cu$) tác dụng với chất oxi hoá mạnh hơn ($Fe^{3+}$) tạo thành chất khử yếu hơn ($Cu^{2+}$) và chất oxi hoá yếu hơn ($Fe^{2+}$).'
  },

  // --- 3 CÂU VẬN DỤNG THỰC TIỄN (Level 3) ---
  {
    id: 1515,
    code: '15.15',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Học sinh thực hiện thí nghiệm tạo pin điện hoá tự chế bằng cách cắm một thanh kẽm ($Zn$) và một thanh đồng ($Cu$) vào một quả chanh tươi tươi xốp. Khi nối hai điện cực với một vôn kế, vôn kế báo khoảng $0,9\\ V$. Giải thích nào sau đây là chính xác?',
    options: [
      { key: 'A', text: 'Thanh đồng bị ăn mòn hoá học giải phóng electron làm sáng bóng đèn' },
      { key: 'B', text: 'Axit citric trong quả chanh đóng vai trò là dung dịch điện li dẫn truyền ion' },
      { key: 'C', text: 'Electron tự do chảy trực tiếp qua quả chanh từ cực đồng sang cực kẽm' },
      { key: 'D', text: 'Quả chanh tự sinh ra điện năng mà không cần phản ứng hoá học' }
    ],
    correctOption: 'B',
    explanation: 'Nước chanh chứa axit citric ($H^{+}$) là chất điện li. $Zn$ đóng vai trò anode bị oxi hoá nhường electron chảy qua dây dẫn sang cực $Cu$ hình thành viên pin.'
  },
  {
    id: 1516,
    code: '15.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Pin Lithium-ion (Li-ion) là nguồn điện hoá học phổ biến trong smartphone và ô tô điện. Nhận định nào sau đây **KHÔNG** đúng về việc bảo quản và sử dụng pin Li-ion?',
    options: [
      { key: 'A', text: 'Pin có ưu điểm mật độ năng lượng cao và tỉ lệ tự xả thấp' },
      { key: 'B', text: 'Thường xuyên xả kiệt pin về $0\\%$ giúp tăng tuổi thọ và độ bền của pin' },
      { key: 'C', text: 'Hiện tượng quá nhiệt hoặc chập mạch có thể gây nguy cơ cháy nổ' },
      { key: 'D', text: 'Không nên vứt pin cũ vào rác thải sinh hoạt thông thường' }
    ],
    correctOption: 'B',
    explanation: 'Việc xả kiệt pin Li-ion về 0% thường xuyên làm xói mòn cấu trúc hoá học của điện cực, suy giảm nhanh dung lượng và giảm tuổi thọ pin.'
  },
  {
    id: 1517,
    code: '15.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Một nhóm học sinh muốn lắp hệ thống pin hoa quả để thắp sáng một bóng đèn LED nhỏ yêu cầu điện áp tối thiểu $2,7\\ V$. Nếu mỗi pin quả chanh ghép đơn lẻ tạo được sức điện động trung bình $0,9\\ V$, nhóm học sinh cần mắc nối tiếp ít nhất bao nhiêu quả chanh?',
    options: [
      { key: 'A', text: '2 quả chanh' },
      { key: 'B', text: '3 quả chanh' },
      { key: 'C', text: '4 quả chanh' },
      { key: 'D', text: '5 quả chanh' }
    ],
    correctOption: 'B',
    explanation: 'Khi mắc nối tiếp các nguồn điện, tổng sức điện động $E_{tổng} = n \\times E_{đơn}$. Để có $U \\ge 2,7\\ V$, số quả chanh tối thiểu là $n = 2,7 / 0,9 = 3$ quả.'
  },

  // --- 3 CÂU TÍNH TOÁN TƯ DUY (Level 4) ---
  {
    id: 1518,
    code: '15.18',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Thiết lập pin điện hoá Galvani chuẩn từ hai bán pin $Fe^{2+}/Fe\\ (E^{\\circ} = -0,440\\ V)$ và $Ag^{+}/Ag\\ (E^{\\circ} = +0,799\\ V)$. Sức điện động chuẩn $E^{\\circ}_{pin}$ của pin có giá trị bằng',
    options: [
      { key: 'A', text: '$+0,359\\ V$' },
      { key: 'B', text: '$+1,239\\ V$' },
      { key: 'C', text: '$-1,239\\ V$' },
      { key: 'D', text: '$+0,821\\ V$' }
    ],
    correctOption: 'B',
    explanation: '$E^{\\circ}_{pin} = E^{\\circ}_{cathode} - E^{\\circ}_{anode} = E^{\\circ}_{Ag^{+}/Ag} - E^{\\circ}_{Fe^{2+}/Fe} = +0,799 - (-0,440) = +1,239\\ V$.'
  },
  {
    id: 1519,
    code: '15.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho giá trị thế điện cực chuẩn của các cặp oxi hoá – khử:\n$Ni^{2+}/Ni\\ (-0,257\\ V)$; $Cu^{2+}/Cu\\ (+0,340\\ V)$; $Cd^{2+}/Cd\\ (-0,403\\ V)$.\nTrong các pin điện hoá ghép từ hai trong ba cặp trên, pin có sức điện động chuẩn ($E^{\\circ}_{pin}$) lớn nhất là pin nào và giá trị bằng bao nhiêu?',
    options: [
      { key: 'A', text: 'Pin $Ni - Cu$ có $E^{\\circ}_{pin} = 0,597\\ V$' },
      { key: 'B', text: 'Pin $Cd - Cu$ có $E^{\\circ}_{pin} = 0,743\\ V$' },
      { key: 'C', text: 'Pin $Cd - Ni$ có $E^{\\circ}_{pin} = 0,146\\ V$' },
      { key: 'D', text: 'Pin $Cu - Cd$ có $E^{\\circ}_{pin} = 0,063\\ V$' }
    ],
    correctOption: 'B',
    explanation: '$E^{\\circ}_{pin}$ lớn nhất khi lấy $E^{\\circ}$ lớn nhất ($Cu^{2+}/Cu: +0,340\\ V$) trừ $E^{\\circ}$ nhỏ nhất ($Cd^{2+}/Cd: -0,403\\ V$). $E^{\\circ}_{pin} = 0,340 - (-0,403) = 0,743\\ V$.'
  },
  {
    id: 1520,
    code: '15.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho pin điện hoá $Zn - Cu$ chuẩn hoạt động một thời gian. Biết khối lượng điện cực zinc ($Zn$) giảm đi $0,6538\\ g$. Giả thiết $100\\%$ kim loại đồng ($Cu$) sinh ra đều bám hoàn toàn vào điện cực copper. Khối lượng điện cực copper tăng thêm là bao nhiêu gram? (Cho $M_{Zn} = 65,38; M_{Cu} = 63,55$)',
    options: [
      { key: 'A', text: '$0,6355\\ g$' },
      { key: 'B', text: '$0,3178\\ g$' },
      { key: 'C', text: '$1,2710\\ g$' },
      { key: 'D', text: '$0,6538\\ g$' }
    ],
    correctOption: 'A',
    explanation: 'Số mol $Zn$ tan $= 0,6538 / 65,38 = 0,01\\ mol$. Phương trình phản ứng pin: $Zn + Cu^{2+} \\rightarrow Zn^{2+} + Cu$. Số mol $Cu$ bám $= 0,01\\ mol$. $m_{Cu\\ tăng} = 0,01 \\times 63,55 = 0,6355\\ g$.'
  }
];

export const inorganicCurriculum: Chapter[] = [
  {
    id: 5,
    title: 'Chương 5. PIN ĐIỆN VÀ ĐIỆN PHÂN',
    page: 67,
    lessons: [
      {
        id: 15,
        title: 'Bài 15. Thế điện cực và nguồn điện hoá học',
        page: 67,
        questions: lesson15Questions
      },
      {
        id: 16,
        title: 'Bài 16. Điện phân',
        page: 78,
        questions: lesson16Questions
      },
      {
        id: 17,
        title: 'Bài 17. Ôn tập chương 5',
        page: 85,
        questions: lesson17Questions
      }
    ]
  },
  {
    id: 6,
    title: 'Chương 6. ĐẠI CƯƠNG VỀ KIM LOẠI',
    page: 87,
    lessons: [
      {
        id: 18,
        title: 'Bài 18. Cấu tạo và liên kết trong tinh thể kim loại',
        page: 87,
        questions: lesson18Questions
      },
      {
        id: 19,
        title: 'Bài 19. Tính chất vật lí và tính chất hoá học của kim loại',
        page: 89,
        questions: lesson19Questions
      },
      {
        id: 20,
        title: 'Bài 20. Kim loại trong tự nhiên và phương pháp tách kim loại',
        page: 94,
        questions: lesson20Questions
      },
      {
        id: 21,
        title: 'Bài 21. Hợp kim',
        page: 99,
        questions: lesson21Questions
      },
      {
        id: 22,
        title: 'Bài 22. Sự ăn mòn kim loại',
        page: 102,
        questions: lesson22Questions
      },
      {
        id: 23,
        title: 'Bài 23. Ôn tập chương 6',
        page: 106,
        questions: lesson23Questions
      }
    ]
  },
  {
    id: 7,
    title: 'Chương 7. NGUYÊN TỐ NHÓM IA VÀ NHÓM IIA',
    page: 108,
    lessons: [
      {
        id: 24,
        title: 'Bài 24. Nguyên tố nhóm IA',
        page: 108,
        questions: lesson24Questions
      },
      {
        id: 25,
        title: 'Bài 25. Nguyên tố nhóm IIA',
        page: 116,
        questions: lesson25Questions
      },
      {
        id: 26,
        title: 'Bài 26. Ôn tập chương 7',
        page: 126,
        questions: lesson26Questions
      }
    ]
  },
  {
    id: 8,
    title: 'Chương 8. SƠ LƯỢC VỀ DÃY KIM LOẠI CHUYỂN TIẾP THỨ NHẤT VÀ PHỨC CHẤT',
    page: 128,
    lessons: [
      {
        id: 27,
        title: 'Bài 27. Đại cương về kim loại chuyển tiếp dãy thứ nhất',
        page: 128,
        questions: lesson27Questions
      },
      {
        id: 28,
        title: 'Bài 28. Sơ lược về phức chất',
        page: 134,
        questions: lesson28Questions
      },
      {
        id: 29,
        title: 'Bài 29. Một số tính chất và ứng dụng của phức chất',
        page: 138,
        questions: lesson29Questions
      },
      {
        id: 30,
        title: 'Bài 30. Ôn tập chương 8',
        page: 142,
        questions: lesson30Questions
      }
    ]
  }
];
