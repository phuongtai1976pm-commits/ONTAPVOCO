import React from 'react';

interface DashedFrameProps {
  children: React.ReactNode;
}

export const DashedFrame: React.FC<DashedFrameProps> = ({ children }) => {
  return (
    <div className="w-full max-w-5xl mx-auto p-3 sm:p-6 my-4">
      {/* Dashed outer border container mimicking authentic exam/quiz worksheet */}
      <div 
        className="relative bg-slate-900/90 rounded-[28px] sm:rounded-[36px] p-4 sm:p-8 border-[3.5px] border-dashed border-blue-600 shadow-2xl shadow-blue-950/40 backdrop-blur-sm transition-all duration-300"
        style={{ borderStyle: 'dashed' }}
      >
        {/* Top-right Teacher signature / Class label */}
        <div className="absolute top-4 sm:top-6 right-5 sm:right-8 text-right z-10 select-none">
          <span className="font-['Dancing_Script',cursive] text-lg sm:text-2xl font-bold text-red-500 tracking-wide drop-shadow-sm">
            Lớp học: Cô Ngọc Phượng
          </span>
        </div>

        {/* Inner Content */}
        <div className="pt-6 sm:pt-4">
          {children}
        </div>
      </div>
    </div>
  );
};
