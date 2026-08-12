export type QuestionType = 'multiple_choice' | 'true_false' | 'short_answer';
export type DifficultyLevel = 'biet' | 'hieu' | 'thuc_tien' | 'tinh_toan';

export interface BaseQuestion {
  id: number;
  code: string; // e.g. "15.1"
  difficulty: DifficultyLevel;
  difficultyLabel: 'Nhận biết' | 'Thông hiểu' | 'Vận dụng thực tiễn' | 'Tính toán tư duy';
  content: string; // LaTeX formatted text e.g. "$E^{\\circ}_{Cu^{2+}/Cu}$"
  explanation?: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type?: 'multiple_choice';
  options: {
    key: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
  correctOption: 'A' | 'B' | 'C' | 'D';
}

export interface TrueFalseSubItem {
  key: 'a' | 'b' | 'c' | 'd';
  statement: string;
  isCorrect: boolean; // true = Đúng, false = Sai
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true_false';
  tfItems: TrueFalseSubItem[];
}

export interface ShortAnswerQuestion extends BaseQuestion {
  type: 'short_answer';
  correctAnswer: string; // e.g. "0,64" or "3" or "Fe"
  acceptableAnswers?: string[]; // e.g. ["0.64", "0,64"]
}

export type Question = MultipleChoiceQuestion | TrueFalseQuestion | ShortAnswerQuestion;

export interface Lesson {
  id: number; // e.g. 15
  title: string; // e.g. "Thế điện cực và nguồn điện hoá học"
  page: number; // e.g. 67
  questions: Question[]; // Question bank for this lesson
}

export interface Chapter {
  id: number; // e.g. 5
  title: string; // e.g. "PIN ĐIỆN VÀ ĐIỆN PHÂN"
  page: number; // e.g. 67
  lessons: Lesson[];
}

export interface UserInfo {
  fullName: string;
  className: string;
}

export interface UserAnswers {
  [key: string]: any;
}

export interface ExamResult {
  totalQuestions: number;
  correctCount: number;
  score: number; // Max 10.0 (0.5 per question)
  percentage: number;
  breakdown: {
    biet: { correct: number; total: number };
    hieu: { correct: number; total: number };
    thuc_tien: { correct: number; total: number };
    tinh_toan: { correct: number; total: number };
  };
}
