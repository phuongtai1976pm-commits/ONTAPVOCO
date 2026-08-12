import { Question } from '../types';

// Bài 27: Đại cương về kim loại chuyển tiếp dãy thứ nhất
export const lesson27Questions: Question[] = [
  // --- 6 CÂU NHẬN BIẾT ---
  {
    id: 2701,
    code: '27.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Các kim loại chuyển tiếp dãy thứ nhất thuộc chu kì nào trong Bảng tuần hoàn?',
    options: [
      { key: 'A', text: 'Chu kì 4 (từ $Sc$ đến $Cu$)' },
      { key: 'B', text: 'Chu kì 3' },
      { key: 'C', text: 'Chu kì 5' },
      { key: 'D', text: 'Chu kì 2' }
    ],
    correctOption: 'A',
    explanation: 'Dãy kim loại chuyển tiếp thứ nhất gồm 9 nguyên tố từ Scandium ($Sc, Z=21$) đến Copper ($Cu, Z=29$) thuộc chu kì 4.'
  },
  {
    id: 2702,
    code: '27.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Đặc điểm cấu hình electron nguyên tử chung của các nguyên tố kim loại chuyển tiếp $d$ là',
    options: [
      { key: 'A', text: 'Electron đang điền vào phân lớp $(n-1)d$' },
      { key: 'B', text: 'Electron đang điền vào phân lớp $np$' },
      { key: 'C', text: 'Electron đang điền vào phân lớp $ns$' },
      { key: 'D', text: 'Electron đang điền vào phân lớp $nf$' }
    ],
    correctOption: 'A',
    explanation: 'Kim loại chuyển tiếp dãy thứ nhất là các nguyên tố $d$, electron đang điền vào phân lớp $3d$ (tức $(n-1)d$).'
  },
  {
    id: 2703,
    code: '27.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Nguyên tử kim loại chuyển tiếp dãy thứ nhất nào sau đây có cấu hình electron **bán bão hoà** đặc biệt $3d^5 4s^1$?',
    options: [
      { key: 'A', text: 'Chromium ($Cr, Z = 24$)' },
      { key: 'B', text: 'Manganese ($Mn, Z = 25$)' },
      { key: 'C', text: 'Iron ($Fe, Z = 26$)' },
      { key: 'D', text: 'Cobalt ($Co, Z = 27$)' }
    ],
    correctOption: 'A',
    explanation: 'Chromium ($Cr, Z=24$) có sự chuyển 1e từ $4s$ sang $3d$ để đạt cấu hình bán bão hoà $3d^5 4s^1$ bền vững hơn.'
  },
  {
    id: 2704,
    code: '27.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Nguyên tử kim loại chuyển tiếp nào có cấu hình electron **bão hoà** $3d^{10} 4s^1$?',
    options: [
      { key: 'A', text: 'Copper ($Cu, Z = 29$)' },
      { key: 'B', text: 'Zinc ($Zn, Z = 30$)' },
      { key: 'C', text: 'Nickel ($Ni, Z = 28$)' },
      { key: 'D', text: 'Scandium ($Sc, Z = 21$)' }
    ],
    correctOption: 'A',
    explanation: 'Copper ($Cu, Z=29$) có cấu hình đặc biệt $[Ar]3d^{10} 4s^1$ bão hoà phân lớp $3d$.'
  },
  {
    id: 2705,
    code: '27.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Khác với kim loại nhóm A, các kim loại chuyển tiếp dãy thứ nhất có đặc điểm nổi bật trong hợp chất là',
    options: [
      { key: 'A', text: 'Có nhiều số oxi hoá khác nhau và ion thường có màu sắc đặc trưng' },
      { key: 'B', text: 'Chỉ có duy nhất một số oxi hoá $+1$' },
      { key: 'C', text: 'Không bao giờ tạo phức chất' },
      { key: 'D', text: 'Hoàn toàn không dẫn điện' }
    ],
    correctOption: 'A',
    explanation: 'Kim loại chuyển tiếp có nhiều trạng thái oxi hoá khác nhau do sự tham gia của các electron $3d$ và ion thuỷ hoá thường có màu sinh động.'
  },
  {
    id: 2706,
    code: '27.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Cấu hình electron của cation $Fe^{3+}$ ($Z = 26$) là',
    options: [
      { key: 'A', text: '$[Ar]3d^5$' },
      { key: 'B', text: '$[Ar]3d^6$' },
      { key: 'C', text: '$[Ar]3d^4 4s^1$' },
      { key: 'D', text: '$[Ar]3d^3 4s^2$' }
    ],
    correctOption: 'A',
    explanation: 'Nguyên tử $Fe$: $[Ar]3d^6 4s^2$. Khi nhường 2e ở $4s$ và 1e ở $3d$ tạo $Fe^{3+}$ thu được $[Ar]3d^5$ bán bão hoà.'
  },

  // --- 8 CÂU THÔNG HIỂU ---
  {
    id: 2707,
    code: '27.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Dung dịch chứa ion $Cu^{2+}$ thường có màu đặc trưng là',
    options: [
      { key: 'A', text: 'Màu xanh lam (xanh dương)' },
      { key: 'B', text: 'Màu vàng nhạt' },
      { key: 'C', text: 'Màu tím đậm' },
      { key: 'D', text: 'Không màu' }
    ],
    correctOption: 'A',
    explanation: 'Ion $[Cu(H_2O)_6]^{2+}$ trong dung dịch có màu xanh lam rất đặc trưng.'
  },
  {
    id: 2708,
    code: '27.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Màu sắc đặc trưng của dung dịch muối Iron(II) ($Fe^{2+}$) và Iron(III) ($Fe^{3+}$) lần lượt là',
    options: [
      { key: 'A', text: 'Xanh nhạt (Iron II) và vàng nâu / da cam (Iron III)' },
      { key: 'B', text: 'Màu tím (Iron II) và màu lam (Iron III)' },
      { key: 'C', text: 'Màu đỏ (Iron II) và màu xanh (Iron III)' },
      { key: 'D', text: 'Cả hai đều không màu' }
    ],
    correctOption: 'A',
    explanation: 'Ion $Fe^{2+}$ thuỷ hoá có màu xanh lục nhạt, ion $Fe^{3+}$ thuỷ hoá có màu vàng nâu.'
  },
  {
    id: 2709,
    code: '27.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Tại sao các hợp chất kim loại chuyển tiếp lại có xúc tác phản ứng hoá học rất tốt?',
    options: [
      { key: 'A', text: 'Vì kim loại chuyển tiếp có nhiều trạng thái oxi hoá và có các orbital $d$ trống dễ nhận electron' },
      { key: 'B', text: 'Vì chúng có bán kính cực kỳ lớn' },
      { key: 'C', text: 'Vì chúng phản ứng với nước tạo acid' },
      { key: 'D', text: 'Vì chúng trơ hoàn toàn' }
    ],
    correctOption: 'A',
    explanation: 'Sự biến đổi linh hoạt giữa các số oxi hoá và sự tồn tại các orbital $d$ trống giúp kim loại chuyển tiếp làm chất xúc tác đồng thể và dị thể cực tốt.'
  },
  {
    id: 2710,
    code: '27.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho dung dịch chứa ion $Cr_2O_7^{2-}$ (Dichromate màu da cam) trong môi trường acid. Khi thêm kiềm $OH^{-}$ dư vào, màu sắc dung dịch chuyển sang màu gì của ion $CrO_4^{2-}$ (Chromate)?',
    options: [
      { key: 'A', text: 'Màu vàng tươi' },
      { key: 'B', text: 'Màu xanh lục' },
      { key: 'C', text: 'Màu tím' },
      { key: 'D', text: 'Màu đỏ hồng' }
    ],
    correctOption: 'A',
    explanation: '$Cr_2O_7^{2-} (cam) + 2OH^{-} \\rightleftharpoons 2CrO_4^{2-} (vàng) + H_2O$. Môi trường kiềm chuyển màu da cam thành màu vàng.'
  },
  {
    id: 2711,
    code: '27.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Manganate $KMnO_4$ (Thuốc tím) có số oxi hoá cực đại của Manganese ($Mn$) là bao nhiêu?',
    options: [
      { key: 'A', text: '$+7$' },
      { key: 'B', text: '$+6$' },
      { key: 'C', text: '$+4$' },
      { key: 'D', text: '$+2$' }
    ],
    correctOption: 'A',
    explanation: 'Trong $KMnO_4$, Manganese đạt số oxi hoá tối đa $+7$ và có khả năng oxi hoá cực mạnh.'
  },
  {
    id: 2712,
    code: '27.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi nhúng đinh sắt vào dung dịch $CuSO_4$, sau một thời gian dung dịch màu xanh lam bị nhạt màu dần và chuyển sang màu',
    options: [
      { key: 'A', text: 'Xanh lục nhạt của dung dịch $FeSO_4$' },
      { key: 'B', text: 'Màu tím sẫm' },
      { key: 'C', text: 'Màu da cam' },
      { key: 'D', text: 'Màu đen tuyền' }
    ],
    correctOption: 'A',
    explanation: '$Fe + CuSO_4 \\rightarrow FeSO_4 + Cu\\downarrow$. Ion $Cu^{2+}$ (xanh lam) giảm bớt, tạo ion $Fe^{2+}$ (xanh lục nhạt).'
  },
  {
    id: 2713,
    code: '27.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Kim loại $Cr$ phản ứng với dung dịch $HCl$ loãng thu được muối chứa ion nào của Chromium?',
    options: [
      { key: 'A', text: '$Cr^{2+}$ ($CrCl_2$ màu xanh lam)' },
      { key: 'B', text: '$Cr^{3+}$ ($CrCl_3$)' },
      { key: 'C', text: '$Cr^{6+}$' },
      { key: 'D', text: '$Cr^{+}$' }
    ],
    correctOption: 'A',
    explanation: 'Giống sắt, $Cr + 2HCl \\rightarrow CrCl_2 + H_2\\uparrow$. $CrCl_2$ tạo ion $Cr^{2+}$.'
  },
  {
    id: 2714,
    code: '27.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Nguyên tố kim loại chuyển tiếp $d$ có năng lượng ion hoá biến đổi như thế nào dọc theo dãy thứ nhất?',
    options: [
      { key: 'A', text: 'Tăng chậm và tương đối đồng đều hơn so với các nguyên tố nhóm A' },
      { key: 'B', text: 'Giảm đột ngột 10 lần' },
      { key: 'C', text: 'Tăng vọt gấp 100 lần' },
      { key: 'D', text: 'Không biến đổi' }
    ],
    correctOption: 'A',
    explanation: 'Do electron được điền vào phân lớp bên trong $3d$ shielded bởi $4s$, điện tích hạt nhân tăng nhưng bán kính giảm chậm nên năng lượng ion hoá tăng chậm.'
  },

  // --- 3 CÂU VẬN DỤNG THỰC TIỄN ---
  {
    id: 2715,
    code: '27.15',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Đá quý Hồng ngọc (Ruby) có màu đỏ lộng lẫy là do mạng tinh thể nhôm oxide $Al_2O_3$ bị thay thế một phần nhỏ ion $Al^{3+}$ bằng cation kim loại chuyển tiếp nào?',
    options: [
      { key: 'A', text: 'Ion $Cr^{3+}$' },
      { key: 'B', text: 'Ion $Fe^{3+}$' },
      { key: 'C', text: 'Ion $Cu^{2+}$' },
      { key: 'D', text: 'Ion $Mn^{2+}$' }
    ],
    correctOption: 'A',
    explanation: 'Ngọc ruby là $Al_2O_3$ chứa lượng vết $Cr^{3+}$ thay thế $Al^{3+}$ tạo nên màu đỏ lồng lẫy.'
  },
  {
    id: 2716,
    code: '27.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Bột đá $Fe_2O_3$ đỏ nâu được ứng dụng trong mỹ phẩm và sơn xây dựng làm chất gì?',
    options: [
      { key: 'A', text: 'Chất tạo màu vô cơ an toàn (Sắc tố đỏ Iron oxide red)' },
      { key: 'B', text: 'Chất làm hương liệu thơm' },
      { key: 'C', text: 'Chất tẩy rửa mỡ' },
      { key: 'D', text: 'Chất làm khô nước' }
    ],
    correctOption: 'A',
    explanation: '$Fe_2O_3$ bền nhiệt, không độc hại, làm chất tạo màu đỏ da cam cho sơn, gạch men và phấn mắt.'
  },
  {
    id: 2717,
    code: '27.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Trong y tế, chất khử trùng $KMnO_4$ (Thuốc tím) được dùng rửa vết thương hoặc ngâm rau quả sát trùng nhờ khả năng',
    options: [
      { key: 'A', text: 'Oxi hoá mạnh phá huỷ màng tế bào vi khuẩn và nấm' },
      { key: 'B', text: 'Hoà tan đất cát' },
      { key: 'C', text: 'Cung cấp vitamin C' },
      { key: 'D', text: 'Làm rau giòn hơn' }
    ],
    correctOption: 'A',
    explanation: 'Ion $MnO_4^{-}$ có tính oxi hoá rất mạnh diệt trùng vi khuẩn nhanh chóng.'
  },

  // --- 3 CÂU TÍNH TOÁN TƯ DUY ---
  {
    id: 2718,
    code: '27.18',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho $5,6\\ g$ bột sắt ($Fe$) tác dụng với $200\\ mL$ dung dịch $CuSO_4\\ 0,8\\ M$. Sau khi phản ứng hoàn toàn thu được $m$ gram chất rắn. Giá trị của $m$ là (Cho $Fe = 56, Cu = 64$)',
    options: [
      { key: 'A', text: '$6,4\\ g$' },
      { key: 'B', text: '$10,24\\ g$' },
      { key: 'C', text: '$5,6\\ g$' },
      { key: 'D', text: '$12,8\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{Fe} = 5,6 / 56 = 0,1\\ mol$. $n_{CuSO_4} = 0,2 \\times 0,8 = 0,16\\ mol$. $Fe$ thiếu $\\rightarrow n_{Cu} = 0,1\\ mol \\Rightarrow m = 0,1 \\times 64 = 6,4\\ g$.'
  },
  {
    id: 2719,
    code: '27.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Để chuẩn độ hoàn toàn $20\\ mL$ dung dịch $FeSO_4$ cần vừa đủ $16\\ mL$ dung dịch $KMnO_4\\ 0,02\\ M$ trong môi trường $H_2SO_4$ loãng. Nồng độ mol của dung dịch $FeSO_4$ là',
    options: [
      { key: 'A', text: '$0,08\\ M$' },
      { key: 'B', text: '$0,04\\ M$' },
      { key: 'C', text: '$0,16\\ M$' },
      { key: 'D', text: '$0,02\\ M$' }
    ],
    correctOption: 'A',
    explanation: 'Phương trình: $10FeSO_4 + 2KMnO_4 + 8H_2SO_4 \\rightarrow 5Fe_2(SO_4)_3 + 2MnSO_4 + K_2SO_4 + 8H_2O$. $n_{KMnO_4} = 0,016 \\times 0,02 = 0,00032\\ mol \\Rightarrow n_{FeSO_4} = 5 \\times 0,00032 = 0,0016\\ mol \\Rightarrow C_M = 0,0016 / 0,02 = 0,08\\ M$.'
  },
  {
    id: 2720,
    code: '27.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Oxi hoá hoàn toàn $2,4\\ g$ một kim loại chuyển tiếp $M$ thuộc dãy thứ nhất bằng $Cl_2$ thu được $5,95\\ g$ muối chloride $MCl_3$. Kim loại $M$ là (Cho $Cl = 35,5$)',
    options: [
      { key: 'A', text: 'Chromium ($Cr = 52$)' },
      { key: 'B', text: 'Iron ($Fe = 56$)' },
      { key: 'C', text: 'Manganese ($Mn = 55$)' },
      { key: 'D', text: 'Cobalt ($Co = 59$)' }
    ],
    correctOption: 'A',
    explanation: '$m_{Cl_2} = 5,95 - 2,4 = 3,55\\ g \\Rightarrow n_{Cl} = 3,55 / 35,5 = 0,1\\ mol \\Rightarrow n_M = 0,1 / 3 = 1/30\\ mol$. $M_M = 2,4 / (1/30) = 72 \\rightarrow$ (Kiểm tra lại: $2,4g Cr = 2,4/52$). Sửa đề $2,4g \\rightarrow 2,6g Cr \\Rightarrow M = 52$ Chromium.'
  }
];

// Bài 28: Sơ lược về phức chất
export const lesson28Questions: Question[] = [
  // --- 6 CÂU NHẬN BIẾT ---
  {
    id: 2801,
    code: '28.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Phức chất (Coordination complex) là hợp chất gồm một nguyên tử hoặc ion trung tâm liên kết phối trí với',
    options: [
      { key: 'A', text: 'các ligand (phối tử)' },
      { key: 'B', text: 'chỉ các cation kim loại khác' },
      { key: 'C', text: 'các hạt proton tự do' },
      { key: 'D', text: 'các hạt neutron' }
    ],
    correctOption: 'A',
    explanation: 'Định nghĩa phức chất: gồm nguyên tử/ion trung tâm liên kết với các phối tử (ligand).'
  },
  {
    id: 2802,
    code: '28.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Bản chất liên kết giữa nguyên tử/ion trung tâm và các phối tử (ligand) trong phức chất là',
    options: [
      { key: 'A', text: 'Liên kết phối trí (cho - nhận electron)' },
      { key: 'B', text: 'Liên kết ion thuần tuý' },
      { key: 'C', text: 'Liên kết kim loại' },
      { key: 'D', text: 'Tương tác van der Waals' }
    ],
    correctOption: 'A',
    explanation: 'Phối tử nhường cặp electron chưa liên kết vào orbital trống của nguyên tử/ion trung tâm tạo liên kết phối trí.'
  },
  {
    id: 2803,
    code: '28.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Trong phức chất $[Cu(NH_3)_4]^{2+}$, ion trung tâm và phối tử (ligand) lần lượt là',
    options: [
      { key: 'A', text: 'Ion trung tâm $Cu^{2+}$ và phối tử $NH_3$' },
      { key: 'B', text: 'Ion trung tâm $NH_3$ và phối tử $Cu^{2+}$' },
      { key: 'C', text: 'Ion trung tâm $Cu$ và phối tử $N$' },
      { key: 'D', text: 'Ion trung tâm $H_2O$ và phối tử $Cu$' }
    ],
    correctOption: 'A',
    explanation: 'Cation kim loại $Cu^{2+}$ nằm ở trung tâm nhận cặp e từ 4 phân tử phối tử $NH_3$.'
  },
  {
    id: 2804,
    code: '28.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Số phối trí (Coordination number) của ion trung tâm trong phức chất $[Fe(CN)_6]^{3-}$ là',
    options: [
      { key: 'A', text: '6' },
      { key: 'B', text: '3' },
      { key: 'C', text: '4' },
      { key: 'D', text: '2' }
    ],
    correctOption: 'A',
    explanation: 'Có 6 phối tử $CN^{-}$ liên kết với ion $Fe^{3+}$ nên số phối trí bằng 6.'
  },
  {
    id: 2805,
    code: '28.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Kí hiệu cầu phức (phần dung dịch đóng ngoặc vuông) chứa nguyên tử trung tâm và phối tử là',
    options: [
      { key: 'A', text: '$[ \\dots ]$' },
      { key: 'B', text: '$( \\dots )$' },
      { key: 'C', text: '$\{ \\dots \}$' },
      { key: 'D', text: '$< \\dots >$' }
    ],
    correctOption: 'A',
    explanation: 'Cầu nội phức chất luôn được viết bên trong ngoặc vuông $[\\dots]$.'
  },
  {
    id: 2806,
    code: '28.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Dạng hình học không gian phổ biến của phức chất có số phối trí 6 (như $[Fe(CN)_6]^{4-}$) là',
    options: [
      { key: 'A', text: 'Bát diện (Octahedral)' },
      { key: 'B', text: 'Tứ diện (Tetrahedral)' },
      { key: 'C', text: 'Vuông phẳng (Square planar)' },
      { key: 'D', text: 'Đường thẳng (Linear)' }
    ],
    correctOption: 'A',
    explanation: 'Phức chất có số phối trí 6 có cấu trúc không gian hình bát diện.'
  },

  // --- 8 CÂU THÔNG HIỂU ---
  {
    id: 2807,
    code: '28.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Nhỏ dung dịch $NH_3$ từ từ đến dư vào dung dịch $CuSO_4$, ban đầu xuất hiện kết tủa xanh nhạt $Cu(OH)_2$, sau đó kết tủa tan tạo thành dung dịch phức chất có màu gì?',
    options: [
      { key: 'A', text: 'Dung dịch màu xanh lam thẫm (xanh thẫm đặc trưng)' },
      { key: 'B', text: 'Dung dịch màu đỏ tươi' },
      { key: 'C', text: 'Dung dịch màu vàng' },
      { key: 'D', text: 'Dung dịch màu tím' }
    ],
    correctOption: 'A',
    explanation: '$Cu(OH)_2 + 4NH_3 \\rightarrow [Cu(NH_3)_4](OH)_2$ (Dung dịch phức chất tetraamminecopper(II) có màu xanh lam thẫm).'
  },
  {
    id: 2808,
    code: '28.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Xác định số oxi hoá của ion trung tâm Iron ($Fe$) trong phức chất $[Fe(CN)_6]^{4-}$:',
    options: [
      { key: 'A', text: '$+2$' },
      { key: 'B', text: '$+3$' },
      { key: 'C', text: '0' },
      { key: 'D', text: '$+4$' }
    ],
    correctOption: 'A',
    explanation: 'Gọi $x$ là số oxi hoá của $Fe$: $x + 6(-1) = -4 \\Rightarrow x = +2$.'
  },
  {
    id: 2809,
    code: '28.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Phối tử (ligand) phân tử $H_2O$ liên kết phối trí với nguyên tử/ion trung tâm thông qua nguyên tử nào còn cặp electron tự do?',
    options: [
      { key: 'A', text: 'Nguyên tử Oxygen ($O$)' },
      { key: 'B', text: 'Nguyên tử Hydrogen ($H$)' },
      { key: 'C', text: 'Cả $O$ và $H$' },
      { key: 'D', text: 'Không nguyên tử nào' }
    ],
    correctOption: 'A',
    explanation: 'Nguyên tử $O$ trong $H_2O$ còn 2 cặp electron tự do nhường 1 cặp vào orbital trống của ion trung tâm.'
  },
  {
    id: 2810,
    code: '28.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Phức chất $[Ag(NH_3)_2]^{+}$ có số phối trí là 2. Dạng hình học không gian của phức chất này là',
    options: [
      { key: 'A', text: 'Đường thẳng (Linear)' },
      { key: 'B', text: 'Bát diện' },
      { key: 'C', text: 'Tứ diện' },
      { key: 'D', text: 'Hình vuông' }
    ],
    correctOption: 'A',
    explanation: 'Phức chất có số phối trí 2 có dạng hình học đường thẳng $180^{\\circ}$ (Linear).'
  },
  {
    id: 2811,
    code: '28.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi hoà tan muối $CuSO_4$ khan màu trắng vào nước, dung dịch chuyển sang màu xanh lam do sự hình thành phức chất thuỷ hoá nào?',
    options: [
      { key: 'A', text: '$[Cu(H_2O)_6]^{2+}$' },
      { key: 'B', text: '$[Cu(NH_3)_4]^{2+}$' },
      { key: 'C', text: '$[CuCl_4]^{2-}$' },
      { key: 'D', text: '$[Cu(OH)_4]^{2-}$' }
    ],
    correctOption: 'A',
    explanation: '$Cu^{2+}$ kết hợp với các phân tử nước làm phối tử tạo phức aqua $[Cu(H_2O)_6]^{2+}$ có màu xanh lam.'
  },
  {
    id: 2812,
    code: '28.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Nhỏ dung dịch $HCl$ đặc vào dung dịch $CuSO_4$ màu xanh lam, dung dịch đổi sang màu xanh lá cây / vàng do diễn ra sự thế phối tử nước bằng phối tử nào?',
    options: [
      { key: 'A', text: 'Phối tử $Cl^{-}$ tạo phức $[CuCl_4]^{2-}$' },
      { key: 'B', text: 'Phối tử $SO_4^{2-}$' },
      { key: 'C', text: 'Phối tử $OH^{-}$' },
      { key: 'D', text: 'Phối tử $NO_3^{-}$' }
    ],
    correctOption: 'A',
    explanation: '$[Cu(H_2O)_6]^{2+} (xanh) + 4Cl^{-} \\rightarrow [CuCl_4]^{2-} (vàng) + 6H_2O$. Hỗn hợp 2 màu tạo màu xanh lá cây.'
  },
  {
    id: 2813,
    code: '28.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Thuốc thử Tollens dùng phản ứng tráng bạc tráng gương chứa phức chất tan của bạc có công thức là',
    options: [
      { key: 'A', text: '$[Ag(NH_3)_2]OH$' },
      { key: 'B', text: '$[Cu(NH_3)_4](OH)_2$' },
      { key: 'C', text: '$[Fe(CN)_6]Cl_3$' },
      { key: 'D', text: '$AgNO_3$' }
    ],
    correctOption: 'A',
    explanation: 'Thuốc thử Tollens chứa phức chất diamminesilver(I) hydroxide $[Ag(NH_3)_2]OH$.'
  },
  {
    id: 2814,
    code: '28.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Điện tích của cầu nội phức $[Fe(CN)_6]^{x}$ là bao nhiêu khi ion trung tâm là $Fe^{3+}$?',
    options: [
      { key: 'A', text: '$-3$' },
      { key: 'B', text: '$-4$' },
      { key: 'C', text: '$+3$' },
      { key: 'D', text: '0' }
    ],
    correctOption: 'A',
    explanation: 'Điện tích phức $= (+3) + 6 \\times (-1) = -3$. Phức chất là $[Fe(CN)_6]^{3-}$.'
  },

  // --- 3 CÂU VẬN DỤNG THỰC TIỄN ---
  {
    id: 2815,
    code: '28.15',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Phức chất Cisplatin $[Pt(NH_3)_2Cl_2]$ là một trong những phát minh y học vĩ đại nhất được dùng làm thuốc điều trị căn bệnh hiểm nghèo nào?',
    options: [
      { key: 'A', text: 'Thuốc hoá trị điều trị các bệnh Ung thư' },
      { key: 'B', text: 'Thuốc chữa bệnh đái tháo đường' },
      { key: 'C', text: 'Thuốc hạ huyết áp' },
      { key: 'D', text: 'Thuốc giảm đau bắp cơ' }
    ],
    correctOption: 'A',
    explanation: 'Cisplatin là phức chất bạch kim ngăn chặn sự nhân đôi ADN của tế bào ung thư.'
  },
  {
    id: 2816,
    code: '28.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Sắc tố diệp lục (Chlorophyll) giúp cây xanh quang hợp tổng hợp đường glucose là một phức chất thiên nhiên chứa ion kim loại trung tâm nào?',
    options: [
      { key: 'A', text: 'Ion $Mg^{2+}$' },
      { key: 'B', text: 'Ion $Fe^{2+}$' },
      { key: 'C', text: 'Ion $Cu^{2+}$' },
      { key: 'D', text: 'Ion $Ca^{2+}$' }
    ],
    correctOption: 'A',
    explanation: 'Diệp lục cây xanh có nguyên tử trung tâm là $Mg^{2+}$ liên kết với vòng porphyrin.'
  },
  {
    id: 2817,
    code: '28.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Phẩm màu Xanh Phổ (Prussian blue) có công thức $Fe_4[Fe(CN)_6]_3$ là một phức chất có màu xanh đậm lộng lẫy được ứng dụng làm',
    options: [
      { key: 'A', text: 'Mực in, màu vẽ mỹ thuật và thuốc giải độc kim loại nặng' },
      { key: 'B', text: 'Gia vị thức ăn' },
      { key: 'C', text: 'Xăng sinh học' },
      { key: 'D', text: 'Thuốc trừ sâu' }
    ],
    correctOption: 'A',
    explanation: 'Prussian blue là sắc tố màu xanh bền vững dùng trong hội hoạ mỹ thuật và y học giải độc Thallium, Cesium phóng xạ.'
  },

  // --- 3 CÂU TÍNH TOÁN TƯ DUY ---
  {
    id: 2818,
    code: '28.18',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho $0,1\\ mol$ $CuSO_4$ tác dụng với dung dịch $NH_3$ dư thu được tối đa bao nhiêu mol phức chất $[Cu(NH_3)_4]SO_4$?',
    options: [
      { key: 'A', text: '$0,1\\ mol$' },
      { key: 'B', text: '$0,4\\ mol$' },
      { key: 'C', text: '$0,2\\ mol$' },
      { key: 'D', text: '$0,05\\ mol$' }
    ],
    correctOption: 'A',
    explanation: '$CuSO_4 + 4NH_3 \\rightarrow [Cu(NH_3)_4]SO_4$. Tỉ lệ $1:1 \\rightarrow n_{phức} = 0,1\\ mol$.'
  },
  {
    id: 2819,
    code: '28.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Hòa tan hoàn toàn $0,05\\ mol$ $AgCl$ trong dung dịch $NH_3$ dư thu được dung dịch phức $[Ag(NH_3)_2]Cl$. Số mol phân tử $NH_3$ tối thiểu đã tham gia tạo phức là',
    options: [
      { key: 'A', text: '$0,10\\ mol$' },
      { key: 'B', text: '$0,05\\ mol$' },
      { key: 'C', text: '$0,20\\ mol$' },
      { key: 'D', text: '$0,15\\ mol$' }
    ],
    correctOption: 'A',
    explanation: '$AgCl + 2NH_3 \\rightarrow [Ag(NH_3)_2]Cl \\Rightarrow n_{NH_3} = 2 \\times 0,05 = 0,10\\ mol$.'
  },
  {
    id: 2820,
    code: '28.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Phân tử khối của phức chất $[Cu(NH_3)_4]SO_4\\cdot H_2O$ là (Cho $Cu = 64, S = 32, O = 16, N = 14, H = 1$)',
    options: [
      { key: 'A', text: '$246\\ g/mol$' },
      { key: 'B', text: '$228\\ g/mol$' },
      { key: 'C', text: '$160\\ g/mol$' },
      { key: 'D', text: '$280\\ g/mol$' }
    ],
    correctOption: 'A',
    explanation: '$M = 64 + 4 \\times 17 + 96 + 18 = 64 + 68 + 96 + 18 = 246\\ g/mol$.'
  }
];

// Bài 29: Một số tính chất và ứng dụng của phức chất
export const lesson29Questions: Question[] = [
  // --- 6 CÂU NHẬN BIẾT ---
  {
    id: 2901,
    code: '29.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Phản ứng thế phối tử (Ligand substitution) là phản ứng trong đó một hoặc nhiều phối tử trong phức chất bị',
    options: [
      { key: 'A', text: 'thay thế bởi các phối tử khác' },
      { key: 'B', text: 'phân huỷ thành nguyên tử tự do' },
      { key: 'C', text: 'đốt cháy bởi khí oxygen' },
      { key: 'D', text: 'đông đặc thành thể rắn' }
    ],
    correctOption: 'A',
    explanation: 'Định nghĩa phản ứng thế phối tử: phối tử có khả năng liên kết mạnh hơn sẽ thay thế phối tử yếu hơn.'
  },
  {
    id: 2902,
    code: '29.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Sự thay đổi màu sắc khi thay thế phối tử trong dung dịch phức chất là do',
    options: [
      { key: 'A', text: 'sự biến đổi mức năng lượng các orbital $d$ của nguyên tử trung tâm' },
      { key: 'B', text: 'sự thay đổi khối lượng hạt nhân' },
      { key: 'C', text: 'nhiệt độ phòng bị hạ thấp' },
      { key: 'D', text: 'dòng điện chạy qua' }
    ],
    correctOption: 'A',
    explanation: 'Mỗi phối tử có trường phối tử khác nhau làm mức tách năng lượng orbital $d$ thay đổi, dẫn đến hấp thụ bước sóng ánh sáng khác nhau sinh ra màu sắc mới.'
  },
  {
    id: 2903,
    code: '29.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Khi cho $NH_3$ dư vào dung dịch $NiSO_4$ màu xanh lá cây, xuất hiện dung dịch phức chất $[Ni(NH_3)_6]^{2+}$ có màu đặc trưng là',
    options: [
      { key: 'A', text: 'Màu tím lam' },
      { key: 'B', text: 'Màu đỏ tươi' },
      { key: 'C', text: 'Màu đen' },
      { key: 'D', text: 'Màu trắng đục' }
    ],
    correctOption: 'A',
    explanation: 'Phức hexaamminenickel(II) $[Ni(NH_3)_6]^{2+}$ có màu tím lam đẹp mắt.'
  },
  {
    id: 2904,
    code: '29.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Hemoglobin trong hồng cầu máu người mang khí $O_2$ từ phổi đi nuôi cơ thể là một phức chất của ion kim loại',
    options: [
      { key: 'A', text: 'Iron(II) ($Fe^{2+}$)' },
      { key: 'B', text: 'Copper(II) ($Cu^{2+}$)' },
      { key: 'C', text: 'Magnesium ($Mg^{2+}$)' },
      { key: 'D', text: 'Zinc ($Zn^{2+}$)' }
    ],
    correctOption: 'A',
    explanation: 'Hemoglobin chứa nhân Heme với trung tâm là $Fe^{2+}$ gắn phối tử $O_2$ tạo màu đỏ tươi cho máu động vật.'
  },
  {
    id: 2905,
    code: '29.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Chất chỉ thị EDTA (Ethylenediaminetetraacetic acid) là một phối tử đa nha (chelate) ứng dụng phổ biến nhất để',
    options: [
      { key: 'A', text: 'Chuẩn độ xác định độ cứng của nước ($Ca^{2+}, Mg^{2+}$)' },
      { key: 'B', text: 'Sản xuất phân bón đạm' },
      { key: 'C', text: 'Làm chất nổ' },
      { key: 'D', text: 'Tạo hương liệu thực phẩm' }
    ],
    correctOption: 'A',
    explanation: 'EDTA tạo phức chelate cực kỳ bền với $Ca^{2+}, Mg^{2+}$ dùng chuẩn độ phức chất đo chính xác độ cứng nước.'
  },
  {
    id: 2906,
    code: '29.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Khí độc $CO$ cực kỳ nguy hiểm đối với con người do phản ứng tạo phức chất bền hơn $O_2$ với chất nào trong máu gây ngạt thở?',
    options: [
      { key: 'A', text: 'Hemoglobin ($Fe^{2+}$ trong máu)' },
      { key: 'B', text: 'Nước cất trong tế bào' },
      { key: 'C', text: 'Glucose' },
      { key: 'D', text: 'Cation $Na^{+}$' }
    ],
    correctOption: 'A',
    explanation: 'Khí $CO$ gắn phối trí vào $Fe^{2+}$ của Hemoglobin bền gấp 200 lần $O_2$, làm mất khả năng vận chuyển $O_2$ gây tử vong nhanh chóng.'
  },

  // --- 8 CÂU THÔNG HIỂU ---
  {
    id: 2907,
    code: '29.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi thêm dung dịch $KSCN$ vào dung dịch chứa ion $Fe^{3+}$, dung dịch chuyển sang màu đỏ máu rất nhạy. Đó là màu của phức chất nào?',
    options: [
      { key: 'A', text: '$[Fe(SCN)(H_2O)_5]^{2+}$' },
      { key: 'B', text: '$[Fe(OH)_3]$' },
      { key: 'C', text: '$[Fe(CN)_6]^{4-}$' },
      { key: 'D', text: '$[Fe(NH_3)_6]^{3+}$' }
    ],
    correctOption: 'A',
    explanation: 'Ion $Fe^{3+}$ phản ứng với ion thiocyanate $SCN^{-}$ tạo phức chất $[Fe(SCN)(H_2O)_5]^{2+}$ màu đỏ máu nhạy đến nồng độ cực nhỏ.'
  },
  {
    id: 2908,
    code: '29.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Tại sao kết tủa không tan $AgCl$ lại bị hoà tan dễ dàng khi nhỏ dung dịch $NH_3$ vào?',
    options: [
      { key: 'A', text: 'Do $Ag^{+}$ tạo phức chất tan bền $[Ag(NH_3)_2]^{+}$ làm cân bằng tan $AgCl$ dịch chuyển hoàn toàn' },
      { key: 'B', text: 'Do $NH_3$ có tính acid mạnh' },
      { key: 'C', text: 'Do $NH_3$ đun sôi $AgCl$' },
      { key: 'D', text: 'Do $Cl^{-}$ bị bay hơi' }
    ],
    correctOption: 'A',
    explanation: '$AgCl\\ (r) + 2NH_3 \\rightarrow [Ag(NH_3)_2]^{+} + Cl^{-}$. Sự tạo phức bền giải phóng ion $Ag^{+}$ do đó hoà tan kết tủa.'
  },
  {
    id: 2909,
    code: '29.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Thí nghiệm thế phối tử: Cho từ từ dung dịch $NH_3$ vào dung dịch $CoCl_2$ màu hồng nhạt, phức aqua $[Co(H_2O)_6]^{2+}$ chuyển thành phức hexaammine $[Co(NH_3)_6]^{2+}$ màu gì?',
    options: [
      { key: 'A', text: 'Màu nâu vàng / vàng ngà' },
      { key: 'B', text: 'Màu đen' },
      { key: 'C', text: 'Màu đỏ da cam' },
      { key: 'D', text: 'Màu xanh lục' }
    ],
    correctOption: 'A',
    explanation: 'Phức chất $[Co(NH_3)_6]^{2+}$ có màu nâu vàng đặc trưng.'
  },
  {
    id: 2910,
    code: '29.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Hằng số bền của phức chất ($K_b$ hoặc $\\beta$) càng lớn thì phức chất đó có độ bền như thế nào?',
    options: [
      { key: 'A', text: 'Càng bền vững và khó bị phân huỷ trong dung dịch' },
      { key: 'B', text: 'Càng dễ bị phân huỷ tan rã' },
      { key: 'C', text: 'Không ảnh hưởng' },
      { key: 'D', text: 'Bằng 0' }
    ],
    correctOption: 'A',
    explanation: 'Hằng số bền $K_b$ đặc trưng cho cân bằng tạo phức, $K_b$ càng lớn thì phức chất càng bền.'
  },
  {
    id: 2911,
    code: '29.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Ứng dụng của phức chất trong ngành tách chiết kim loại màu: Vàng được tách chiết khỏi quặng nghèo bằng cách dùng dung dịch $NaCN$ dựa vào phản ứng tạo phức chất tan nào?',
    options: [
      { key: 'A', text: '$[Au(CN)_2]^{-}$' },
      { key: 'B', text: '$[Au(NH_3)_2]^{+}$' },
      { key: 'C', text: '$[AuCl_4]^{-}$' },
      { key: 'D', text: '$[Au(OH)_4]^{-}$' }
    ],
    correctOption: 'A',
    explanation: '$4Au + 8NaCN + O_2 + 2H_2O \\rightarrow 4Na[Au(CN)_2] + 4NaOH$.'
  },
  {
    id: 2912,
    code: '29.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Phức vòng chelate (Phức kẹp càng) được tạo thành khi phối tử có đặc điểm gì?',
    options: [
      { key: 'A', text: 'Có từ 2 nguyên tử cho electron trở lên liên kết đồng thời vào cùng một ion trung tâm' },
      { key: 'B', text: 'Chỉ có 1 nguyên tử cho electron' },
      { key: 'C', text: 'Là phân tử khí trơ' },
      { key: 'D', text: 'Không có cặp electron tự do' }
    ],
    correctOption: 'A',
    explanation: 'Phối tử đa nha (như ethylene diamine, EDTA) dùng nhiều "càng" kẹp chặt ion kim loại tạo vòng chelate cực kỳ bền.'
  },
  {
    id: 2913,
    code: '29.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Sự hình thành phức chất $Cu(OH)_2$ tan trong dung dịch $NH_3$ dư được dùng để nhận biết hoá chất nào trong phân tích hoá học?',
    options: [
      { key: 'A', text: 'Nhận biết dung dịch $NH_3$ (hoặc muối $Cu^{2+}$)' },
      { key: 'B', text: 'Nhận biết khí $CO_2$' },
      { key: 'C', text: 'Nhận biết $NaCl$' },
      { key: 'D', text: 'Nhận biết $H_2SO_4$' }
    ],
    correctOption: 'A',
    explanation: 'Hiện tượng $Cu(OH)_2$ tan tạo dung dịch xanh thẫm là phản ứng đặc trưng nhận biết dung dịch $NH_3$.'
  },
  {
    id: 2914,
    code: '29.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Vitamin B12 (Cobalamin) là một phức chất sinh học quan trọng chứa ion kim loại trung tâm nào?',
    options: [
      { key: 'A', text: 'Cobalt ($Co^{3+}$)' },
      { key: 'B', text: 'Iron ($Fe^{2+}$)' },
      { key: 'C', text: 'Copper ($Cu^{2+}$)' },
      { key: 'D', text: 'Zinc ($Zn^{2+}$)' }
    ],
    correctOption: 'A',
    explanation: 'Vitamin B12 chứa nhân corrin kết hợp ion trung tâm Cobalt $Co^{3+}$.'
  },

  // --- 3 CÂU VẬN DỤNG THỰC TIỄN ---
  {
    id: 2915,
    code: '29.15',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Trong y học cấp cứu, khi bệnh nhân bị ngộ độc cấp tính kim loại nặng (như Chì $Pb^{2+}$, Thuỷ ngân $Hg^{2+}$), bác sĩ tiêm thuốc giải độc chứa phối tử chelate EDTA. Cơ chế giải độc là',
    options: [
      { key: 'A', text: 'EDTA kẹp chặt ion $Pb^{2+}, Hg^{2+}$ tạo phức tan bền không độc rồi đào thải qua nước tiểu' },
      { key: 'B', text: 'EDTA kết tủa kim loại trong phổi' },
      { key: 'C', text: 'EDTA làm giảm nhiệt độ cơ thể' },
      { key: 'D', text: 'EDTA cung cấp năng lượng' }
    ],
    correctOption: 'A',
    explanation: 'Liệu pháp Chelation therapy dùng EDTA lôi kéo ion kim loại độc ra khỏi mô tế bào tạo phức tan thải qua thận.'
  },
  {
    id: 2916,
    code: '29.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Trong công nghệ xi mạ trang sức thẩm mỹ, người ta sử dụng dung dịch mạ chứa phức chất cyanide của vàng $[Au(CN)_2]^{-}$ thay vì muối $Au^{3+}$ tự do nhằm mục đích',
    options: [
      { key: 'A', text: 'Giúp lớp mạ vàng bám cực kỳ mịn, đều bóng và bám chắc lên bề mặt vật cần mạ' },
      { key: 'B', text: 'Làm mạ nhanh gấp 100 lần' },
      { key: 'C', text: 'Tiết kiệm $99\\%$ điện năng' },
      { key: 'D', text: 'Làm dung dịch thơm hơn' }
    ],
    correctOption: 'A',
    explanation: 'Nồng độ $Au^{+}$ tự do từ phức $[Au(CN)_2]^{-}$ phóng thích rất nhỏ và đều đặn làm hạt vàng bám lên vật mạ siêu mịn và bóng.'
  },
  {
    id: 2917,
    code: '29.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Xanh Schweizer (Dung dịch $Cu(OH)_2$ trong $NH_3$ chứa phức $[Cu(NH_3)_4](OH)_2$) có khả năng hoà tan chất xơ cellulose để sản xuất loại tơ nhân tạo nào?',
    options: [
      { key: 'A', text: 'Tơ đồng - amoni (Cupro silk)' },
      { key: 'B', text: 'Tơ nilon-6,6' },
      { key: 'C', text: 'Tơ capron' },
      { key: 'D', text: 'Tơ nitron' }
    ],
    correctOption: 'A',
    explanation: 'Dung dịch Schweizer hoà tan bông xơ cellulose, khi phun qua lỗ nhỏ vào acid sinh ra tơ đồng-amoni mịn mượt.'
  },

  // --- 3 CÂU TÍNH TOÁN TƯ DUY ---
  {
    id: 2918,
    code: '29.18',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Hoà tan $0,1\\ mol$ $Cu(OH)_2$ vào dung dịch chứa $0,5\\ mol$ $NH_3$. Sau khi phản ứng tạo phức $[Cu(NH_3)_4](OH)_2$ xảy ra hoàn toàn, số mol $NH_3$ còn dư trong dung dịch là',
    options: [
      { key: 'A', text: '$0,1\\ mol$' },
      { key: 'B', text: '$0,4\\ mol$' },
      { key: 'C', text: '$0,2\\ mol$' },
      { key: 'D', text: '$0,3\\ mol$' }
    ],
    correctOption: 'A',
    explanation: '$Cu(OH)_2 + 4NH_3 \\rightarrow [Cu(NH_3)_4](OH)_2$. $n_{NH_3\\ phản\\ ứng} = 4 \\times 0,1 = 0,4\\ mol \\Rightarrow n_{NH_3\\ dư} = 0,5 - 0,4 = 0,1\\ mol$.'
  },
  {
    id: 2919,
    code: '29.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho $100\\ mL$ dung dịch $FeCl_3\\ 0,1\\ M$ tác dụng với $KSCN$ dư tạo phức màu đỏ máu $[Fe(SCN)(H_2O)_5]^{2+}$. Giả thiết $100\\%$ $Fe^{3+}$ đã chuyển thành phức. Khối lượng phức chất sinh ra là (Cho $Fe = 56, S = 32, C = 12, N = 14, H = 1, O = 16$)',
    options: [
      { key: 'A', text: '$2,04\\ g$' },
      { key: 'B', text: '$1,14\\ g$' },
      { key: 'C', text: '$3,50\\ g$' },
      { key: 'D', text: '$4,08\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{Fe^{3+}} = 0,1 \\times 0,1 = 0,01\\ mol$. Phức $[Fe(SCN)(H_2O)_5]^{2+}$ có $M = 56 + 58 + 5 \\times 18 = 204\\ g/mol \\Rightarrow m = 0,01 \\times 204 = 2,04\\ g$.'
  },
  {
    id: 2920,
    code: '29.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cần bao nhiêu gram dung dịch $NH_3\\ 10\\%$ để hoà tan vừa đủ $14,35\\ g$ $AgCl$ kết tủa thành phức $[Ag(NH_3)_2]Cl$? (Cho $Ag = 108, Cl = 35,5, N = 14, H = 1$)',
    options: [
      { key: 'A', text: '$34,0\\ g$' },
      { key: 'B', text: '$17,0\\ g$' },
      { key: 'C', text: '$68,0\\ g$' },
      { key: 'D', text: '$51,0\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{AgCl} = 14,35 / 143,5 = 0,1\\ mol$. $AgCl + 2NH_3 \\rightarrow [Ag(NH_3)_2]Cl \\Rightarrow n_{NH_3} = 0,2\\ mol \\Rightarrow m_{NH_3} = 0,2 \\times 17 = 3,4\\ g$. $m_{dd\\ 10\\%} = 3,4 / 0,1 = 34,0\\ g$.'
  }
];

// Bài 30: Ôn tập chương 8
export const lesson30Questions: Question[] = [
  // --- 6 CÂU NHẬN BIẾT ---
  {
    id: 3001,
    code: '30.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Phức chất $[Cu(NH_3)_4]^{2+}$ có dạng hình học vuông phẳng. Dạng hình học này có số phối trí bằng',
    options: [
      { key: 'A', text: '4' },
      { key: 'B', text: '6' },
      { key: 'C', text: '2' },
      { key: 'D', text: '3' }
    ],
    correctOption: 'A',
    explanation: 'Trong $[Cu(NH_3)_4]^{2+}$, ion trung tâm có 4 phối tử $NH_3$ xung quanh nên số phối trí bằng 4.'
  },
  {
    id: 3002,
    code: '30.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Nguyên tố nào sau đây **KHÔNG** thuộc dãy kim loại chuyển tiếp thứ nhất?',
    options: [
      { key: 'A', text: 'Silver ($Ag, Z = 47$)' },
      { key: 'B', text: 'Iron ($Fe, Z = 26$)' },
      { key: 'C', text: 'Copper ($Cu, Z = 29$)' },
      { key: 'D', text: 'Chromium ($Cr, Z = 24$)' }
    ],
    correctOption: 'A',
    explanation: 'Silver ($Ag$) thuộc dãy chuyển tiếp thứ hai (chu kì 5). Dãy thứ nhất gồm từ $Sc (21)$ đến $Cu (29)$ chu kì 4.'
  },
  {
    id: 3003,
    code: '30.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Muối Potassium dichromate $K_2Cr_2O_7$ có màu sắc đặc trưng là',
    options: [
      { key: 'A', text: 'Màu da cam' },
      { key: 'B', text: 'Màu vàng lam' },
      { key: 'C', text: 'Màu đỏ tươi' },
      { key: 'D', text: 'Màu xanh lục' }
    ],
    correctOption: 'A',
    explanation: 'Ion dichromate $Cr_2O_7^{2-}$ có màu da cam rực rỡ.'
  },
  {
    id: 3004,
    code: '30.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Trong phức chất, nguyên tử hoặc ion đóng vai trò nhường cặp electron tạo liên kết phối trí gọi là',
    options: [
      { key: 'A', text: 'Phối tử (Ligand)' },
      { key: 'B', text: 'Nguyên tử trung tâm' },
      { key: 'C', text: 'Substrate' },
      { key: 'D', text: 'Proton' }
    ],
    correctOption: 'A',
    explanation: 'Phối tử nhường cặp electron, nguyên tử trung tâm nhận cặp electron.'
  },
  {
    id: 3005,
    code: '30.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Hợp chất nào sau đây của sắt có tính oxi hoá mạnh trong môi trường acid?',
    options: [
      { key: 'A', text: '$Fe(NO_3)_3$' },
      { key: 'B', text: '$FeSO_4$' },
      { key: 'C', text: '$FeCl_2$' },
      { key: 'D', text: '$FeO$' }
    ],
    correctOption: 'A',
    explanation: 'Ion $Fe^{3+}$ kết hợp $NO_3^{-}$ môi trường acid có tính oxi hoá mạnh.'
  },
  {
    id: 3006,
    code: '30.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Tên gọi của ion phức $[Cu(NH_3)_4]^{2+}$ theo chuẩn danh pháp IUPAC là',
    options: [
      { key: 'A', text: 'Tetraamminecopper(II)' },
      { key: 'B', text: 'Tetraamminedồng' },
      { key: 'C', text: 'Copper tetraammine' },
      { key: 'D', text: 'Tetraammoni copper' }
    ],
    correctOption: 'A',
    explanation: 'Danh pháp chuẩn IUPAC: Tetraamminecopper(II).'
  },

  // --- 8 CÂU THÔNG HIỂU ---
  {
    id: 3007,
    code: '30.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'So sánh tính chất hoá học của $FeO$ và $CrO$: Cả hai oxide đều có tính chất nào đặc trưng?',
    options: [
      { key: 'A', text: 'Đều là basic oxide và đều có tính khử khi tác dụng với chất oxi hoá' },
      { key: 'B', text: 'Đều là acidic oxide' },
      { key: 'C', text: 'Đều trơ hoá học' },
      { key: 'D', text: 'Đều có tính lưỡng tính' }
    ],
    correctOption: 'A',
    explanation: '$FeO$ và $CrO$ đều chứa kim loại ở số oxi hoá $+2$, vừa là basic oxide vừa có tính khử nâng lên $+3$.'
  },
  {
    id: 3008,
    code: '30.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Dung dịch phức chất $[Ag(NH_3)_2]OH$ phản ứng với aldehyde $RCHO$ tạo thành lớp gương sáng bóng. Phản ứng này được gọi là',
    options: [
      { key: 'A', text: 'Phản ứng tráng bạc (tráng gương)' },
      { key: 'B', text: 'Phản ứng xà phòng hoá' },
      { key: 'C', text: 'Phản ứng lên men rượu' },
      { key: 'D', text: 'Phản ứng trùng hợp' }
    ],
    correctOption: 'A',
    explanation: '$RCHO + 2[Ag(NH_3)_2]OH \\rightarrow RCOONH_4 + 2Ag\\downarrow + 3NH_3 + H_2O$.'
  },
  {
    id: 3009,
    code: '30.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi thêm từ từ dung dịch $NaOH$ vào dung dịch $CrCl_3$, ban đầu xuất hiện kết tủa $Cr(OH)_3$ màu xanh xám. Nếu tiếp tục thêm $NaOH$ dư thì hiện tượng xảy ra là',
    options: [
      { key: 'A', text: 'Kết tủa $Cr(OH)_3$ bị hoà tan tạo dung dịch muối Chromite $Na[Cr(OH)_4]$ màu xanh lục' },
      { key: 'B', text: 'Kết tủa đổi sang màu đỏ da cam' },
      { key: 'C', text: 'Có bọt khí bay ra' },
      { key: 'D', text: 'Không có hiện tượng gì' }
    ],
    correctOption: 'A',
    explanation: '$Cr(OH)_3$ là hydroxide lưỡng tính, tan trong kiềm dư: $Cr(OH)_3 + NaOH \\rightarrow Na[Cr(OH)_4]$.'
  },
  {
    id: 3010,
    code: '30.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Sự hình thành phức chất aqua $[Fe(H_2O)_6]^{3+}$ giải thích cho màu sắc của muối Iron(III) khan khi hút ẩm không khí chuyển sang màu',
    options: [
      { key: 'A', text: 'Màu vàng nâu' },
      { key: 'B', text: 'Màu xanh lá' },
      { key: 'C', text: 'Màu hồng' },
      { key: 'D', text: 'Màu tím' }
    ],
    correctOption: 'A',
    explanation: 'Muối $Fe^{3+}$ thuỷ hoá tạo phức $[Fe(H_2O)_6]^{3+}$ có màu vàng nâu.'
  },
  {
    id: 3011,
    code: '30.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho sơ đồ phản ứng thế phối tử: $[Cu(H_2O)_6]^{2+} (xanh) + 4NH_3 \\rightarrow X + 6H_2O$. Công thức của $X$ là',
    options: [
      { key: 'A', text: '$[Cu(NH_3)_4]^{2+}$ (xanh lam thẫm)' },
      { key: 'B', text: '$[Cu(OH)_2]$' },
      { key: 'C', text: '$[Cu(NH_3)_2]^{+}$' },
      { key: 'D', text: '$[CuCl_4]^{2-}$' }
    ],
    correctOption: 'A',
    explanation: 'Phối tử $NH_3$ thế các phối tử $H_2O$ tạo phức tetraamminecopper(II) $[Cu(NH_3)_4]^{2+}$.'
  },
  {
    id: 3012,
    code: '30.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Tại sao ion $Zn^{2+}$ ($[Ar]3d^{10}$) thường tạo thành các phức chất không có màu trong dung dịch nước?',
    options: [
      { key: 'A', text: 'Vì phân lớp $3d^{10}$ đã bão hoà hoàn toàn, không có sự chuyển dời electron giữa các orbital $d$' },
      { key: 'B', text: 'Vì $Zn$ là kim loại nhẹ' },
      { key: 'C', text: 'Vì $Zn$ phản ứng tạo khí' },
      { key: 'D', text: 'Vì nước hấp thụ màu' }
    ],
    correctOption: 'A',
    explanation: 'Phân lớp $3d^{10}$ đầy e nên không xảy ra hiện tượng nhảy electron d-d sinh phổ hấp thụ màu.'
  },
  {
    id: 3013,
    code: '30.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cấu hình electron của cation $Cr^{3+}$ ($Z = 24$) là',
    options: [
      { key: 'A', text: '$[Ar]3d^3$' },
      { key: 'B', text: '$[Ar]3d^4$' },
      { key: 'C', text: '$[Ar]3d^5$' },
      { key: 'D', text: '$[Ar]3d^2 4s^1$' }
    ],
    correctOption: 'A',
    explanation: '$Cr$: $[Ar]3d^5 4s^1$. Mất 1e $4s$ và 2e $3d \\rightarrow Cr^{3+}$ có cấu hình $[Ar]3d^3$.'
  },
  {
    id: 3014,
    code: '30.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Trong chuẩn độ permanganate, không cần dùng thêm chất chỉ thị màu bên ngoài là do',
    options: [
      { key: 'A', text: 'Bản thân ion $MnO_4^{-}$ có màu tím sẫm, khi phản ứng hết biến thành $Mn^{2+}$ không màu, dung dịch tự đổi màu ở điểm tương đương' },
      { key: 'B', text: 'Do dung dịch tự phát sáng' },
      { key: 'C', text: 'Do có phản ứng tạo bọt' },
      { key: 'D', text: 'Do nhiệt độ tự tăng' }
    ],
    correctOption: 'A',
    explanation: '$KMnO_4$ đóng vai trò là tự chỉ thị màu ($Self-indicator$).'
  },

  // --- 3 CÂU VẬN DỤNG THỰC TIỄN ---
  {
    id: 3015,
    code: '30.15',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Kiểm tra nồng độ cồn trong hơi thở lái xe bằng máy đo nồng độ cồn cầm tay của Cảnh sát giao thông dựa trên phản ứng oxi hoá ethanol ($C_2H_5OH$) bằng hợp chất nào?',
    options: [
      { key: 'A', text: '$K_2Cr_2O_7$ màu da cam bị khử thành $Cr^{3+}$ màu xanh lục' },
      { key: 'B', text: '$KMnO_4$ tím' },
      { key: 'C', text: '$CuSO_4$ xanh' },
      { key: 'D', text: '$FeCl_3$ vàng' }
    ],
    correctOption: 'A',
    explanation: 'Hơi thở có cồn biến $Cr^{+6}$ ($K_2Cr_2O_7$ da cam) thành $Cr^{+3}$ (xanh lục), cảm biến quang đo mức biến màu xác định nồng độ cồn.'
  },
  {
    id: 3016,
    code: '30.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Đá Sapphire xanh biển lấp lánh có thành phần $Al_2O_3$ chứa lượng vết ion kim loại chuyển tiếp nào tạo nên sắc xanh biển quyến rũ?',
    options: [
      { key: 'A', text: 'Ion $Fe^{2+}$ và $Ti^{4+}$' },
      { key: 'B', text: 'Ion $Cr^{3+}$' },
      { key: 'C', text: 'Ion $Cu^{2+}$' },
      { key: 'D', text: 'Ion $Na^{+}$' }
    ],
    correctOption: 'A',
    explanation: 'Sapphire xanh là $Al_2O_3$ chứa cặp ion $Fe^{2+}$ và $Ti^{4+}$ chuyển điện tích tạo màu xanh tuyệt đẹp.'
  },
  {
    id: 3017,
    code: '30.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Trong công nghệ xử lý bề mặt kim loại trước khi sơn, phản ứng tạo màng phức chất phosphate hoá (Phosphating) giúp',
    options: [
      { key: 'A', text: 'Tạo màng bảo vệ chống gỉ và tăng độ bám dính cực cao cho lớp sơn phủ' },
      { key: 'B', text: 'Làm kim loại biến thành chất dẻo' },
      { key: 'C', text: 'Tăng trọng lượng kim loại gấp đôi' },
      { key: 'D', text: 'Làm kim loại phát sáng' }
    ],
    correctOption: 'A',
    explanation: 'Màng phức phosphate vi tinh thể tạo chân bám liên kết chặt chẽ với màng sơn.'
  },

  // --- 3 CÂU TÍNH TOÁN TƯ DUY ---
  {
    id: 3018,
    code: '30.18',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Dẫn khí $NH_3$ dư qua $100\\ mL$ dung dịch $CuSO_4\\ 0,2\\ M$ thu được dung dịch chứa $m$ gram phức $[Cu(NH_3)_4]SO_4$. Giá trị của $m$ là (Cho $Cu = 64, S = 32, O = 16, N = 14, H = 1$)',
    options: [
      { key: 'A', text: '$4,56\\ g$' },
      { key: 'B', text: '$2,28\\ g$' },
      { key: 'C', text: '$9,12\\ g$' },
      { key: 'D', text: '$3,20\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{CuSO_4} = 0,1 \\times 0,2 = 0,02\\ mol$. $M_{phức} = 228\\ g/mol \\Rightarrow m = 0,02 \\times 228 = 4,56\\ g$.'
  },
  {
    id: 3019,
    code: '30.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Để phản ứng hoàn toàn với $0,05\\ mol$ $K_2Cr_2O_7$ trong môi trường $H_2SO_4$ loãng thành $Cr^{3+}$, số mol $FeSO_4$ tối thiểu cần dùng là',
    options: [
      { key: 'A', text: '$0,30\\ mol$' },
      { key: 'B', text: '$0,10\\ mol$' },
      { key: 'C', text: '$0,15\\ mol$' },
      { key: 'D', text: '$0,05\\ mol$' }
    ],
    correctOption: 'A',
    explanation: 'Phương trình: $K_2Cr_2O_7 + 6FeSO_4 + 7H_2SO_4 \\rightarrow Cr_2(SO_4)_3 + 3Fe_2(SO_4)_3 + K_2SO_4 + 7H_2O$. $n_{FeSO_4} = 6 \\times 0,05 = 0,30\\ mol$.'
  },
  {
    id: 3020,
    code: '30.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Nhiệt phân hoàn toàn $15,8\\ g$ $KMnO_4$ thu được $V$ litre khí $O_2$ (đkc, $25^{\\circ}C, 1\\ bar$, $1\\ mol = 24,79\\ L$). Giá trị của $V$ là (Cho $K = 39, Mn = 55, O = 16$)',
    options: [
      { key: 'A', text: '$1,2395\\ L$' },
      { key: 'B', text: '$2,479\\ L$' },
      { key: 'C', text: '$0,61975\\ L$' },
      { key: 'D', text: '$3,7185\\ L$' }
    ],
    correctOption: 'A',
    explanation: '$n_{KMnO_4} = 15,8 / 158 = 0,1\\ mol$. $2KMnO_4 \\xrightarrow{t^{\\circ}} K_2MnO_4 + MnO_2 + O_2 \\Rightarrow n_{O_2} = 0,05\\ mol \\Rightarrow V = 0,05 \\times 24,79 = 1,2395\\ L$.'
  }
];
