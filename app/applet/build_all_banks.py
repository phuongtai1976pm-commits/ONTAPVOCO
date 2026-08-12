import json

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

print("Generator script template ready")
