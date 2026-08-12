export type DifficultyLevel = 'biet' | 'hieu' | 'thuc_tien' | 'tinh_toan';

export interface Question {
  id: number;
  code: string; // e.g. "15.1"
  difficulty: DifficultyLevel;
  difficultyLabel: 'Nhận biết' | 'Thông hiểu' | 'Vận dụng thực tiễn' | 'Tính toán tư duy';
  content: string; // LaTeX formatted text e.g. "$E^{\\circ}_{Cu^{2+}/Cu}$"
  options: {
    key: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
  correctOption: 'A' | 'B' | 'C' | 'D';
  explanation?: string;
}

export interface Lesson {
  id: number; // e.g. 15
  title: string; // e.g. "Thế điện cực và nguồn điện hoá học"
  page: number; // e.g. 67
  questions: Question[];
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
  [questionId: number]: 'A' | 'B' | 'C' | 'D';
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
