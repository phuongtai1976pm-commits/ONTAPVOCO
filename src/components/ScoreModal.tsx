import React from 'react';
import { ExamResult, UserInfo } from '../types';
import { Trophy, RefreshCw, Eye, CheckCircle2, XCircle, Award } from 'lucide-react';

interface ScoreModalProps {
  userInfo: UserInfo;
  result: ExamResult;
  lessonTitle: string;
  onRetake: () => void;
  onClose: () => void;
}

export const ScoreModal: React.FC<ScoreModalProps> = ({
  userInfo,
  result,
  lessonTitle,
  onRetake,
  onClose
}) => {
  const getFeedback = (score: number) => {
    if (score >= 9.0) return { title: 'Xuất Sắc! 🌟', msg: 'Kiến thức Hóa học Vô cơ của em thật tuyệt vời! Hãy tiếp tục phát huy nhé!' };
    if (score >= 7.0) return { title: 'Giỏi Tốt! 👍', msg: 'Em đã nắm rất chắc lý thuyết và bài tập! Ôn tập kỹ hơn ở các câu tính toán để đạt điểm tối đa.' };
    if (score >= 5.0) return { title: 'Đạt Yêu Cầu! 📖', msg: 'Em đã vượt qua bài kiểm tra. Hãy xem lại các câu trả lời sai để củng cố thêm.' };
    return { title: 'Cần Cố Gắng Hơn! 💪', msg: 'Hãy làm lại bài kiểm tra và tham khảo lý thuyết SGK để đạt kết quả tốt hơn nhé!' };
  };

  const feedback = getFeedback(result.score);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border-2 border-blue-500 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl text-slate-100 relative overflow-hidden">
        
        {/* Decorative Top Accent */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-400/20 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-blue-600/20 rounded-full blur-2xl"></div>

        {/* Trophy Header */}
        <div className="text-center relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-tr from-amber-500 to-amber-300 rounded-full text-slate-950 shadow-lg shadow-amber-500/30 mb-4 animate-bounce">
            <Trophy className="w-10 h-10" />
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-serif">
            {feedback.title}
          </h3>

          <p className="text-sm text-slate-300 font-serif mt-1">
            KẾT QUẢ PHIẾU KIỂM TRA 1 TIẾT
          </p>
          <p className="text-xs text-slate-400 font-medium">{lessonTitle}</p>
        </div>

        {/* Student Info Card */}
        <div className="my-5 bg-slate-800/90 p-4 rounded-2xl border border-slate-700 text-center font-serif">
          <div className="text-sm text-slate-400">Học sinh thực hiện:</div>
          <div className="text-lg font-bold text-slate-100">
            {userInfo.fullName} <span className="text-amber-400">({userInfo.className})</span>
          </div>
          <div className="text-xs text-red-400 font-serif italic mt-0.5">Lớp học: Cô Ngọc Phượng</div>
        </div>

        {/* Big Score Display */}
        <div className="bg-gradient-to-r from-blue-900/60 via-slate-800 to-blue-900/60 p-5 rounded-2xl border border-blue-500/40 text-center my-4">
          <div className="text-xs font-serif uppercase tracking-widest text-slate-300">Tổng điểm số đạt được</div>
          <div className="text-5xl sm:text-6xl font-black text-amber-400 font-serif my-1 drop-shadow-md">
            {result.score.toFixed(1)} <span className="text-2xl text-slate-300 font-normal">/ 10.0</span>
          </div>
          <div className="text-sm font-semibold text-blue-200">
            Đúng {result.correctCount} / {result.totalQuestions} câu ({result.percentage.toFixed(0)}%)
          </div>
        </div>

        {/* Difficulty Breakdown */}
        <div className="grid grid-cols-2 gap-2 my-4 text-xs">
          <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700 flex justify-between items-center">
            <span className="text-slate-300 font-serif">1. Nhận biết:</span>
            <span className="font-bold text-amber-300">{result.breakdown.biet.correct}/{result.breakdown.biet.total}</span>
          </div>
          <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700 flex justify-between items-center">
            <span className="text-slate-300 font-serif">2. Thông hiểu:</span>
            <span className="font-bold text-amber-300">{result.breakdown.hieu.correct}/{result.breakdown.hieu.total}</span>
          </div>
          <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700 flex justify-between items-center">
            <span className="text-slate-300 font-serif">3. Thực tiễn:</span>
            <span className="font-bold text-amber-300">{result.breakdown.thuc_tien.correct}/{result.breakdown.thuc_tien.total}</span>
          </div>
          <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700 flex justify-between items-center">
            <span className="text-slate-300 font-serif">4. Tính toán:</span>
            <span className="font-bold text-amber-300">{result.breakdown.tinh_toan.correct}/{result.breakdown.tinh_toan.total}</span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 text-center italic mb-6">
          "{feedback.msg}"
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-500 text-slate-100 font-bold rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 font-serif cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>XEM ĐÁP ÁN CHI TIẾT</span>
          </button>

          <button
            onClick={onRetake}
            className="flex-1 py-3 px-4 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 font-serif cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>LÀM LẠI BÀI</span>
          </button>
        </div>

      </div>
    </div>
  );
};
