import { Question } from '../types';
import { lesson15Questions } from './curriculum';

export { lesson15Questions };

export const lesson16Questions: Question[] = [
  // --- DẠNG 1: TRẮC NGHIỆM NHIỀU LỰA CHỌN (30 CÂU) ---
  {
    type: 'multiple_choice',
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
    type: 'multiple_choice',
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
    type: 'multiple_choice',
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
    type: 'multiple_choice',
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
    type: 'multiple_choice',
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
    type: 'multiple_choice',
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
  {
    type: 'multiple_choice',
    id: 1607,
    code: '16.7',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Khi điện phân dung dịch $KNO_3$ với các điện cực trơ, thực chất là quá trình điện phân chất nào?',
    options: [
      { key: 'A', text: 'Chất tan $KNO_3$' },
      { key: 'B', text: 'Nước ($H_2O$)' },
      { key: 'C', text: 'Khí $NO_2$ và $O_2$' },
      { key: 'D', text: 'Kim loại $K$' }
    ],
    correctOption: 'B',
    explanation: 'Cả ion $K^{+}$ và $NO_3^{-}$ đều không bị điện phân trong dung dịch nước, do đó chỉ có $H_2O$ bị điện phân ở cả 2 cực.'
  },
  {
    type: 'multiple_choice',
    id: 1608,
    code: '16.8',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Trong quá trình tinh chế đồng bằng phương pháp điện phân, cực anode tan là',
    options: [
      { key: 'A', text: 'Thanh đồng thô lẫn tạp chất' },
      { key: 'B', text: 'Thanh đồng tinh khiết 99,99%' },
      { key: 'C', text: 'Thanh than chì (graphite)' },
      { key: 'D', text: 'Thanh bạch kim (platinum)' }
    ],
    correctOption: 'A',
    explanation: 'Anode là thanh đồng thô bị oxi hoá tan ra ($Cu \\rightarrow Cu^{2+} + 2e$), ở cathode thu được đồng tinh khiết.'
  },
  {
    type: 'multiple_choice',
    id: 1609,
    code: '16.9',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Trong công thức Faraday $m = \\frac{A \\cdot I \\cdot t}{n \\cdot F}$, hằng số Faraday $F$ có giá trị xấp xỉ bằng',
    options: [
      { key: 'A', text: '$96500\\ C/mol$' },
      { key: 'B', text: '$6,022 \\times 10^{23}\\ C/mol$' },
      { key: 'C', text: '$22,4\\ L/mol$' },
      { key: 'D', text: '$8,314\\ J/mol\\cdot K$' }
    ],
    correctOption: 'A',
    explanation: 'Hằng số Faraday $F = 96485\\ C/mol \\approx 96500\\ C/mol$.'
  },
  {
    type: 'multiple_choice',
    id: 1610,
    code: '16.10',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Dung dịch nào sau đây khi điện phân hoàn toàn với điện cực trơ cho môi trường kiềm ($pH > 7$)?',
    options: [
      { key: 'A', text: 'Dung dịch $NaCl$ có màng ngăn xốp' },
      { key: 'B', text: 'Dung dịch $CuSO_4$' },
      { key: 'C', text: 'Dung dịch $AgNO_3$' },
      { key: 'D', text: 'Dung dịch $HCl$' }
    ],
    correctOption: 'A',
    explanation: 'Điện phân $NaCl$ thu được $NaOH$ trong dung dịch làm $pH > 7$.'
  },
  {
    type: 'multiple_choice',
    id: 1611,
    code: '16.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi điện phân dung dịch $NaCl$ bão hoà có màng ngăn xốp với điện cực trơ, ở cathode và anode tương ứng thu được các chất khí là',
    options: [
      { key: 'A', text: '$Cl_2$ và $H_2$' },
      { key: 'B', text: '$H_2$ và $Cl_2$' },
      { key: 'C', text: '$Na$ và $Cl_2$' },
      { key: 'D', text: '$O_2$ và $H_2$' }
    ],
    correctOption: 'B',
    explanation: 'Cathode (-): $2H_2O + 2e \\rightarrow H_2\\uparrow + 2OH^{-}$. Anode (+): $2Cl^{-} \\rightarrow Cl_2\\uparrow + 2e$.'
  },
  {
    type: 'multiple_choice',
    id: 1612,
    code: '16.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Điện phân dung dịch chứa hỗn hợp $Cu(NO_3)_2\\ 0,1\\ M$ và $AgNO_3\\ 0,1\\ M$ bằng điện cực trơ. Ion kim loại bị khử đầu tiên ở cathode là',
    options: [
      { key: 'A', text: '$Cu^{2+}$' },
      { key: 'B', text: '$Ag^{+}$' },
      { key: 'C', text: '$H^{+}$ của nước' },
      { key: 'D', text: '$NO_3^{-}$' }
    ],
    correctOption: 'B',
    explanation: 'Ion $Ag^{+}$ có tính oxi hoá mạnh hơn $Cu^{2+}$ ($E^{\\circ}_{Ag^{+}/Ag} = +0,799\\ V > E^{\\circ}_{Cu^{2+}/Cu} = +0,340\\ V$) nên bị khử trước.'
  },
  {
    type: 'multiple_choice',
    id: 1613,
    code: '16.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi điện phân dung dịch $CuSO_4$ bằng điện cực trơ, độ $pH$ của dung dịch biến đổi như thế nào trong quá trình điện phân?',
    options: [
      { key: 'A', text: '$pH$ giảm dần do tạo ra axit $H_2SO_4$' },
      { key: 'B', text: '$pH$ tăng dần do tạo ra bazo $Cu(OH)_2$' },
      { key: 'C', text: '$pH$ không đổi và luôn bằng 7' },
      { key: 'D', text: '$pH$ tăng lúc đầu sau đó giảm mạnh' }
    ],
    correctOption: 'A',
    explanation: 'Phản ứng điện phân: $2CuSO_4 + 2H_2O \\xrightarrow{đpdd} 2Cu + 2H_2SO_4 + O_2\\uparrow$. Giải phóng $H^{+}$ làm dung dịch ngày càng acid ($pH$ giảm).'
  },
  {
    type: 'multiple_choice',
    id: 1614,
    code: '16.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Thứ tự ưu tiên bị oxi hoá tại anode trơ khi điện phân dung dịch chứa các anion $Cl^{-}, Br^{-}, I^{-}, SO_4^{2-}$ là',
    options: [
      { key: 'A', text: '$I^{-} > Br^{-} > Cl^{-} > SO_4^{2-}$' },
      { key: 'B', text: '$SO_4^{2-} > Cl^{-} > Br^{-} > I^{-}$' },
      { key: 'C', text: '$Cl^{-} > Br^{-} > I^{-} > SO_4^{2-}$' },
      { key: 'D', text: '$Br^{-} > I^{-} > Cl^{-} > SO_4^{2-}$' }
    ],
    correctOption: 'A',
    explanation: 'Tính khử của các anion halide giảm dần: $I^{-} > Br^{-} > Cl^{-}$. $SO_4^{2-}$ chứa S ở số oxi hoá cực đại +6 nên không bị oxi hoá.'
  },
  {
    type: 'multiple_choice',
    id: 1615,
    code: '16.15',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Điện phân $HCl$ dung dịch đậm đặc với điện cực trơ thu được sản phẩm ở cathode và anode tương ứng là',
    options: [
      { key: 'A', text: '$H_2$ và $Cl_2$' },
      { key: 'B', text: '$Cl_2$ và $H_2$' },
      { key: 'C', text: '$O_2$ và $H_2$' },
      { key: 'D', text: '$H_2$ và $O_2$' }
    ],
    correctOption: 'A',
    explanation: 'Cathode (-): $2H^{+} + 2e \\rightarrow H_2$. Anode (+): $2Cl^{-} \\rightarrow Cl_2 + 2e$.'
  },
  {
    type: 'multiple_choice',
    id: 1616,
    code: '16.16',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Dung dịch chứa $0,1\\ mol\\ Cu(NO_3)_2$ và $0,1\\ mol\\ HCl$. Điện phân dung dịch trên đến khi $Cu^{2+}$ vừa bị khử hết thì dừng lại. Khí thu được ở anode là',
    options: [
      { key: 'A', text: '$0,05\\ mol\\ Cl_2$' },
      { key: 'B', text: '$0,1\\ mol\\ Cl_2$' },
      { key: 'C', text: '$0,05\\ mol\\ O_2$' },
      { key: 'D', text: 'Hỗn hợp $Cl_2$ và $O_2$' }
    ],
    correctOption: 'A',
    explanation: 'Số mol e nhận ở cathode $n_e = 2 \\times 0,1 = 0,2\\ mol$. Ở anode: $2Cl^{-} \\rightarrow Cl_2 + 2e$. Số mol $Cl^{-}$ nhường e tối đa $0,1\\ mol \\Rightarrow n_e = 0,1\\ mol$. Cần nước bị oxi hoá nhường tiếp $0,1\\ mol\\ e$ sinh ra $O_2$.'
  },
  {
    type: 'multiple_choice',
    id: 1617,
    code: '16.17',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Để điều chế $Mg$ trong công nghiệp, phương pháp duy nhất được sử dụng là',
    options: [
      { key: 'A', text: 'Điện phân nóng chảy $MgCl_2$' },
      { key: 'B', text: 'Điện phân dung dịch $MgCl_2$' },
      { key: 'C', text: 'Nhiệt luyện dùng $CO$ khử $MgO$' },
      { key: 'D', text: 'Thủy luyện dùng $Fe$ đẩy $Mg^{2+}$' }
    ],
    correctOption: 'A',
    explanation: '$Mg$ là kim loại mạnh nên chỉ điều chế bằng điện phân nóng chảy muối chloride khan $MgCl_2$.'
  },
  {
    type: 'multiple_choice',
    id: 1618,
    code: '16.18',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi điện phân dung dịch $NaOH$ bằng điện cực trơ, phát biểu nào sau đây **KHÔNG** đúng?',
    options: [
      { key: 'A', text: 'Ở cathode thu được khí $H_2$' },
      { key: 'B', text: 'Ở anode thu được khí $O_2$' },
      { key: 'C', text: 'Nồng độ $NaOH$ trong dung dịch giảm dần' },
      { key: 'D', text: 'Khối lượng nước trong dung dịch giảm dần' }
    ],
    correctOption: 'C',
    explanation: 'Do chỉ có $H_2O$ bị điện phân làm giảm lượng nước, nên nồng độ $NaOH$ tăng lên.'
  },
  {
    type: 'multiple_choice',
    id: 1619,
    code: '16.19',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Trong bình điện phân dung dịch $CuSO_4$ với anode bằng đồng ($Cu$), hiện tượng xảy ra ở anode là',
    options: [
      { key: 'A', text: 'Thanh đồng bị tan ra (anode tan)' },
      { key: 'B', text: 'Có khí $O_2$ thoát ra dữ dội' },
      { key: 'C', text: 'Có khí $SO_2$ thoát ra' },
      { key: 'D', text: 'Đồng bị phủ một lớp mỏng $Fe$' }
    ],
    correctOption: 'A',
    explanation: 'Với anode bằng đồng, chính kim loại $Cu$ ở anode bị oxi hoá tan ra ($Cu \\rightarrow Cu^{2+} + 2e$).'
  },
  {
    type: 'multiple_choice',
    id: 1620,
    code: '16.20',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Trong quá trình sản xuất nhôm bằng điện phân nóng chảy $Al_2O_3$, anode than chì bị tiêu hao dần do',
    options: [
      { key: 'A', text: 'Tác dụng với khí $O_2$ sinh ra ở nhiệt độ cao tạo $CO$ và $CO_2$' },
      { key: 'B', text: 'Nhôm nóng chảy hoà tan than chì' },
      { key: 'C', text: 'Cryolite ăn mòn than chì' },
      { key: 'D', text: 'Bay hơi tự nhiên ở $900^{\\circ}C$' }
    ],
    correctOption: 'A',
    explanation: 'Ở anode khí $O_2$ sinh ra phản ứng với than chì ở $900^{\\circ}C$: $C + O_2 \\rightarrow CO_2$ và $2C + O_2 \\rightarrow 2CO$.'
  },
  {
    type: 'multiple_choice',
    id: 1621,
    code: '16.21',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Để mạ một lớp đồng ($Cu$) đều và đẹp lên một chiếc chìa khoá bằng thép, cần thiết lập bình điện phân như thế nào?',
    options: [
      { key: 'A', text: 'Anode nối với chiếc chìa khoá, cathode nối với thanh đồng, dung dịch $CuSO_4$' },
      { key: 'B', text: 'Anode nối với thanh đồng, cathode nối với chiếc chìa khoá, dung dịch $CuSO_4$' },
      { key: 'C', text: 'Anode nối với thanh graphite, cathode nối với chìa khoá, dung dịch $FeSO_4$' },
      { key: 'D', text: 'Ngâm chìa khoá và thanh đồng vào dung dịch $HCl$' }
    ],
    correctOption: 'B',
    explanation: 'Kỹ thuật mạ điện: Vật cần mạ gắn vào Cathode (cực âm), kim loại mạ ($Cu$) gắn vào Anode (cực dương) ngâm trong muối của kim loại mạ.'
  },
  {
    type: 'multiple_choice',
    id: 1622,
    code: '16.22',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Ứng dụng nào sau đây **KHÔNG** thuộc kĩ thuật điện phân trong đời sống và công nghiệp?',
    options: [
      { key: 'A', text: 'Sản xuất các chất khí $Cl_2, H_2, O_2$ và $NaOH$' },
      { key: 'B', text: 'Mạ vàng, mạ bạc chống ăn mòn và trang trí đồ trang sức' },
      { key: 'C', text: 'Tinh chế kim loại độ khiết cao như đồng, nhôm' },
      { key: 'D', text: 'Sản xuất phân bón hoá học $NH_4NO_3$' }
    ],
    correctOption: 'D',
    explanation: 'Sản xuất $NH_4NO_3$ từ $NH_3$ và $HNO_3$ là phản ứng trung hoà hoá học thông thường, không liên quan điện phân.'
  },
  {
    type: 'multiple_choice',
    id: 1623,
    code: '16.23',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Khi mạ bạc ($Ag$) cho một chiếc thìa bằng inox, dung dịch chất điện li được sử dụng phổ biến trong thực tế là',
    options: [
      { key: 'A', text: 'Dung dịch chứa phức cyanido $K[Ag(CN)_2]$' },
      { key: 'B', text: 'Dung dịch $AgNO_3$ đậm đặc khan' },
      { key: 'C', text: 'Dung dịch $HNO_3$ đặc nóng' },
      { key: 'D', text: 'Dung dịch $NaCl$ bão hoà' }
    ],
    correctOption: 'A',
    explanation: 'Dùng phức $K[Ag(CN)_2]$ giúp giải phóng $Ag^{+}$ từ từ, làm lớp mạ bạc mịn, bám chắc và sáng bóng.'
  },
  {
    type: 'multiple_choice',
    id: 1624,
    code: '16.24',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Trong công nghiệp điện phân dung dịch $NaCl$ sản xuất $NaOH$, màng ngăn xốp có vai trò ngăn cản phản ứng giữa',
    options: [
      { key: 'A', text: '$Cl_2$ và $NaOH$' },
      { key: 'B', text: '$H_2$ và $Na$' },
      { key: 'C', text: '$Cl_2$ và $H_2O$' },
      { key: 'D', text: '$NaOH$ và $HCl$' }
    ],
    correctOption: 'A',
    explanation: 'Nếu không có màng ngăn, $Cl_2$ sẽ phản ứng với $NaOH$ tạo thành nước Javel ($NaCl + NaClO$).'
  },
  {
    type: 'multiple_choice',
    id: 1625,
    code: '16.25',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân dung dịch $CuSO_4$ với các điện cực trơ, cường độ dòng điện $I = 2,5\\ A$. Sau $193\\ phút$, khối lượng $Cu$ thu được ở cathode là bao nhiêu? (Cho $M_{Cu} = 64; F = 96500\\ C/mol$)',
    options: [
      { key: 'A', text: '$9,6\\ gam$' },
      { key: 'B', text: '$4,8\\ gam$' },
      { key: 'C', text: '$19,2\\ gam$' },
      { key: 'D', text: '$2,4\\ gam$' }
    ],
    correctOption: 'A',
    explanation: '$n_e = (I \\cdot t) / F = (2,5 \\times 193 \\times 60) / 96500 = 0,3\\ mol$. $n_{Cu} = n_e / 2 = 0,15\\ mol$. $m_{Cu} = 0,15 \\times 64 = 9,6\\ gam$.'
  },
  {
    type: 'multiple_choice',
    id: 1626,
    code: '16.26',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân $200\\ mL$ dung dịch $AgNO_3\\ 1\\ M$ với điện cực trơ đến khi khối lượng cathode tăng thêm $10,8\\ g$ thì dừng lại. Thể tích khí $O_2$ (đkc) thu được ở anode là',
    options: [
      { key: 'A', text: '$0,61975\\ L$' },
      { key: 'B', text: '$1,2395\\ L$' },
      { key: 'C', text: '$2,479\\ L$' },
      { key: 'D', text: '$0,3098\\ L$' }
    ],
    correctOption: 'A',
    explanation: '$n_{Ag} = 10,8 / 108 = 0,1\\ mol$. $4AgNO_3 + 2H_2O \\rightarrow 4Ag + 4HNO_3 + O_2\\uparrow$. $n_{O_2} = 0,1 / 4 = 0,025\\ mol$. $V_{O_2} = 0,025 \\times 24,79 = 0,61975\\ L$.'
  },
  {
    type: 'multiple_choice',
    id: 1627,
    code: '16.27',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân nóng chảy $Al_2O_3$ với cường độ $I = 19300\\ A$. Thời gian điện phân để điều chế được $2,7\\ kg$ nhôm nguyên chất là',
    options: [
      { key: 'A', text: '1500 giây' },
      { key: 'B', text: '3000 giây' },
      { key: 'C', text: '4500 giây' },
      { key: 'D', text: '6000 giây' }
    ],
    correctOption: 'A',
    explanation: '$n_{Al} = 2700 / 27 = 100\\ mol$. Số mol e $= 3 \\times 100 = 300\\ mol$. $t = (300 \\times 96500) / 19300 = 1500\\ s$.'
  },
  {
    type: 'multiple_choice',
    id: 1628,
    code: '16.28',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân $500\\ mL$ dung dịch $CuCl_2\\ 0,2\\ M$ với cường độ dòng điện $2\\ A$ trong thời gian $4825\\ s$. Nồng độ $CuCl_2$ còn lại trong dung dịch sau điện phân là',
    options: [
      { key: 'A', text: '$0,10\\ M$' },
      { key: 'B', text: '$0,05\\ M$' },
      { key: 'C', text: '$0,15\\ M$' },
      { key: 'D', text: '$0,00\\ M$' }
    ],
    correctOption: 'A',
    explanation: '$n_e = (2 \\times 4825) / 96500 = 0,1\\ mol$. $n_{CuCl_2\\ đp} = 0,1 / 2 = 0,05\\ mol$. $n_{CuCl_2\\ ban\\ đầu} = 0,1\\ mol \\Rightarrow n_{dư} = 0,05\\ mol$. $C_M = 0,05 / 0,5 = 0,10\\ M$.'
  },
  {
    type: 'multiple_choice',
    id: 1629,
    code: '16.29',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân dung dịch chứa $0,2\\ mol\\ NaCl$ và $0,1\\ mol\\ CuSO_4$ đến khi vừa hết ion $Cu^{2+}$ thì tổng thể tích khí (đkc) thu được ở hai điện cực là',
    options: [
      { key: 'A', text: '$1,2395\\ L$' },
      { key: 'B', text: '$2,479\\ L$' },
      { key: 'C', text: '$0,61975\\ L$' },
      { key: 'D', text: '$3,7185\\ L$' }
    ],
    correctOption: 'A',
    explanation: 'Cathode: $Cu^{2+} + 2e \\rightarrow Cu$ ($0,1\\ mol\\ Cu^{2+}$ nhận $0,2\\ mol\\ e$, không sinh khí). Anode: $2Cl^{-} \\rightarrow Cl_2 + 2e$ ($0,2\\ mol\\ e \\Rightarrow 0,05\\ mol\\ Cl_2$). $V = 0,05 \\times 24,79 = 1,2395\\ L$.'
  },
  {
    type: 'multiple_choice',
    id: 1630,
    code: '16.30',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Mắc nối tiếp hai bình điện phân: Bình 1 chứa dung dịch $CuSO_4$, Bình 2 chứa dung dịch $AgNO_3$. Khi bình 1 thu được $3,2\\ g\\ Cu$ thì khối lượng $Ag$ bám trên cathode ở bình 2 là (Cho $M_{Cu} = 64; M_{Ag} = 108$)',
    options: [
      { key: 'A', text: '$10,8\\ g$' },
      { key: 'B', text: '$21,6\\ g$' },
      { key: 'C', text: '$5,4\\ g$' },
      { key: 'D', text: '$16,2\\ g$' }
    ],
    correctOption: 'A',
    explanation: 'Mắc nối tiếp $\\Rightarrow n_e$ hai bình bằng nhau. Bình 1: $n_e = 2 \\times (3,2 / 64) = 0,1\\ mol$. Bình 2: $n_{Ag} = n_e = 0,1\\ mol \\Rightarrow m_{Ag} = 0,1 \\times 108 = 10,8\\ g$.'
  },

  // --- DẠNG 2: TRẮC NGHIỆM ĐÚNG / SAI (10 CÂU, MỖI CÂU 4 Ý a,b,c,d) ---
  {
    type: 'true_false',
    id: 1631,
    code: '16.31',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Xét quá trình điện phân dung dịch $NaCl$ bão hoà bằng dòng điện một chiều với điện cực trơ, có màng ngăn xốp.',
    tfItems: [
      { key: 'a', statement: 'Ở cực âm (cathode) xảy ra sự khử phân tử $H_2O$ tạo ra khí $H_2$ và ion $OH^{-}$.', isCorrect: true },
      { key: 'b', statement: 'Ở cực dương (anode) xảy ra sự oxi hoá ion $Cl^{-}$ tạo ra khí $Cl_2$.', isCorrect: true },
      { key: 'c', statement: 'Dung dịch thu được sau điện phân có môi trường axit do tạo ra $HCl$.', isCorrect: false },
      { key: 'd', statement: 'Nếu không có màng ngăn xốp, $Cl_2$ sinh ra sẽ phản ứng với $NaOH$ tạo thành nước Javel ($NaCl, NaClO$).', isCorrect: true }
    ],
    explanation: 'Ý c sai vì dung dịch thu được chứa NaOH nên có môi trường kiềm (pH > 7).'
  },
  {
    type: 'true_false',
    id: 1632,
    code: '16.32',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Sản xuất nhôm trong công nghiệp bằng phương pháp điện phân nóng chảy quặng bauxite chứa $Al_2O_3$.',
    tfItems: [
      { key: 'a', statement: 'Nhôm kim loại nóng chảy có khối lượng riêng lớn hơn dung dịch điện phân nên chìm xuống đáy bể.', isCorrect: true },
      { key: 'b', statement: 'Khí $O_2$ sinh ra ở anode than chì (graphite) ăn mòn điện cực tạo ra hỗn hợp khí $CO$ và $CO_2$.', isCorrect: true },
      { key: 'c', statement: 'Cryolite ($Na_3AlF_6$) làm tăng nhiệt độ nóng chảy của $Al_2O_3$ để tiết kiệm điện.', isCorrect: false },
      { key: 'd', statement: 'Phương trình điện phân tổng quát là $2Al_2O_3 \\xrightarrow{đpnc} 4Al + 3O_2$.', isCorrect: true }
    ],
    explanation: 'Ý c sai vì Cryolite giúp hạ nhiệt độ nóng chảy từ 2050 °C xuống 900 °C.'
  },
  {
    type: 'true_false',
    id: 1633,
    code: '16.33',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Xét quá trình điện phân dung dịch $CuSO_4$ bằng điện cực trơ.',
    tfItems: [
      { key: 'a', statement: 'Ở cathode diễn ra quá trình khử $Cu^{2+} + 2e \\rightarrow Cu$.', isCorrect: true },
      { key: 'b', statement: 'Ở anode diễn ra quá trình oxi hoá nước $2H_2O \\rightarrow O_2 + 4H^{+} + 4e$.', isCorrect: true },
      { key: 'c', statement: 'Màu xanh của dung dịch $CuSO_4$ đậm dần theo thời gian điện phân.', isCorrect: false },
      { key: 'd', statement: 'Dung dịch thu được sau khi điện phân hết $Cu^{2+}$ làm quỳ tím hoá đỏ.', isCorrect: true }
    ],
    explanation: 'Ý c sai vì ion $Cu^{2+}$ màu xanh bị khử thành $Cu$ bám vào cathode làm màu xanh dung dịch nhạt dần.'
  },
  {
    type: 'true_false',
    id: 1634,
    code: '16.34',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho các trường hợp điện phân dung dịch bằng điện cực trơ.',
    tfItems: [
      { key: 'a', statement: 'Điện phân dung dịch $K_2SO_4$ thực chất là điện phân $H_2O$.', isCorrect: true },
      { key: 'b', statement: 'Điện phân dung dịch $AgNO_3$ sinh ra $Ag$ ở cathode và $O_2$ ở anode.', isCorrect: true },
      { key: 'c', statement: 'Điện phân dung dịch $CuCl_2$ sinh ra $Cu$ ở cathode và $Cl_2$ ở anode.', isCorrect: true },
      { key: 'd', statement: 'Điện phân dung dịch $FeCl_3$ tạo kim loại $Fe$ ngay từ khi bắt đầu.', isCorrect: false }
    ],
    explanation: 'Ý d sai vì $Fe^{3+}$ bị khử thành $Fe^{2+}$ trước ($Fe^{3+} + 1e \\rightarrow Fe^{2+}$), sau đó $Fe^{2+}$ mới bị khử thành $Fe$.'
  },
  {
    type: 'true_false',
    id: 1635,
    code: '16.35',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Xét kĩ thuật mạ đồng cho một vật bằng sắt.',
    tfItems: [
      { key: 'a', statement: 'Vật bằng sắt được nối với cực âm (cathode) của nguồn điện.', isCorrect: true },
      { key: 'b', statement: 'Thanh đồng nguyên chất được nối với cực dương (anode) của nguồn điện.', isCorrect: true },
      { key: 'c', statement: 'Dung dịch điện phân là $FeSO_4$ đậm đặc.', isCorrect: false },
      { key: 'd', statement: 'Nồng độ ion $Cu^{2+}$ trong dung dịch về cơ bản không thay đổi trong quá trình mạ.', isCorrect: true }
    ],
    explanation: 'Ý c sai vì dung dịch điện phân phải chứa ion kim loại mạ, tức là dung dịch $CuSO_4$.'
  },
  {
    type: 'true_false',
    id: 1636,
    code: '16.36',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân $200\\ mL$ dung dịch $CuSO_4\\ 1\\ M$ với $I = 5\\ A$ trong thời gian $1930\\ s$.',
    tfItems: [
      { key: 'a', statement: 'Số mol electron trao đổi trong quá trình điện phân là $0,1\\ mol$.', isCorrect: true },
      { key: 'b', statement: 'Khối lượng đồng thu được ở cathode là $3,2\\ g$.', isCorrect: true },
      { key: 'c', statement: 'Ion $Cu^{2+}$ đã bị điện phân hoàn toàn.', isCorrect: false },
      { key: 'd', statement: 'Thể tích khí $O_2$ (đkc) thoát ra ở anode là $0,61975\\ L$.', isCorrect: true }
    ],
    explanation: 'Ý c sai vì $n_{CuSO_4\\ ban\\ đầu} = 0,2\\ mol > n_{đp} = 0,05\\ mol$, nên $Cu^{2+}$ vẫn dư.'
  },
  {
    type: 'true_false',
    id: 1637,
    code: '16.37',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Xét vai trò các cực trong bình điện phân và pin Galvani.',
    tfItems: [
      { key: 'a', statement: 'Ở cả bình điện phân và pin Galvani, cathode đều xảy ra quá trình khử.', isCorrect: true },
      { key: 'b', statement: 'Ở cả bình điện phân và pin Galvani, anode đều xảy ra quá trình oxi hoá.', isCorrect: true },
      { key: 'c', statement: 'Anode trong bình điện phân là cực âm.', isCorrect: false },
      { key: 'd', statement: 'Anode trong pin Galvani là cực âm.', isCorrect: true }
    ],
    explanation: 'Ý c sai vì anode trong bình điện phân nối với cực dương của nguồn điện nên tích điện dương.'
  },
  {
    type: 'true_false',
    id: 1638,
    code: '16.38',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi điện phân dung dịch chứa $a\\ mol\\ CuSO_4$ và $b\\ mol\\ NaCl$ với điện cực trơ.',
    tfItems: [
      { key: 'a', statement: 'Nếu $2a = b$, dung dịch sau điện phân chứa $Na_2SO_4$ có môi trường trung tính.', isCorrect: true },
      { key: 'b', statement: 'Nếu $2a > b$, tại anode sinh ra cả khí $Cl_2$ và khí $O_2$.', isCorrect: true },
      { key: 'c', statement: 'Nếu $2a < b$, tại cathode sinh ra cả kim loại $Cu$ và khí $H_2$.', isCorrect: true },
      { key: 'd', statement: 'Khí $Cl_2$ luôn thoát ra ở cực âm (cathode).', isCorrect: false }
    ],
    explanation: 'Ý d sai vì $Cl_2$ thoát ra ở cực dương (anode).'
  },
  {
    type: 'true_false',
    id: 1639,
    code: '16.39',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân nóng chảy $MgCl_2$ thu được $4,8\\ g\\ Mg$ tại cathode.',
    tfItems: [
      { key: 'a', statement: 'Số mol $Mg$ thu được là $0,2\\ mol$.', isCorrect: true },
      { key: 'b', statement: 'Thể tích khí $Cl_2$ (đkc) thu được ở anode là $4,958\\ L$.', isCorrect: true },
      { key: 'c', statement: 'Số mol electron trao đổi là $0,4\\ mol$.', isCorrect: true },
      { key: 'd', statement: 'Khối lượng $MgCl_2$ bị điện phân là $9,5\\ g$.', isCorrect: false }
    ],
    explanation: 'Ý d sai vì $m_{MgCl_2} = 0,2 \\times 95 = 19,0\\ g$.'
  },
  {
    type: 'true_false',
    id: 1640,
    code: '16.40',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Một bình mạ trang sức dùng phương pháp điện phân dung dịch vàng.',
    tfItems: [
      { key: 'a', statement: 'Nối trang sức cần mạ với cathode.', isCorrect: true },
      { key: 'b', statement: 'Nối lá vàng nguyên chất với anode.', isCorrect: true },
      { key: 'c', statement: 'Dòng điện sử dụng là dòng điện xoay chiều 220V dân dụng.', isCorrect: false },
      { key: 'd', statement: 'Kĩ thuật mạ điện giúp lớp phủ kim loại bám đều và bền đẹp.', isCorrect: true }
    ],
    explanation: 'Ý c sai vì mạ điện bắt buộc phải dùng dòng điện một chiều (DC).'
  },

  // --- DẠNG 3: TRẮC NGHIỆM TRẢ LỜI NGẮN (10 CÂU) ---
  {
    type: 'short_answer',
    id: 1641,
    code: '16.41',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân dung dịch $CuCl_2\\ 0,5\\ M$ với điện cực trơ thu được $1,86\\ lít$ khí $Cl_2$ (đkc) duy nhất ở anode. Số mol $Cu$ thu được ở cathode là bao nhiêu? (Làm tròn đến 3 chữ số thập phân)',
    correctAnswer: '0,075',
    acceptableAnswers: ['0.075', '0,075', '0.075 mol', '0,075 mol'],
    explanation: '$n_{Cl_2} = 1,86 / 24,79 = 0,075\\ mol$. Phương trình: $CuCl_2 \\rightarrow Cu + Cl_2\\uparrow$. Số mol $Cu = 0,075\\ mol$.'
  },
  {
    type: 'short_answer',
    id: 1642,
    code: '16.42',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Điện phân dung dịch hỗn hợp gồm: $NaCl, Mg(NO_3)_2, ZnCl_2, CuSO_4, Fe_2(SO_4)_3$ với điện cực trơ đến khi điện phân hoàn toàn thu được bao nhiêu kim loại ở cathode?',
    correctAnswer: '3',
    acceptableAnswers: ['3', 'ba'],
    explanation: 'Chỉ các ion $Cu^{2+}, Fe^{3+}/Fe^{2+}, Zn^{2+}$ bị khử tạo kim loại ($Cu, Fe, Zn$). $Na^{+}$ và $Mg^{2+}$ không bị điện phân trong dung dịch. Vậy có 3 kim loại.'
  },
  {
    type: 'short_answer',
    id: 1643,
    code: '16.43',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân nóng chảy hoàn toàn $11,7\\ g\\ NaCl$ thu được bao nhiêu lít khí $Cl_2$ ở điều kiện chuẩn ($25^{\\circ}C, 1\\ bar$)? (Làm tròn đến 2 chữ số thập phân)',
    correctAnswer: '2,48',
    acceptableAnswers: ['2.48', '2,48', '2.479', '2,479'],
    explanation: '$n_{NaCl} = 11,7 / 58,5 = 0,2\\ mol \\Rightarrow n_{Cl_2} = 0,1\\ mol \\Rightarrow V_{Cl_2} = 0,1 \\times 24,79 = 2,479\\ L \\approx 2,48\\ L$.'
  },
  {
    type: 'short_answer',
    id: 1644,
    code: '16.44',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân dung dịch $CuSO_4$ thu được $6,4\\ g\\ Cu$ ở cathode. Thể tích khí $O_2$ (đkc) sinh ra ở anode là bao nhiêu lít? (Làm tròn đến 2 chữ số thập phân)',
    correctAnswer: '0,62',
    acceptableAnswers: ['0.62', '0,62', '0.61975', '0,61975'],
    explanation: '$n_{Cu} = 6,4 / 64 = 0,1\\ mol \\Rightarrow n_{O_2} = 0,1 / 2 = 0,025\\ mol \\Rightarrow V_{O_2} = 0,025 \\times 24,79 = 0,61975\\ L \\approx 0,62\\ L$.'
  },
  {
    type: 'short_answer',
    id: 1645,
    code: '16.45',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Tính khối lượng nhôm ($kg$) thu được khi điện phân nóng chảy $Al_2O_3$ với số mol e trao đổi bằng $600\\ mol$.',
    correctAnswer: '5,4',
    acceptableAnswers: ['5.4', '5,4', '5.4kg', '5,4kg'],
    explanation: '$n_{Al} = n_e / 3 = 600 / 3 = 200\\ mol \\Rightarrow m_{Al} = 200 \\times 27 = 5400\\ g = 5,4\\ kg$.'
  },
  {
    type: 'short_answer',
    id: 1646,
    code: '16.46',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân $400\\ mL$ dung dịch $AgNO_3\\ 0,5\\ M$ với $I = 2\\ A$ trong $1930\\ s$. Khối lượng $Ag$ thu được ở cathode là bao nhiêu gam?',
    correctAnswer: '4,32',
    acceptableAnswers: ['4.32', '4,32', '4.32g', '4,32g'],
    explanation: '$n_e = (2 \\times 1930) / 96500 = 0,04\\ mol \\Rightarrow n_{Ag} = 0,04\\ mol \\Rightarrow m_{Ag} = 0,04 \\times 108 = 4,32\\ g$.'
  },
  {
    type: 'short_answer',
    id: 1647,
    code: '16.47',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Điện phân dung dịch chứa $0,1\\ mol\\ HCl$ và $0,1\\ mol\\ CuCl_2$ bằng điện cực trơ. Khi ở cathode bắt đầu xuất hiện bọt khí thì tổng số mol khí thu được ở anode là bao nhiêu?',
    correctAnswer: '0,1',
    acceptableAnswers: ['0.1', '0,1', '0.1 mol', '0,1 mol'],
    explanation: 'Bắt đầu có bọt khí ở cathode khi $Cu^{2+}$ điện phân vừa hết ($0,1\\ mol\\ Cu^{2+}$ nhận $0,2\\ mol\\ e$). Ở anode: $2Cl^{-} \\rightarrow Cl_2 + 2e \\Rightarrow n_{Cl_2} = 0,2 / 2 = 0,1\\ mol$.'
  },
  {
    type: 'short_answer',
    id: 1648,
    code: '16.48',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân dung dịch $NaCl$ bão hoà có màng ngăn thu được $12,395\\ L$ khí $Cl_2$ (đkc). Khối lượng $NaOH$ tạo thành trong dung dịch là bao nhiêu gam?',
    correctAnswer: '40',
    acceptableAnswers: ['40', '40g', '40.0', '40,0'],
    explanation: '$n_{Cl_2} = 12,395 / 24,79 = 0,5\\ mol \\Rightarrow n_{NaOH} = 2 \\times 0,5 = 1,0\\ mol \\Rightarrow m_{NaOH} = 1,0 \\times 40 = 40\\ g$.'
  },
  {
    type: 'short_answer',
    id: 1649,
    code: '16.49',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Thời gian điện phân (tính theo phút) để điện phân hết $0,1\\ mol\\ CuSO_4$ với cường độ dòng điện không đổi $I = 5\\ A$ là bao nhiêu?',
    correctAnswer: '64,33',
    acceptableAnswers: ['64.33', '64,33', '64.3', '64,3'],
    explanation: '$n_e = 0,2\\ mol \\Rightarrow Q = 0,2 \\times 96500 = 19300\\ C \\Rightarrow t = 19300 / 5 = 3860\\ s \\approx 64,33\\ phút$.'
  },
  {
    type: 'short_answer',
    id: 1650,
    code: '16.50',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân dung dịch $CuSO_4$ thu được dung dịch $H_2SO_4$ có nồng độ $0,1\\ M$ trong thể tích $500\\ mL$. Tính khối lượng $Cu$ bám trên cathode.',
    correctAnswer: '3,2',
    acceptableAnswers: ['3.2', '3,2', '3.2g', '3,2g'],
    explanation: '$n_{H_2SO_4} = 0,5 \\times 0,1 = 0,05\\ mol \\Rightarrow n_{Cu} = 0,05\\ mol \\Rightarrow m_{Cu} = 0,05 \\times 64 = 3,2\\ g$.'
  }
];

export const lesson17Questions: Question[] = [
  // --- DẠNG 1: TRẮC NGHIỆM NHIỀU LỰA CHỌN (30 CÂU) ---
  {
    type: 'multiple_choice',
    id: 1701,
    code: '17.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Thế điện cực chuẩn $E^{\\circ}$ của cặp $M^{n+}/M$ càng nhỏ thì',
    options: [
      { key: 'A', text: 'Dạng khử $M$ có tính khử càng mạnh và dạng oxi hoá $M^{n+}$ có tính oxi hoá càng yếu' },
      { key: 'B', text: 'Dạng khử $M$ có tính khử càng yếu và dạng oxi hoá $M^{n+}$ có tính oxi hoá càng mạnh' },
      { key: 'C', text: 'Cả dạng khử và dạng oxi hoá đều có tính chất rất yếu' },
      { key: 'D', text: 'Cả dạng khử và dạng oxi hoá đều có tính chất rất mạnh' }
    ],
    correctOption: 'A',
    explanation: '$E^{\\circ}$ càng nhỏ thì kim loại nhường e càng dễ (tính khử mạnh) và ion nhận e càng khó (tính oxi hoá yếu).'
  },
  {
    type: 'multiple_choice',
    id: 1702,
    code: '17.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Trong pin Galvani, quá trình xảy ra tại điện cực âm (anode) luôn là',
    options: [
      { key: 'A', text: 'Quá trình oxi hoá' },
      { key: 'B', text: 'Quá trình khử' },
      { key: 'C', text: 'Sự thu electron' },
      { key: 'D', text: 'Sự trung hoà điện tích' }
    ],
    correctOption: 'A',
    explanation: 'Ở anode (cực âm pin Galvani) xảy ra sự oxi hoá dạng khử nhường electron.'
  },
  {
    type: 'multiple_choice',
    id: 1703,
    code: '17.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Khác biệt căn bản nhất giữa pin điện hoá và bình điện phân là',
    options: [
      { key: 'A', text: 'Pin phát sinh điện năng từ hoá năng; bình điện phân dùng điện năng gây ra phản ứng hoá học' },
      { key: 'B', text: 'Pin không dùng dung dịch điện li, bình điện phân bắt buộc dùng dung dịch điện li' },
      { key: 'C', text: 'Bình điện phân không có cathode' },
      { key: 'D', text: 'Pin điện hoá chỉ hoạt động ở nhiệt độ cao' }
    ],
    correctOption: 'A',
    explanation: 'Pin Galvani biến đổi Hoá năng $\\rightarrow$ Điện năng; Bình điện phân biến đổi Điện năng $\\rightarrow$ Hoá năng.'
  },
  {
    type: 'multiple_choice',
    id: 1704,
    code: '17.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Cho các kim loại: $Na, Fe, Cu, Ag$. Kim loại duy nhất chỉ có thể điều chế bằng điện phân nóng chảy là',
    options: [
      { key: 'A', text: '$Na$' },
      { key: 'B', text: '$Fe$' },
      { key: 'C', text: '$Cu$' },
      { key: 'D', text: '$Ag$' }
    ],
    correctOption: 'A',
    explanation: '$Na$ là kim loại kiềm hoạt động rất mạnh, chỉ điều chế bằng điện phân nóng chảy muối $NaCl$.'
  },
  {
    type: 'multiple_choice',
    id: 1705,
    code: '17.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Dung dịch chất điện li nào sau đây khi điện phân trơ cho khí $H_2$ ở cathode và khí $O_2$ ở anode?',
    options: [
      { key: 'A', text: 'Dung dịch $Na_2SO_4$' },
      { key: 'B', text: 'Dung dịch $CuSO_4$' },
      { key: 'C', text: 'Dung dịch $NaCl$' },
      { key: 'D', text: 'Dung dịch $AgNO_3$' }
    ],
    correctOption: 'A',
    explanation: 'Điện phân dung dịch $Na_2SO_4$ thực chất là điện phân $H_2O$ sinh ra $H_2$ ở cathode và $O_2$ ở anode.'
  },
  {
    type: 'multiple_choice',
    id: 1706,
    code: '17.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Phương trình hoá học biểu diễn sự điện phân dung dịch $CuCl_2$ với các điện cực trơ là',
    options: [
      { key: 'A', text: '$CuCl_2 \\xrightarrow{đpdd} Cu + Cl_2$' },
      { key: 'B', text: '$CuCl_2 + H_2O \\xrightarrow{đpdd} Cu(OH)_2 + Cl_2$' },
      { key: 'C', text: '$2CuCl_2 + 2H_2O \\xrightarrow{đpdd} 2Cu + 4HCl + O_2$' },
      { key: 'D', text: '$CuCl_2 \\xrightarrow{đpnc} Cu + Cl_2$' }
    ],
    correctOption: 'A',
    explanation: 'Điện phân dung dịch $CuCl_2$ đơn giản tạo thành kim loại $Cu$ bám ở cathode và $Cl_2$ thoát ra ở anode.'
  },
  {
    type: 'multiple_choice',
    id: 1707,
    code: '17.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho dãy thế điện cực chuẩn: $E^{\\circ}_{Mg^{2+}/Mg} = -2,356\\ V$, $E^{\\circ}_{Fe^{2+}/Fe} = -0,440\\ V$, $E^{\\circ}_{Cu^{2+}/Cu} = +0,340\\ V$, $E^{\\circ}_{Ag^{+}/Ag} = +0,799\\ V$. Cặp chất nào sau đây **KHÔNG** xảy ra phản ứng ở điều kiện chuẩn?',
    options: [
      { key: 'A', text: '$Fe$ và dung dịch $CuSO_4$' },
      { key: 'B', text: '$Cu$ và dung dịch $FeSO_4$' },
      { key: 'C', text: '$Cu$ và dung dịch $AgNO_3$' },
      { key: 'D', text: '$Mg$ và dung dịch $FeCl_2$' }
    ],
    correctOption: 'B',
    explanation: 'Kim loại $Cu$ có thế điện cực chuẩn lớn hơn $Fe^{2+}/Fe$ nên không thể đẩy được ion $Fe^{2+}$ ra khỏi dung dịch $FeSO_4$.'
  },
  {
    type: 'multiple_choice',
    id: 1708,
    code: '17.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Nhúng thanh kẽm vào dung dịch chứa $CuSO_4$ và $H_2SO_4$ loãng. Hiện tượng quan sát được là',
    options: [
      { key: 'A', text: 'Thanh kẽm bị ăn mòn điện hoá nhanh chóng, bọt khí $H_2$ thoát ra dữ dội trên bề mặt lớp đồng bám vào' },
      { key: 'B', text: 'Không có khí thoát ra, chỉ có đồng đỏ bám vào kẽm' },
      { key: 'C', text: 'Chỉ có sự ăn mòn hoá học thuần tuý' },
      { key: 'D', text: 'Dung dịch chuyển sang màu đỏ tím' }
    ],
    correctOption: 'A',
    explanation: 'Kẽm đẩy đồng ra tạo cặp pin điện hoá $Zn - Cu$, gây ra sự ăn mòn điện hoá làm khí $H_2$ thoát ra rất nhanh.'
  },
  {
    type: 'multiple_choice',
    id: 1709,
    code: '17.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho các bán phản ứng ở điều kiện chuẩn:\n$Fe^{2+} + 2e \\rightleftharpoons Fe\\ (E^{\\circ} = -0,440\\ V)$\n$Cu^{2+} + 2e \\rightleftharpoons Cu\\ (E^{\\circ} = +0,340\\ V)$\n$Ag^{+} + 1e \\rightleftharpoons Ag\\ (E^{\\circ} = +0,799\\ V)$\nPhản ứng nào sau đây có $E^{\\circ}_{phản\\ ứng}$ lớn nhất?',
    options: [
      { key: 'A', text: '$Fe + 2Ag^{+} \\rightarrow Fe^{2+} + 2Ag$' },
      { key: 'B', text: '$Fe + Cu^{2+} \\rightarrow Fe^{2+} + Cu$' },
      { key: 'C', text: '$Cu + 2Ag^{+} \\rightarrow Cu^{2+} + 2Ag$' },
      { key: 'D', text: '$Cu + Fe^{2+} \\rightarrow Cu^{2+} + Fe$' }
    ],
    correctOption: 'A',
    explanation: '$E^{\\circ}_{phản\\ ứng} = E^{\\circ}_{oxi\\ hoá} - E^{\\circ}_{khử}$. Phản ứng $Fe + 2Ag^{+} \\rightarrow Fe^{2+} + 2Ag$ có $E^{\\circ} = 0,799 - (-0,440) = 1,239\\ V$ lớn nhất.'
  },
  {
    type: 'multiple_choice',
    id: 1710,
    code: '17.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi điện phân dung dịch chứa $AgNO_3$ và $Cu(NO_3)_2$ với điện cực trơ, tại cathode xảy ra các quá trình theo thứ tự là',
    options: [
      { key: 'A', text: 'Khử $Ag^{+}$, sau đó khử $Cu^{2+}$, cuối cùng khử $H_2O$' },
      { key: 'B', text: 'Khử $Cu^{2+}$, sau đó khử $Ag^{+}$, cuối cùng khử $H_2O$' },
      { key: 'C', text: 'Khử $H_2O$, sau đó khử $Cu^{2+}$, cuối cùng khử $Ag^{+}$' },
      { key: 'D', text: 'Khử $Ag^{+}$, sau đó khử $H_2O$, cuối cùng khử $Cu^{2+}$' }
    ],
    correctOption: 'A',
    explanation: 'Thứ tự bị khử ở cathode theo tính oxi hoá giảm dần: $Ag^{+} (+0,799\\ V) > Cu^{2+} (+0,340\\ V) > H_2O$.'
  },
  {
    type: 'multiple_choice',
    id: 1711,
    code: '17.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Một pin Galvani có kí hiệu sơ đồ: $Zn | Zn^{2+} (1M) || Cu^{2+} (1M) | Cu$. Khẳng định nào sau đây là **SAI**?',
    options: [
      { key: 'A', text: 'Dấu $||$ đại diện cho cầu muối trung hoà điện tích' },
      { key: 'B', text: '$Zn$ đứng bên trái là cực dương (cathode)' },
      { key: 'C', text: '$Cu$ đứng bên phải là cực dương (cathode)' },
      { key: 'D', text: 'Chiều dòng electron ở mạch ngoài đi từ $Zn$ sang $Cu$' }
    ],
    correctOption: 'B',
    explanation: 'Trong sơ đồ pin chuẩn, cực âm (anode) viết bên trái ($Zn$), cực dương (cathode) viết bên phải ($Cu$).'
  },
  {
    type: 'multiple_choice',
    id: 1712,
    code: '17.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Phản ứng xảy ra trong pin nhiên liệu $Hydrogen - Oxygen$ ($H_2 - O_2$) môi trường kiềm ở anode là',
    options: [
      { key: 'A', text: '$2H_2 + 4OH^{-} \\rightarrow 4H_2O + 4e$' },
      { key: 'B', text: '$O_2 + 2H_2O + 4e \\rightarrow 4OH^{-}$' },
      { key: 'C', text: '$2H_2 \\rightarrow 4H^{+} + 4e$' },
      { key: 'D', text: '$O_2 + 4H^{+} + 4e \\rightarrow 2H_2O$' }
    ],
    correctOption: 'A',
    explanation: 'Ở anode (cực âm) của pin nhiên liệu kiềm, khí $H_2$ bị oxi hoá: $2H_2 + 4OH^{-} \\rightarrow 4H_2O + 4e$.'
  },
  {
    type: 'multiple_choice',
    id: 1713,
    code: '17.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Điện phân dung dịch $CuSO_4$ bão hoà với anode bằng $Cu$. Hiện tượng nào sau đây đúng?',
    options: [
      { key: 'A', text: 'Khối lượng anode giảm đúng bằng khối lượng $Cu$ tăng ở cathode' },
      { key: 'B', text: 'Nồng độ $CuSO_4$ trong dung dịch giảm mạnh' },
      { key: 'C', text: 'Có khí $O_2$ thoát ra ở anode' },
      { key: 'D', text: 'Dung dịch bị mất màu xanh hoàn toàn' }
    ],
    correctOption: 'A',
    explanation: 'Hiện tượng anode tan: $Cu$ ở anode tan ra ($Cu \\rightarrow Cu^{2+} + 2e$) bao nhiêu thì $Cu^{2+}$ ở cathode nhận e tạo $Cu$ bám vào bấy nhiêu.'
  },
  {
    type: 'multiple_choice',
    id: 1714,
    code: '17.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Trường hợp nào sau đây xảy ra sự ăn mòn điện hoá học?',
    options: [
      { key: 'A', text: 'Thanh đồng thả vào dung dịch $FeCl_3$' },
      { key: 'B', text: 'Thanh kẽm nhúng vào dung dịch $CuSO_4$' },
      { key: 'C', text: 'Thanh sắt đốt trong khí $Cl_2$ khô' },
      { key: 'D', text: 'Vỏ tàu thép sơn phủ màng sơn epoxy' }
    ],
    correctOption: 'B',
    explanation: '$Zn + CuSO_4 \\rightarrow ZnSO_4 + Cu$. $Cu$ bám lên $Zn$ tạo hai cực $Zn - Cu$ tiếp xúc nhau trong dung dịch điện li gây ăn mòn điện hoá.'
  },
  {
    type: 'multiple_choice',
    id: 1715,
    code: '17.15',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi sạc điện cho một Acquy đã cạn, quá trình biến đổi năng lượng chủ yếu là',
    options: [
      { key: 'A', text: 'Điện năng chuyển hoá thành Hoá năng' },
      { key: 'B', text: 'Hoá năng chuyển hoá thành Điện năng' },
      { key: 'C', text: 'Nhiệt năng chuyển hoá thành Điện năng' },
      { key: 'D', text: 'Quang năng chuyển hoá thành Hoá năng' }
    ],
    correctOption: 'A',
    explanation: 'Quá trình sạc là quá trình điện phân, dùng điện năng từ nguồn bên ngoài tích trữ thành hoá năng trong acquy.'
  },
  {
    type: 'multiple_choice',
    id: 1716,
    code: '17.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Tấm tôn lợp nhà là sắt ($Fe$) được phủ một lớp kẽm ($Zn$) mỏng bên ngoài. Khi lớp kẽm bị trầy xước tới sắt trong không khí ẩm, kim loại nào bị ăn mòn trước?',
    options: [
      { key: 'A', text: 'Kẽm ($Zn$) bị ăn mòn trước để bảo vệ sắt ($Fe$)' },
      { key: 'B', text: 'Sắt ($Fe$) bị ăn mòn trước để bảo vệ kẽm ($Zn$)' },
      { key: 'C', text: 'Cả hai kim loại bị ăn mòn đồng thời như nhau' },
      { key: 'D', text: 'Không kim loại nào bị ăn mòn' }
    ],
    correctOption: 'A',
    explanation: 'Kẽm có tính khử mạnh hơn sắt ($E^{\\circ}_{Zn^{2+}/Zn} = -0,763\\ V < E^{\\circ}_{Fe^{2+}/Fe} = -0,440\\ V$) nên đóng vai trò anode bị ăn mòn trước bảo vệ sắt.'
  },
  {
    type: 'multiple_choice',
    id: 1717,
    code: '17.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Để bảo vệ vỏ tàu biển bằng thép khỏi bị ăn mòn trong nước biển, người ta thường gắn vào vỏ tàu các khối kim loại làm "điện cực hi sinh". Kim loại phù hợp nhất là',
    options: [
      { key: 'A', text: 'Khối kẽm ($Zn$)' },
      { key: 'B', text: 'Khối đồng ($Cu$)' },
      { key: 'C', text: 'Khối chì ($Pb$)' },
      { key: 'D', text: 'Khối bạc ($Ag$)' }
    ],
    correctOption: 'A',
    explanation: 'Khối kẽm có tính khử mạnh hơn sắt nên bị ăn mòn trước (bảo vệ cathodically cho vỏ tàu thép).'
  },
  {
    type: 'multiple_choice',
    id: 1718,
    code: '17.18',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Sử dụng thiết bị điện tử có pin sạc Li-ion, hành động nào sau đây gây nguy cơ cháy nổ cao nhất?',
    options: [
      { key: 'A', text: 'Vừa sạc pin bằng bộ sạc không chính hãng vừa chơi game nặng làm máy quá nhiệt' },
      { key: 'B', text: 'Rút phích cắm khi pin đã đầy $100\\%$' },
      { key: 'C', text: 'Sạc pin trong phòng thoáng mát $25^{\\circ}C$' },
      { key: 'D', text: 'Để thiết bị ở mức pin $50\\%$ khi không dùng trong thời gian dài' }
    ],
    correctOption: 'A',
    explanation: 'Vừa sạc vừa tải nặng bằng củ sạc kém chất lượng gây nhiệt độ tăng vọt, dẫn đến hiện tượng thoát nhiệt gây cháy nổ pin Lithium.'
  },
  {
    type: 'multiple_choice',
    id: 1719,
    code: '17.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho pin điện hoá được lắp ghép từ hai cặp $Pb^{2+}/Pb\\ (-0,126\\ V)$ và $Fe^{3+}/Fe^{2+}\\ (+0,771\\ V)$. Sức điện động chuẩn của pin có giá trị là',
    options: [
      { key: 'A', text: '$0,897\\ V$' },
      { key: 'B', text: '$0,645\\ V$' },
      { key: 'C', text: '$-0,897\\ V$' },
      { key: 'D', text: '$0,897\\ mV$' }
    ],
    correctOption: 'A',
    explanation: '$E^{\\circ}_{pin} = E^{\\circ}_{cathode} - E^{\\circ}_{anode} = +0,771 - (-0,126) = +0,897\\ V$.'
  },
  {
    type: 'multiple_choice',
    id: 1720,
    code: '17.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho sức điện động chuẩn của các pin: $E^{\\circ}_{pin(X-Y)} = 0,46\\ V$; $E^{\\circ}_{pin(Y-Z)} = 0,60\\ V$. Nếu ghép pin $X - Z$ thì sức điện động chuẩn thu được là',
    options: [
      { key: 'A', text: '$1,06\\ V$' },
      { key: 'B', text: '$0,14\\ V$' },
      { key: 'C', text: '$0,53\\ V$' },
      { key: 'D', text: '$0,276\\ V$' }
    ],
    correctOption: 'A',
    explanation: '$E^{\\circ}_{pin(X-Z)} = (E^{\\circ}_Z - E^{\\circ}_Y) + (E^{\\circ}_Y - E^{\\circ}_X) = 0,60 + 0,46 = 1,06\\ V$.'
  },
  {
    type: 'multiple_choice',
    id: 1721,
    code: '17.21',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Mắc nối tiếp hai bình điện phân: Bình 1 chứa $CuSO_4$, Bình 2 chứa $HCl$. Sau một thời gian điện phân, ở cathode bình 1 thu được $0,1\\ mol\\ Cu$. Số mol khí $H_2$ thu được ở cathode bình 2 là',
    options: [
      { key: 'A', text: '$0,1\\ mol$' },
      { key: 'B', text: '$0,05\\ mol$' },
      { key: 'C', text: '$0,2\\ mol$' },
      { key: 'D', text: '$0,15\\ mol$' }
    ],
    correctOption: 'A',
    explanation: 'Mắc nối tiếp $\\Rightarrow n_e$ hai bình bằng nhau. Bình 1: $n_e = 2 \\times 0,1 = 0,2\\ mol$. Bình 2: $n_{H_2} = n_e / 2 = 0,2 / 2 = 0,1\\ mol$.'
  },
  {
    type: 'multiple_choice',
    id: 1722,
    code: '17.22',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân dung dịch chứa $0,2\\ mol\\ AgNO_3$ với điện cực trơ $I = 4\\ A$ trong $2412,5\\ s$. Khối lượng dung dịch giảm đi sau điện phân là (Cho $M_{Ag}=108; O=16$)',
    options: [
      { key: 'A', text: '$11,6\\ g$' },
      { key: 'B', text: '$10,8\\ g$' },
      { key: 'C', text: '$0,8\\ g$' },
      { key: 'D', text: '$5,8\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_e = (4 \\times 2412,5) / 96500 = 0,1\\ mol$. $n_{Ag} = 0,1\\ mol \\Rightarrow m_{Ag} = 10,8\\ g$. $n_{O_2} = 0,1 / 4 = 0,025\\ mol \\Rightarrow m_{O_2} = 0,025 \\times 32 = 0,8\\ g$. $m_{giảm} = 10,8 + 0,8 = 11,6\\ g$.'
  },
  {
    type: 'multiple_choice',
    id: 1723,
    code: '17.23',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Một pin Galvani $Mg - Cu$ hoạt động sinh ra một dòng điện $0,5\\ A$ trong thời gian $3860\\ s$. Khối lượng thanh kẽm/magie giảm đi là (Cho $M_{Mg} = 24,31$)',
    options: [
      { key: 'A', text: '$0,243\\ g$' },
      { key: 'B', text: '$0,486\\ g$' },
      { key: 'C', text: '$0,1215\\ g$' },
      { key: 'D', text: '$0,972\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_e = (0,5 \\times 3860) / 96500 = 0,02\\ mol \\Rightarrow n_{Mg} = 0,01\\ mol \\Rightarrow m_{Mg} = 0,01 \\times 24,31 = 0,2431\\ g \\approx 0,243\\ g$.'
  },
  {
    type: 'multiple_choice',
    id: 1724,
    code: '17.24',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Thế điện cực chuẩn $E^{\\circ}_{Fe^{3+}/Fe^{2+}} = +0,771\\ V$ và $E^{\\circ}_{I_2/2I^{-}} = +0,535\\ V$. Sức điện động chuẩn của pin điện hoá $2I^{-} + 2Fe^{3+} \\rightarrow I_2 + 2Fe^{2+}$ là',
    options: [
      { key: 'A', text: '$+0,236\\ V$' },
      { key: 'B', text: '$-0,236\\ V$' },
      { key: 'C', text: '$+1,306\\ V$' },
      { key: 'D', text: '$-1,306\\ V$' }
    ],
    correctOption: 'A',
    explanation: '$E^{\\circ}_{pin} = E^{\\circ}_{cathode} - E^{\\circ}_{anode} = E^{\\circ}_{Fe^{3+}/Fe^{2+}} - E^{\\circ}_{I_2/2I^{-}} = 0,771 - 0,535 = +0,236\\ V$.'
  },
  {
    type: 'multiple_choice',
    id: 1725,
    code: '17.25',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Khi điện phân $100\\ mL$ dung dịch $NaCl\\ 1\\ M$ có màng ngăn đến khi vừa hết ion $Cl^{-}$ thì dung dịch thu được có nồng độ $NaOH$ là (Coi thể tích dung dịch không đổi $100\\ mL$)',
    options: [
      { key: 'A', text: '$1,0\\ M$' },
      { key: 'B', text: '$0,5\\ M$' },
      { key: 'C', text: '$2,0\\ M$' },
      { key: 'D', text: '$1,5\\ M$' }
    ],
    correctOption: 'A',
    explanation: '$n_{NaCl} = 0,1\\ mol \\Rightarrow n_{NaOH} = 0,1\\ mol \\Rightarrow C_M = 0,1 / 0,1 = 1,0\\ M$.'
  },
  {
    type: 'multiple_choice',
    id: 1726,
    code: '17.26',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Biết $E^{\\circ}_{Al^{3+}/Al} = -1,66\\ V$ và $E^{\\circ}_{Fe^{2+}/Fe} = -0,44\\ V$. Pin Galvani $Al - Fe$ ở điều kiện chuẩn tạo ra sức điện động chuẩn bằng',
    options: [
      { key: 'A', text: '$1,22\\ V$' },
      { key: 'B', text: '$2,10\\ V$' },
      { key: 'C', text: '$-1,22\\ V$' },
      { key: 'D', text: '$0,61\\ V$' }
    ],
    correctOption: 'A',
    explanation: '$E^{\\circ}_{pin} = -0,44 - (-1,66) = 1,22\\ V$.'
  },
  {
    type: 'multiple_choice',
    id: 1727,
    code: '17.27',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân hoàn toàn $200\\ g$ dung dịch $CuSO_4\\ 8\\%$ thu được bao nhiêu gam kim loại $Cu$ ở cathode? (Cho $Cu=64, S=32, O=16$)',
    options: [
      { key: 'A', text: '$6,4\\ g$' },
      { key: 'B', text: '$12,8\\ g$' },
      { key: 'C', text: '$3,2\\ g$' },
      { key: 'D', text: '$16,0\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$m_{CuSO_4} = 200 \\times 8\\% = 16\\ g \\Rightarrow n_{CuSO_4} = 16 / 160 = 0,1\\ mol \\Rightarrow m_{Cu} = 0,1 \\times 64 = 6,4\\ g$.'
  },
  {
    type: 'multiple_choice',
    id: 1728,
    code: '17.28',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân dung dịch $CuSO_4$ thu được $1,2395\\ L$ khí $O_2$ (đkc) ở anode. Khối lượng đồng sinh ra bám vào cathode là',
    options: [
      { key: 'A', text: '$6,4\\ g$' },
      { key: 'B', text: '$12,8\\ g$' },
      { key: 'C', text: '$3,2\\ g$' },
      { key: 'D', text: '$9,6\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{O_2} = 1,2395 / 24,79 = 0,05\\ mol \\Rightarrow n_e = 4 \\times 0,05 = 0,2\\ mol \\Rightarrow n_{Cu} = 0,1\\ mol \\Rightarrow m_{Cu} = 6,4\\ g$.'
  },
  {
    type: 'multiple_choice',
    id: 1729,
    code: '17.29',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Tính thể tích khí $Cl_2$ (đkc) thu được ở anode khi điện phân nóng chảy hoàn toàn $23,4\\ g\\ NaCl$.',
    options: [
      { key: 'A', text: '$4,958\\ L$' },
      { key: 'B', text: '$2,479\\ L$' },
      { key: 'C', text: '$9,916\\ L$' },
      { key: 'D', text: '$1,2395\\ L$' }
    ],
    correctOption: 'A',
    explanation: '$n_{NaCl} = 23,4 / 58,5 = 0,4\\ mol \\Rightarrow n_{Cl_2} = 0,2\\ mol \\Rightarrow V = 0,2 \\times 24,79 = 4,958\\ L$.'
  },
  {
    type: 'multiple_choice',
    id: 1730,
    code: '17.30',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Thế điện cực chuẩn của cặp $Ag^{+}/Ag$ là $+0,799\\ V$. Muốn tạo pin Galvani với $Ag^{+}/Ag$ có sức điện động chuẩn lớn hơn $1,5\\ V$, điện cực ghép cùng phải có $E^{\\circ}$ nhỏ hơn giá trị nào?',
    options: [
      { key: 'A', text: '$-0,701\\ V$' },
      { key: 'B', text: '$+0,701\\ V$' },
      { key: 'C', text: '$-2,299\\ V$' },
      { key: 'D', text: '$+2,299\\ V$' }
    ],
    correctOption: 'A',
    explanation: '$E^{\\circ}_{pin} = 0,799 - E^{\\circ}_{anode} > 1,5 \\Rightarrow E^{\\circ}_{anode} < 0,799 - 1,5 = -0,701\\ V$.'
  },

  // --- DẠNG 2: TRẮC NGHIỆM ĐÚNG / SAI (10 CÂU, MỖI CÂU 4 Ý a,b,c,d) ---
  {
    type: 'true_false',
    id: 1731,
    code: '17.31',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho các nhận định về pin điện hoá và sự điện phân.',
    tfItems: [
      { key: 'a', statement: 'Trong pin điện hoá Galvani, phản ứng hoá học xảy ra là phản ứng tự diễn biến giải phóng điện năng.', isCorrect: true },
      { key: 'b', statement: 'Trong bình điện phân, phản ứng oxi hoá – khử là phản ứng không tự diễn biến, xảy ra nhờ điện năng.', isCorrect: true },
      { key: 'c', statement: 'Anode ở pin Galvani là cực dương, còn anode ở bình điện phân là cực âm.', isCorrect: false },
      { key: 'd', statement: 'Ở cả pin điện hoá và bình điện phân, anode đều là nơi xảy ra quá trình oxi hoá.', isCorrect: true }
    ],
    explanation: 'Ý c sai vì ở pin Galvani Anode là cực âm, còn ở bình điện phân Anode là cực dương.'
  },
  {
    type: 'true_false',
    id: 1732,
    code: '17.32',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Xét hai phương pháp bảo vệ kim loại chống ăn mòn.',
    tfItems: [
      { key: 'a', statement: 'Sơn phủ bề mặt kim loại là phương pháp bảo vệ bề mặt.', isCorrect: true },
      { key: 'b', statement: 'Gắn khối kẽm vào vỏ tàu thép là phương pháp điện hoá (dùng kim loại hi sinh).', isCorrect: true },
      { key: 'c', statement: 'Trong phương pháp điện hoá, kim loại cần bảo vệ đóng vai trò là anode bị ăn mòn.', isCorrect: false },
      { key: 'd', statement: 'Mạ một lớp crom bóng lên chi tiết máy vừa trang trí vừa bảo vệ chống gỉ.', isCorrect: true }
    ],
    explanation: 'Ý c sai vì kim loại cần bảo vệ đóng vai trò cathode được bảo vệ.'
  },
  {
    type: 'true_false',
    id: 1733,
    code: '17.33',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Xét quá trình sản xuất chất hoá học trong công nghiệp bằng điện phân.',
    tfItems: [
      { key: 'a', statement: 'Sản xuất $NaOH, Cl_2, H_2$ bằng điện phân dung dịch $NaCl$ bão hoà có màng ngăn.', isCorrect: true },
      { key: 'b', statement: 'Sản xuất nhôm nguyên chất bằng điện phân dung dịch $AlCl_3$.', isCorrect: false },
      { key: 'c', statement: 'Đồng tinh khiết thu được ở cathode trong bình tinh chế đồng bằng điện phân.', isCorrect: true },
      { key: 'd', statement: 'Khí $O_2$ thoát ra ở anode trong quá trình điện phân nóng chảy $Al_2O_3$.', isCorrect: true }
    ],
    explanation: 'Ý b sai vì $AlCl_3$ bị bay hơi ở nhiệt độ cao và trong dung dịch ion $Al^{3+}$ không bị điện phân.'
  },
  {
    type: 'true_false',
    id: 1734,
    code: '17.34',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho dãy thế điện cực chuẩn: $E^{\\circ}_{Zn^{2+}/Zn} = -0,763\\ V$; $E^{\\circ}_{Fe^{2+}/Fe} = -0,440\\ V$; $E^{\\circ}_{Cu^{2+}/Cu} = +0,340\\ V$.',
    tfItems: [
      { key: 'a', statement: 'Pin $Zn - Fe$ có $E^{\\circ}_{pin} = 0,323\\ V$.', isCorrect: true },
      { key: 'b', statement: 'Pin $Fe - Cu$ có $E^{\\circ}_{pin} = 0,780\\ V$.', isCorrect: true },
      { key: 'c', statement: 'Pin $Zn - Cu$ có $E^{\\circ}_{pin} = 1,103\\ V$.', isCorrect: true },
      { key: 'd', statement: '$E^{\\circ}_{pin(Zn-Cu)} = E^{\\circ}_{pin(Zn-Fe)} - E^{\\circ}_{pin(Fe-Cu)}$.', isCorrect: false }
    ],
    explanation: 'Ý d sai vì $E^{\\circ}_{pin(Zn-Cu)} = E^{\\circ}_{pin(Zn-Fe)} + E^{\\circ}_{pin(Fe-Cu)} = 0,323 + 0,780 = 1,103\\ V$.'
  },
  {
    type: 'true_false',
    id: 1735,
    code: '17.35',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Phát biểu đúng sai về thế điện cực chuẩn.',
    tfItems: [
      { key: 'a', statement: 'Thế điện cực chuẩn đo ở $25^{\\circ}C$, áp suất $1\\ bar$, nồng độ ion $1\\ M$.', isCorrect: true },
      { key: 'b', statement: 'Thế điện cực chuẩn của kim loại kiềm luôn có giá trị dương rất lớn.', isCorrect: false },
      { key: 'c', statement: 'Thế điện cực chuẩn $2H^{+}/H_2$ quy ước bằng $0,00\\ V$.', isCorrect: true },
      { key: 'd', statement: 'Kim loại có $E^{\\circ} < 0\\ V$ tan được trong axit $HCl$ giải phóng $H_2$.', isCorrect: true }
    ],
    explanation: 'Ý b sai vì kim loại kiềm ($Na, K, Li$) có thế điện cực chuẩn âm nhất.'
  },
  {
    type: 'true_false',
    id: 1736,
    code: '17.36',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Xét quá trình điện phân dung dịch $CuSO_4$.',
    tfItems: [
      { key: 'a', statement: 'Nếu dùng cathode và anode bằng graphite (trơ), dung dịch sau điện phân có tính acid làm đỏ quỳ tím.', isCorrect: true },
      { key: 'b', statement: 'Nếu dùng anode bằng đồng ($Cu$), nồng độ $CuSO_4$ trong dung dịch giữ nguyên không đổi.', isCorrect: true },
      { key: 'c', statement: 'Ở cathode trơ luôn xảy ra sự oxi hoá ion $Cu^{2+}$.', isCorrect: false },
      { key: 'd', statement: 'Bình điện phân dùng anode đồng được ứng dụng để tinh chế đồng.', isCorrect: true }
    ],
    explanation: 'Ý c sai vì ở cathode xảy ra sự khử $Cu^{2+} + 2e \\rightarrow Cu$.'
  },
  {
    type: 'true_false',
    id: 1737,
    code: '17.37',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Xét các thiết bị lưu trữ điện năng phổ biến hiện nay.',
    tfItems: [
      { key: 'a', statement: 'Pin khô Leclanché (pin Con Thỏ) là nguồn điện một lần không thể sạc lại.', isCorrect: true },
      { key: 'b', statement: 'Acquy chì trong xe máy là nguồn điện có thể nạp lại năng lượng.', isCorrect: true },
      { key: 'c', statement: 'Pin Li-ion nhẹ, mật độ năng lượng cao nhưng cần kiểm soát nhiệt độ an toàn.', isCorrect: true },
      { key: 'd', statement: 'Pin cũ sau sử dụng có thể tiêu huỷ bằng cách đốt cùng rác thải sinh hoạt.', isCorrect: false }
    ],
    explanation: 'Ý d sai vì pin cũ chứa kim loại nặng và hóa chất độc hại, phải thu gom xử lý riêng.'
  },
  {
    type: 'true_false',
    id: 1738,
    code: '17.38',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân dung dịch $AgNO_3$ với cường độ $I = 2\\ A$ trong $965\\ s$.',
    tfItems: [
      { key: 'a', statement: 'Số mol e trao đổi bằng $0,02\\ mol$.', isCorrect: true },
      { key: 'b', statement: 'Khối lượng $Ag$ thu được ở cathode là $2,16\\ g$.', isCorrect: true },
      { key: 'c', statement: 'Thể tích $O_2$ (đkc) thu được ở anode là $0,12395\\ L$.', isCorrect: true },
      { key: 'd', statement: 'Khối lượng dung dịch giảm đi $2,16\\ g$.', isCorrect: false }
    ],
    explanation: 'Ý d sai vì dung dịch giảm $= m_{Ag} + m_{O_2} = 2,16 + 0,16 = 2,32\\ g$.'
  },
  {
    type: 'true_false',
    id: 1739,
    code: '17.39',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho biết $E^{\\circ}_{Cu^{2+}/Cu} = +0,34\\ V$ và $E^{\\circ}_{Ag^{+}/Ag} = +0,80\\ V$. Phản ứng $Cu + 2Ag^{+} \\rightarrow Cu^{2+} + 2Ag$.',
    tfItems: [
      { key: 'a', statement: 'Phản ứng trên tự diễn biến ở điều kiện chuẩn.', isCorrect: true },
      { key: 'b', statement: 'Thế điện cực chuẩn của phản ứng là $+0,46\\ V$.', isCorrect: true },
      { key: 'c', statement: 'Trong pin $Cu - Ag$, thanh $Cu$ đóng vai trò cathode.', isCorrect: false },
      { key: 'd', statement: 'Electron di chuyển từ thanh $Cu$ sang thanh $Ag$ ở mạch ngoài.', isCorrect: true }
    ],
    explanation: 'Ý c sai vì Cu nhường e nên là anode (cực âm).'
  },
  {
    type: 'true_false',
    id: 1740,
    code: '17.40',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân $100\\ mL$ dung dịch $CuSO_4\\ 1\\ M$ bằng điện cực trơ đến khi bắt đầu có khí thoát ra ở cathode.',
    tfItems: [
      { key: 'a', statement: 'Số mol e trao đổi là $0,2\\ mol$.', isCorrect: true },
      { key: 'b', statement: 'Khối lượng đồng thu được ở cathode là $6,4\\ g$.', isCorrect: true },
      { key: 'c', statement: 'Thể tích khí $O_2$ (đkc) ở anode là $1,2395\\ L$.', isCorrect: true },
      { key: 'd', statement: 'Nồng độ $H_2SO_4$ sinh ra trong dung dịch là $2,0\\ M$.', isCorrect: false }
    ],
    explanation: 'Ý d sai vì $n_{H_2SO_4} = 0,1\\ mol \\Rightarrow C_M = 0,1 / 0,1 = 1,0\\ M$.'
  },

  // --- DẠNG 3: TRẮC NGHIỆM TRẢ LỜI NGẮN (10 CÂU) ---
  {
    type: 'short_answer',
    id: 1741,
    code: '17.41',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Tính sức điện động chuẩn (theo vôn) của pin $Al - Cu$. Cho $E^{\\circ}_{Al^{3+}/Al} = -1,66\\ V$ và $E^{\\circ}_{Cu^{2+}/Cu} = +0,34\\ V$. (Nhập số chính xác)',
    correctAnswer: '2',
    acceptableAnswers: ['2', '2.0', '2,0', '2V', '2,0V'],
    explanation: '$E^{\\circ}_{pin} = 0,34 - (-1,66) = 2,0\\ V$.'
  },
  {
    type: 'short_answer',
    id: 1742,
    code: '17.42',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Pin Galvani $Zn - Ag$ có sức điện động chuẩn bằng $1,562\\ V$. Biết $E^{\\circ}_{Ag^{+}/Ag} = +0,799\\ V$. Tính thế điện cực chuẩn (theo vôn) của cặp $Zn^{2+}/Zn$. (Làm tròn đến 3 chữ số thập phân)',
    correctAnswer: '-0,763',
    acceptableAnswers: ['-0.763', '-0,763', '-0.763V', '-0,763V'],
    explanation: '$E^{\\circ}_{pin} = E^{\\circ}_{Ag^{+}/Ag} - E^{\\circ}_{Zn^{2+}/Zn} \\Rightarrow 1,562 = 0,799 - E^{\\circ}_{Zn^{2+}/Zn} \\Rightarrow E^{\\circ}_{Zn^{2+}/Zn} = -0,763\\ V$.'
  },
  {
    type: 'short_answer',
    id: 1743,
    code: '17.43',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho các cặp: $K^{+}/K (-2,925V), Mg^{2+}/Mg (-2,356V), Fe^{2+}/Fe (-0,440V), Cu^{2+}/Cu (+0,340V), Ag^{+}/Ag (+0,799V)$. Có bao nhiêu kim loại trong số này phản ứng được với dung dịch $CuSO_4$ giải phóng $Cu$?',
    correctAnswer: '1',
    acceptableAnswers: ['1', 'một', '1 kim loại'],
    explanation: '$K$ và $Mg$ tác dụng với nước trước ($K$) hoặc phản ứng phức tạp ($Mg$), chỉ có $Fe$ phản ứng trao đổi trực tiếp đẩy $Cu$ ra khỏi dung dịch $CuSO_4$. Vậy có 1 kim loại ($Fe$).'
  },
  {
    type: 'short_answer',
    id: 1744,
    code: '17.44',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân dung dịch $CuSO_4$ với $I = 1,93\\ A$ trong $5000\\ s$. Khối lượng kim loại $Cu$ thoát ra ở cathode là bao nhiêu gam? (Làm tròn đến 2 chữ số thập phân)',
    correctAnswer: '3,2',
    acceptableAnswers: ['3.2', '3,2', '3.2g', '3,2g'],
    explanation: '$n_e = (1,93 \\times 5000) / 96500 = 0,1\\ mol \\Rightarrow n_{Cu} = 0,05\\ mol \\Rightarrow m_{Cu} = 0,05 \\times 64 = 3,2\\ g$.'
  },
  {
    type: 'short_answer',
    id: 1745,
    code: '17.45',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Điện phân $100\\ mL$ dung dịch $AgNO_3\\ 1\\ M$ bằng điện cực trơ đến khi vừa hết ion $Ag^{+}$ thu được $V$ lít khí $O_2$ (đkc) ở anode. Tính $V$ theo lít. (Làm tròn đến 3 chữ số thập phân)',
    correctAnswer: '0,62',
    acceptableAnswers: ['0.62', '0,62', '0.61975', '0,61975'],
    explanation: '$n_{Ag} = 0,1\\ mol \\Rightarrow n_{O_2} = 0,1 / 4 = 0,025\\ mol \\Rightarrow V = 0,025 \\times 24,79 = 0,61975\\ L \\approx 0,62\\ L$.'
  },
  {
    type: 'short_answer',
    id: 1746,
    code: '17.46',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Một pin điện hoá $Fe - Cu$ tiêu thụ $0,05\\ mol\\ Fe$ ở anode. Khối lượng cực $Cu$ tăng thêm bao nhiêu gam?',
    correctAnswer: '3,2',
    acceptableAnswers: ['3.2', '3,2', '3.2g', '3,2g'],
    explanation: '$Fe + Cu^{2+} \\rightarrow Fe^{2+} + Cu \\Rightarrow n_{Cu\\ bám} = 0,05\\ mol \\Rightarrow m_{Cu} = 0,05 \\times 64 = 3,2\\ g$.'
  },
  {
    type: 'short_answer',
    id: 1747,
    code: '17.47',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Trong pin nhiên liệu $H_2 - O_2$, số mol electron trao đổi khi tiêu thụ hoàn toàn $1\\ mol\\ H_2$ là bao nhiêu?',
    correctAnswer: '2',
    acceptableAnswers: ['2', '2 mol', 'hai'],
    explanation: '$H_2 \\rightarrow 2H^{+} + 2e \\Rightarrow 1\\ mol\\ H_2$ nhường $2\\ mol\\ e$.'
  },
  {
    type: 'short_answer',
    id: 1748,
    code: '17.48',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Tính tổng thể tích khí (lít ở đkc) thoát ra ở hai điện cực khi điện phân hết $0,2\\ mol\\ HCl$ dung dịch đậm đặc với điện cực trơ.',
    correctAnswer: '4,958',
    acceptableAnswers: ['4.958', '4,958', '4.96', '4,96'],
    explanation: '$2HCl \\rightarrow H_2 + Cl_2$. $n_{H_2} = n_{Cl_2} = 0,1\\ mol \\Rightarrow V_{tổng} = (0,1 + 0,1) \\times 24,79 = 4,958\\ L$.'
  },
  {
    type: 'short_answer',
    id: 1749,
    code: '17.49',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Muốn mạ một lớp niken ($Ni$) có khối lượng $5,87\\ g$ lên một thiết bị, cần số mol electron cung cấp từ nguồn điện một chiều là bao nhiêu? (Cho $M_{Ni} = 58,7$)',
    correctAnswer: '0,2',
    acceptableAnswers: ['0.2', '0,2', '0.2 mol', '0,2 mol'],
    explanation: '$n_{Ni} = 5,87 / 58,7 = 0,1\\ mol$. $Ni^{2+} + 2e \\rightarrow Ni \\Rightarrow n_e = 2 \\times 0,1 = 0,2\\ mol$.'
  },
  {
    type: 'short_answer',
    id: 1750,
    code: '17.50',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho pin $Zn - Cu$ chuẩn có $E^{\\circ} = 1,10\\ V$. Khi pin hoạt động phát ra dòng điện $0,1\\ A$ trong 9650 giây. Khối lượng cực $Zn$ bị ăn mòn là bao nhiêu gam? (Cho $M_{Zn} = 65,38$)',
    correctAnswer: '0,327',
    acceptableAnswers: ['0.327', '0,327', '0.33', '0,33'],
    explanation: '$n_e = (0,1 \\times 9650) / 96500 = 0,01\\ mol \\Rightarrow n_{Zn} = 0,005\\ mol \\Rightarrow m_{Zn} = 0,005 \\times 65,38 = 0,3269\\ g \\approx 0,327\\ g$.'
  }
];
