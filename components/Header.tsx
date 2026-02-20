
import React from 'react';

interface HeaderProps {
  onRequestClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onRequestClick }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/70 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-18 flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-vibe-gradient rounded-xl flex items-center justify-center shadow-lg shadow-red-200">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span className="text-2xl font-black text-slate-900 tracking-tight italic">Viberary</span>
        </div>
        <nav className="hidden lg:flex items-center gap-8">
          <a href="#" className="text-sm font-semibold text-slate-500 hover:text-red-500 transition-colors">라이브러리</a>
          <a href="#" className="text-sm font-semibold text-slate-500 hover:text-red-500 transition-colors">베스트 바이브</a>
          <a href="#" className="text-sm font-semibold text-slate-500 hover:text-red-500 transition-colors">바이브코딩팀</a>
        </nav>
        <div className="flex items-center gap-4">
          <button 
            onClick={onRequestClick}
            className="px-5 py-2.5 bg-white border-2 border-slate-100 text-slate-900 rounded-xl text-sm font-bold hover:border-orange-300 transition-all flex items-center gap-2"
          >
            <span className="text-orange-500">💡</span> 앱 만들어주세요
          </button>
          <button className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all">
            시작하기
          </button>
        </div>
      </div>
    </header>
  );
};
