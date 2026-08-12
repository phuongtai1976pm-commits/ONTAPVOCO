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
  // --- DẠNG 1: TRẮC NGHIỆM NHIỀU LỰA CHỌN (30 CÂU) ---
  {
    type: 'multiple_choice',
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
    type: 'multiple_choice',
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
    type: 'multiple_choice',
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
    type: 'multiple_choice',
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
    type: 'multiple_choice',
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
    type: 'multiple_choice',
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
  {
    type: 'multiple_choice',
    id: 1507,
    code: '15.7',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Thiết bị biến đổi trực tiếp năng lượng của phản ứng hoá học thành điện năng được gọi là',
    options: [
      { key: 'A', text: 'Bình điện phân' },
      { key: 'B', text: 'Pin điện hoá (Nguồn điện hoá học)' },
      { key: 'C', text: 'Động cơ nhiệt' },
      { key: 'D', text: 'Máy phát điện xoay chiều' }
    ],
    correctOption: 'B',
    explanation: 'Pin điện hoá là nguồn điện chuyển hoá năng lượng phản ứng hoá học (hoá năng) thành điện năng.'
  },
  {
    type: 'multiple_choice',
    id: 1508,
    code: '15.8',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Bán phản ứng xảy ra ở cực dương (cathode) của pin Galvani $Zn - Cu$ khi pin hoạt động là',
    options: [
      { key: 'A', text: '$Zn \\rightarrow Zn^{2+} + 2e$' },
      { key: 'B', text: '$Cu^{2+} + 2e \\rightarrow Cu$' },
      { key: 'C', text: '$Cu \\rightarrow Cu^{2+} + 2e$' },
      { key: 'D', text: '$2H^{+} + 2e \\rightarrow H_2$' }
    ],
    correctOption: 'B',
    explanation: 'Ở cathode (cực dương) diễn ra sự khử ion $Cu^{2+}$ thành kim loại đồng bám lên điện cực: $Cu^{2+} + 2e \\rightarrow Cu$.'
  },
  {
    type: 'multiple_choice',
    id: 1509,
    code: '15.9',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Cho giá trị thế điện cực chuẩn: $E^{\\circ}_{K^{+}/K} = -2,925\\ V$, $E^{\\circ}_{Fe^{2+}/Fe} = -0,440\\ V$, $E^{\\circ}_{Cu^{2+}/Cu} = +0,340\\ V$, $E^{\\circ}_{Ag^{+}/Ag} = +0,799\\ V$. Ion có tính oxi hoá mạnh nhất là',
    options: [
      { key: 'A', text: '$K^{+}$' },
      { key: 'B', text: '$Fe^{2+}$' },
      { key: 'C', text: '$Cu^{2+}$' },
      { key: 'D', text: '$Ag^{+}$' }
    ],
    correctOption: 'D',
    explanation: 'Thế điện cực chuẩn của cặp oxi hoá – khử càng lớn thì dạng oxi hoá có tính oxi hoá càng mạnh. Cặp $Ag^{+}/Ag$ có $E^{\\circ} = +0,799\\ V$ lớn nhất nên $Ag^{+}$ có tính oxi hoá mạnh nhất.'
  },
  {
    type: 'multiple_choice',
    id: 1510,
    code: '15.10',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Trong pin nhiên liệu $Hydrogen - Oxygen$ ($H_2 - O_2$), sản phẩm thải duy nhất sinh ra thân thiện với môi trường là',
    options: [
      { key: 'A', text: 'Khí $CO_2$' },
      { key: 'B', text: 'Nước ($H_2O$)' },
      { key: 'C', text: 'Khí $SO_2$' },
      { key: 'D', text: 'Dung dịch $H_2SO_4$' }
    ],
    correctOption: 'B',
    explanation: 'Phản ứng tổng quát trong pin nhiên liệu $H_2 - O_2$ là $2H_2 + O_2 \\rightarrow 2H_2O$, sinh ra nước tinh khiết.'
  },
  {
    type: 'multiple_choice',
    id: 1511,
    code: '15.11',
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
    type: 'multiple_choice',
    id: 1512,
    code: '15.12',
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
    type: 'multiple_choice',
    id: 1513,
    code: '15.13',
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
    type: 'multiple_choice',
    id: 1514,
    code: '15.14',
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
    type: 'multiple_choice',
    id: 1515,
    code: '15.15',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Xét pin Galvani $Fe - Ag$ hoạt động một thời gian ở điều kiện chuẩn. Nồng độ ion trong dung dịch biến đổi như thế nào?',
    options: [
      { key: 'A', text: 'Nồng độ $Fe^{2+}$ tăng, nồng độ $Ag^{+}$ giảm' },
      { key: 'B', text: 'Nồng độ $Fe^{2+}$ giảm, nồng độ $Ag^{+}$ tăng' },
      { key: 'C', text: 'Cả hai nồng độ đều tăng' },
      { key: 'D', text: 'Cả hai nồng độ đều giảm' }
    ],
    correctOption: 'A',
    explanation: 'Anode ($Fe$): $Fe \\rightarrow Fe^{2+} + 2e$ (sinh ra $Fe^{2+}$ làm nồng độ tăng). Cathode ($Ag$): $Ag^{+} + 1e \\rightarrow Ag$ (tiêu tốn $Ag^{+}$ làm nồng độ giảm).'
  },
  {
    type: 'multiple_choice',
    id: 1516,
    code: '15.16',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi pin Galvani $Zn - Cu$ hoạt động, ion nào trong cầu muối (chứa dung dịch $KNO_3$) di chuyển về bán pin chứa điện cực âm (anode $Zn$)?',
    options: [
      { key: 'A', text: 'Cation $K^{+}$' },
      { key: 'B', text: 'Anion $NO_3^{-}$' },
      { key: 'C', text: 'Cả $K^{+}$ và $NO_3^{-}$' },
      { key: 'D', text: 'Ion $Zn^{2+}$' }
    ],
    correctOption: 'B',
    explanation: 'Ở anode $Zn \\rightarrow Zn^{2+} + 2e$, dung dịch dư tích điện dương ($Zn^{2+}$) nên anion $NO_3^{-}$ trong cầu muối di chuyển về để trung hoà điện tích.'
  },
  {
    type: 'multiple_choice',
    id: 1517,
    code: '15.17',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho hai cặp oxi hoá – khử $Sn^{2+}/Sn\\ (-0,137\\ V)$ và $Pb^{2+}/Pb\\ (-0,126\\ V)$. Phản ứng oxi hoá – khử diễn ra tự phát ở điều kiện chuẩn là',
    options: [
      { key: 'A', text: '$Sn + Pb^{2+} \\rightarrow Sn^{2+} + Pb$' },
      { key: 'B', text: '$Pb + Sn^{2+} \\rightarrow Pb^{2+} + Sn$' },
      { key: 'C', text: '$Sn^{2+} + Pb^{2+} \\rightarrow Sn + Pb$' },
      { key: 'D', text: '$Sn + Pb \\rightarrow Sn^{2+} + Pb^{2+}$' }
    ],
    correctOption: 'A',
    explanation: 'Theo quy tắc alpha, chất khử mạnh hơn ($Sn$, do $E^{\\circ} = -0,137\\ V < -0,126\\ V$) tác dụng với chất oxi hoá mạnh hơn ($Pb^{2+}$) tạo thành $Sn^{2+}$ và $Pb$.'
  },
  {
    type: 'multiple_choice',
    id: 1518,
    code: '15.18',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Giá trị sức điện động chuẩn $E^{\\circ}_{pin}$ của pin Galvani tạo bởi hai bán pin $Mg^{2+}/Mg\\ (-2,356\\ V)$ và $Zn^{2+}/Zn\\ (-0,762\\ V)$ bằng',
    options: [
      { key: 'A', text: '$+1,594\\ V$' },
      { key: 'B', text: '$-1,594\\ V$' },
      { key: 'C', text: '$+3,118\\ V$' },
      { key: 'D', text: '$-3,118\\ V$' }
    ],
    correctOption: 'A',
    explanation: '$E^{\\circ}_{pin} = E^{\\circ}_{cathode} - E^{\\circ}_{anode} = E^{\\circ}_{Zn^{2+}/Zn} - E^{\\circ}_{Mg^{2+}/Mg} = -0,762 - (-2,356) = +1,594\\ V$.'
  },
  {
    type: 'multiple_choice',
    id: 1519,
    code: '15.19',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Phát biểu nào sau đây đúng khi so sánh pin Acquy chì - acid và pin Mặt Trời?',
    options: [
      { key: 'A', text: 'Acquy hoá năng thành điện năng có thể sạc lại; pin Mặt Trời biến đổi quang năng thành điện năng' },
      { key: 'B', text: 'Acquy là nguồn điện không thể tái sạc, pin Mặt Trời mới sạc được' },
      { key: 'C', text: 'Pin Mặt Trời hoạt động dựa trên phản ứng oxi hoá - khử trực tiếp' },
      { key: 'D', text: 'Cả hai đều phát thải lượng lớn khí $CO_2$ khi hoạt động' }
    ],
    correctOption: 'A',
    explanation: 'Acquy là nguồn điện thứ cấp (sạc lại được), pin Mặt Trời dùng các tấm bán dẫn silicon chuyển đổi quang năng thành điện năng.'
  },
  {
    type: 'multiple_choice',
    id: 1520,
    code: '15.20',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho biết $E^{\\circ}_{Fe^{3+}/Fe^{2+}} = +0,771\\ V$ và $E^{\\circ}_{Cu^{2+}/Cu} = +0,340\\ V$. Khi phản ứng $Cu + 2Fe^{3+} \\rightarrow Cu^{2+} + 2Fe^{2+}$ xảy ra trong pin điện hoá, khẳng định nào đúng?',
    options: [
      { key: 'A', text: '$Cu$ là cực dương (cathode), $Fe^{3+}/Fe^{2+}$ là cực âm (anode)' },
      { key: 'B', text: '$Cu$ là cực âm (anode), $Fe^{3+}/Fe^{2+}$ là cực dương (cathode)' },
      { key: 'C', text: 'Sức điện động chuẩn của pin có giá trị âm' },
      { key: 'D', text: 'Electron chảy từ bán pin $Fe^{3+}/Fe^{2+}$ sang cực $Cu$' }
    ],
    correctOption: 'B',
    explanation: '$Cu$ bị oxi hoá nhường e nên là anode (cực âm); $Fe^{3+}$ nhận e ở cathode (cực dương).'
  },
  {
    type: 'multiple_choice',
    id: 1521,
    code: '15.21',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Học sinh thực hiện thí nghiệm tạo pin điện hoá tự chế bằng cách cắm một thanh kẽm ($Zn$) và một thanh đồng ($Cu$) vào một quả chanh tươi xốp. Khi nối hai điện cực với một vôn kế, vôn kế báo khoảng $0,9\\ V$. Giải thích nào sau đây là chính xác?',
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
    type: 'multiple_choice',
    id: 1522,
    code: '15.22',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Pin Lithium-ion (Li-ion) được dùng rộng rãi trong điện thoại thông minh và xe điện. Khuyến cáo nào sau đây giúp kéo dài tuổi thọ cho pin Li-ion?',
    options: [
      { key: 'A', text: 'Thường xuyên sử dụng cạn kiệt về $0\\%$ mới bắt đầu sạc' },
      { key: 'B', text: 'Tránh để pin ở nhiệt độ quá cao và hạn chế xả kiệt $0\\%$ thường xuyên' },
      { key: 'C', text: 'Vứt pin cũ trực tiếp vào thùng rác sinh hoạt gia đình' },
      { key: 'D', text: 'Sạc pin trong môi trường kín nắng nóng trên $60^{\\circ}C$' }
    ],
    correctOption: 'B',
    explanation: 'Nhiệt độ cao và việc xả kiệt về 0% làm suy giảm nhanh dung lượng và cấu trúc hoá học của pin Li-ion.'
  },
  {
    type: 'multiple_choice',
    id: 1523,
    code: '15.23',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Để thắp sáng một bóng đèn LED nhỏ yêu cầu điện áp tối thiểu $2,5\\ V$, nếu mỗi "pin củ khoai tây" đơn lẻ tạo ra sức điện động $0,9\\ V$, cần mắc nối tiếp ít nhất bao nhiêu củ khoai tây?',
    options: [
      { key: 'A', text: '2 củ' },
      { key: 'B', text: '3 củ' },
      { key: 'C', text: '4 củ' },
      { key: 'D', text: '5 củ' }
    ],
    correctOption: 'B',
    explanation: 'Số nguồn mắc nối tiếp $n \\ge 2,5 / 0,9 = 2,77 \\Rightarrow$ cần ít nhất 3 củ khoai tây ($3 \\times 0,9 = 2,7\\ V > 2,5\\ V$).'
  },
  {
    type: 'multiple_choice',
    id: 1524,
    code: '15.24',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Trong đời sống, Acquy chì - acid cũ hỏng chứa chất thải nguy hại cần thu gom đặc biệt là',
    options: [
      { key: 'A', text: 'Khí hydrogen và khí oxygen' },
      { key: 'B', text: 'Kim loại chì ($Pb$) và dung dịch axit sulfuric ($H_2SO_4$)' },
      { key: 'C', text: 'Cát thạch anh $SiO_2$' },
      { key: 'D', text: 'Muối ăn $NaCl$' }
    ],
    correctOption: 'B',
    explanation: 'Acquy chì chứa chì ($Pb$, kim loại nặng nguy hại) và dung dịch $H_2SO_4$ gây ô nhiễm môi trường nếu phát thải tự do.'
  },
  {
    type: 'multiple_choice',
    id: 1525,
    code: '15.25',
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
    type: 'multiple_choice',
    id: 1526,
    code: '15.26',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho các cặp: $Ni^{2+}/Ni\\ (-0,257\\ V)$, $Cu^{2+}/Cu\\ (+0,340\\ V)$, $Cd^{2+}/Cd\\ (-0,403\\ V)$. Pin có sức điện động chuẩn lớn nhất ghép từ hai trong ba cặp trên là',
    options: [
      { key: 'A', text: 'Pin $Ni - Cu$ có $E^{\\circ}_{pin} = 0,597\\ V$' },
      { key: 'B', text: 'Pin $Cd - Cu$ có $E^{\\circ}_{pin} = 0,743\\ V$' },
      { key: 'C', text: 'Pin $Cd - Ni$ có $E^{\\circ}_{pin} = 0,146\\ V$' },
      { key: 'D', text: 'Pin $Cu - Ni$ có $E^{\\circ}_{pin} = 0,083\\ V$' }
    ],
    correctOption: 'B',
    explanation: '$E^{\\circ}_{pin}$ lớn nhất khi chọn $E^{\\circ}$ cao nhất ($Cu^{2+}/Cu: +0,340\\ V$) trừ $E^{\\circ}$ thấp nhất ($Cd^{2+}/Cd: -0,403\\ V$) $\\Rightarrow E^{\\circ}_{pin} = 0,340 - (-0,403) = 0,743\\ V$.'
  },
  {
    type: 'multiple_choice',
    id: 1527,
    code: '15.27',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Pin điện hoá $Zn - Cu$ chuẩn hoạt động làm khối lượng thanh $Zn$ giảm $0,6538\\ g$. Giả thiết $100\\%$ $Cu$ sinh ra bám hoàn toàn vào cực đồng. Khối lượng cực đồng tăng thêm là (Cho $M_{Zn} = 65,38; M_{Cu} = 63,55$)',
    options: [
      { key: 'A', text: '$0,6355\\ g$' },
      { key: 'B', text: '$0,3178\\ g$' },
      { key: 'C', text: '$1,2710\\ g$' },
      { key: 'D', text: '$0,6538\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{Zn\\ tan} = 0,6538 / 65,38 = 0,01\\ mol$. $Zn + Cu^{2+} \\rightarrow Zn^{2+} + Cu \\Rightarrow n_{Cu\\ bám} = 0,01\\ mol \\Rightarrow m_{Cu\\ tăng} = 0,01 \\times 63,55 = 0,6355\\ g$.'
  },
  {
    type: 'multiple_choice',
    id: 1528,
    code: '15.28',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Biết $E^{\\circ}_{pin(Zn-X)} = 1,103\\ V$ và $E^{\\circ}_{Zn^{2+}/Zn} = -0,763\\ V$. Trong pin $Zn$ là cực âm. Giá trị thế điện cực chuẩn $E^{\\circ}_{X^{2+}/X}$ là',
    options: [
      { key: 'A', text: '$+0,340\\ V$' },
      { key: 'B', text: '$-0,340\\ V$' },
      { key: 'C', text: '$+1,866\\ V$' },
      { key: 'D', text: '$-1,866\\ V$' }
    ],
    correctOption: 'A',
    explanation: '$E^{\\circ}_{pin} = E^{\\circ}_{X^{2+}/X} - E^{\\circ}_{Zn^{2+}/Zn} \\Rightarrow 1,103 = E^{\\circ}_{X^{2+}/X} - (-0,763) \\Rightarrow E^{\\circ}_{X^{2+}/X} = +0,340\\ V$.'
  },
  {
    type: 'multiple_choice',
    id: 1529,
    code: '15.29',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Một pin Galvani $Zn - Cu$ phát điện với cường độ dòng điện $I = 0,02\\ A$. Cho $F = 96500\\ C/mol$. Nếu cực kẽm bị ăn mòn $0,1\\ mol$, thời gian tối đa pin phát điện là',
    options: [
      { key: 'A', text: '268 giờ' },
      { key: 'B', text: '134 giờ' },
      { key: 'C', text: '536 giờ' },
      { key: 'D', text: '96,5 giờ' }
    ],
    correctOption: 'A',
    explanation: 'Số mol e trao đổi $n_e = 2 \\times 0,1 = 0,2\\ mol$. $Q = n_e \\cdot F = 0,2 \\times 96500 = 19300\\ C$. $t = Q / I = 19300 / 0,02 = 965000\\ s = 268\\ h$.'
  },
  {
    type: 'multiple_choice',
    id: 1530,
    code: '15.30',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Pin điện hoá $Fe - Cu$ ở điều kiện chuẩn có $E^{\\circ}_{pin} = 0,78\\ V$. Biết $E^{\\circ}_{Cu^{2+}/Cu} = +0,34\\ V$. Giá trị thế điện cực chuẩn $E^{\\circ}_{Fe^{2+}/Fe}$ là',
    options: [
      { key: 'A', text: '$-0,44\\ V$' },
      { key: 'B', text: '$+0,44\\ V$' },
      { key: 'C', text: '$-1,12\\ V$' },
      { key: 'D', text: '$+1,12\\ V$' }
    ],
    correctOption: 'A',
    explanation: '$E^{\\circ}_{pin} = E^{\\circ}_{Cu^{2+}/Cu} - E^{\\circ}_{Fe^{2+}/Fe} \\Rightarrow 0,78 = 0,34 - E^{\\circ}_{Fe^{2+}/Fe} \\Rightarrow E^{\\circ}_{Fe^{2+}/Fe} = -0,44\\ V$.'
  },

  // --- DẠNG 2: TRẮC NGHIỆM ĐÚNG / SAI (10 CÂU, MỖI CÂU 4 Ý a,b,c,d) ---
  {
    type: 'true_false',
    id: 1531,
    code: '15.31',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho pin Galvani $Zn - Cu$ hoạt động ở điều kiện chuẩn với hai dung dịch $ZnSO_4\\ 1\\ M$ và $CuSO_4\\ 1\\ M$.',
    tfItems: [
      { key: 'a', statement: 'Thanh kẽm ($Zn$) là cực âm (anode) và xảy ra quá trình oxi hoá $Zn \\rightarrow Zn^{2+} + 2e$.', isCorrect: true },
      { key: 'b', statement: 'Thanh đồng ($Cu$) là cực dương (cathode) và xảy ra quá trình khử $Cu^{2+} + 2e \\rightarrow Cu$.', isCorrect: true },
      { key: 'c', statement: 'Khi pin hoạt động, dòng electron di chuyển từ thanh đồng sang thanh kẽm ở mạch ngoài.', isCorrect: false },
      { key: 'd', statement: 'Sức điện động chuẩn của pin là $E^{\\circ}_{pin} = E^{\\circ}_{Cu^{2+}/Cu} - E^{\\circ}_{Zn^{2+}/Zn} = +1,102\\ V$.', isCorrect: true }
    ],
    explanation: 'Ý c sai vì electron nhường từ anode (Zn) chảy qua dây dẫn ngoài tới cathode (Cu).'
  },
  {
    type: 'true_false',
    id: 1532,
    code: '15.32',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho thế điện cực chuẩn của các cặp: $E^{\\circ}_{Fe^{2+}/Fe} = -0,440\\ V$, $E^{\\circ}_{Cu^{2+}/Cu} = +0,340\\ V$, $E^{\\circ}_{Ag^{+}/Ag} = +0,799\\ V$.',
    tfItems: [
      { key: 'a', statement: 'Tính khử của các kim loại giảm dần theo thứ tự: $Fe > Cu > Ag$.', isCorrect: true },
      { key: 'b', statement: 'Tính oxi hoá của các cation tăng dần theo thứ tự: $Fe^{2+} < Cu^{2+} < Ag^{+}$.', isCorrect: true },
      { key: 'c', statement: 'Kim loại $Cu$ có thể khử được ion $Fe^{2+}$ thành kim loại $Fe$ trong dung dịch.', isCorrect: false },
      { key: 'd', statement: 'Phản ứng $Fe + 2Ag^{+} \\rightarrow Fe^{2+} + 2Ag$ tự xảy ra ở điều kiện chuẩn.', isCorrect: true }
    ],
    explanation: 'Ý c sai vì Cu có thế điện cực chuẩn dương hơn Fe2+/Fe, do đó Cu không đẩy được Fe2+ ra khỏi dung dịch.'
  },
  {
    type: 'true_false',
    id: 1533,
    code: '15.33',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Một nhóm học sinh làm thí nghiệm tạo "pin chanh" bằng cách cắm thanh kẽm và thanh đồng vào quả chanh và đo điện áp.',
    tfItems: [
      { key: 'a', statement: 'Thanh kẽm bị ăn mòn hoá học và đóng vai trò là cực âm (anode).', isCorrect: true },
      { key: 'b', statement: 'Bề mặt thanh đồng có bọt khí $H_2$ thoát ra do sự khử ion $H^{+}$ trong nước chanh.', isCorrect: true },
      { key: 'c', statement: 'Mắc nối tiếp 2 pin chanh sẽ làm giảm sức điện động thu được.', isCorrect: false },
      { key: 'd', statement: 'Nước chanh đóng vai trò là môi trường chất điện li dẫn điện.', isCorrect: true }
    ],
    explanation: 'Ý c sai vì mắc nối tiếp các pin chanh giúp tăng gấp đôi sức điện động.'
  },
  {
    type: 'true_false',
    id: 1534,
    code: '15.34',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho các pin điện hoá Galvani tạo bởi hai cặp oxi hoá – khử chuẩn.',
    tfItems: [
      { key: 'a', statement: 'Pin $Zn - Ag$ tạo bởi $Zn^{2+}/Zn\\ (-0,763\\ V)$ và $Ag^{+}/Ag\\ (+0,799\\ V)$ có $E^{\\circ}_{pin} = 1,562\\ V$.', isCorrect: true },
      { key: 'b', statement: 'Pin $Ni - Cu$ tạo bởi $Ni^{2+}/Ni\\ (-0,257\\ V)$ và $Cu^{2+}/Cu\\ (+0,340\\ V)$ có $E^{\\circ}_{pin} = 0,597\\ V$.', isCorrect: true },
      { key: 'c', statement: 'Trong pin $Fe - Cu$, cực dương là thanh sắt ($Fe$).', isCorrect: false },
      { key: 'd', statement: 'Nếu $E^{\\circ}_{cathode} - E^{\\circ}_{anode} < 0$, phản ứng trong pin tự diễn biến theo chiều thuận.', isCorrect: false }
    ],
    explanation: 'Ý c sai vì Fe có thế điện cực âm hơn Cu nên Fe là anode (cực âm). Ý d sai vì sức điện động chuẩn luôn dương.'
  },
  {
    type: 'true_false',
    id: 1535,
    code: '15.35',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Xét đặc điểm của điện cực hydrogen chuẩn $2H^{+}/H_2$.',
    tfItems: [
      { key: 'a', statement: 'Thế điện cực chuẩn của cặp $2H^{+}/H_2$ được quy ước bằng $0,00\\ V$.', isCorrect: true },
      { key: 'b', statement: 'Điều kiện chuẩn để đo thế điện cực hydrogen gồm nồng độ $H^{+} = 1\\ M$, áp suất $H_2 = 1\\ bar$, nhiệt độ $25^{\\circ}C$.', isCorrect: true },
      { key: 'c', statement: 'Điện cực hydrogen chuẩn sử dụng thanh nhôm làm vật dẫn điện.', isCorrect: false },
      { key: 'd', statement: 'Điện cực hydrogen được dùng làm điện cực so sánh chuẩn để xác định thế điện cực của các kim loại khác.', isCorrect: true }
    ],
    explanation: 'Ý c sai vì điện cực hydrogen dùng lá bạch kim (platinum $Pt$) phủ muội bạch kim.'
  },
  {
    type: 'true_false',
    id: 1536,
    code: '15.36',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Xét cặp oxi hoá – khử và thế điện cực chuẩn.',
    tfItems: [
      { key: 'a', statement: 'Kí hiệu cặp oxi hoá - khử của kẽm là $Zn/Zn^{2+}$.', isCorrect: false },
      { key: 'b', statement: 'Thế điện cực chuẩn càng dương thì dạng oxi hoá có tính oxi hoá càng mạnh.', isCorrect: true },
      { key: 'c', statement: 'Thế điện cực chuẩn càng âm thì dạng khử có tính khử càng mạnh.', isCorrect: true },
      { key: 'd', statement: 'Kim loại có $E^{\\circ} > 0\\ V$ tác dụng được với $HCl\\ 1\\ M$ giải phóng $H_2$.', isCorrect: false }
    ],
    explanation: 'Ý a sai vì kí hiệu chuẩn là $Zn^{2+}/Zn$. Ý d sai vì kim loại phải có $E^{\\circ} < 0\\ V$ mới đẩy được $H^{+}$ ra khỏi dung dịch axit.'
  },
  {
    type: 'true_false',
    id: 1537,
    code: '15.37',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Xét cấu tạo và hoạt động của Acquy chì - acid.',
    tfItems: [
      { key: 'a', statement: 'Acquy là nguồn điện hoá học thứ cấp có khả năng sạc lại nhiều lần.', isCorrect: true },
      { key: 'b', statement: 'Khi phóng điện, Acquy hoạt động như một pin Galvani biến đổi hoá năng thành điện năng.', isCorrect: true },
      { key: 'c', statement: 'Khi sạc điện, Acquy hoạt động như bình điện phân biến đổi điện năng thành hoá năng.', isCorrect: true },
      { key: 'd', statement: 'Chất điện li trong Acquy chì là dung dịch $NaOH\\ 10\\%$.', isCorrect: false }
    ],
    explanation: 'Ý d sai vì chất điện li trong Acquy chì là dung dịch acid sulfuric ($H_2SO_4$).'
  },
  {
    type: 'true_false',
    id: 1538,
    code: '15.38',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho pin Galvani $Al - Cu$ ở điều kiện chuẩn có $E^{\\circ}_{Al^{3+}/Al} = -1,66\\ V$ và $E^{\\circ}_{Cu^{2+}/Cu} = +0,34\\ V$.',
    tfItems: [
      { key: 'a', statement: 'Sức điện động chuẩn của pin là $E^{\\circ}_{pin} = 2,00\\ V$.', isCorrect: true },
      { key: 'b', statement: 'Anode là cực nhôm ($Al$) xảy ra sự oxi hoá $Al \\rightarrow Al^{3+} + 3e$.', isCorrect: true },
      { key: 'c', statement: 'Cathode là cực đồng ($Cu$) xảy ra sự khử $Cu^{2+} + 2e \\rightarrow Cu$.', isCorrect: true },
      { key: 'd', statement: 'Phương trình hoá học tổng quát khi pin hoạt động là $Al + Cu^{2+} \\rightarrow Al^{3+} + Cu$.', isCorrect: false }
    ],
    explanation: 'Ý d sai vì phương trình chưa cân bằng điện tích và số mol: $2Al + 3Cu^{2+} \\rightarrow 2Al^{3+} + 3Cu$.'
  },
  {
    type: 'true_false',
    id: 1539,
    code: '15.39',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Xét vai trò và hoạt động của cầu muối trong pin Galvani $Zn - Cu$.',
    tfItems: [
      { key: 'a', statement: 'Cầu muối giúp nối kín mạch điện giữa hai bán pin.', isCorrect: true },
      { key: 'b', statement: 'Electron di chuyển trực tiếp qua cầu muối từ cực kẽm sang cực đồng.', isCorrect: false },
      { key: 'c', statement: 'Ion $K^{+}$ trong cầu muối di chuyển về bán pin chứa cực dương ($Cu$).', isCorrect: true },
      { key: 'd', statement: 'Ion $NO_3^{-}$ trong cầu muối di chuyển về bán pin chứa cực âm ($Zn$).', isCorrect: true }
    ],
    explanation: 'Ý b sai vì electron di chuyển qua dây dẫn mạch ngoài, chỉ có các ion mới di chuyển trong cầu muối.'
  },
  {
    type: 'true_false',
    id: 1540,
    code: '15.40',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho ba cặp oxi hoá – khử: $Mg^{2+}/Mg\\ (-2,356\\ V)$, $Fe^{2+}/Fe\\ (-0,440\\ V)$, $Ag^{+}/Ag\\ (+0,799\\ V)$.',
    tfItems: [
      { key: 'a', statement: 'Sức điện động chuẩn của pin $Mg - Fe$ là $1,916\\ V$.', isCorrect: true },
      { key: 'b', statement: 'Sức điện động chuẩn của pin $Fe - Ag$ là $1,239\\ V$.', isCorrect: true },
      { key: 'c', statement: 'Sức điện động chuẩn của pin $Mg - Ag$ lớn nhất trong 3 cặp pin ghép được.', isCorrect: true },
      { key: 'd', statement: 'Giá trị $E^{\\circ}_{pin(Mg-Ag)} = 3,155\\ V$.', isCorrect: false }
    ],
    explanation: 'Ý d sai vì $E^{\\circ}_{pin(Mg-Ag)} = +0,799 - (-2,356) = 3,155\\ V$ (chú ý tính chính xác $0,799 - (-2,356) = 3,155\\ V$).'
  },

  // --- DẠNG 3: TRẮC NGHIỆM TRẢ LỜI NGẮN (10 CÂU) ---
  {
    type: 'short_answer',
    id: 1541,
    code: '15.41',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho thế điện cực chuẩn của cặp $Zn^{2+}/Zn$ là $-0,763\\ V$ và của cặp $Pb^{2+}/Pb$ là $-0,126\\ V$. Tính sức điện động chuẩn (theo vôn) của pin Galvani $Zn - Pb$. (Làm tròn kết quả đến 2 chữ số thập phân)',
    correctAnswer: '0,64',
    acceptableAnswers: ['0.64', '0,64', '0.64V', '0,64V'],
    explanation: '$E^{\\circ}_{pin} = E^{\\circ}_{cathode} - E^{\\circ}_{anode} = -0,126 - (-0,763) = 0,637\\ V \\approx 0,64\\ V$.'
  },
  {
    type: 'short_answer',
    id: 1542,
    code: '15.42',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Lắp ráp pin điện hoá $Sn - Cu$ ở điều kiện chuẩn. Cho thế điện cực chuẩn $E^{\\circ}_{Sn^{2+}/Sn} = -0,137\\ V$ và $E^{\\circ}_{Cu^{2+}/Cu} = +0,340\\ V$. Tính sức điện động chuẩn của pin theo $V$. (Làm tròn đến 2 chữ số thập phân)',
    correctAnswer: '0,48',
    acceptableAnswers: ['0.48', '0,48', '0.48V', '0,48V'],
    explanation: '$E^{\\circ}_{pin} = 0,340 - (-0,137) = 0,477\\ V \\approx 0,48\\ V$.'
  },
  {
    type: 'short_answer',
    id: 1543,
    code: '15.43',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho các kim loại: $Na, Ca, Ni, Au$. Có bao nhiêu kim loại trong số này tác dụng được với dung dịch $HCl\\ 1\\ M$ ở điều kiện chuẩn giải phóng khí $H_2$?',
    correctAnswer: '3',
    acceptableAnswers: ['3', 'ba'],
    explanation: 'Có 3 kim loại $Na, Ca, Ni$ có thế điện cực chuẩn nhỏ hơn $0\\ V$ nên tác dụng được với dung dịch $HCl$.'
  },
  {
    type: 'short_answer',
    id: 1544,
    code: '15.44',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Sức điện động chuẩn của pin Galvani tạo bởi điện cực $2H^{+}/H_2$ và $Ag^{+}/Ag$ đo được bằng $0,771\\ V$. Xác định thế điện cực chuẩn (theo vôn) của cặp $Ag^{+}/Ag$. (Làm tròn đến 2 chữ số thập phân)',
    correctAnswer: '0,77',
    acceptableAnswers: ['0.77', '0,77', '0.77V', '0,77V', '0.771'],
    explanation: '$E^{\\circ}_{pin} = E^{\\circ}_{Ag^{+}/Ag} - E^{\\circ}_{2H^{+}/H_2} \\Rightarrow 0,771 = E^{\\circ}_{Ag^{+}/Ag} - 0 \\Rightarrow E^{\\circ}_{Ag^{+}/Ag} = 0,771\\ V \\approx 0,77\\ V$.'
  },
  {
    type: 'short_answer',
    id: 1545,
    code: '15.45',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho sức điện động chuẩn của pin $Zn - Cu$ là $1,10\\ V$ và thế điện cực chuẩn cặp $Cu^{2+}/Cu$ là $+0,34\\ V$. Tính thế điện cực chuẩn của cặp $Zn^{2+}/Zn$ theo vôn.',
    correctAnswer: '-0,76',
    acceptableAnswers: ['-0.76', '-0,76', '-0.76V', '-0,76V'],
    explanation: '$E^{\\circ}_{pin} = E^{\\circ}_{Cu^{2+}/Cu} - E^{\\circ}_{Zn^{2+}/Zn} \\Rightarrow 1,10 = 0,34 - E^{\\circ}_{Zn^{2+}/Zn} \\Rightarrow E^{\\circ}_{Zn^{2+}/Zn} = -0,76\\ V$.'
  },
  {
    type: 'short_answer',
    id: 1546,
    code: '15.46',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho các cation kim loại: $Li^{+}, Mg^{2+}, Fe^{2+}, Cu^{2+}, Ag^{+}$. Có bao nhiêu ion có thể bị khử bởi kim loại sắt ($Fe$) ở điều kiện chuẩn?',
    correctAnswer: '2',
    acceptableAnswers: ['2', 'hai'],
    explanation: 'Sắt ($Fe$) có thế điện cực chuẩn $-0,440\\ V$, chỉ khử được các ion đứng sau nó có $E^{\\circ} > -0,440\\ V$, đó là $Cu^{2+}$ ($+0,340\\ V$) và $Ag^{+}$ ($+0,799\\ V$). Vậy có 2 ion.'
  },
  {
    type: 'short_answer',
    id: 1547,
    code: '15.47',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Tính sức điện động chuẩn (theo vôn) của pin Galvani tạo bởi hai cặp $Mg^{2+}/Mg\\ (-2,356\\ V)$ và $Cu^{2+}/Cu\\ (+0,340\\ V)$. (Làm tròn đến 2 chữ số thập phân)',
    correctAnswer: '2,70',
    acceptableAnswers: ['2.70', '2,70', '2.7', '2,7'],
    explanation: '$E^{\\circ}_{pin} = 0,340 - (-2,356) = 2,696\\ V \\approx 2,70\\ V$.'
  },
  {
    type: 'short_answer',
    id: 1548,
    code: '15.48',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Quy ước quốc tế thiết lập giá trị thế điện cực chuẩn của điện cực hydrogen chuẩn bằng bao nhiêu vôn?',
    correctAnswer: '0',
    acceptableAnswers: ['0', '0V', '0,00', '0.00'],
    explanation: 'Điện cực hydrogen chuẩn $2H^{+}/H_2$ được quy ước thế điện cực bằng 0,00 V.'
  },
  {
    type: 'short_answer',
    id: 1549,
    code: '15.49',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Học sinh ghép nối tiếp 3 viên pin chanh tự chế, mỗi viên phát sinh sức điện động $0,90\\ V$. Tổng sức điện động chuẩn thu được của bộ pin này bằng bao nhiêu vôn?',
    correctAnswer: '2,7',
    acceptableAnswers: ['2.7', '2,7', '2.7V', '2,7V'],
    explanation: 'Mắc nối tiếp: $E_{tổng} = 3 \\times 0,90 = 2,70\\ V$.'
  },
  {
    type: 'short_answer',
    id: 1550,
    code: '15.50',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Pin $Ni - Ag$ chuẩn có $E^{\\circ}_{pin} = 1,056\\ V$. Biết $E^{\\circ}_{Ag^{+}/Ag} = +0,799\\ V$. Tính thế điện cực chuẩn của cặp $Ni^{2+}/Ni$ theo vôn. (Làm tròn đến 3 chữ số thập phân)',
    correctAnswer: '-0,257',
    acceptableAnswers: ['-0.257', '-0,257', '-0.257V', '-0,257V'],
    explanation: '$E^{\\circ}_{pin} = E^{\\circ}_{Ag^{+}/Ag} - E^{\\circ}_{Ni^{2+}/Ni} \\Rightarrow 1,056 = 0,799 - E^{\\circ}_{Ni^{2+}/Ni} \\Rightarrow E^{\\circ}_{Ni^{2+}/Ni} = -0,257\\ V$.'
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
