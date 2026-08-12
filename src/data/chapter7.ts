import { Question } from '../types';

// Bài 24: Nguyên tố nhóm IA
export const lesson24Questions: Question[] = [
  // --- 6 CÂU NHẬN BIẾT ---
  {
    id: 2401,
    code: '24.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Các kim loại nhóm IA (kim loại kiềm) bao gồm tập hợp các nguyên tố nào sau đây?',
    options: [
      { key: 'A', text: '$Li, Na, K, Rb, Cs, Fr$' },
      { key: 'B', text: '$Be, Mg, Ca, Sr, Ba$' },
      { key: 'C', text: '$B, Al, Ga, In$' },
      { key: 'D', text: '$Cu, Ag, Au$' }
    ],
    correctOption: 'A',
    explanation: 'Các kim loại nhóm IA gồm: Lithium ($Li$), Sodium ($Na$), Potassium ($K$), Rubidium ($Rb$), Cesium ($Cs$) và Francium ($Fr$).'
  },
  {
    id: 2402,
    code: '24.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Cấu hình electron lớp ngoài cùng chung của các nguyên tử kim loại nhóm IA là',
    options: [
      { key: 'A', text: '$ns^1$' },
      { key: 'B', text: '$ns^2$' },
      { key: 'C', text: '$ns^2np^1$' },
      { key: 'D', text: '$(n-1)d^{10}ns^1$' }
    ],
    correctOption: 'A',
    explanation: 'Kim loại kiềm thuộc khối s có 1 electron duy nhất ở lớp ngoài cùng ($ns^1$).'
  },
  {
    id: 2403,
    code: '24.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Trong các hợp chất, số oxi hoá duy nhất của kim loại nhóm IA là',
    options: [
      { key: 'A', text: '$+1$' },
      { key: 'B', text: '$+2$' },
      { key: 'C', text: '$+3$' },
      { key: 'D', text: '$-1$' }
    ],
    correctOption: 'A',
    explanation: 'Nguyên tử kim loại kiềm chỉ có 1e hoá trị, dễ nhường 1e tạo ion $M^{+}$ nên có số oxi hoá duy nhất là $+1$.'
  },
  {
    id: 2404,
    code: '24.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Hợp chất nào sau đây có tên gọi phổ biến trong đời sống là **muối ăn**?',
    options: [
      { key: 'A', text: 'Sodium chloride ($NaCl$)' },
      { key: 'B', text: 'Sodium carbonate ($Na_2CO_3$)' },
      { key: 'C', text: 'Sodium hydrogencarbonate ($NaHCO_3$)' },
      { key: 'D', text: 'Sodium hydroxide ($NaOH$)' }
    ],
    correctOption: 'A',
    explanation: 'Sodium chloride ($NaCl$) là muối ăn gia vị thiết yếu hàng ngày.'
  },
  {
    id: 2405,
    code: '24.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Tên gọi dân dã của hợp chất $NaHCO_3$ dùng làm bột nở làm bánh hoặc thuốc chữa đau dạ dày là',
    options: [
      { key: 'A', text: 'Baking soda (Thuốc muối)' },
      { key: 'B', text: 'Xút ăn da' },
      { key: 'C', text: 'Soda ash' },
      { key: 'D', text: 'Thạch cao' }
    ],
    correctOption: 'A',
    explanation: '$NaHCO_3$ có tên thông dụng là Baking soda (Sodium bicarbonate / Thuốc muối).'
  },
  {
    id: 2406,
    code: '24.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Để bảo vệ các kim loại kiềm ($Na, K$) không bị oxi hoá bởi nước và không khí, người ta ngâm chúng trong',
    options: [
      { key: 'A', text: 'Dầu hỏa' },
      { key: 'B', text: 'Nước cất' },
      { key: 'C', text: 'Dung dịch $HCl$' },
      { key: 'D', text: 'Cồn $90^{\\circ}$' }
    ],
    correctOption: 'A',
    explanation: 'Dầu hỏa không chứa nước và không khí, có tỷ trọng nhẹ hơn kim loại kiềm giúp ngâm cách ly an toàn.'
  },

  // --- 8 CÂU THÔNG HIỂU ---
  {
    id: 2407,
    code: '24.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi đốt các muối halogen của kim loại kiềm trên ngọn lửa đèn cồn không màu, ngọn lửa muối của **Sodium ($Na$)** và **Potassium ($K$)** tỏa ra màu đặc trưng lần lượt là',
    options: [
      { key: 'A', text: 'Màu vàng tươi (Sodium) và màu tím hồng (Potassium qua kính tím)' },
      { key: 'B', text: 'Màu đỏ thẫm (Sodium) và màu xanh lục (Potassium)' },
      { key: 'C', text: 'Màu xanh lam (Sodium) và màu da cam (Potassium)' },
      { key: 'D', text: 'Màu trắng ngà (Sodium) và màu đen (Potassium)' }
    ],
    correctOption: 'A',
    explanation: 'Ion $Na^{+}$ cho ngọn lửa màu vàng đặc trưng, ion $K^{+}$ cho ngọn lửa màu tím hồng.'
  },
  {
    id: 2408,
    code: '24.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Tại sao $NaHCO_3$ vừa tác dụng được với dung dịch $HCl$ vừa tác dụng được với dung dịch $NaOH$?',
    options: [
      { key: 'A', text: 'Vì anion $HCO_3^{-}$ có tính chất lưỡng tính (vừa nhường vừa nhận $H^{+}$)' },
      { key: 'B', text: 'Vì ion $Na^{+}$ có tính acid' },
      { key: 'C', text: 'Vì $NaHCO_3$ là muối acid không tan' },
      { key: 'D', text: 'Vì nó phản ứng tạo kết tủa trắng' }
    ],
    correctOption: 'A',
    explanation: '$HCO_3^{-} + H^{+} \\rightarrow CO_2\\uparrow + H_2O$ và $HCO_3^{-} + OH^{-} \\rightarrow CO_3^{2-} + H_2O$. Hydrogencarbonate là anion lưỡng tính.'
  },
  {
    id: 2409,
    code: '24.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Dung dịch $Na_2CO_3$ làm đổi màu giấy quỳ tím sang màu nào và tại sao?',
    options: [
      { key: 'A', text: 'Màu xanh, vì ion $CO_3^{2-}$ nhận $H^{+}$ của nước thuỷ phân tạo ra anion $OH^{-}$ (môi trường bazơ)' },
      { key: 'B', text: 'Màu đỏ, vì môi trường acid' },
      { key: 'C', text: 'Không đổi màu, vì là muối trung hoà' },
      { key: 'D', text: 'Màu vàng' }
    ],
    correctOption: 'A',
    explanation: '$CO_3^{2-} + H_2O \\rightleftharpoons HCO_3^{-} + OH^{-}$. Tạo môi trường bazơ kiềm nên quỳ tím hoá xanh.'
  },
  {
    id: 2410,
    code: '24.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Phương pháp duy nhất dùng để sản xuất kim loại sodium ($Na$) trong công nghiệp là',
    options: [
      { key: 'A', text: 'Điện phân nóng chảy $NaCl$ (với phụ gia $CaCl_2$ hạ nhiệt độ chảy)' },
      { key: 'B', text: 'Nhiệt luyện khử $Na_2O$ bằng $CO$' },
      { key: 'C', text: 'Thuỷ luyện đẩy $Na^{+}$ ra khỏi muối bằng bột sắt' },
      { key: 'D', text: 'Điện phân dung dịch $NaCl$ có màng ngăn' }
    ],
    correctOption: 'A',
    explanation: '$Na$ có tính khử rất mạnh, chỉ điều chế bằng điện phân nóng chảy muối halogen $2NaCl \\xrightarrow{dpnc} 2Na + Cl_2$.'
  },
  {
    id: 2411,
    code: '24.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi điện phân dung dịch $NaCl$ có màng ngăn xốp trong công nghiệp, sản phẩm thu được ở hai điện cực và trong dung dịch lần lượt là',
    options: [
      { key: 'A', text: 'Khí $Cl_2$ (anode), khí $H_2$ (cathode) và dung dịch $NaOH$' },
      { key: 'B', text: 'Kim loại $Na$ (cathode), khí $Cl_2$ (anode)' },
      { key: 'C', text: 'Khí $O_2$ (anode), khí $H_2$ (cathode) và dung dịch $NaCl$' },
      { key: 'D', text: 'Nước Javel ($NaClO$)' }
    ],
    correctOption: 'A',
    explanation: '$2NaCl + 2H_2O \\xrightarrow{dpdd, mng} 2NaOH + Cl_2\\uparrow (anode) + H_2\\uparrow (cathode)$.'
  },
  {
    id: 2412,
    code: '24.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Nhiệt phân hoàn toàn $NaHCO_3$ ở nhiệt độ cao sản phẩm chất rắn thu được là',
    options: [
      { key: 'A', text: '$Na_2CO_3$' },
      { key: 'B', text: '$Na_2O$' },
      { key: 'C', text: '$NaOH$' },
      { key: 'D', text: '$Na$' }
    ],
    correctOption: 'A',
    explanation: '$2NaHCO_3 \\xrightarrow{t^{\\circ}} Na_2CO_3 + CO_2\\uparrow + H_2O$.'
  },
  {
    id: 2413,
    code: '24.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'So với kim loại $Na$, kim loại $K$ có bán kính nguyên tử lớn hơn và năng lượng ion hoá $I_1$ nhỏ hơn, nên tính khử của $K$ biến đổi thế nào?',
    options: [
      { key: 'A', text: 'Tính khử của $K$ mạnh hơn $Na$' },
      { key: 'B', text: 'Tính khử của $K$ yếu hơn $Na$' },
      { key: 'C', text: 'Tính khử bằng nhau' },
      { key: 'D', text: 'Không có tính khử' }
    ],
    correctOption: 'A',
    explanation: 'Trong nhóm IA từ trên xuống, bán kính tăng, năng lượng ion hoá $I_1$ giảm $\\rightarrow$ khả năng nhường electron tăng $\\rightarrow$ tính khử tăng ($K > Na$).'
  },
  {
    id: 2414,
    code: '24.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Phương trình ion rút gọn của phản ứng giữa $NaHCO_3$ và dung dịch $NaOH$ là',
    options: [
      { key: 'A', text: '$HCO_3^{-} + OH^{-} \\rightarrow CO_3^{2-} + H_2O$' },
      { key: 'B', text: '$H^{+} + OH^{-} \\rightarrow H_2O$' },
      { key: 'C', text: '$Na^{+} + HCO_3^{-} \\rightarrow Na_2CO_3$' },
      { key: 'D', text: '$HCO_3^{-} + H^{+} \\rightarrow CO_2 + H_2O$' }
    ],
    correctOption: 'A',
    explanation: 'Anion hydrogencarbonate nhường $H^{+}$ cho $OH^{-}$ tạo thành $CO_3^{2-}$ và $H_2O$.'
  },

  // --- 3 CÂU VẬN DỤNG THỰC TIỄN ---
  {
    id: 2415,
    code: '24.15',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Khi bị đau dạ dày do dư thừa lượng acid $HCl$ trong dịch vị dạ dày, bác sĩ khuyên người bệnh có thể uống thuốc muối $NaHCO_3$ với liều lượng vừa đủ. Phản ứng hoá học giảm đau là',
    options: [
      { key: 'A', text: '$NaHCO_3 + HCl \\rightarrow NaCl + CO_2\\uparrow + H_2O$ (trung hoà bớt acid dư)' },
      { key: 'B', text: '$NaOH + HCl \\rightarrow NaCl + H_2O$' },
      { key: 'C', text: '$Na_2CO_3 + 2HCl \\rightarrow 2NaCl + CO_2 + H_2O$' },
      { key: 'D', text: '$NaCl + HCl \\rightarrow$ Không phản ứng' }
    ],
    correctOption: 'A',
    explanation: '$NaHCO_3$ trung hoà dịu nhẹ acid dư $HCl$ thành muối $NaCl$ không hại dạ dày và khí $CO_2$.'
  },
  {
    id: 2416,
    code: '24.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Sodium carbonate ($Na_2CO_3$, Soda) là nguyên liệu đầu vào đặc biệt quan trọng trong ngành công nghiệp sản xuất thuỷ tinh nào?',
    options: [
      { key: 'A', text: 'Thuỷ tinh thông thường (Thuỷ tinh soda-lime: $Na_2O\\cdot CaO\\cdot 6SiO_2$)' },
      { key: 'B', text: 'Thuỷ tinh thạch anh tinh khiết' },
      { key: 'C', text: 'Thuỷ tinh pha lê lead' },
      { key: 'D', text: 'Gốm sứ chịu nhiệt' }
    ],
    correctOption: 'A',
    explanation: '$Na_2CO_3$ nấu chảy cùng cát thạch anh $SiO_2$ và đá vôi $CaCO_3$ tạo ra thuỷ tinh soda-lime phổ biến làm chai lọ, cửa kính.'
  },
  {
    id: 2417,
    code: '24.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Trong y tế, dung dịch $NaCl\\ 0,9\\%$ được gọi là nước muối sinh lí truyền tĩnh mạch. Tỉ lệ $0,9\\%$ này có ý nghĩa sinh học là',
    options: [
      { key: 'A', text: 'Đẳng trương ($Isotonic$) với áp suất thẩm thấu của máu và tế bào con người' },
      { key: 'B', text: 'Ưu trương làm vỡ hồng cầu' },
      { key: 'C', text: 'Nhược trương làm teo hồng cầu' },
      { key: 'D', text: 'Sát trùng cực mạnh diệt tất cả vi khuẩn' }
    ],
    correctOption: 'A',
    explanation: 'Nước muối $0,9\\%$ có áp suất thẩm thấu cân bằng tuyệt đối với dịch cơ thể con người.'
  },

  // --- 3 CÂU TÍNH TOÁN TƯ DUY ---
  {
    id: 2418,
    code: '24.18',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho $2,3\\ g$ kim loại sodium ($Na$) tác dụng hoàn toàn với nước dư thu được $V$ litre khí $H_2$ (đkc, $25^{\\circ}C, 1\\ bar$, giả thiết $1\\ mol = 24,79\\ L$). Giá trị của $V$ là',
    options: [
      { key: 'A', text: '$1,2395\\ L$' },
      { key: 'B', text: '$2,479\\ L$' },
      { key: 'C', text: '$0,61975\\ L$' },
      { key: 'D', text: '$4,958\\ L$' }
    ],
    correctOption: 'A',
    explanation: '$n_{Na} = 2,3 / 23 = 0,1\\ mol$. $Na + H_2O \\rightarrow NaOH + 0,5 H_2 \\Rightarrow n_{H_2} = 0,05\\ mol \\Rightarrow V = 0,05 \\times 24,79 = 1,2395\\ L$.'
  },
  {
    id: 2419,
    code: '24.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Nhiệt phân hoàn toàn $16,8\\ g$ $NaHCO_3$ thu được $m$ gram chất rắn $Na_2CO_3$. Giá trị của $m$ là (Cho $Na = 23, C = 12, O = 16, H = 1$)',
    options: [
      { key: 'A', text: '$10,6\\ g$' },
      { key: 'B', text: '$21,2\\ g$' },
      { key: 'C', text: '$5,3\\ g$' },
      { key: 'D', text: '$8,4\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{NaHCO_3} = 16,8 / 84 = 0,2\\ mol$. $2NaHCO_3 \\xrightarrow{t^{\\circ}} Na_2CO_3 + CO_2 + H_2O \\Rightarrow n_{Na_2CO_3} = 0,1\\ mol \\Rightarrow m = 0,1 \\times 106 = 10,6\\ g$.'
  },
  {
    id: 2420,
    code: '24.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Hấp thụ hoàn toàn $2,479\\ L$ khí $CO_2$ (đkc) vào $100\\ mL$ dung dịch $NaOH\\ 1,5\\ M$. Dung dịch sau phản ứng chứa khối lượng muối $Na_2CO_3$ và $NaHCO_3$ lần lượt là',
    options: [
      { key: 'A', text: '$5,3\\ g$ $Na_2CO_3$ và $4,2\\ g$ $NaHCO_3$' },
      { key: 'B', text: '$10,6\\ g$ $Na_2CO_3$' },
      { key: 'C', text: '$8,4\\ g$ $NaHCO_3$' },
      { key: 'D', text: '$2,65\\ g$ $Na_2CO_3$ và $2,1\\ g$ $NaHCO_3$' }
    ],
    correctOption: 'A',
    explanation: '$n_{CO_2} = 0,1\\ mol$. $n_{NaOH} = 0,15\\ mol$. Tỉ lệ $T = n_{OH^{-}} / n_{CO_2} = 1,5 \\rightarrow$ tạo 2 muối. Gọi $x, y$ là số mol $Na_2CO_3$ và $NaHCO_3$. $x + y = 0,1$ và $2x + y = 0,15 \\Rightarrow x = 0,05, y = 0,05\\ mol$. $m_{Na_2CO_3} = 0,05 \\times 106 = 5,3\\ g$; $m_{NaHCO_3} = 0,05 \\times 84 = 4,2\\ g$.'
  }
];

// Bài 25: Nguyên tố nhóm IIA
export const lesson25Questions: Question[] = [
  // --- 6 CÂU NHẬN BIẾT ---
  {
    id: 2501,
    code: '25.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Dãy các nguyên tố thuộc nhóm IIA (kim loại kiềm thổ) là',
    options: [
      { key: 'A', text: '$Be, Mg, Ca, Sr, Ba, Ra$' },
      { key: 'B', text: '$Li, Na, K, Rb, Cs$' },
      { key: 'C', text: '$Al, Ga, In, Tl$' },
      { key: 'D', text: '$Fe, Co, Ni, Cu$' }
    ],
    correctOption: 'A',
    explanation: 'Kim loại nhóm IIA gồm Beryllium ($Be$), Magnesium ($Mg$), Calcium ($Ca$), Strontium ($Sr$), Barium ($Ba$) và Radium ($Ra$).'
  },
  {
    id: 2502,
    code: '25.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Số electron ở lớp ngoài cùng của các nguyên tử kim loại nhóm IIA là',
    options: [
      { key: 'A', text: '2 electron ($ns^2$)' },
      { key: 'B', text: '1 electron ($ns^1$)' },
      { key: 'C', text: '3 electron ($ns^2np^1$)' },
      { key: 'D', text: '8 electron' }
    ],
    correctOption: 'A',
    explanation: 'Nguyên tử kim loại kiềm thổ có 2 electron hoá trị dạng $ns^2$.'
  },
  {
    id: 2503,
    code: '25.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Nước cứng là nước có chứa nhiều các cation nào sau đây?',
    options: [
      { key: 'A', text: '$Ca^{2+}$ và $Mg^{2+}$' },
      { key: 'B', text: '$Na^{+}$ và $K^{+}$' },
      { key: 'C', text: '$Fe^{3+}$ và $Cu^{2+}$' },
      { key: 'D', text: '$Cl^{-}$ và $SO_4^{2-}$' }
    ],
    correctOption: 'A',
    explanation: 'Định nghĩa nước cứng: là nước chứa nhiều ion $Ca^{2+}$ và $Mg^{2+}$.'
  },
  {
    id: 2504,
    code: '25.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Thạch cao nung dùng để bó bột khi gãy xương hoặc đúc tượng nghệ thuật có công thức hoá học là',
    options: [
      { key: 'A', text: '$CaSO_4\\cdot H_2O$ (hoặc $CaSO_4\\cdot 0,5H_2O$)' },
      { key: 'B', text: '$CaSO_4\\cdot 2H_2O$' },
      { key: 'C', text: '$CaSO_4$ khan' },
      { key: 'D', text: '$CaCO_3$' }
    ],
    correctOption: 'A',
    explanation: 'Thạch cao nung $CaSO_4\\cdot H_2O$ dễ ăn nước kết rắn cứng dùng bó bột gãy xương. (Thạch cao sống là $CaSO_4\\cdot 2H_2O$).'
  },
  {
    id: 2505,
    code: '25.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Chất nào sau đây được dùng để đun sôi làm mềm **nước cứng tạm thời**?',
    options: [
      { key: 'A', text: 'Đun sôi trực tiếp dung dịch nước' },
      { key: 'B', text: 'Thêm dung dịch $NaCl$' },
      { key: 'C', text: 'Thêm $HCl$' },
      { key: 'D', text: 'Sục khí $Cl_2$' }
    ],
    correctOption: 'A',
    explanation: 'Nước cứng tạm thời chứa muối $HCO_3^{-}$. Khi đun sôi: $Ca(HCO_3)_2 \\xrightarrow{t^{\\circ}} CaCO_3\\downarrow + CO_2\\uparrow + H_2O$ loại bỏ $Ca^{2+}$.'
  },
  {
    id: 2506,
    code: '25.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Kim loại nhóm IIA nào sau đây **KHÔNG** phản ứng với nước ở bất kỳ nhiệt độ nào?',
    options: [
      { key: 'A', text: 'Beryllium ($Be$)' },
      { key: 'B', text: 'Magnesium ($Mg$)' },
      { key: 'C', text: 'Calcium ($Ca$)' },
      { key: 'D', text: 'Barium ($Ba$)' }
    ],
    correctOption: 'A',
    explanation: 'Beryllium ($Be$) có màng oxit rất bền và năng lượng ion hoá cao nên không phản ứng với nước kể cả ở nhiệt độ đỏ.'
  },

  // --- 8 CÂU THÔNG HIỂU ---
  {
    id: 2507,
    code: '25.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Hiện tượng xói mòn tạo nên các hang động đá vôi độc đáo (như động Phong Nha, Vịnh Hạ Long) là do phản ứng hoá học thuận nghịch nào?',
    options: [
      { key: 'A', text: '$CaCO_3 + CO_2 + H_2O \\rightleftharpoons Ca(HCO_3)_2$' },
      { key: 'B', text: '$Ca(OH)_2 + CO_2 \\rightarrow CaCO_3 + H_2O$' },
      { key: 'C', text: '$CaO + H_2O \\rightarrow Ca(OH)_2$' },
      { key: 'D', text: '$CaSO_4 + Na_2CO_3 \\rightarrow CaCO_3 + Na_2SO_4$' }
    ],
    correctOption: 'A',
    explanation: 'Chiều thuận ($+CO_2, H_2O$) xâm thực hoà tan đá vôi tạo hang động. Chiều nghịch (mất $CO_2$) kết tủa tạo nhũ đá stalactite.'
  },
  {
    id: 2508,
    code: '25.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Phân loại các loại nước cứng: Nước chứa các anion nào sau đây được gọi là **Nước cứng vĩnh cửu**?',
    options: [
      { key: 'A', text: '$Cl^{-}$ và $SO_4^{2-}$' },
      { key: 'B', text: '$HCO_3^{-}$' },
      { key: 'C', text: '$CO_3^{2-}$ và $PO_4^{3-}$' },
      { key: 'D', text: '$NO_3^{-}$ và $OH^{-}$' }
    ],
    correctOption: 'A',
    explanation: 'Nước cứng vĩnh cửu chứa $Ca^{2+}, Mg^{2+}$ cùng với anion $Cl^{-}$ và $SO_4^{2-}$ (không thể làm mềm bằng đun sôi).'
  },
  {
    id: 2509,
    code: '25.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Để làm mềm **TẤT CẢ** các loại nước cứng (tạm thời, vĩnh cửu, toàn phần), hoá chất kết tủa phổ biến tốt nhất nên dùng trong công nghiệp là',
    options: [
      { key: 'A', text: '$Na_2CO_3$ hoặc $Na_3PO_4$' },
      { key: 'B', text: '$NaCl$' },
      { key: 'C', text: '$HCl$' },
      { key: 'D', text: '$CaSO_4$' }
    ],
    correctOption: 'A',
    explanation: 'Anion $CO_3^{2-}$ và $PO_4^{3-}$ tạo kết tủa trắng $CaCO_3, MgCO_3, Ca_3(PO_4)_2$ loại bỏ hoàn toàn $Ca^{2+}, Mg^{2+}$.'
  },
  {
    id: 2510,
    code: '25.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Nhỏ dung dịch $Ca(OH)_2$ (nước vôi trong) từ từ đến dư vào dung dịch $Ca(HCO_3)_2$. Hiện tượng quan sát được là',
    options: [
      { key: 'A', text: 'Xuất hiện kết tủa trắng $CaCO_3$' },
      { key: 'B', text: 'Có khí bọt $CO_2$ thoát ra' },
      { key: 'C', text: 'Không có hiện tượng gì' },
      { key: 'D', text: 'Dung dịch chuyển sang màu tím' }
    ],
    correctOption: 'A',
    explanation: '$Ca(HCO_3)_2 + Ca(OH)_2 \\rightarrow 2CaCO_3\\downarrow + 2H_2O$.'
  },
  {
    id: 2511,
    code: '25.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi thổi từ từ khí $CO_2$ đến dư vào cốc đựng nước vôi trong $Ca(OH)_2$, hiện tượng xảy ra theo trình tự là',
    options: [
      { key: 'A', text: 'Dung dịch bị vẩn đục trắng, sau đó kết tủa tan dần trở lại dung dịch trong suốt' },
      { key: 'B', text: 'Kết tủa xuất hiện và không bao giờ tan' },
      { key: 'C', text: 'Chỉ có bọt khí thoát ra' },
      { key: 'D', text: 'Dung dịch hoá xanh' }
    ],
    correctOption: 'A',
    explanation: 'Ban đầu tạo kết tủa: $CO_2 + Ca(OH)_2 \\rightarrow CaCO_3\\downarrow + H_2O$. Khi $CO_2$ dư: $CaCO_3 + CO_2 + H_2O \\rightarrow Ca(HCO_3)_2$ (tan).'
  },
  {
    id: 2512,
    code: '25.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi đốt muối Calcium ($Ca^{2+}$) và Barium ($Ba^{2+}$) trên ngọn lửa đèn cồn, màu sắc ngọn lửa xuất hiện tương ứng là',
    options: [
      { key: 'A', text: 'Màu đỏ cam (Calcium) và màu xanh lá cây / lục nhạt (Barium)' },
      { key: 'B', text: 'Màu tím (Calcium) và màu vàng (Barium)' },
      { key: 'C', text: 'Màu hồng (Calcium) và màu xanh lam (Barium)' },
      { key: 'D', text: 'Màu đen (Calcium) và trắng (Barium)' }
    ],
    correctOption: 'A',
    explanation: 'Muối $Ca^{2+}$ nhuộm ngọn lửa màu đỏ cam, muối $Ba^{2+}$ nhuộm ngọn lửa màu xanh lục (lục nõn chuối).'
  },
  {
    id: 2513,
    code: '25.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Phương pháp trao đổi ion ($Ion-exchange$) làm mềm nước cứng bằng hạt nhựa Cationite hoạt động theo nguyên tắc',
    options: [
      { key: 'A', text: 'Thay thế ion $Ca^{2+}, Mg^{2+}$ trong nước bằng ion $Na^{+}$ hoặc $H^{+}$ trên hạt nhựa' },
      { key: 'B', text: 'Lọc giữ lại bụi bẩn' },
      { key: 'C', text: 'Diệt khuẩn bằng tia UV' },
      { key: 'D', text: 'Làm bốc hơi nước' }
    ],
    correctOption: 'A',
    explanation: 'Nhựa cationite hấp phụ $Ca^{2+}, Mg^{2+}$ vào khung polymer và giải phóng $Na^{+}$ tương đương vào nước.'
  },
  {
    id: 2514,
    code: '25.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Vôi sống $CaO$ thu được trong công nghiệp bằng phản ứng nhiệt phân chất nào ở nhiệt độ $900 - 1000^{\\circ}C$?',
    options: [
      { key: 'A', text: 'Đá vôi ($CaCO_3$)' },
      { key: 'B', text: 'Thạch cao ($CaSO_4$)' },
      { key: 'C', text: 'Quặng apatite' },
      { key: 'D', text: 'Muối ăn $NaCl$' }
    ],
    correctOption: 'A',
    explanation: '$CaCO_3 \\xrightarrow{900^{\\circ}C} CaO + CO_2\\uparrow$.'
  },

  // --- 3 CÂU VẬN DỤNG THỰC TIỄN ---
  {
    id: 2515,
    code: '25.15',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Tác hại lớn nhất của việc dùng nước cứng đối với các lò hơi công nghiệp và thiết bị đun nước gia đình là',
    options: [
      { key: 'A', text: 'Tạo lớp cặn $CaCO_3$ cách nhiệt dày đáy nồi, gây tốn nhiên liệu và nguy cơ nổ lò hơi' },
      { key: 'B', text: 'Làm nước có màu đen' },
      { key: 'C', text: 'Làm nước bốc hơi nhanh' },
      { key: 'D', text: 'Làm hỏng mạch điện' }
    ],
    correctOption: 'A',
    explanation: 'Cặn $CaCO_3$ đóng cục kém dẫn nhiệt làm vách nồi hơi bị quá nhiệt cục bộ gây nứt vỡ nổ lò.'
  },
  {
    id: 2516,
    code: '25.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Khi giặt quần áo bằng xà phòng thường (muối sodium của acid béo) trong nước cứng, hiện tượng xảy ra là',
    options: [
      { key: 'A', text: 'Xà phòng ít tạo bọt, bị kết tủa tạo váng muối béo $Ca, Mg$ làm ố vàng và mục vải' },
      { key: 'B', text: 'Xà phòng bọt ra nhiều hơn gấp đôi' },
      { key: 'C', text: 'Sợi vải biến thành màu xanh' },
      { key: 'D', text: 'Không ảnh hưởng gì' }
    ],
    correctOption: 'A',
    explanation: '$2RCOONa + Ca^{2+} \\rightarrow (RCOO)_2Ca\\downarrow + 2Na^{+}$. Kết tủa làm tốn xà phòng và bám bẩn sợi vải.'
  },
  {
    id: 2517,
    code: '25.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Nông dân thường bón Vôi sống ($CaO$) hoặc Vôi tôi ($Ca(OH)_2$) xuống đồng ruộng nhằm mục đích nông học chính là',
    options: [
      { key: 'A', text: 'Kử chua đất ruộng (trung hoà acid dư trong đất) và khử trùng nấm bệnh' },
      { key: 'B', text: 'Cung cấp chất đạm nitrat' },
      { key: 'C', text: 'Làm đất tơi xốp giữ nước' },
      { key: 'D', text: 'Diệt cỏ dại' }
    ],
    correctOption: 'A',
    explanation: 'Vôi cung cấp $OH^{-}$ trung hoà tính acid $H^{+}$ khử chua đất chua mặn, nâng $pH$ hỗ trợ cây trồng.'
  },

  // --- 3 CÂU TÍNH TOÁN TƯ DUY ---
  {
    id: 2518,
    code: '25.18',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Nung hoàn toàn $20,0\\ g$ đá vôi chứa $80\\%$ $CaCO_3$ về khối lượng (tạp chất không bị nhiệt phân). Khối lượng chất rắn thu được sau khi nung là (Cho $Ca = 40, C = 12, O = 16$)',
    options: [
      { key: 'A', text: '$12,96\\ g$' },
      { key: 'B', text: '$8,96\\ g$' },
      { key: 'C', text: '$11,20\\ g$' },
      { key: 'D', text: '$15,00\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$m_{CaCO_3} = 20 \\times 0,8 = 16\\ g \\Rightarrow n_{CaCO_3} = 0,16\\ mol$. $CaCO_3 \\rightarrow CaO + CO_2 \\Rightarrow n_{CO_2} = 0,16\\ mol \\Rightarrow m_{CO_2} = 0,16 \\times 44 = 7,04\\ g$. $m_{rắn} = 20 - 7,04 = 12,96\\ g$.'
  },
  {
    id: 2519,
    code: '25.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Dẫn $3,7185\\ L$ khí $CO_2$ (đkc) vào dung dịch chứa $0,1\\ mol$ $Ca(OH)_2$. Khối lượng kết tủa $CaCO_3$ thu được là (Cho $Ca = 40, C = 12, O = 16$)',
    options: [
      { key: 'A', text: '$5,0\\ g$' },
      { key: 'B', text: '$10,0\\ g$' },
      { key: 'C', text: '$15,0\\ g$' },
      { key: 'D', text: '$2,5\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{CO_2} = 3,7185 / 24,79 = 0,15\\ mol$. $n_{OH^{-}} = 0,2\\ mol$. $T = n_{OH^{-}} / n_{CO_2} = 0,2 / 0,15 = 1,33$. $n_{CO_3^{2-}} = n_{OH^{-}} - n_{CO_2} = 0,2 - 0,15 = 0,05\\ mol \\Rightarrow m_{CaCO_3} = 0,05 \\times 100 = 5,0\\ g$.'
  },
  {
    id: 2520,
    code: '25.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Một mẫu nước cứng chứa $0,02\\ mol$ $Ca^{2+}$, $0,01\\ mol$ $Mg^{2+}$ và $0,06\\ mol$ $HCO_3^{-}$. Thể tích dung dịch $Na_2CO_3\\ 0,5\\ M$ tối thiểu cần dùng để làm mềm hoàn toàn mẫu nước cứng trên là',
    options: [
      { key: 'A', text: '$60\\ mL$' },
      { key: 'B', text: '$120\\ mL$' },
      { key: 'C', text: '$30\\ mL$' },
      { key: 'D', text: '$100\\ mL$' }
    ],
    correctOption: 'A',
    explanation: 'Tổng số mol ion $Ca^{2+} + Mg^{2+} = 0,02 + 0,01 = 0,03\\ mol$. Cần số mol $CO_3^{2-} = 0,03\\ mol \\Rightarrow V = 0,03 / 0,5 = 0,06\\ L = 60\\ mL$.'
  }
];

// Bài 26: Ôn tập chương 7
export const lesson26Questions: Question[] = [
  // --- 6 CÂU NHẬN BIẾT ---
  {
    id: 2601,
    code: '26.1',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Hợp chất muối nào sau đây có tính lưỡng tính?',
    options: [
      { key: 'A', text: '$NaHCO_3$' },
      { key: 'B', text: '$Na_2CO_3$' },
      { key: 'C', text: '$Na_2SO_4$' },
      { key: 'D', text: '$NaCl$' }
    ],
    correctOption: 'A',
    explanation: '$NaHCO_3$ có ion hydrogencarbonate $HCO_3^{-}$ có tính lưỡng tính.'
  },
  {
    id: 2602,
    code: '26.2',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Dung dịch làm mềm nước cứng tạm thời bằng phương pháp hoá học có thể dùng dung dịch',
    options: [
      { key: 'A', text: '$Ca(OH)_2$ vừa đủ' },
      { key: 'B', text: '$HCl$' },
      { key: 'C', text: '$H_2SO_4$' },
      { key: 'D', text: '$NaCl$' }
    ],
    correctOption: 'A',
    explanation: '$Ca(HCO_3)_2 + Ca(OH)_2 \\rightarrow 2CaCO_3\\downarrow + 2H_2O$.'
  },
  {
    id: 2603,
    code: '26.3',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Kim loại nhóm IA có khối lượng riêng nhỏ, mềm là do',
    options: [
      { key: 'A', text: 'Mạng tinh thể lập phương tâm khối rỗng xốp và bán kính nguyên tử lớn' },
      { key: 'B', text: 'Mạng tinh thể lục phương đặc khít' },
      { key: 'C', text: 'Liên kết cộng hoá trị quá bền' },
      { key: 'D', text: 'Do có điện tích hạt nhân lớn' }
    ],
    correctOption: 'A',
    explanation: 'Kim loại kiềm có mạng lập phương tâm khối ($bcc$) độ đặc khít chỉ $68\\%$, bán kính nguyên tử lớn nhất chu kì.'
  },
  {
    id: 2604,
    code: '26.4',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Thành phần quặng Dolomite dùng làm gạch chịu lửa chứa hai muối carbonate của kim loại nào?',
    options: [
      { key: 'A', text: '$CaCO_3\\cdot MgCO_3$' },
      { key: 'B', text: '$Na_2CO_3\\cdot CaCO_3$' },
      { key: 'C', text: '$FeCO_3\\cdot CuCO_3$' },
      { key: 'D', text: '$BaCO_3\\cdot CaCO_3$' }
    ],
    correctOption: 'A',
    explanation: 'Quặng dolomite có công thức $CaCO_3\\cdot MgCO_3$.'
  },
  {
    id: 2605,
    code: '26.5',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Chất nào sau đây không thể dùng để làm mềm nước cứng vĩnh cửu?',
    options: [
      { key: 'A', text: 'Đun sôi nước' },
      { key: 'B', text: '$Na_2CO_3$' },
      { key: 'C', text: '$Na_3PO_4$' },
      { key: 'D', text: 'Hạt nhựa trao đổi ion Cationite' }
    ],
    correctOption: 'A',
    explanation: 'Đun sôi chỉ làm mềm nước cứng tạm thời ($HCO_3^{-}$), không loại bỏ được nước cứng vĩnh cửu ($Cl^{-}, SO_4^{2-}$).'
  },
  {
    id: 2606,
    code: '26.6',
    difficulty: 'biet',
    difficultyLabel: 'Nhận biết',
    content: 'Kim loại kiềm thổ có bán kính nguyên tử nhỏ hơn và mật độ electron hoá trị gấp đôi kim loại kiềm cùng chu kì nên có nhiệt độ nóng chảy và độ cứng',
    options: [
      { key: 'A', text: 'Cao hơn kim loại kiềm cùng chu kì' },
      { key: 'B', text: 'Thấp hơn kim loại kiềm cùng chu kì' },
      { key: 'C', text: 'Bằng kim loại kiềm' },
      { key: 'D', text: 'Bằng 0' }
    ],
    correctOption: 'A',
    explanation: 'Kim loại nhóm IIA đóng góp 2e hoá trị làm liên kết kim loại bền hơn nhóm IA $\\rightarrow$ nhiệt độ nóng chảy và độ cứng cao hơn.'
  },

  // --- 8 CÂU THÔNG HIỂU ---
  {
    id: 2607,
    code: '26.7',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Hoà tan hoàn toàn $Na_2O$ vào nước thu được dung dịch $X$. Cho dư khí $CO_2$ vào dung dịch $X$, muối thu được sau khi cô quặn cẩn thận là',
    options: [
      { key: 'A', text: '$NaHCO_3$' },
      { key: 'B', text: '$Na_2CO_3$' },
      { key: 'C', text: '$NaOH$' },
      { key: 'D', text: '$Na_2O_2$' }
    ],
    correctOption: 'A',
    explanation: '$Na_2O + H_2O \\rightarrow 2NaOH$. Cho $CO_2$ dư $\\rightarrow NaOH + CO_2\\ (dư) \\rightarrow NaHCO_3$.'
  },
  {
    id: 2608,
    code: '26.8',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Khi cho từ từ đến dư dung dịch $HCl$ vào dung dịch chứa $Na_2CO_3$, giai đoạn đầu chưa xuất hiện bọt khí là do diễn ra phản ứng nào?',
    options: [
      { key: 'A', text: '$CO_3^{2-} + H^{+} \\rightarrow HCO_3^{-}$' },
      { key: 'B', text: '$CO_3^{2-} + 2H^{+} \\rightarrow CO_2 + H_2O$' },
      { key: 'C', text: '$Na^{+} + Cl^{-} \\rightarrow NaCl$' },
      { key: 'D', text: '$HCO_3^{-} + H^{+} \\rightarrow CO_2 + H_2O$' }
    ],
    correctOption: 'A',
    explanation: 'Khi cho từ từ acid vào muối carbonate, $H^{+}$ ưu tiên chuyển $CO_3^{2-}$ thành $HCO_3^{-}$. Khi hết $CO_3^{2-}$ mới tiếp tục phản ứng giải phóng khí $CO_2$.'
  },
  {
    id: 2609,
    code: '26.9',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho mẩu kim loại $Ba$ vào dung dịch $Na_2SO_4$. Hiện tượng thu được là',
    options: [
      { key: 'A', text: 'Có khí $H_2$ thoát ra và xuất hiện kết tủa màu trắng $BaSO_4$' },
      { key: 'B', text: 'Kim loại $Na$ màu đỏ bị đẩy ra' },
      { key: 'C', text: 'Dung dịch đổi màu da cam' },
      { key: 'D', text: 'Chỉ có bọt khí thoát ra' }
    ],
    correctOption: 'A',
    explanation: '$Ba + 2H_2O \\rightarrow Ba(OH)_2 + H_2\\uparrow$. Sau đó $Ba(OH)_2 + Na_2SO_4 \\rightarrow BaSO_4\\downarrow + 2NaOH$.'
  },
  {
    id: 2610,
    code: '26.10',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Có 3 lọ mất nhãn đựng 3 dung dịch muối riêng biệt: $NaCl, Na_2SO_4, BaCl_2$. Chỉ dùng một thuốc thử duy nhất nào để nhận biết?',
    options: [
      { key: 'A', text: 'Dung dịch $H_2SO_4$' },
      { key: 'B', text: 'Dung dịch $NaOH$' },
      { key: 'C', text: 'Dung dịch $AgNO_3$' },
      { key: 'D', text: 'Quỳ tím' }
    ],
    correctOption: 'A',
    explanation: 'Dùng $H_2SO_4$: lọ $BaCl_2$ tạo kết tủa trắng $BaSO_4\\downarrow$; lấy dung dịch $BaCl_2$ vừa nhận biết nhỏ vào 2 lọ còn lại $\\rightarrow$ lọ $Na_2SO_4$ tạo kết tủa trắng $BaSO_4\\downarrow$, lọ $NaCl$ không có hiện tượng.'
  },
  {
    id: 2611,
    code: '26.11',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Cho dãy các chất: $NaHCO_3, Ca(OH)_2, Al_2O_3, HCl, Na_2CO_3$. Số chất tác dụng được với dung dịch $Ca(HCO_3)_2$ tạo kết tủa là',
    options: [
      { key: 'A', text: '2 chất ($Ca(OH)_2, Na_2CO_3$)' },
      { key: 'B', text: '3 chất' },
      { key: 'C', text: '1 chất' },
      { key: 'D', text: '4 chất' }
    ],
    correctOption: 'A',
    explanation: '$Ca(HCO_3)_2 + Ca(OH)_2 \\rightarrow 2CaCO_3\\downarrow + 2H_2O$ và $Ca(HCO_3)_2 + Na_2CO_3 \\rightarrow CaCO_3\\downarrow + 2NaHCO_3$.'
  },
  {
    id: 2612,
    code: '26.12',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Công thức của thạch cao sống khan thiên nhiên là $CaSO_4\\cdot 2H_2O$. Khi nung ở $160^{\\circ}C$ thu được thạch cao nung có công thức là',
    options: [
      { key: 'A', text: '$CaSO_4\\cdot H_2O$' },
      { key: 'B', text: '$CaSO_4$' },
      { key: 'C', text: '$CaSO_3$' },
      { key: 'D', text: '$CaO$' }
    ],
    correctOption: 'A',
    explanation: '$CaSO_4\\cdot 2H_2O \\xrightarrow{160^{\\circ}C} CaSO_4\\cdot H_2O + H_2O$.'
  },
  {
    id: 2613,
    code: '26.13',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Một dung dịch nước chứa $0,01\\ mol\\ Ca^{2+}, 0,02\\ mol\\ Mg^{2+}, 0,04\\ mol\\ Cl^{-}$ và $x\\ mol\\ HCO_3^{-}$. Bảo toàn điện tích giá trị của $x$ là',
    options: [
      { key: 'A', text: '$0,02\\ mol$' },
      { key: 'B', text: '$0,01\\ mol$' },
      { key: 'C', text: '$0,03\\ mol$' },
      { key: 'D', text: '$0,04\\ mol$' }
    ],
    correctOption: 'A',
    explanation: 'Bảo toàn điện tích: $2 \\times n_{Ca^{2+}} + 2 \\times n_{Mg^{2+}} = n_{Cl^{-}} + n_{HCO_3^{-}} \\Rightarrow 2(0,01) + 2(0,02) = 0,04 + x \\Rightarrow 0,06 = 0,04 + x \\Rightarrow x = 0,02\\ mol$.'
  },
  {
    id: 2614,
    code: '26.14',
    difficulty: 'hieu',
    difficultyLabel: 'Thông hiểu',
    content: 'Các kim loại kiềm và kiềm thổ ($Ca, Sr, Ba$) đều được bảo quản hoặc phản ứng trong phòng thí nghiệm cần lưu ý điểm nào?',
    options: [
      { key: 'A', text: 'Rất dễ bị oxi hoá bởi không khí ẩm và phản ứng mãnh liệt với nước sinh nhiệt lớn gấy nổ nhẹ' },
      { key: 'B', text: 'Chỉ tan trong dung dịch kiềm' },
      { key: 'C', text: 'Nhiệt độ sôi quá cao' },
      { key: 'D', text: 'Tự phân huỷ tạo ra hạt nhân' }
    ],
    correctOption: 'A',
    explanation: 'Do có tính khử rất mạnh, chúng tác dụng với nước và không khí tạo khí $H_2$ dễ gây bốc cháy nổ.'
  },

  // --- 3 CÂU VẬN DỤNG THỰC TIỄN ---
  {
    id: 2615,
    code: '26.15',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Thạch cao nung ($CaSO_4\\cdot H_2O$) được ứng dụng phổ biến trong nha khoa và điêu khắc nghệ thuật là nhờ tính chất vật lí đặc biệt nào?',
    options: [
      { key: 'A', text: 'Khi nhào trộn với nước tạo thành hồ nhão, sau đó kết rắn và nở nhẹ kích thước ôm khít khuôn đúc' },
      { key: 'B', text: 'Khả năng dẫn điện tuyệt vời' },
      { key: 'C', text: 'Tính dẻo như đất sét' },
      { key: 'D', text: 'Có màu đỏ phát sáng' }
    ],
    correctOption: 'A',
    explanation: 'Thạch cao nung ăn nước nhanh biến thành thạch cao sống kết rắn lại và trương nở nhẹ giúp lấy nét khuôn răng chính xác.'
  },
  {
    id: 2616,
    code: '26.16',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Cách làm sạch lớp cặn đá vôi ($CaCO_3$) bám dày ở đáy ấm đun nước gia đình bằng nguyên liệu thực phẩm an toàn có sẵn trong bếp là',
    options: [
      { key: 'A', text: 'Dùng giấm ăn ($CH_3COOH$) hoặc nước cốt chanh đun sôi nhẹ' },
      { key: 'B', text: 'Dùng nước xà phòng' },
      { key: 'C', text: 'Dùng nước tẩy bồn cầu đậm đặc' },
      { key: 'D', text: 'Dùng cồn $90^{\\circ}$' }
    ],
    correctOption: 'A',
    explanation: 'Acid acetic trong giấm ăn hoà tan $CaCO_3$: $2CH_3COOH + CaCO_3 \\rightarrow (CH_3COO)_2Ca + CO_2\\uparrow + H_2O$ an toàn vệ sinh.'
  },
  {
    id: 2617,
    code: '26.17',
    difficulty: 'thuc_tien',
    difficultyLabel: 'Vận dụng thực tiễn',
    content: 'Thuốc cản quang Barium sulfate ($BaSO_4$) được bệnh nhân uống trước khi chụp X-quang dạ dày. Mặc dù ion $Ba^{2+}$ rất độc nhưng $BaSO_4$ không gây độc cho cơ thể là do',
    options: [
      { key: 'A', text: '$BaSO_4$ cực kỳ không tan trong nước và không tan trong acid $HCl$ của dịch vị dạ dày' },
      { key: 'B', text: '$BaSO_4$ bị dạ dày tiêu hoá phân huỷ' },
      { key: 'C', text: '$BaSO_4$ biến thành muối ăn' },
      { key: 'D', text: 'Lượng uống quá ít' }
    ],
    correctOption: 'A',
    explanation: '$BaSO_4$ có tích số tan cực nhỏ, hoàn toàn không bị acid dạ dày $HCl$ hoà tan nên không giải phóng ion $Ba^{2+}$ độc.'
  },

  // --- 3 CÂU TÍNH TOÁN TƯ DUY ---
  {
    id: 2618,
    code: '26.18',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Cho $3,12\\ g$ kim loại $M$ thuộc nhóm IA tác dụng hoàn toàn với nước thu được $0,9916\\ L$ khí $H_2$ (đkc, $25^{\\circ}C, 1\\ bar$, $1\\ mol = 24,79\\ L$). Kim loại $M$ là (Cho $Li = 7, Na = 23, K = 39, Rb = 85$)',
    options: [
      { key: 'A', text: 'Potassium ($K$)' },
      { key: 'B', text: 'Sodium ($Na$)' },
      { key: 'C', text: 'Lithium ($Li$)' },
      { key: 'D', text: 'Rubidium ($Rb$)' }
    ],
    correctOption: 'A',
    explanation: '$n_{H_2} = 0,9916 / 24,79 = 0,04\\ mol \\Rightarrow n_M = 2 \\times 0,04 = 0,08\\ mol$. $M_M = 3,12 / 0,08 = 39\\ (g/mol) \\Rightarrow M$ là Potassium ($K$).'
  },
  {
    id: 2619,
    code: '26.19',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Hòa tan $10,0\\ g$ hỗn hợp gồm $CaCO_3$ và $KHCO_3$ vào dung dịch $HCl$ dư. Thể tích khí $CO_2$ (đkc) thu được là',
    options: [
      { key: 'A', text: '$2,479\\ L$' },
      { key: 'B', text: '$1,2395\\ L$' },
      { key: 'C', text: '$4,958\\ L$' },
      { key: 'D', text: '$3,7185\\ L$' }
    ],
    correctOption: 'A',
    explanation: 'Cả $CaCO_3$ và $KHCO_3$ đều có phân tử khối $M = 100\\ g/mol$. $n = 10 / 100 = 0,1\\ mol$. Cả hai phản ứng tỉ lệ 1:1 tạo $CO_2 \\Rightarrow n_{CO_2} = 0,1\\ mol \\Rightarrow V = 2,479\\ L$.'
  },
  {
    id: 2620,
    code: '26.20',
    difficulty: 'tinh_toan',
    difficultyLabel: 'Tính toán tư duy',
    content: 'Hòa tan $2,0\\ g$ hỗn hợp kim loại gồm $Na$ và $Ca$ vào nước thu được dung dịch $Y$ và $0,9916\\ L$ $H_2$ (đkc). Cô cạn dung dịch $Y$ thu được khối lượng chất rắn khan là',
    options: [
      { key: 'A', text: '$3,36\\ g$' },
      { key: 'B', text: '$4,72\\ g$' },
      { key: 'C', text: '$2,68\\ g$' },
      { key: 'D', text: '$5,00\\ g$' }
    ],
    correctOption: 'A',
    explanation: '$n_{H_2} = 0,9916 / 24,79 = 0,04\\ mol \\Rightarrow n_{OH^{-}} = 2 n_{H_2} = 0,08\\ mol$. $m_{rắn} = m_{kim\\ loại} + m_{OH^{-}} = 2,0 + 0,08 \\times 17 = 2,0 + 1,36 = 3,36\\ g$.'
  }
];
