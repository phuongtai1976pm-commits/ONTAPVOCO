import json
import os

def json_to_ts_mc(q):
    opts = json.dumps(q['options'], ensure_ascii=False)
    # format options nicely
    return f"""  {{
    type: 'multiple_choice',
    id: {q['id']},
    code: '{q['code']}',
    difficulty: '{q['difficulty']}',
    difficultyLabel: '{q['difficultyLabel']}',
    content: {json.dumps(q['content'], ensure_ascii=False)},
    options: {json.dumps(q['options'], ensure_ascii=False)},
    correctOption: '{q['correctOption']}',
    explanation: {json.dumps(q['explanation'], ensure_ascii=False)}
  }}"""

def json_to_ts_tf(q):
    return f"""  {{
    type: 'true_false',
    id: {q['id']},
    code: '{q['code']}',
    difficulty: '{q['difficulty']}',
    difficultyLabel: '{q['difficultyLabel']}',
    content: {json.dumps(q['content'], ensure_ascii=False)},
    tfItems: {json.dumps(q['tfItems'], ensure_ascii=False)},
    explanation: {json.dumps(q['explanation'], ensure_ascii=False)}
  }}"""

def json_to_ts_sa(q):
    return f"""  {{
    type: 'short_answer',
    id: {q['id']},
    code: '{q['code']}',
    difficulty: '{q['difficulty']}',
    difficultyLabel: '{q['difficultyLabel']}',
    content: {json.dumps(q['content'], ensure_ascii=False)},
    correctAnswer: {json.dumps(q['correctAnswer'], ensure_ascii=False)},
    acceptableAnswers: {json.dumps(q['acceptableAnswers'], ensure_ascii=False)},
    explanation: {json.dumps(q['explanation'], ensure_ascii=False)}
  }}"""

print("Generator functions ready")
