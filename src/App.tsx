import React, { useState } from 'react';
import { Chapter, Lesson, UserInfo } from './types';
import { inorganicCurriculum } from './data/curriculum';
import { Page1Login } from './components/Page1Login';
import { Page2Chapters } from './components/Page2Chapters';
import { Page3Quiz } from './components/Page3Quiz';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'login' | 'chapters' | 'quiz'>('login');
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  // Handle Login completion from Page 1
  const handleStartLogin = (info: UserInfo) => {
    setUserInfo(info);
    setCurrentPage('chapters');
  };

  // Handle Lesson selection from Page 2
  const handleSelectLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setCurrentPage('quiz');
  };

  // Back to Chapters page from Page 3
  const handleBackToChapters = () => {
    setCurrentPage('chapters');
  };

  // Change student user from Page 2
  const handleChangeUser = () => {
    setCurrentPage('login');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-amber-400 selection:text-slate-900">
      <main className="flex-1 px-2 sm:px-4 py-4">
        {currentPage === 'login' && (
          <Page1Login onStart={handleStartLogin} />
        )}

        {currentPage === 'chapters' && userInfo && (
          <Page2Chapters
            chapters={inorganicCurriculum}
            userInfo={userInfo}
            onSelectLesson={handleSelectLesson}
            onChangeUser={handleChangeUser}
          />
        )}

        {currentPage === 'quiz' && userInfo && selectedLesson && (
          <Page3Quiz
            lesson={selectedLesson}
            userInfo={userInfo}
            onBackToChapters={handleBackToChapters}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-slate-500 font-serif border-t border-slate-900">
        <p>ÔN TẬP HÓA HỌC VÔ CƠ - HÓA 12 • Lớp học Cô Ngọc Phượng</p>
        <p className="mt-0.5">Danh pháp Chuẩn IUPAC 2018 (SGK Kết nối tri thức - Cánh diều - Chân trời sáng tạo)</p>
      </footer>
    </div>
  );
}
