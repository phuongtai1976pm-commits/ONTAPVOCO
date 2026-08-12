import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { ExamResult, Lesson, Question, UserAnswers, UserInfo } from '../types';
import { DashedFrame } from './DashedFrame';
import { playVictoryFanfare } from '../utils/audio';
import { ScoreModal } from './ScoreModal';
import { ArrowLeft, RotateCcw, Award, Check, X, AlertTriangle, HelpCircle } from 'lucide-react';
import { formatFormattedText, cleanVietnameseAccents } from '../utils/formatText';

interface Page3QuizProps {
  lesson: Lesson;
  userInfo: UserInfo;
  onBackToChapters: () => void;
}

// Utility to shuffle and select N questions randomly from the bank
export function selectRandomQuestions(bank: Question[], count = 20): Question[] {
  if (!bank || bank.length === 0) return [];
  if (bank.length <= count) return [...bank];

  // Separate by type if possible to get a balanced representation
  const mcq = bank.filter((q) => !q.type || q.type === 'multiple_choice');
  const tf = bank.filter((q) => q.type === 'true_false');
  const sa = bank.filter((q) => q.type === 'short_answer');

  // Shuffle arrays
  const shuffle = <T,>(arr: T[]): T[] => [...arr].sort(() => Math.random() - 0.5);

  const shuffledMcq = shuffle(mcq);
  const shuffledTf = shuffle(tf);
  const shuffledSa = shuffle(sa);

  // Desired proportions for 20 questions: 12 MCQ, 4 TF, 4 SA
  let selected: Question[] = [];

  const targetSa = Math.min(shuffledSa.length, 4);
  const targetTf = Math.min(shuffledTf.length, 4);
  const targetMcq = Math.min(shuffledMcq.length, count - targetSa - targetTf);

  selected = [
    ...shuffledMcq.slice(0, targetMcq),
    ...shuffledTf.slice(0, targetTf),
    ...shuffledSa.slice(0, targetSa)
  ];

  // If still less than count, fill with remaining questions
  if (selected.length < count) {
    const selectedIds = new Set(selected.map((q) => q.id));
    const remaining = bank.filter((q) => !selectedIds.has(q.id));
    selected = [...selected, ...shuffle(remaining).slice(0, count - selected.length)];
  }

  // Final shuffle of the 20 selected questions
  return shuffle(selected);
}

export const Page3Quiz: React.FC<Page3QuizProps> = ({
  lesson,
  userInfo,
  onBackToChapters
}) => {
  // Current active 20-question exam set
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [result, setResult] = useState<ExamResult | null>(null);
  const [showScoreModal, setShowScoreModal] = useState<boolean>(false);
  const [showUnansweredModal, setShowUnansweredModal] = useState<boolean>(false);
  const quizContainerRef = useRef<HTMLDivElement>(null);

  // Initialize random 20-question exam set when lesson changes
  useEffect(() => {
    const selected = selectRandomQuestions(lesson.questions, 20);
    setActiveQuestions(selected);
    setUserAnswers({});
    setIsSubmitted(false);
    setResult(null);
    setShowScoreModal(false);
    setShowUnansweredModal(false);
  }, [lesson]);

  const totalQuestions = activeQuestions.length;

  // Check if a question is fully answered
  const isQuestionAnswered = (q: Question): boolean => {
    const qType = q.type || 'multiple_choice';
    if (qType === 'multiple_choice') {
      return userAnswers[q.id] !== undefined;
    }
    if (qType === 'true_false') {
      return (
        userAnswers[`${q.id}_a`] !== undefined &&
        userAnswers[`${q.id}_b`] !== undefined &&
        userAnswers[`${q.id}_c`] !== undefined &&
        userAnswers[`${q.id}_d`] !== undefined
      );
    }
    if (qType === 'short_answer') {
      const val = userAnswers[q.id];
      return typeof val === 'string' && val.trim().length > 0;
    }
    return false;
  };

  const answeredCount = activeQuestions.filter(isQuestionAnswered).length;
  const isAllAnswered = totalQuestions > 0 && answeredCount === totalQuestions;

  // Trigger MathJax typeset whenever questions load or submit state changes
  useEffect(() => {
    const renderMathJax = () => {
      if ((window as unknown as { MathJax?: { typesetPromise?: () => Promise<void> } }).MathJax?.typesetPromise) {
        (window as unknown as { MathJax: { typesetPromise: () => Promise<void> } }).MathJax
          .typesetPromise()
          .catch((err) => console.error('MathJax typeset error:', err));
      }
    };

    const timer = setTimeout(renderMathJax, 100);
    return () => clearTimeout(timer);
  }, [activeQuestions, isSubmitted]);

  // Handlers for student selecting/typing answers
  const handleSelectMultipleChoice = (qId: number, key: 'A' | 'B' | 'C' | 'D') => {
    if (isSubmitted) return;
    setUserAnswers((prev) => ({ ...prev, [qId]: key }));
  };

  const handleSelectTrueFalse = (qId: number, itemKey: 'a' | 'b' | 'c' | 'd', value: boolean) => {
    if (isSubmitted) return;
    setUserAnswers((prev) => ({ ...prev, [`${qId}_${itemKey}`]: value }));
  };

  const handleShortAnswerChange = (qId: number, text: string) => {
    if (isSubmitted) return;
    setUserAnswers((prev) => ({ ...prev, [qId]: text }));
  };

  // Submit test and calculate score
  const handleSubmitQuiz = () => {
    if (!isSubmitted && !isAllAnswered) {
      setShowUnansweredModal(true);

      const firstUnanswered = activeQuestions.find((q) => !isQuestionAnswered(q));
      if (firstUnanswered) {
        const el = document.getElementById(`question-${firstUnanswered.id}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
      return;
    }

    if (isSubmitted) {
      setShowScoreModal(true);
      return;
    }

    let totalScore = 0;
    let correctCount = 0;
    const breakdown = {
      biet: { correct: 0, total: 0 },
      hieu: { correct: 0, total: 0 },
      thuc_tien: { correct: 0, total: 0 },
      tinh_toan: { correct: 0, total: 0 }
    };

    activeQuestions.forEach((q) => {
      const qType = q.type || 'multiple_choice';
      breakdown[q.difficulty].total += 1;

      if (qType === 'multiple_choice') {
        const mcq = q as any;
        if (userAnswers[q.id] === mcq.correctOption) {
          totalScore += 0.5;
          correctCount += 1;
          breakdown[q.difficulty].correct += 1;
        }
      } else if (qType === 'true_false') {
        const tf = q as any;
        let correctSubItems = 0;
        tf.tfItems.forEach((item: any) => {
          if (userAnswers[`${q.id}_${item.key}`] === item.isCorrect) {
            correctSubItems += 1;
          }
        });
        const qScore = correctSubItems * 0.125; // 4 items = 0.5 pts max
        totalScore += qScore;
        if (correctSubItems === 4) {
          correctCount += 1;
          breakdown[q.difficulty].correct += 1;
        } else if (qScore >= 0.25) {
          breakdown[q.difficulty].correct += 0.5;
        }
      } else if (qType === 'short_answer') {
        const sa = q as any;
        const userVal = (userAnswers[q.id] || '').toString().trim().toLowerCase().replace(',', '.');
        const correctVal = sa.correctAnswer.toString().trim().toLowerCase().replace(',', '.');
        const acceptable = (sa.acceptableAnswers || []).map((a: string) => a.toString().trim().toLowerCase().replace(',', '.'));

        if (userVal === correctVal || acceptable.includes(userVal)) {
          totalScore += 0.5;
          correctCount += 1;
          breakdown[q.difficulty].correct += 1;
        }
      }
    });

    const score = Math.min(10.0, Math.round(totalScore * 100) / 100);
    const percentage = totalQuestions > 0 ? Math.round((score / 10.0) * 100) : 0;

    const examResult: ExamResult = {
      totalQuestions,
      correctCount,
      score,
      percentage,
      breakdown
    };

    setResult(examResult);
    setIsSubmitted(true);
    setShowScoreModal(true);

    if (score >= 8.0) {
      playVictoryFanfare();
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.5 }
      });
    }
  };

  // Reset quiz with a BRAND NEW randomized 20-question exam from the Bank!
  const handleResetQuiz = () => {
    const selected = selectRandomQuestions(lesson.questions, 20);
    setActiveQuestions(selected);
    setUserAnswers({});
    setIsSubmitted(false);
    setResult(null);
    setShowScoreModal(false);
    setShowUnansweredModal(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <DashedFrame>
      <div ref={quizContainerRef} className="py-2 sm:py-4">
        {/* Top Header Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6 pb-3 border-b border-slate-700/60">
          <button
            onClick={onBackToChapters}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm rounded-xl border border-slate-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Trở về trang chủ</span>
          </button>

          {/* Answered Progress Tracker & Question Bank Info */}
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <div className="px-3 py-1 bg-blue-950/80 border border-blue-800 rounded-lg text-blue-200 font-serif">
              Ngân hàng: <span className="font-bold text-amber-300">{lesson.questions.length} câu</span>
            </div>
            <div className="px-3 py-1 bg-slate-800/90 border border-slate-700 rounded-lg text-slate-300 font-serif">
              Đã làm: <span className="font-bold text-amber-400">{answeredCount}/{totalQuestions}</span> câu
            </div>
            <div className="text-right">
              <span className="text-slate-400 font-serif">Học sinh: </span>
              <span className="font-bold text-amber-400 font-serif">{userInfo.fullName}</span>
              <span className="text-slate-400 ml-1">({userInfo.className})</span>
            </div>
          </div>
        </div>

        {/* Page 3 Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-4xl font-black text-slate-100 uppercase tracking-wider font-serif mb-1">
            PHIẾU KIỂM TRA 1 TIẾT
          </h1>
          <h2 className="text-lg sm:text-xl font-bold text-amber-300 font-serif">
            {cleanVietnameseAccents(lesson.title)}
          </h2>
          <p className="text-xs text-slate-400 font-serif mt-1">
            Đề thi trích ngẫu nhiên 20 câu từ Ngân hàng đề ({lesson.questions.length} câu) • Đủ 3 dạng câu hỏi chuẩn Bộ GD&ĐT
          </p>
        </div>

        {/* Questions List */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {activeQuestions.map((question, qIndex) => {
            const qType = question.type || 'multiple_choice';
            const isAnswered = isQuestionAnswered(question);

            // Determine correct/incorrect overall status for the question post-submission
            let isQuestionCorrect = false;
            if (isSubmitted) {
              if (qType === 'multiple_choice') {
                isQuestionCorrect = userAnswers[question.id] === (question as any).correctOption;
              } else if (qType === 'true_false') {
                const tf = question as any;
                isQuestionCorrect = tf.tfItems.every((it: any) => userAnswers[`${question.id}_${it.key}`] === it.isCorrect);
              } else if (qType === 'short_answer') {
                const sa = question as any;
                const userVal = (userAnswers[question.id] || '').toString().trim().toLowerCase().replace(',', '.');
                const correctVal = sa.correctAnswer.toString().trim().toLowerCase().replace(',', '.');
                const acceptable = (sa.acceptableAnswers || []).map((a: string) => a.toString().trim().toLowerCase().replace(',', '.'));
                isQuestionCorrect = userVal === correctVal || acceptable.includes(userVal);
              }
            }

            return (
              <div
                key={`${question.id}-${qIndex}`}
                id={`question-${question.id}`}
                className={`bg-slate-800/80 p-5 sm:p-7 rounded-2xl border transition-all shadow-md relative ${
                  isSubmitted
                    ? isQuestionCorrect
                      ? 'border-emerald-500/80 bg-emerald-950/20'
                      : 'border-red-500/80 bg-red-950/20'
                    : isAnswered
                    ? 'border-blue-400/80 bg-slate-800/90'
                    : 'border-slate-700/80'
                }`}
              >
                {/* Right side Status Circle */}
                <div className="absolute top-5 right-5 sm:top-6 sm:right-6">
                  <div
                    className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full border-2 border-dashed flex items-center justify-center transition-all ${
                      isSubmitted
                        ? isQuestionCorrect
                          ? 'border-emerald-400 bg-emerald-900/50 text-emerald-300 scale-110 shadow-lg shadow-emerald-900/50'
                          : 'border-red-400 bg-red-900/50 text-red-300 scale-110 shadow-lg shadow-red-900/50'
                        : isAnswered
                        ? 'border-blue-400 bg-blue-900/30 text-blue-300'
                        : 'border-blue-400/70 bg-transparent text-slate-500'
                    }`}
                  >
                    {isSubmitted ? (
                      isQuestionCorrect ? (
                        <Check className="w-6 h-6 stroke-[3]" />
                      ) : (
                        <X className="w-6 h-6 stroke-[3]" />
                      )
                    ) : (
                      <span className="text-xs font-bold text-blue-300">
                        {qIndex + 1}
                      </span>
                    )}
                  </div>
                </div>

                {/* Difficulty & Type Tag */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-2.5 py-0.5 bg-blue-900/80 text-blue-300 border border-blue-500/40 rounded-md text-xs font-semibold">
                    Câu {qIndex + 1} [{question.code}] • {question.difficultyLabel}
                  </span>
                  <span className="px-2.5 py-0.5 bg-amber-950/80 text-amber-300 border border-amber-600/40 rounded-md text-xs font-bold">
                    {qType === 'multiple_choice' && 'Trắc nghiệm chọn 1'}
                    {qType === 'true_false' && 'Trắc nghiệm Đúng / Sai'}
                    {qType === 'short_answer' && 'Trả lời ngắn'}
                  </span>
                </div>

                {/* Question Text */}
                <div className="text-[19px] sm:text-[21px] font-bold text-slate-100 font-serif leading-snug pr-12 mb-5">
                  Câu {qIndex + 1}. <span dangerouslySetInnerHTML={{ __html: formatFormattedText(question.content) }} />
                </div>

                {/* DẠNG 1: MULTIPLE CHOICE */}
                {qType === 'multiple_choice' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[16px]">
                    {(question as any).options.map((option: any) => {
                      const selectedOpt = userAnswers[question.id];
                      const isSelected = selectedOpt === option.key;
                      const isCorrectOption = option.key === (question as any).correctOption;

                      let optionStyle = 'bg-slate-900/80 text-slate-200 border-slate-700 hover:border-blue-400 hover:bg-slate-800';

                      if (isSubmitted) {
                        if (isCorrectOption) {
                          optionStyle = 'bg-emerald-900/80 border-emerald-400 text-emerald-100 font-bold ring-2 ring-emerald-500/50';
                        } else if (isSelected && !isCorrectOption) {
                          optionStyle = 'bg-red-900/80 border-red-400 text-red-100 font-bold line-through opacity-90';
                        } else {
                          optionStyle = 'bg-slate-900/40 border-slate-800 text-slate-500 opacity-60';
                        }
                      } else if (isSelected) {
                        optionStyle = 'bg-blue-900/90 border-amber-400 text-amber-300 font-bold ring-2 ring-amber-400/40';
                      }

                      return (
                        <button
                          key={option.key}
                          disabled={isSubmitted}
                          onClick={() => handleSelectMultipleChoice(question.id, option.key)}
                          className={`p-3.5 sm:p-4 rounded-xl border text-left flex items-start space-x-3 transition-all cursor-pointer font-serif ${optionStyle}`}
                        >
                          <span className="font-extrabold text-base px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 shrink-0">
                            {option.key}.
                          </span>
                          <span className="leading-snug pt-0.5" dangerouslySetInnerHTML={{ __html: formatFormattedText(option.text) }} />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* DẠNG 2: TRUE / FALSE (4 phát biểu a, b, c, d) */}
                {qType === 'true_false' && (
                  <div className="space-y-3 font-serif">
                    <p className="text-xs text-slate-300 italic mb-2">
                      Xét tính Đúng / Sai của các phát biểu sau:
                    </p>
                    {(question as any).tfItems.map((item: any) => {
                      const userChoice = userAnswers[`${question.id}_${item.key}`];
                      const isCorrectItem = userChoice === item.isCorrect;

                      return (
                        <div
                          key={item.key}
                          className={`p-3.5 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition-all ${
                            isSubmitted
                              ? userChoice !== undefined
                                ? isCorrectItem
                                  ? 'bg-emerald-950/40 border-emerald-500/60 text-emerald-100'
                                  : 'bg-red-950/40 border-red-500/60 text-red-100'
                                : 'bg-slate-900/50 border-slate-700 text-slate-400'
                              : userChoice !== undefined
                              ? 'bg-slate-900/90 border-blue-400/70 text-slate-100'
                              : 'bg-slate-900/60 border-slate-700/80 text-slate-200'
                          }`}
                        >
                          <div className="flex items-start space-x-2 text-sm sm:text-base leading-relaxed">
                            <span className="font-extrabold text-amber-300">{item.key})</span>
                            <span dangerouslySetInnerHTML={{ __html: formatFormattedText(item.statement) }} />
                          </div>

                          {/* True / False Toggle Buttons */}
                          <div className="flex items-center space-x-2 shrink-0 self-end sm:self-auto">
                            <button
                              disabled={isSubmitted}
                              onClick={() => handleSelectTrueFalse(question.id, item.key, true)}
                              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                userChoice === true
                                  ? isSubmitted
                                    ? item.isCorrect
                                      ? 'bg-emerald-600 text-white ring-2 ring-emerald-400'
                                      : 'bg-red-600 text-white ring-2 ring-red-400'
                                    : 'bg-amber-400 text-slate-950 ring-2 ring-amber-300 font-extrabold'
                                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-600'
                              }`}
                            >
                              ĐÚNG
                            </button>

                            <button
                              disabled={isSubmitted}
                              onClick={() => handleSelectTrueFalse(question.id, item.key, false)}
                              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                userChoice === false
                                  ? isSubmitted
                                    ? !item.isCorrect
                                      ? 'bg-emerald-600 text-white ring-2 ring-emerald-400'
                                      : 'bg-red-600 text-white ring-2 ring-red-400'
                                    : 'bg-amber-400 text-slate-950 ring-2 ring-amber-300 font-extrabold'
                                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-600'
                              }`}
                            >
                              SAI
                            </button>

                            {/* Show correct answer label post-submission */}
                            {isSubmitted && (
                              <span
                                className={`text-xs px-2 py-1 rounded font-bold ${
                                  item.isCorrect ? 'bg-emerald-900 text-emerald-300' : 'bg-red-900 text-red-300'
                                }`}
                              >
                                Đáp án: {item.isCorrect ? 'ĐÚNG' : 'SAI'}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* DẠNG 3: SHORT ANSWER */}
                {qType === 'short_answer' && (
                  <div className="space-y-3 font-serif">
                    <p className="text-xs text-slate-300 italic mb-1">
                      Nhập đáp án số hoặc từ ngắn vào ô bên dưới:
                    </p>
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <input
                        type="text"
                        disabled={isSubmitted}
                        placeholder="Nhập kết quả (ví dụ: 0,64; 3; Fe...)"
                        value={userAnswers[question.id] || ''}
                        onChange={(e) => handleShortAnswerChange(question.id, e.target.value)}
                        className={`px-4 py-3 bg-slate-900 border rounded-xl font-mono text-base sm:text-lg focus:outline-none transition-all ${
                          isSubmitted
                            ? isQuestionCorrect
                              ? 'border-emerald-400 text-emerald-300 bg-emerald-950/40 ring-2 ring-emerald-500/50'
                              : 'border-red-400 text-red-300 bg-red-950/40 ring-2 ring-red-500/50'
                            : userAnswers[question.id]
                            ? 'border-amber-400 text-amber-300 ring-2 ring-amber-400/30'
                            : 'border-slate-600 text-slate-100 focus:border-blue-400'
                        }`}
                      />

                      {isSubmitted && (
                        <div className="px-4 py-2.5 bg-blue-950/80 border border-blue-700/60 rounded-xl text-xs sm:text-sm text-blue-200">
                          <span className="font-bold text-amber-400">Đáp án chuẩn: </span>
                          <span className="font-mono text-base text-emerald-300 font-extrabold ml-1" dangerouslySetInnerHTML={{ __html: formatFormattedText(String((question as any).correctAnswer)) }} />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Explanation on submitted */}
                {isSubmitted && question.explanation && (
                  <div className="mt-5 p-3.5 bg-blue-950/60 border border-blue-800/60 rounded-xl text-xs sm:text-sm text-blue-200 font-serif leading-relaxed">
                    <span className="font-bold text-amber-400">💡 Hướng dẫn giải chi tiết: </span>
                    <span dangerouslySetInnerHTML={{ __html: formatFormattedText(question.explanation) }} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Control Buttons */}
        <div className="mt-10 pt-6 border-t border-slate-700/60 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          {/* LÀM ĐỀ MỚI / LÀM LẠI BÀI Button */}
          <button
            onClick={handleResetQuiz}
            className="w-full sm:w-auto px-6 sm:px-8 py-3.5 bg-blue-600 hover:bg-blue-500 active:scale-95 text-slate-100 font-bold text-base sm:text-lg rounded-xl shadow-lg shadow-blue-600/30 transition-all font-serif tracking-wider uppercase flex items-center justify-center space-x-2 cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
            <span>ĐỔI ĐỀ MỚI (LÀM LẠI)</span>
          </button>

          {/* TRỜ VỀ TRANG CHỦ Button */}
          <button
            onClick={onBackToChapters}
            className="w-full sm:w-auto px-6 sm:px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-slate-100 font-extrabold text-base sm:text-lg rounded-xl shadow-lg shadow-emerald-600/30 transition-all font-serif tracking-wider uppercase flex items-center justify-center space-x-2 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>TRỜ VỀ TRANG CHỦ</span>
          </button>

          {/* TÍNH ĐIỂM / XEM LẠI BẢNG ĐIỂM Button */}
          <button
            onClick={handleSubmitQuiz}
            className={`w-full sm:w-auto px-6 sm:px-8 py-3.5 active:scale-95 text-slate-950 font-extrabold text-base sm:text-lg rounded-xl shadow-lg transition-all font-serif tracking-wider uppercase flex items-center justify-center space-x-2 cursor-pointer ${
              !isSubmitted && !isAllAnswered
                ? 'bg-amber-500/80 hover:bg-amber-400 text-slate-950 shadow-amber-500/20 opacity-90'
                : 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-amber-400/30'
            }`}
          >
            <Award className="w-5 h-5" />
            <span>
              {isSubmitted
                ? 'XEM BẢNG ĐIỂM'
                : `TÍNH ĐIỂM (${answeredCount}/${totalQuestions})`}
            </span>
          </button>
        </div>
      </div>

      {/* Unanswered Questions Strict Warning Modal */}
      {showUnansweredModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border-2 border-amber-500 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-slate-100 relative text-center">
            <div className="w-16 h-16 bg-amber-500/20 text-amber-400 border border-amber-500/40 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-10 h-10" />
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-amber-400 font-serif mb-2">
              Chưa Hoàn Thành Bài Làm!
            </h3>

            <p className="text-sm sm:text-base text-slate-200 font-serif leading-relaxed mb-4">
              Em mới trả lời <span className="text-amber-400 font-bold text-lg">{answeredCount}</span> / <span className="text-amber-400 font-bold text-lg">{totalQuestions}</span> câu hỏi.
            </p>

            <div className="p-3.5 bg-amber-950/50 border border-amber-800/60 rounded-xl text-xs sm:text-sm text-amber-200 mb-6 font-serif leading-relaxed">
              ⚠️ <strong>Quy định nộp bài:</strong> Học sinh phải hoàn thành đủ <strong>{totalQuestions} câu hỏi</strong> (gồm đủ các câu trắc nghiệm, Đúng/Sai và trả lời ngắn) mới được tính điểm và xem giải chi tiết.
            </div>

            <button
              onClick={() => setShowUnansweredModal(false)}
              className="w-full py-3.5 px-6 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-base rounded-xl shadow-lg transition-all font-serif cursor-pointer"
            >
              LÀM TIẾP CÁC CÂU CÒN LẠI (Còn {totalQuestions - answeredCount} câu)
            </button>
          </div>
        </div>
      )}

      {/* Score Popup Modal */}
      {showScoreModal && result && (
        <ScoreModal
          userInfo={userInfo}
          result={result}
          lessonTitle={lesson.title}
          onRetake={handleResetQuiz}
          onClose={() => setShowScoreModal(false)}
          onHome={onBackToChapters}
        />
      )}
    </DashedFrame>
  );
};
