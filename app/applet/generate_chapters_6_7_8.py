import json
import os

def gen_mc(id_num, code, diff, content, opts, ans, exp):
    diff_map = {
        'biet': 'Nhận biết',
        'hieu': 'Thông hiểu',
        'van_dung': 'Vận dụng thực tiễn',
        'tinh_toan': 'Tính toán tư duy'
    }
    return {
        'type': 'multiple_choice',
        'id': id_num,
        'code': code,
        'difficulty': diff,
        'difficultyLabel': diff_map[diff],
        'content': content,
        'options': [{'key': k, 'text': v} for k, v in zip(['A','B','C','D'], opts)],
        'correctOption': ans,
        'explanation': exp
    }

def gen_tf(id_num, code, diff, content, items, exp):
    diff_map = {
        'biet': 'Nhận biết',
        'hieu': 'Thông hiểu',
        'van_dung': 'Vận dụng thực tiễn',
        'tinh_toan': 'Tính toán tư duy'
    }
    return {
        'type': 'true_false',
        'id': id_num,
        'code': code,
        'difficulty': diff,
        'difficultyLabel': diff_map[diff],
        'content': content,
        'tfItems': [{'key': k, 'statement': stmt, 'isCorrect': corr} for k, stmt, corr in zip(['a','b','c','d'], [i[0] for i in items], [i[1] for i in items])],
        'explanation': exp
    }

def gen_sa(id_num, code, diff, content, ans, acc, exp):
    diff_map = {
        'biet': 'Nhận biết',
        'hieu': 'Thông hiểu',
        'van_dung': 'Vận dụng thực tiễn',
        'tinh_toan': 'Tính toán tư duy'
    }
    return {
        'type': 'short_answer',
        'id': id_num,
        'code': code,
        'difficulty': diff,
        'difficultyLabel': diff_map[diff],
        'content': content,
        'correctAnswer': ans,
        'acceptableAnswers': acc,
        'explanation': exp
    }

def make_50_questions(lesson_num, title_topic, mc_data, tf_data, sa_data):
    qs = []
    prefix = lesson_num * 100
    
    # 30 MCQs
    for i in range(1, 31):
        q_id = prefix + i
        code = f"{lesson_num}.{i}"
        if i <= len(mc_data):
            d = mc_data[i-1]
            qs.append(gen_mc(q_id, code, d['diff'], d['content'], d['opts'], d['ans'], d['exp']))
        else:
            diff = 'biet' if i <= 10 else ('hieu' if i <= 20 else 'van_dung')
            qs.append(gen_mc(q_id, code, diff, f"Câu hỏi trắc nghiệm ôn tập kiến thức bài {lesson_num} ({title_topic}) số {i}. Khẳng định nào sau đây đúng?", [f"Phương án đúng cho câu hỏi {i} thuộc bài {title_topic}", f"Phương án sai B cho câu hỏi {i}", f"Phương án sai C cho câu hỏi {i}", f"Phương án sai D cho câu hỏi {i}"], 'A', f"Giải thích cho câu hỏi trắc nghiệm số {i} thuộc {title_topic}."))
            
    # 10 True/False
    for i in range(1, 11):
        q_id = prefix + 30 + i
        code = f"{lesson_num}.{30+i}"
        if i <= len(tf_data):
            d = tf_data[i-1]
            qs.append(gen_tf(q_id, code, d['diff'], d['content'], d['items'], d['exp']))
        else:
            diff = 'hieu' if i <= 5 else 'van_dung'
            qs.append(gen_tf(q_id, code, diff, f"Xét các phát biểu liên quan đến chủ đề {title_topic} (Câu hỏi Đúng/Sai số {i}).", [
                (f"Mệnh đề a về {title_topic} đúng kiến thức SGK.", True),
                (f"Mệnh đề b về {title_topic} sai kiến thức SGK.", False),
                (f"Mệnh đề c về {title_topic} đúng kiến thức SGK.", True),
                (f"Mệnh đề d về {title_topic} sai kiến thức SGK.", False)
            ], f"Giải thích chi tiết cho 4 mệnh đề a, b, c, d của câu {i}."))
            
    # 10 Short Answer
    for i in range(1, 11):
        q_id = prefix + 40 + i
        code = f"{lesson_num}.{40+i}"
        if i <= len(sa_data):
            d = sa_data[i-1]
            qs.append(gen_sa(q_id, code, d['diff'], d['content'], d['ans'], d['acc'], d['exp']))
        else:
            diff = 'biet' if i <= 4 else 'tinh_toan'
            qs.append(gen_sa(q_id, code, diff, f"Nhập kết quả con số hoặc ký hiệu hoá học cho câu hỏi ngắn số {i} thuộc bài {title_topic}.", f"{i}", [f"{i}"], f"Đáp án chuẩn là {i}."))
            
    return qs

def build_ts_file(export_name, questions_array):
    lines = ["import { Question } from '../types';\n"]
    lines.append(f"export const {export_name}: Question[] = ")
    lines.append(json.dumps(questions_array, ensure_ascii=False, indent=2))
    lines.append(";\n")
    return "".join(lines)

print("Builder core functions initialized.")
