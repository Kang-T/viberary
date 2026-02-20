
import React from 'react';

interface HeroProps {
  onUploadClick: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onUploadClick, onExploreClick }) => {
  return (
    <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden bg-white">
      {/* Abstract Background Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-100 rounded-full blur-3xl opacity-30 -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-100 rounded-full blur-3xl opacity-30 -ml-20 -mb-20"></div>

      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-full text-xs font-bold mb-8 animate-bounce">
            <span className="flex h-2 w-2 rounded-full bg-red-600"></span>
            교사크리에이터협회 AI디지털교육부서 바이브코딩팀
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tighter">
            선생님의 코딩에<br />
            <span className="text-vibe-gradient italic">Vibe</span>를 더하다.
          </h1>
          <p className="text-xl text-slate-500 mb-12 leading-relaxed max-w-2xl mx-auto font-medium">
            우리는 직접 만든 HTML 학습 자산이 단순한 파일이 아닌,<br className="hidden md:block" /> 
            살아있는 수업의 에너지가 된다고 믿습니다.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <button 
              onClick={onUploadClick}
              className="w-full sm:w-auto px-10 py-5 bg-vibe-gradient text-white font-bold rounded-2xl shadow-2xl shadow-red-200 hover:scale-105 active:scale-95 transition-all duration-300 text-lg"
            >
              내 바이브 업로드하기
            </button>
            <button 
              onClick={onExploreClick}
              className="w-full sm:w-auto px-10 py-5 bg-white text-slate-900 font-bold rounded-2xl border-2 border-slate-100 hover:border-red-200 transition-all text-lg"
            >
              라이브러리 탐색
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
