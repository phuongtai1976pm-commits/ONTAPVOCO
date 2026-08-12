import React, { useState } from 'react';
import { UserInfo } from '../types';
import { DashedFrame } from './DashedFrame';

interface Page1LoginProps {
  onStart: (userInfo: UserInfo) => void;
}

export const Page1Login: React.FC<Page1LoginProps> = ({ onStart }) => {
  const [fullName, setFullName] = useState('');
  const [className, setClassName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !className.trim()) {
      setError('Vui lòng nhập đầy đủ Họ và tên và Lớp để bắt đầu!');
      return;
    }
    setError('');
    onStart({
      fullName: fullName.trim(),
      className: className.trim()
    });
  };

  return (
    <DashedFrame>
      <div className="flex flex-col items-center justify-center py-6 sm:py-10 text-center max-w-xl mx-auto">
        
        {/* Main Title - Matched image format */}
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-100 uppercase tracking-wide leading-tight mb-2 font-serif">
          ÔN TẬP HÓA HỌC VÔ CƠ - HÓA 12
        </h1>
        
        <div className="text-xl sm:text-2xl font-bold text-slate-300 font-serif mb-8">
          Lớp ......
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="w-full space-y-6 text-left bg-slate-800/80 p-6 sm:p-8 rounded-2xl border border-slate-700/60 shadow-lg">
          {error && (
            <div className="p-3 bg-red-900/40 border border-red-500/50 rounded-xl text-red-300 text-sm font-medium animate-bounce">
              ⚠️ {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-lg font-bold text-slate-200 font-serif">
              Họ và tên:
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Nhập họ và tên học sinh..."
              className="w-full px-4 py-3 bg-slate-900/90 border border-slate-600 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-base transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-lg font-bold text-slate-200 font-serif">
              Lớp:
            </label>
            <input
              type="text"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              placeholder="Ví dụ: 12A1, 12A2..."
              className="w-full px-4 py-3 bg-slate-900/90 border border-slate-600 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-base transition-all"
            />
          </div>

          <div className="pt-4 flex justify-center">
            <button
              type="submit"
              className="w-full sm:w-auto px-10 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-lg rounded-xl shadow-lg shadow-amber-400/20 hover:scale-105 active:scale-95 transition-all duration-200 font-serif uppercase tracking-wider cursor-pointer"
            >
              BẮT ĐẦU
            </button>
          </div>
        </form>

        <p className="mt-8 text-xs text-slate-400 italic">
          Chương trình Trắc nghiệm Hóa học Vô cơ 12 chuẩn Danh pháp SGK mới IUPAC 2018
        </p>
      </div>
    </DashedFrame>
  );
};
