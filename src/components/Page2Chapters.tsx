import React, { useState } from 'react';
import { Chapter, Lesson, UserInfo } from '../types';
import { DashedFrame } from './DashedFrame';
import { ChevronDown, ChevronUp, BookOpen, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';

interface Page2ChaptersProps {
  chapters: Chapter[];
  userInfo: UserInfo;
  onSelectLesson: (lesson: Lesson) => void;
  onChangeUser: () => void;
}

export const Page2Chapters: React.FC<Page2ChaptersProps> = ({
  chapters,
  userInfo,
  onSelectLesson,
  onChangeUser
}) => {
  // Open Chapter 5 by default
  const [openChapterIds, setOpenChapterIds] = useState<number[]>([5]);

  const toggleChapter = (chapterId: number) => {
    setOpenChapterIds(prev =>
      prev.includes(chapterId)
        ? prev.filter(id => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  return (
    <DashedFrame>
      <div className="py-4 sm:py-6">
        {/* User bar & Back button */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-700/60">
          <div className="flex items-center space-x-2 text-slate-200">
            <span className="text-sm sm:text-base font-serif">Học sinh:</span>
            <span className="font-bold text-amber-400 text-base sm:text-lg">{userInfo.fullName}</span>
            <span className="text-slate-400 font-serif">({userInfo.className})</span>
          </div>
          
          <button
            onClick={onChangeUser}
            className="flex items-center space-x-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs sm:text-sm rounded-lg border border-slate-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Đổi thông tin</span>
          </button>
        </div>

        {/* Title with dashed underline requirement */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-serif tracking-wide inline-block relative pb-2">
            Vui lòng chọn nội dung chủ đề
            {/* Dashed underline */}
            <span className="absolute bottom-0 left-0 right-0 h-[2px] border-b-2 border-dashed border-blue-400"></span>
          </h2>
        </div>

        {/* Chapter Accordions */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {chapters.map((chapter) => {
            const isOpen = openChapterIds.includes(chapter.id);
            const totalQuestionsInChapter = chapter.lessons.reduce(
              (acc, l) => acc + l.questions.length,
              0
            );

            return (
              <div
                key={chapter.id}
                className="bg-slate-800/90 rounded-2xl border border-slate-700 overflow-hidden shadow-lg transition-all"
              >
                {/* Accordion Header */}
                <button
                  onClick={() => toggleChapter(chapter.id)}
                  className="w-full px-5 py-4 flex items-center justify-between bg-gradient-to-r from-slate-800 to-slate-800/80 hover:from-slate-750 hover:to-slate-800 text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center space-x-3 pr-4">
                    <div className="w-9 h-9 rounded-xl bg-blue-900/80 border border-blue-500/50 flex items-center justify-center text-blue-300 font-bold shrink-0">
                      Ch.{chapter.id}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-100 text-base sm:text-lg font-serif">
                        {chapter.title}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {chapter.lessons.length} bài học • Trang {chapter.page}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 shrink-0">
                    {totalQuestionsInChapter > 0 ? (
                      <span className="px-2.5 py-1 bg-amber-400/20 text-amber-300 border border-amber-400/40 rounded-full text-xs font-semibold">
                        {totalQuestionsInChapter} câu hỏi
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 bg-slate-700/60 text-slate-400 rounded-full text-xs">
                        Chờ cập nhật
                      </span>
                    )}

                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-blue-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                </button>

                {/* Accordion Content - Lesson List */}
                {isOpen && (
                  <div className="px-4 py-3 bg-slate-900/60 border-t border-slate-700/60 divide-y divide-slate-800">
                    {chapter.lessons.map((lesson) => {
                      const hasQuestions = lesson.questions.length > 0;

                      return (
                        <div
                          key={lesson.id}
                          onClick={() => hasQuestions && onSelectLesson(lesson)}
                          className={`py-3.5 px-4 rounded-xl flex items-center justify-between transition-all my-1 ${
                            hasQuestions
                              ? 'bg-slate-800/80 hover:bg-blue-950/60 border border-blue-500/30 hover:border-blue-400 cursor-pointer shadow-sm group'
                              : 'bg-slate-900/30 text-slate-500 cursor-not-allowed opacity-75'
                          }`}
                        >
                          <div className="flex items-center space-x-3 pr-3">
                            <BookOpen className={`w-5 h-5 shrink-0 ${hasQuestions ? 'text-blue-400 group-hover:scale-110 transition-transform' : 'text-slate-600'}`} />
                            <div>
                              <div className={`font-semibold text-sm sm:text-base font-serif ${hasQuestions ? 'text-slate-100 group-hover:text-amber-300' : 'text-slate-500'}`}>
                                {lesson.title}
                              </div>
                              <div className="text-xs text-slate-400">
                                SGK Hóa 12 • Trang {lesson.page}
                              </div>
                            </div>
                          </div>

                          <div className="shrink-0">
                            {hasQuestions ? (
                              <div className="flex items-center space-x-2">
                                <span className="px-3 py-1 bg-blue-600/30 text-blue-200 border border-blue-500/40 rounded-lg text-xs font-bold group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                                  {lesson.questions.length} CÂU • BẮT ĐẦU
                                </span>
                              </div>
                            ) : (
                              <div className="flex items-center space-x-1 text-slate-500 text-xs italic">
                                <AlertCircle className="w-3.5 h-3.5" />
                                <span>Chưa có câu hỏi</span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </DashedFrame>
  );
};
