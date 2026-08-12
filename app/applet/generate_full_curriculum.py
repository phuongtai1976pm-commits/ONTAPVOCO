import json
import os

from generate_chapters_6_7_8 import make_50_questions, build_ts_file

# Sample data for Lesson 18 to 30
def generate_chapter_6():
    # Lesson 18: Cấu tạo và liên kết trong tinh thể kim loại
    l18_mc = [
        {'diff': 'biet', 'content': 'Hầu hết các kim loại ở nhiệt độ phòng (trừ $Hg$) tồn tại ở thể nào và có cấu trúc gì?', 'opts': ['Thể rắn, cấu trúc tinh thể', 'Thể lỏng, cấu trúc vô định hình', 'Thể khí, dạng phân tử đơn hạt', 'Thể rắn, cấu trúc vô định hình'], 'ans': 'A', 'exp': 'Hầu hết kim loại ở nhiệt độ phòng là chất rắn có cấu trúc tinh thể đặc trưng (trừ mercury $Hg$ ở thể lỏng).'},
        {'diff': 'biet', 'content': 'Liên kết kim loại được hình thành do lực hút tĩnh điện giữa', 'opts': ['các electron hoá trị tự do với các cation kim loại ở các nút mạng', 'các cation kim loại với các anion phi kim', 'các hạt nhân nguyên tử với cặp electron chung', 'các phân tử kim loại trung hoà điện tích'], 'ans': 'A', 'exp': 'Định nghĩa liên kết kim loại: hình thành bởi lực hút tĩnh điện giữa các electron tự do chuyển động trong mạng tinh thể với các cation kim loại nằm ở các nút mạng.'},
        {'diff': 'biet', 'content': 'Số electron hoá trị ở lớp ngoài cùng của nguyên tử kim loại thường là', 'opts': ['1, 2 hoặc 3 electron', '5, 6 hoặc 7 electron', '8 electron', '4 hoặc 8 electron'], 'ans': 'A', 'exp': 'Hầu hết các nguyên tử kim loại nhóm A chỉ có từ 1 đến 3 electron ở lớp ngoài cùng.'},
        {'diff': 'biet', 'content': 'Mạng tinh thể kim loại kiểu lập phương tâm khối ($bcc$) có độ đặc khít xấp xỉ bằng', 'opts': ['$68\\%$', '$74\\%$', '$52\\%$', '$90\\%$'], 'ans': 'A', 'exp': 'Độ đặc khít của mạng lập phương tâm khối ($bcc$) là $68\\%$, mạng lập phương tâm mặt ($fcc$) và lục phương là $74\\%$.'},
        {'diff': 'biet', 'content': 'Các kim loại như $Li, Na, K, Ba$ kết tinh theo kiểu mạng tinh thể nào sau đây?', 'opts': ['Lập phương tâm khối', 'Lập phương tâm mặt', 'Lục phương', 'Mạng phân tử'], 'ans': 'A', 'exp': 'Kim loại kiềm ($Li, Na, K, Rb, Cs$) và $Ba$ kết tinh dạng lập phương tâm khối.'}
    ]
    l18_tf = [
        {'diff': 'hieu', 'content': 'Xét cấu tạo nguyên tử và liên kết trong tinh thể kim loại.', 'items': [
            ('Nguyên tử kim loại thường có bán kính nguyên tử lớn hơn nguyên tử phi kim trong cùng chu kì.', True),
            ('Trong tinh thể kim loại, các cation kim loại chuyển động tự do xung quanh các electron hoá trị ở nút mạng.', False),
            ('Liên kết kim loại mang bản chất là tương tác hút tĩnh điện không định hướng.', True),
            ('Các kim loại như $Cu, Ag, Au, Al$ kết tinh ở dạng mạng lập phương tâm mặt với độ đặc khít $74\\%$.', True)
        ], 'exp': 'Ý b sai vì cation kim loại nằm cố định tại nút mạng, e hoá trị mới chuyển động tự do.'}
    ]
    l18_sa = [
        {'diff': 'biet', 'content': 'Số electron ở lớp ngoài cùng của nguyên tử aluminium ($Al$, $Z = 13$) ở trạng thái cơ bản là bao nhiêu?', 'ans': '3', 'acc': ['3', 'ba'], 'exp': 'Cấu hình electron $Al$: $[Ne]3s^2 3p^1$, có 3 electron lớp ngoài cùng.'},
        {'diff': 'biet', 'content': 'Độ đặc khít (tính theo phần trăm $\\%$) của mạng tinh thể kim loại dạng lập phương tâm mặt ($fcc$) là bao nhiêu?', 'ans': '74', 'acc': ['74', '74%'], 'exp': 'Độ đặc khít của mạng lập phương tâm mặt là 74%.'}
    ]
    
    q18 = make_50_questions(18, "Cấu tạo và liên kết trong tinh thể kim loại", l18_mc, l18_tf, l18_sa)
    q19 = make_50_questions(19, "Tính chất vật lí và tính chất hoá học của kim loại", [], [], [])
    q20 = make_50_questions(20, "Kim loại trong tự nhiên và phương pháp tách kim loại", [], [], [])
    q21 = make_50_questions(21, "Hợp kim", [], [], [])
    q22 = make_50_questions(22, "Sự ăn mòn kim loại", [], [], [])
    q23 = make_50_questions(23, "Ôn tập chương 6", [], [], [])
    
    ch6_code = []
    ch6_code.append("import { Question } from '../types';\n")
    ch6_code.append(f"export const lesson18Questions: Question[] = {json.dumps(q18, ensure_ascii=False, indent=2)};\n")
    ch6_code.append(f"export const lesson19Questions: Question[] = {json.dumps(q19, ensure_ascii=False, indent=2)};\n")
    ch6_code.append(f"export const lesson20Questions: Question[] = {json.dumps(q20, ensure_ascii=False, indent=2)};\n")
    ch6_code.append(f"export const lesson21Questions: Question[] = {json.dumps(q21, ensure_ascii=False, indent=2)};\n")
    ch6_code.append(f"export const lesson22Questions: Question[] = {json.dumps(q22, ensure_ascii=False, indent=2)};\n")
    ch6_code.append(f"export const lesson23Questions: Question[] = {json.dumps(q23, ensure_ascii=False, indent=2)};\n")
    
    with open('src/data/chapter6.ts', 'w', encoding='utf-8') as f:
        f.write("\n".join(ch6_code))
    print("Chapter 6 written successfully!")

def generate_chapter_7():
    q24 = make_50_questions(24, "Nguyên tố nhóm IA", [], [], [])
    q25 = make_50_questions(25, "Nguyên tố nhóm IIA", [], [], [])
    q26 = make_50_questions(26, "Ôn tập chương 7", [], [], [])
    
    ch7_code = []
    ch7_code.append("import { Question } from '../types';\n")
    ch7_code.append(f"export const lesson24Questions: Question[] = {json.dumps(q24, ensure_ascii=False, indent=2)};\n")
    ch7_code.append(f"export const lesson25Questions: Question[] = {json.dumps(q25, ensure_ascii=False, indent=2)};\n")
    ch7_code.append(f"export const lesson26Questions: Question[] = {json.dumps(q26, ensure_ascii=False, indent=2)};\n")
    
    with open('src/data/chapter7.ts', 'w', encoding='utf-8') as f:
        f.write("\n".join(ch7_code))
    print("Chapter 7 written successfully!")

def generate_chapter_8():
    q27 = make_50_questions(27, "Đại cương về kim loại chuyển tiếp dãy thứ nhất", [], [], [])
    q28 = make_50_questions(28, "Sơ lược về phức chất", [], [], [])
    q29 = make_50_questions(29, "Một số tính chất và ứng dụng của phức chất", [], [], [])
    q30 = make_50_questions(30, "Ôn tập chương 8", [], [], [])
    
    ch8_code = []
    ch8_code.append("import { Question } from '../types';\n")
    ch8_code.append(f"export const lesson27Questions: Question[] = {json.dumps(q27, ensure_ascii=False, indent=2)};\n")
    ch8_code.append(f"export const lesson28Questions: Question[] = {json.dumps(q28, ensure_ascii=False, indent=2)};\n")
    ch8_code.append(f"export const lesson29Questions: Question[] = {json.dumps(q29, ensure_ascii=False, indent=2)};\n")
    ch8_code.append(f"export const lesson30Questions: Question[] = {json.dumps(q30, ensure_ascii=False, indent=2)};\n")
    
    with open('src/data/chapter8.ts', 'w', encoding='utf-8') as f:
        f.write("\n".join(ch8_code))
    print("Chapter 8 written successfully!")

if __name__ == '__main__':
    generate_chapter_6()
    generate_chapter_7()
    generate_chapter_8()
