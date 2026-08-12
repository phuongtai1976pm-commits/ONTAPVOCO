import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { ExamResult, Lesson, Question, UserAnswers, UserInfo } from '../types';
import { DashedFrame } from './DashedFrame';
import { playApplauseSound, playSadBeepSound, playVictoryFanfare } from '../utils/audio';
import { ScoreModal } from './ScoreModal';
import { ArrowLeft, RotateCcw, Award, Check, X, AlertTriangle } from 'lucide-react';
import { formatFormattedText, cleanVietnameseAccents } from '../utils/formatText';

interface Page3QuizProps {
  lesson: Lesson;
  userInfo: UserInfo;
  onBackToChapters: () => void;
}

export const Page3Quiz: React.FC<Page3QuizProps> = ({
  lesson,
  userInfo,
  onBackToChapters
}) => {
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [result, setResult] = useState<ExamResult | null>(null);
  const [showScoreModal, setShowScoreModal] = useState<boolean>(false);
  const [showUnansweredModal, setShowUnansweredModal] = useState<boolean>(false);
  const quizContainerRef = useRef<HTMLDivElement>(null);

  const totalQuestions = lesson.questions.length;
  const answeredCount = Object.keys(userAnswers).length;
  const isAllAnswered = answeredCount === totalQuestions;

  // Trigger MathJax typeset whenever questions load or submit state changes
  useEffect(() => {
    const renderMathJax = () => {
      if ((window as unknown as { MathJax?: { typesetPromise?: () => Promise<void> } }).MathJax?.typesetPromise) {
        (window as unknown as { MathJax: { typesetPromise: () => Promise<void> } }).MathJax
          .typesetPromise()
          .catch((err) => console.error('MathJax typeset error:', err));
      }
    };

    // Small delay to ensure React DOM node insertion
    const timer = setTimeout(renderMathJax, 100);
    return () => clearTimeout(timer);
  }, [lesson, isSubmitted]);

  // Handle student clicking an answer option
  const handleSelectOption = (question: Question, optionKey: 'A' | 'B' | 'C' | 'D') => {
    if (isSubmitted) return; // Locked after submission

    const isCorrect = optionKey === question.correctOption;

    setUserAnswers((prev) => ({
      ...prev,
      [question.id]: optionKey
    }));

    // Audio & Confetti interactive feedback
    if (isCorrect) {
      playApplauseSound();
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    } else {
      playSadBeepSound();
    }
  };

  // Submit test and calculate score
  const handleSubmitQuiz = () => {
    // REQUIREMENT: Only allow submission after answering ALL 20 questions
    if (!isSubmitted && !isAllAnswered) {
      setShowUnansweredModal(true);

      // Scroll to the first unanswered question
      const firstUnanswered = lesson.questions.find((q) => userAnswers[q.id] === undefined);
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

    let correctCount = 0;
    const breakdown = {
      biet: { correct: 0, total: 0 },
      hieu: { correct: 0, total: 0 },
      thuc_tien: { correct: 0, total: 0 },
      tinh_toan: { correct: 0, total: 0 }
    };

    lesson.questions.forEach((q) => {
      breakdown[q.difficulty].total += 1;
      if (userAnswers[q.id] === q.correctOption) {
        correctCount += 1;
        breakdown[q.difficulty].correct += 1;
      }
    });

    const score = correctCount * 0.5; // 0.5 pts per question, max 10
    const percentage = totalQuestions > 0 ? (correctCount / totalQuestions) * 100 : 0;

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

  // Reset quiz
  const handleResetQuiz = () => {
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
            <span>Chọn bài khác</span>
          </button>

          {/* Answered Progress Tracker */}
          <div className="flex items-center space-x-3 text-xs sm:text-sm">
            <div className="px-3 py-1 bg-slate-800/90 border border-slate-700 rounded-lg text-slate-300">
              Tiến độ: <span className="font-bold text-amber-400">{answeredCount}/{totalQuestions}</span> câu
            </div>
            <div className="text-right">
              <span className="text-slate-400 font-serif">Học sinh: </span>
              <span className="font-bold text-amber-400 font-serif">{userInfo.fullName}</span>
              <span className="text-slate-400 ml-1">({userInfo.className})</span>
            </div>
          </div>
        </div>

        {/* Page 3 Header - Matches Screenshot */}
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-4xl font-black text-slate-100 uppercase tracking-wider font-serif mb-1">
            PHIẾU KIỂM TRA 1 TIẾT
          </h1>
          <h2 className="text-lg sm:text-xl font-bold text-amber-300 font-serif">
            {cleanVietnameseAccents(lesson.title)}
          </h2>
          <p className="text-xs text-slate-400 font-serif mt-1">
            Hóa học 12 • 20 Câu trắc nghiệm (0.5đ/câu) • Yêu cầu làm đủ 20 câu để nộp bài
          </p>
        </div>

        {/* Questions List */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {lesson.questions.map((question, qIndex) => {
            const selectedOpt = userAnswers[question.id];
            const isAnswered = selectedOpt !== undefined;
            const isCorrectAnswer = selectedOpt === question.correctOption;

            return (
              <div
                key={question.id}
                id={`question-${question.id}`}
                className={`bg-slate-800/80 p-5 sm:p-7 rounded-2xl border transition-all shadow-md relative ${
                  isSubmitted
                    ? isCorrectAnswer
                      ? 'border-emerald-500/80 bg-emerald-950/20'
                      : 'border-red-500/80 bg-red-950/20'
                    : isAnswered
                    ? 'border-blue-400/80 bg-slate-800/90'
                    : 'border-slate-700/80'
                }`}
              >
                {/* Right side Dashed Circle for Correct/Incorrect Status - Exactly as in Page 3 Screenshot */}
                <div className="absolute top-5 right-5 sm:top-6 sm:right-6">
                  <div
                    className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full border-2 border-dashed flex items-center justify-center transition-all ${
                      isSubmitted
                        ? isCorrectAnswer
                          ? 'border-emerald-400 bg-emerald-900/50 text-emerald-300 scale-110 shadow-lg shadow-emerald-900/50'
                          : 'border-red-400 bg-red-900/50 text-red-300 scale-110 shadow-lg shadow-red-900/50'
                        : isAnswered
                        ? 'border-blue-400 bg-blue-900/30 text-blue-300'
                        : 'border-blue-400/70 bg-transparent text-slate-500'
                    }`}
                  >
                    {isSubmitted ? (
                      isCorrectAnswer ? (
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

                {/* Difficulty tag */}
                <div className="inline-block px-2.5 py-0.5 bg-blue-900/80 text-blue-300 border border-blue-500/40 rounded-md text-xs font-semibold mb-3">
                  Câu {qIndex + 1} [{question.code}] • {question.difficultyLabel}
                </div>

                {/* Question Text - 22px Bold constraint */}
                <div className="text-[20px] sm:text-[22px] font-bold text-slate-100 font-serif leading-snug pr-12 mb-6">
                  Câu {qIndex + 1}. <span dangerouslySetInnerHTML={{ __html: formatFormattedText(question.content) }} />
                </div>

                {/* Options List - 16px Font constraint */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[16px]">
                  {question.options.map((option) => {
                    const isSelected = selectedOpt === option.key;
                    const isCorrect = option.key === question.correctOption;

                    let optionStyle = 'bg-slate-900/80 text-slate-200 border-slate-700 hover:border-blue-400 hover:bg-slate-800';

                    if (isSubmitted) {
                      if (isCorrect) {
                        optionStyle = 'bg-emerald-900/80 border-emerald-400 text-emerald-100 font-bold ring-2 ring-emerald-500/50';
                      } else if (isSelected && !isCorrect) {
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
                        onClick={() => handleSelectOption(question, option.key)}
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

                {/* Explanation on submitted */}
                {isSubmitted && question.explanation && (
                  <div className="mt-4 p-3.5 bg-blue-950/60 border border-blue-800/60 rounded-xl text-xs sm:text-sm text-blue-200 font-serif">
                    <span className="font-bold text-amber-400">💡 Hướng dẫn giải: </span>
                    <span dangerouslySetInnerHTML={{ __html: formatFormattedText(question.explanation) }} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Control Buttons - Matches exact styling in Page 3 Screenshot */}
        <div className="mt-10 pt-6 border-t border-slate-700/60 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          {/* LÀM LẠI Button (Blue) */}
          <button
            onClick={handleResetQuiz}
            className="w-full sm:w-auto px-8 sm:px-12 py-3.5 bg-blue-600 hover:bg-blue-500 active:scale-95 text-slate-100 font-bold text-lg rounded-xl shadow-lg shadow-blue-600/30 transition-all font-serif tracking-wider uppercase flex items-center justify-center space-x-2 cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
            <span>LÀM LẠI</span>
          </button>

          {/* TÍNH ĐIỂM / KẾT QUẢ Button (Gold) */}
          <button
            onClick={handleSubmitQuiz}
            className={`w-full sm:w-auto px-8 sm:px-12 py-3.5 active:scale-95 text-slate-950 font-extrabold text-lg rounded-xl shadow-lg transition-all font-serif tracking-wider uppercase flex items-center justify-center space-x-2 cursor-pointer ${
              !isSubmitted && !isAllAnswered
                ? 'bg-amber-500/80 hover:bg-amber-400 text-slate-950 shadow-amber-500/20 opacity-90'
                : 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-amber-400/30'
            }`}
          >
            <Award className="w-5 h-5" />
            <span>
              {isSubmitted
                ? 'XEM LẠI KẾT QUẢ'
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
              ⚠️ <strong>Quy định nộp bài:</strong> Học sinh phải hoàn thành đủ <strong>{totalQuestions} câu hỏi</strong> mới được tính điểm và xem giải chi tiết.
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
        />
      )}
    </DashedFrame>
  );
};
