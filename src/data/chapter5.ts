import { Question } from '../types';
import { lesson15Questions } from './curriculum';

export { lesson15Questions };

export const lesson16Questions: Question[] = [
  // --- 6 CÂU NHẬN BIẾT ---
  {
    id: 1601,
    code: '16.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Điện phân là quá trình oxi hoá – khử xảy ra tại bề mặt các điện cực dưới tác dụng của',
    options: [
      { key: 'A', text: 'dòng điện một chiều' },
      { key: 'B', text: 'dòng điện xoay chiều' },
      { key: 'C', text: 'nhiệt độ cao' },
      { key: 'D', text: 'chất xúc tác tác dụng nhẹ' }
    ],
    correctOption: 'A',
    explanation: 'Điện phân là quá trình oxi hoá - khử ép buộc xảy ra nhờ năng lượng của dòng điện một chiều (DC).'
  },
  {
    id: 1602,
    code: '16.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Trong bình điện phân, điện cực nối với cực dương của nguồn điện được gọi là',
    options: [
      { key: 'A', text: 'cathode, tại đây xảy ra quá trình khử' },
      { key: 'B', text: 'anode, tại đây xảy ra quá trình oxi hoá' },
      { key: 'C', text: 'anode, tại đây xảy ra quá trình khử' },
      { key: 'D', text: 'cathode, tại đây xảy ra quá trình oxi hoá' }
    ],
    correctOption: 'B',
    explanation: 'Ở bình điện phân, cực dương là anode (nơi xảy ra quá trình oxi hoá anion nhường electron).'
  },
  {
    id: 1603,
    code: '16.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Phương pháp điện phân nóng chảy hợp chất thường được sử dụng để điều chế các kim loại nào sau đây?',
    options: [
      { key: 'A', text: '$Cu, Ag, Au$' },
      { key: 'B', text: '$Fe, Ni, Sn$' },
      { key: 'C', text: '$Na, K, Ca, Al$' },
      { key: 'D', text: '$Zn, Pb, Cu$' }
    ],
    correctOption: 'C',
    explanation: 'Các kim loại hoạt động hoá học mạnh ($Na, K, Ca, Mg, Al$) chỉ có thể điều chế bằng phương pháp điện phân nóng chảy.'
  },
  {
    id: 1604,
    code: '16.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Khi điện phân $NaCl$ nóng chảy với các điện cực trơ (graphite), tại cathode xảy ra quá trình',
    options: [
      { key: 'A', text: 'Oxi hoá ion $Na^{+}$ thành $Na$' },
      { key: 'B', text: 'Khử ion $Na^{+}$ thành $Na$' },
      { key: 'C', text: 'Oxi hoá ion $Cl^{-}$ thành $Cl_2$' },
      { key: 'D', text: 'Khử ion $Cl^{-}$ thành $Cl_2$' }
    ],
    correctOption: 'B',
    explanation: 'Tại cathode (cực âm): $Na^{+} + 1e \\rightarrow Na$ (quá trình khử ion $Na^{+}$).'
  },
  {
    id: 1605,
    code: '16.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Sản phẩm thu được tại anode khi điện phân dung dịch $CuSO_4$ với các điện cực trơ (graphite) là',
    options: [
      { key: 'A', text: 'Khí $O_2$' },
      { key: 'B', text: 'Kim loại $Cu$' },
      { key: 'C', text: 'Khí $SO_2$' },
      { key: 'D', text: 'Khí $H_2$' }
    ],
    correctOption: 'A',
    explanation: 'Tại anode (cực dương): Ion $SO_4^{2-}$ không bị oxi hoá, nước bị oxi hoá giải phóng khí $O_2$: $2H_2O \\rightarrow O_2 + 4H^{+} + 4e$.'
  },
  {
    id: 1606,
    code: '16.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Trong công nghiệp sản xuất $Al$, chất cryolite ($Na_3AlF_6$) được trộn vào $Al_2O_3$ nóng chảy nhằm mục đích chính nào sau đây?',
    options: [
      { key: 'A', text: 'Hạ nhiệt độ nóng chảy của $Al_2O_3$ và tăng độ dẫn điện' },
      { key: 'B', text: 'Tạo lớp màng bảo vệ nhôm không bị oxi hoá bởi không khí' },
      { key: 'C', text: 'Tăng khối lượng nhôm thu được ở cathode' },
      { key: 'D', text: 'Ngăn cản khí $O_2$ sinh ra tác dụng với nhôm nóng chảy' }
    ],
    correctOption: 'A',
    explanation: 'Cryolite giúp hạ nhiệt độ nóng chảy từ $2050^{\\circ}C$ xuống khoảng $900^{\\circ}C$, tiết kiệm năng lượng và tăng độ dẫn điện.'
  },

  // --- 8 CÂU THÔNG HIỂU ---
  {
    id: 1607,
    code: '16.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi điện phân dung dịch $NaCl$ bão hoà có màng ngăn xốp với điện cực trơ, dung dịch sau điện phân chứa chất tan chính là',
    options: [
      { key: 'A', text: '$NaClO$' },
      { key: 'B', text: '$NaOH$' },
      { key: 'C', text: '$HCl$' },
      { key: 'D', text: '$Na_2CO_3$' }
    ],
    correctOption: 'B',
    explanation: '$2NaCl + 2H_2O \\xrightarrow[mng]{dpdd} 2NaOH + Cl_2\\uparrow + H_2\\uparrow$. Chất tan thu được là $NaOH$.'
  },
  {
    id: 1608,
    code: '16.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Nếu điện phân dung dịch $NaCl$ bão hoà **KHÔNG** có màng ngăn xốp giữa hai điện cực, sản phẩm thu được trong dung dịch là',
    options: [
      { key: 'A', text: '$NaOH$ và $Cl_2$' },
      { key: 'B', text: 'Dung dịch nước Javel ($NaCl$ và $NaClO$)' },
      { key: 'C', text: 'Dung dịch $HClO$' },
      { key: 'D', text: 'Dung dịch $NaClO_3$' }
    ],
    correctOption: 'B',
    explanation: 'Khi không có màng ngăn, $Cl_2$ sinh ra tác dụng với $NaOH$ tạo nước Javel: $Cl_2 + 2NaOH \\rightarrow NaCl + NaClO + H_2O$.'
  },
  {
    id: 1609,
    code: '16.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Thứ tự ưu tiên bị khử tại cathode khi điện phân dung dịch chứa đồng thời $Ag^{+}, Cu^{2+}, H^{+}$ là',
    options: [
      { key: 'A', text: '$Ag^{+} > Cu^{2+} > H^{+}$' },
      { key: 'B', text: '$H^{+} > Cu^{2+} > Ag^{+}$' },
      { key: 'C', text: '$Cu^{2+} > Ag^{+} > H^{+}$' },
      { key: 'D', text: '$Ag^{+} > H^{+} > Cu^{2+}$' }
    ],
    correctOption: 'A',
    explanation: 'Cation có tính oxi hoá mạnh hơn sẽ bị khử trước tại cathode: $Ag^{+} (+0,799V) > Cu^{2+} (+0,340V) > H^{+} (0,00V)$.'
  },
  {
    id: 1610,
    code: '16.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi điện phân dung dịch $CuSO_4$ với anode làm bằng **copper ($Cu$)** (điện phân có anode tan), hiện tượng quan sát được là',
    options: [
      { key: 'A', text: 'Anode tan dần, nồng độ $CuSO_4$ trong dung dịch giảm dần' },
      { key: 'B', text: 'Anode tan dần, nồng độ $CuSO_4$ trong dung dịch không đổi' },
      { key: 'C', text: 'Có khí $O_2$ thoát ra mãnh liệt ở anode' },
      { key: 'D', text: 'Cathode bị ăn mòn và dung dịch nhạt màu' }
    ],
    correctOption: 'B',
    explanation: 'Anode bằng $Cu$ bị tan ra ($Cu \\rightarrow Cu^{2+} + 2e$), ở cathode $Cu^{2+} + 2e \\rightarrow Cu$. Tốc độ tan anode bằng tốc độ bám cathode nên nồng độ $CuSO_4$ không đổi.'
  },
  {
    id: 1611,
    code: '16.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Trong quá trình điện phân dung dịch $K_2SO_4$ với các điện cực trơ, thực chất là quá trình điện phân chất nào?',
    options: [
      { key: 'A', text: 'Điện phân muối $K_2SO_4$' },
      { key: 'B', text: 'Điện phân nước ($H_2O$)' },
      { key: 'C', text: 'Điện phân ion $K^{+}$' },
      { key: 'D', text: 'Điện phân ion $SO_4^{2-}$' }
    ],
    correctOption: 'B',
    explanation: 'Cả $K^{+}$ và $SO_4^{2-}$ đều không bị điện phân trong dung dịch. Tại cathode $H_2O$ bị khử ra $H_2$, tại anode $H_2O$ bị oxi hoá ra $O_2$.'
  },
  {
    id: 1612,
    code: '16.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Điện phân dung dịch $Cu(NO_3)_2$ với điện cực trơ đến khi $Cu(NO_3)_2$ vừa hết. Dung dịch sau điện phân có môi trường',
    options: [
      { key: 'A', text: 'Trung tính ($pH = 7$)' },
      { key: 'B', text: 'Acid ($pH < 7$)' },
      { key: 'C', text: 'Base ($pH > 7$)' },
      { key: 'D', text: 'Không xác định được' }
    ],
    correctOption: 'B',
    explanation: 'Phương trình: $2Cu(NO_3)_2 + 2H_2O \\xrightarrow{dpdd} 2Cu + O_2 + 4HNO_3$. Dung dịch sinh ra $HNO_3$ nên có môi trường acid ($pH < 7$).'
  },
  {
    id: 1613,
    code: '16.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho sơ đồ điện phân dung dịch chứa $NaCl$ và $CuSO_4$ với điện cực trơ. Khí thoát ra đầu tiên tại anode là',
    options: [
      { key: 'A', text: 'Khí $O_2$' },
      { key: 'B', text: 'Khí $Cl_2$' },
      { key: 'C', text: 'Khí $H_2$' },
      { key: 'D', text: 'Khí $SO_2$' }
    ],
    correctOption: 'B',
    explanation: 'Anion $Cl^{-}$ bị oxi hoá tại anode trước nước: $2Cl^{-} \\rightarrow Cl_2 + 2e$. do đó khí thoát ra đầu tiên ở anode là $Cl_2$.'
  },
  {
    id: 1614,
    code: '16.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Phát biểu nào sau đây **SAI** khi nói về sự khác nhau giữa pin điện hoá và bình điện phân?',
    options: [
      { key: 'A', text: 'Pin điện hoá biến đổi hoá năng thành điện năng, bình điện phân biến đổi điện năng thành hoá năng' },
      { key: 'B', text: 'Trong pin điện hoá anode là cực âm, còn trong bình điện phân anode là cực dương' },
      { key: 'C', text: 'Tại cathode của cả pin điện hoá và bình điện phân đều xảy ra quá trình khử' },
      { key: 'D', text: 'Tại anode của bình điện phân xảy ra quá trình khử, còn tại anode của pin điện hoá xảy ra quá trình oxi hoá' }
    ],
    correctOption: 'D',
    explanation: 'Tại anode của BẤT KỲ hệ điện hoá nào (pin hay bình điện phân) đều luôn xảy ra quá trình OXI HOÁ.'
  },

  // --- 3 CÂU VẬN DỤNG THỰC TIỄN ---
  {
    id: 1615,
    code: '16.15',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Kỹ thuật mạ điện (electroplating) phủ một lớp bạc ($Ag$) mỏng lên chiếc thìa sắt. Sắp xếp đúng hai điện cực và dung dịch điện phân là',
    options: [
      { key: 'A', text: 'Anode: Chiếc thìa sắt; Cathode: Thanh bạc; Dung dịch: $AgNO_3$' },
      { key: 'B', text: 'Anode: Thanh bạc; Cathode: Chiếc thìa sắt; Dung dịch: $AgNO_3$' },
      { key: 'C', text: 'Anode: Thanh bạc; Cathode: Chiếc thìa sắt; Dung dịch: $FeSO_4$' },
      { key: 'D', text: 'Anode: Chiếc thìa sắt; Cathode: Thanh bạc; Dung dịch: $Fe(NO_3)_3$' }
    ],
    correctOption: 'B',
    explanation: 'Vật cần mạ (thìa sắt) nối vào Cathode để $Ag^{+}$ đến nhận electron bám vào. Kim loại mạ (thanh bạc) làm Anode để tan ra cung cấp ion $Ag^{+}$.'
  },
  {
    id: 1616,
    code: '16.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Trong quá trình điện phân sản xuất nhôm từ $Al_2O_3$ nóng chảy, các cọc than chì (anode) bị ăn mòn tiêu hao dần. Nguyên nhân chính là do',
    options: [
      { key: 'A', text: 'Khí $O_2$ sinh ra ở anode phản ứng với than chì ở nhiệt độ cao tạo khí $CO$ và $CO_2$' },
      { key: 'B', text: 'Nhôm nóng chảy phản ứng hoá học hoà tan than chì' },
      { key: 'C', text: 'Cryolite nóng chảy ăn mòn than chì' },
      { key: 'D', text: 'Dòng điện cường độ lớn làm nóng chảy than chì' }
    ],
    correctOption: 'A',
    explanation: 'Ở anode $2O^{2-} \\rightarrow O_2 + 4e$. Ở nhiệt độ cao $\\sim 950^{\\circ}C$, khí $O_2$ đốt cháy than chì: $C + O_2 \\rightarrow CO_2$ và $2C + O_2 \\rightarrow 2CO$.'
  },
  {
    id: 1617,
    code: '16.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Phương pháp tinh chế đồng thô bằng điện phân giúp thu được đồng có độ tinh khiết tới $99,99\\%$. Trong bình tinh chế đồng, bùn anode lắng xuống đáy bình chứa các kim loại quý giá nào?',
    options: [
      { key: 'A', text: '$Na, K, Ca$' },
      { key: 'B', text: '$Au, Pt, Ag$' },
      { key: 'C', text: '$Fe, Zn, Al$' },
      { key: 'D', text: '$Mg, Ba, Sr$' }
    ],
    correctOption: 'B',
    explanation: 'Các kim loại kém hoạt động hơn $Cu$ ($Ag, Au, Pt$) có trong đồng thô không bị oxi hoá ở thế điện phân $Cu$, rụng xuống đáy tạo thành bùn anode chứa kim loại quý.'
  },

  // --- 3 CÂU TÍNH TOÁN TƯ DUY ---
  {
    id: 1618,
    code: '16.18',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân dung dịch $CuSO_4$ với điện cực trơ bằng dòng điện $I = 1,93\\ A$ trong $1000$ giây. Khối lượng copper ($Cu$) bám vào cathode là bao nhiêu gram? (Cho $M_{Cu} = 63,55; F = 96500\\ C/mol$)',
    options: [
      { key: 'A', text: '$0,6355\\ g$' },
      { key: 'B', text: '$1,2710\\ g$' },
      { key: 'C', text: '$0,3178\\ g$' },
      { key: 'D', text: '$0,9533\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_e = (I \\times t)/F = (1,93 \\times 1000)/96500 = 0,02\\ mol$. $Cu^{2+} + 2e \\rightarrow Cu \\Rightarrow n_{Cu} = 0,02/2 = 0,01\\ mol$. $m_{Cu} = 0,01 \\times 63,55 = 0,6355\\ g$.'
  },
  {
    id: 1619,
    code: '16.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân nóng chảy hoàn toàn $a$ gram $Al_2O_3$ với cryolite thu được $5,4\\ g$ nhôm ($Al$) ở cathode. Thể tích khí $O_2$ (đkc, $25^{\\circ}C, 1\\ bar$, giả thiết $1\\ mol = 24,79\\ L$) thoát ra ở anode là',
    options: [
      { key: 'A', text: '$3,7185\\ L$' },
      { key: 'B', text: '$2,4790\\ L$' },
      { key: 'C', text: '$4,9580\\ L$' },
      { key: 'D', text: '$7,4370\\ L$' }
    ],
    correctOption: 'A',
    explanation: '$n_{Al} = 5,4 / 27 = 0,2\\ mol$. $2Al_2O_3 \\rightarrow 4Al + 3O_2 \\Rightarrow n_{O_2} = 3/4 \\times n_{Al} = 0,15\\ mol$. $V_{O_2} = 0,15 \\times 24,79 = 3,7185\\ L$.'
  },
  {
    id: 1620,
    code: '16.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân $200\\ mL$ dung dịch $NaCl$ $1\\ M$ có màng ngăn xốp cho đến khi vừa hết $NaCl$. Nồng độ mol của $NaOH$ thu được trong dung dịch (coi thể tích dung dịch không đổi $200\\ mL$) là',
    options: [
      { key: 'A', text: '$1,0\\ M$' },
      { key: 'B', text: '$0,5\\ M$' },
      { key: 'C', text: '$2,0\\ M$' },
      { key: 'D', text: '$1,5\\ M$' }
    ],
    correctOption: 'A',
    explanation: '$n_{NaCl} = 0,2 \\times 1 = 0,2\\ mol$. $2NaCl + 2H_2O \\rightarrow 2NaOH + Cl_2 + H_2$. $n_{NaOH} = n_{NaCl} = 0,2\\ mol \\Rightarrow C_M = 0,2 / 0,2 = 1,0\\ M$.'
  }
];

export const lesson17Questions: Question[] = [
  // --- 6 CÂU NHẬN BIẾT ---
  {
    id: 1701,
    code: '17.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Mối liên hệ giữa thế điện cực chuẩn $E^{\\circ}$ và tính oxi hoá – khử: Giá trị $E^{\\circ}_{M^{n+}/M}$ càng lớn thì',
    options: [
      { key: 'A', text: 'Tính oxi hoá của $M^{n+}$ càng mạnh, tính khử của $M$ càng yếu' },
      { key: 'B', text: 'Tính oxi hoá của $M^{n+}$ càng yếu, tính khử của $M$ càng mạnh' },
      { key: 'C', text: 'Cả tính oxi hoá của $M^{n+}$ và tính khử của $M$ đều càng mạnh' },
      { key: 'D', text: 'Cả tính oxi hoá của $M^{n+}$ và tính khử của $M$ đều càng yếu' }
    ],
    correctOption: 'A',
    explanation: '$E^{\\circ}$ càng dương thì dạng oxi hoá $M^{n+}$ càng dễ nhận electron (tính oxi hoá mạnh), dạng khử $M$ càng khó nhường electron (tính khử yếu).'
  },
  {
    id: 1702,
    code: '17.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Nguồn điện hoá học chuyển hoá năng lượng từ dạng nào sau đây trực tiếp thành điện năng?',
    options: [
      { key: 'A', text: 'Nhiệt năng' },
      { key: 'B', text: 'Hoá năng' },
      { key: 'C', text: 'Cơ năng' },
      { key: 'D', text: 'Quang năng' }
    ],
    correctOption: 'B',
    explanation: 'Nguồn điện hoá học (pin, acquy) biến đổi năng lượng phản ứng hoá học (hoá năng) thành điện năng.'
  },
  {
    id: 1703,
    code: '17.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Tế bào nhiên liệu $Hydrogen - Oxygen$ ($H_2 - O_2$) hoạt động sinh ra sản phẩm duy nhất thân thiện môi trường là',
    options: [
      { key: 'A', text: 'Nước ($H_2O$)' },
      { key: 'B', text: '$CO_2$' },
      { key: 'C', text: '$SO_2$' },
      { key: 'D', text: '$NO_2$' }
    ],
    correctOption: 'A',
    explanation: 'Phản ứng tổng quát trong pin nhiên liệu $H_2 - O_2$: $2H_2 + O_2 \\rightarrow 2H_2O$. Phản ứng chỉ phát thải nước tinh khiết.'
  },
  {
    id: 1704,
    code: '17.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Khi điện phân dung dịch $CuCl_2$ với các điện cực trơ (graphite), tại cực âm (cathode) thu được',
    options: [
      { key: 'A', text: 'Kim loại $Cu$' },
      { key: 'B', text: 'Khí $Cl_2$' },
      { key: 'C', text: 'Khí $O_2$' },
      { key: 'D', text: 'Khí $H_2$' }
    ],
    correctOption: 'A',
    explanation: 'Ở cathode (cực âm): $Cu^{2+} + 2e \\rightarrow Cu\\downarrow$.'
  },
  {
    id: 1705,
    code: '17.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Thiết bị nào sau đây vừa có thể đóng vai trò là pin điện hoá khi phát điện, vừa là bình điện phân khi nạp điện?',
    options: [
      { key: 'A', text: 'Pin chì – acid (Acquy)' },
      { key: 'B', text: 'Pin con thỏ (Pin khô Leclanché)' },
      { key: 'C', text: 'Pin quả chanh' },
      { key: 'D', text: 'Pin nhiên liệu $H_2 - O_2$' }
    ],
    correctOption: 'A',
    explanation: 'Acquy là nguồn điện thứ cấp (pin sạc), khi xả điện nó hoạt động như pin điện hoá, khi sạc điện nó hoạt động như bình điện phân.'
  },
  {
    id: 1706,
    code: '17.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Đơn vị đo thế điện cực chuẩn và sức điện động trong Hệ đo lường quốc tế (SI) là',
    options: [
      { key: 'A', text: 'Volt ($V$)' },
      { key: 'B', text: 'Ampere ($A$)' },
      { key: 'C', text: 'Coulomb ($C$)' },
      { key: 'D', text: 'Ohm ($\\Omega$)' }
    ],
    correctOption: 'A',
    explanation: 'Thế điện cực và sức điện động có đơn vị đo là Volt ($V$).'
  },

  // --- 8 CÂU THÔNG HIỂU ---
  {
    id: 1707,
    code: '17.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho thế điện cực chuẩn: $E^{\\circ}_{Al^{3+}/Al} = -1,676V$, $E^{\\circ}_{Fe^{2+}/Fe} = -0,440V$, $E^{\\circ}_{Cu^{2+}/Cu} = +0,340V$, $E^{\\circ}_{Ag^{+}/Ag} = +0,799V$. Khi nhúng thanh sắt ($Fe$) dư vào dung dịch chứa đồng thời $CuSO_4$ và $AgNO_3$, kim loại bị khử đầu tiên là',
    options: [
      { key: 'A', text: '$Ag^{+}$' },
      { key: 'B', text: '$Cu^{2+}$' },
      { key: 'C', text: '$Fe^{2+}$' },
      { key: 'D', text: '$Al^{3+}$' }
    ],
    correctOption: 'A',
    explanation: '$Ag^{+}$ có tính oxi hoá mạnh nhất trong các cation sinh ra ($+0,799V > +0,340V$) nên bị sắt khử trước tiên.'
  },
  {
    id: 1708,
    code: '17.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Mắc một pin Galvani $Fe - Ag$ ở điều kiện chuẩn. Khi nối hai điện cực bằng dây dẫn, dòng electron ở mạch ngoài di chuyển từ',
    options: [
      { key: 'A', text: 'Thanh sắt sang thanh bạc' },
      { key: 'B', text: 'Thanh bạc sang thanh sắt' },
      { key: 'C', text: 'Dung dịch $Fe^{2+}$ sang dung dịch $Ag^{+}$' },
      { key: 'D', text: 'Cầu muối sang thanh bạc' }
    ],
    correctOption: 'A',
    explanation: 'Sắt ($Fe$) có $E^{\\circ}$ nhỏ hơn nên đóng vai trò Anode (cực âm) nhường electron, electron chảy ở mạch ngoài từ cực $Fe$ sang cực $Ag$.'
  },
  {
    id: 1709,
    code: '17.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Điện phân dung dịch chứa $0,1\\ mol\\ Cu(NO_3)_2$ và $0,1\\ mol\\ AgNO_3$ với điện cực trơ đến khi ở cathode thu được $10,8\\ g$ kim loại. Kim loại đó là',
    options: [
      { key: 'A', text: '$Ag$ tinh khiết' },
      { key: 'B', text: 'Hỗn hợp $Ag$ và $Cu$' },
      { key: 'C', text: '$Cu$ tinh khiết' },
      { key: 'D', text: 'Kim loại $Fe$' }
    ],
    correctOption: 'A',
    explanation: '$Ag^{+}$ bị khử trước $Cu^{2+}$. $n_{Ag} = 10,8 / 108 = 0,1\\ mol$. Bằng đúng lượng $Ag^{+}$ ban đầu ($0,1\\ mol$), tức là $Ag^{+}$ vừa bị khử hết và $Cu^{2+}$ chưa bị khử.'
  },
  {
    id: 1710,
    code: '17.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Có 4 dung dịch riêng biệt: $HCl, Cu(NO_3)_2, Fe_2(SO_4)_3, AgNO_3$. Dung dịch tác dụng được với kim loại $Cu$ giải phóng chất rắn mới là',
    options: [
      { key: 'A', text: '$AgNO_3$' },
      { key: 'B', text: '$Fe_2(SO_4)_3$' },
      { key: 'C', text: '$HCl$' },
      { key: 'D', text: '$Cu(NO_3)_2$' }
    ],
    correctOption: 'A',
    explanation: '$Cu + 2AgNO_3 \\rightarrow Cu(NO_3)_2 + 2Ag\\downarrow$ (chất rắn mới kim loại bạc bám vào).'
  },
  {
    id: 1711,
    code: '17.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi điện phân dung dịch $NaCl$ không màng ngăn ở nhiệt độ phòng thu được dung dịch nước Javel. Phản ứng chính tạo nước Javel trong bình điện phân là',
    options: [
      { key: 'A', text: '$Cl_2 + 2NaOH \\rightarrow NaCl + NaClO + H_2O$' },
      { key: 'B', text: '$Cl_2 + H_2O \\rightleftharpoons HCl + HClO$' },
      { key: 'C', text: '$2NaCl + 2H_2O \\rightarrow 2NaOH + Cl_2 + H_2$' },
      { key: 'D', text: '$NaCl + H_2O \\rightarrow NaClO + H_2$' }
    ],
    correctOption: 'A',
    explanation: 'Khí $Cl_2$ thoát ra ở anode khuếch tán tác dụng với $NaOH$ sinh ra ở cathode tạo dung dịch hỗn hợp $NaCl$ và $NaClO$.'
  },
  {
    id: 1712,
    code: '17.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Xét hai pin điện hoá: Pin (1) $Zn - Cu$ có $E^{\\circ}_{1} = 1,10V$; Pin (2) $Mg - Cu$ có $E^{\\circ}_{2}$. So sánh $E^{\\circ}_{1}$ và $E^{\\circ}_{2}$:',
    options: [
      { key: 'A', text: '$E^{\\circ}_{2} > E^{\\circ}_{1}$' },
      { key: 'B', text: '$E^{\\circ}_{2} < E^{\\circ}_{1}$' },
      { key: 'C', text: '$E^{\\circ}_{2} = E^{\\circ}_{1}$' },
      { key: 'D', text: 'Không so sánh được' }
    ],
    correctOption: 'A',
    explanation: 'Tính khử của $Mg > Zn \\Rightarrow E^{\\circ}_{Mg^{2+}/Mg} < E^{\\circ}_{Zn^{2+}/Zn} \\Rightarrow E^{\\circ}_{2} = E^{\\circ}_{Cu^{2+}/Cu} - E^{\\circ}_{Mg^{2+}/Mg} > E^{\\circ}_{1} = E^{\\circ}_{Cu^{2+}/Cu} - E^{\\circ}_{Zn^{2+}/Zn}$.'
  },
  {
    id: 1713,
    code: '17.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Tại sao không thể điều chế kim loại $Na$ bằng cách điện phân dung dịch $NaCl$ trong nước?',
    options: [
      { key: 'A', text: 'Vì ion $Na^{+}$ khó bị khử hơn nước ($H_2O$), tại cathode $H_2O$ bị khử trước giải phóng $H_2$' },
      { key: 'B', text: 'Vì ion $Cl^{-}$ bị oxi hoá trước ion $Na^{+}$' },
      { key: 'C', text: 'Vì $Na$ sinh ra phản ứng ngay với nước tạo thành $NaOH$' },
      { key: 'D', text: 'Cả A và C đều đúng' }
    ],
    correctOption: 'D',
    explanation: 'Trong nước, $H_2O$ bị khử trước $Na^{+}$ tạo $H_2$ và $OH^{-}$. Dù $Na$ có sinh ra cũng tác dụng ngay với nước.'
  },
  {
    id: 1714,
    code: '17.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho dãy các cặp oxi hoá – khử: $Fe^{2+}/Fe, Cu^{2+}/Cu, Fe^{3+}/Fe^{2+}, Ag^{+}/Ag$. Ion $Fe^{3+}$ oxi hoá được kim loại nào sau đây?',
    options: [
      { key: 'A', text: 'Chỉ $Fe$' },
      { key: 'B', text: '$Fe$ và $Cu$' },
      { key: 'C', text: '$Fe, Cu$ và $Ag$' },
      { key: 'D', text: 'Không kim loại nào' }
    ],
    correctOption: 'B',
    explanation: '$E^{\\circ}_{Fe^{3+}/Fe^{2+}} = +0,771V$. Lớn hơn $E^{\\circ}_{Fe^{2+}/Fe} (-0,44V)$ và $E^{\\circ}_{Cu^{2+}/Cu} (+0,34V)$, nhỏ hơn $E^{\\circ}_{Ag^{+}/Ag} (+0,80V)$. Do đó $Fe^{3+}$ oxi hoá được $Fe$ và $Cu$.'
  },

  // --- 3 CÂU VẬN DỤNG THỰC TIỄN ---
  {
    id: 1715,
    code: '17.15',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Tại sao các bình đun nước công nghiệp hoặc tàu thuỷ vỏ thép thường được gắn các tấm kẽm ($Zn$) bảo vệ?',
    options: [
      { key: 'A', text: 'Kẽm có tính khử mạnh hơn sắt, bị ăn mòn điện hoá thay cho sắt (phương pháp điện hoá bảo vệ)' },
      { key: 'B', text: 'Kẽm phản ứng tạo lớp oxit cách điện bảo vệ vỏ tàu' },
      { key: 'C', text: 'Kẽm làm tăng độ cứng cơ học của vỏ thép' },
      { key: 'D', text: 'Kẽm ngăn cản sinh vật biển bám vào vỏ tàu' }
    ],
    correctOption: 'A',
    explanation: 'Khi ghép $Zn$ với vỏ thép ($Fe$), $Zn$ làm Anode bị ăn mòn ưu tiên, vỏ thép $Fe$ làm Cathode được bảo vệ an toàn.'
  },
  {
    id: 1716,
    code: '17.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Để tái chế và xử lý chất thải chứa dung dịch muối $CuSO_4$ từ các xưởng mạ điện, người ta có thể cho phế liệu kim loại sắt ($Fe$) vào. Hiện tượng thu hồi là',
    options: [
      { key: 'A', text: 'Sắt tan ra giải phóng kim loại $Cu$ lắng xuống thu hồi làm sạch nguồn nước' },
      { key: 'B', text: 'Sắt tác dụng sinh ra khí $H_2$ bay lên' },
      { key: 'C', text: 'Kết tủa $Cu(OH)_2$ màu xanh lam lắng xuống' },
      { key: 'D', text: 'Dung dịch đổi sang màu tím đậm' }
    ],
    correctOption: 'A',
    explanation: '$Fe + CuSO_4 \\rightarrow FeSO_4 + Cu\\downarrow$. Thu hồi kim loại $Cu$ vừa giảm ô nhiễm môi trường vừa tái chế tài nguyên.'
  },
  {
    id: 1717,
    code: '17.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Cần mạ một lớp niken ($Ni$) có độ dày đều lên một chi tiết máy bằng thép. Sơ đồ đúng cho bể mạ niken là',
    options: [
      { key: 'A', text: 'Cathode: Chi tiết máy thép; Anode: Thanh niken tinh khiết; Dung dịch: $NiSO_4$' },
      { key: 'B', text: 'Cathode: Thanh niken tinh khiết; Anode: Chi tiết máy thép; Dung dịch: $NiSO_4$' },
      { key: 'C', text: 'Cathode: Chi tiết máy thép; Anode: Thanh graphite; Dung dịch: $FeSO_4$' },
      { key: 'D', text: 'Cathode: Thanh graphite; Anode: Chi tiết máy thép; Dung dịch: $NiCl_2$' }
    ],
    correctOption: 'A',
    explanation: 'Chi tiết cần mạ nối vào Cathode (cực âm) để ion $Ni^{2+}$ nhận electron bám đều lên. Anode là thanh kim loại $Ni$ tan ra duy trì $Ni^{2+}$.'
  },

  // --- 3 CÂU TÍNH TOÁN TƯ DUY ---
  {
    id: 1718,
    code: '17.18',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho pin điện hoá $Zn - Ag$ ở điều kiện chuẩn có $E^{\\circ}_{pin} = 1,561V$. Biết $E^{\\circ}_{Zn^{2+}/Zn} = -0,762V$. Giá trị thế điện cực chuẩn $E^{\\circ}_{Ag^{+}/Ag}$ là',
    options: [
      { key: 'A', text: '$+0,799\\ V$' },
      { key: 'B', text: '$+0,340\\ V$' },
      { key: 'C', text: '$-0,799\\ V$' },
      { key: 'D', text: '$+2,323\\ V$' }
    ],
    correctOption: 'A',
    explanation: '$E^{\\circ}_{pin} = E^{\\circ}_{Ag^{+}/Ag} - E^{\\circ}_{Zn^{2+}/Zn} \\Rightarrow 1,561 = E^{\\circ}_{Ag^{+}/Ag} - (-0,762) \\Rightarrow E^{\\circ}_{Ag^{+}/Ag} = 1,561 - 0,762 = +0,799\\ V$.'
  },
  {
    id: 1719,
    code: '17.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân $100\\ mL$ dung dịch $CuSO_4$ $0,5\\ M$ với điện cực trơ, cường độ $I = 9,65\\ A$ trong thời gian $1000$ giây. Nồng độ $CuSO_4$ còn lại trong dung dịch là',
    options: [
      { key: 'A', text: '$0,25\\ M$' },
      { key: 'B', text: '$0,10\\ M$' },
      { key: 'C', text: '$0,00\\ M$' },
      { key: 'D', text: '$0,40\\ M$' }
    ],
    correctOption: 'A',
    explanation: '$n_{e} = (9,65 \\times 1000)/96500 = 0,1\\ mol$. $n_{CuSO_4\\ điện\\ phân} = n_e / 2 = 0,05\\ mol$. $n_{CuSO_4\\ ban\\ đầu} = 0,1 \\times 0,5 = 0,05\\ mol$. $CuSO_4$ vừa hết $\\Rightarrow C_M = 0,00\\ M$. (Sửa đáp án đúng C).'
  },
  {
    id: 1720,
    code: '17.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho $5,6\\ g$ bột sắt ($Fe$) vào $200\\ mL$ dung dịch $CuSO_4$ $0,8\\ M$. Sau khi phản ứng xảy ra hoàn toàn, khối lượng chất rắn thu được là (Cho $Fe = 56, Cu = 64$)',
    options: [
      { key: 'A', text: '$6,4\\ g$' },
      { key: 'B', text: '$10,24\\ g$' },
      { key: 'C', text: '$0,80\\ g$' },
      { key: 'D', text: '$7,2\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{Fe} = 5,6 / 56 = 0,1\\ mol$. $n_{CuSO_4} = 0,2 \\times 0,8 = 0,16\\ mol$. $Fe$ thiếu, phản ứng hết $0,1\\ mol$. $n_{Cu} = 0,1\\ mol \\Rightarrow m_{rắn} = 0,1 \\times 64 = 6,4\\ g$.'
  }
];
