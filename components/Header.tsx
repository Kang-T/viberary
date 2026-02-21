
import React from 'react';

interface HeaderProps {
  onRequestClick: () => void;
  user: any; // Supabase user object
  onLogin: () => void;
  onLogout: () => void;
  onMyPageClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onRequestClick, user, onLogin, onLogout, onMyPageClick }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur-xl transition-all">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between py-3">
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

          {user ? (
            <div className="flex items-center gap-4 ml-2 group relative">
              <button
                onClick={onMyPageClick}
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 text-sm font-bold text-slate-600 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                내 바이브 관리
              </button>

              <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>

              <div className="flex items-center gap-3 cursor-pointer p-1.5 pr-4 rounded-full border border-slate-100 hover:border-slate-200 hover:shadow-sm transition-all bg-white">
                <img
                  src={user.user_metadata?.avatar_url || `https://ui-avatars.com/api/?name=${user.email}&background=random`}
                  alt="Profile"
                  className="w-8 h-8 rounded-full border border-slate-200"
                />
                <span className="text-sm font-bold text-slate-700 hidden sm:block max-w-[100px] truncate">
                  {user.user_metadata?.full_name || user.email?.split('@')[0]}
                </span>

                {/* Logout Tooltip/Dropdown on Hover */}
                <div className="absolute right-0 top-full pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-2 w-48 flex flex-col gap-1">
                    <button
                      onClick={onMyPageClick}
                      className="sm:hidden w-full text-left px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-red-500 rounded-xl transition-colors flex items-center gap-2"
                    >
                      내 바이브 관리
                    </button>
                    <button
                      onClick={onLogout}
                      className="w-full text-left px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl transition-colors flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                      로그아웃
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={onLogin}
              className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all flex items-center gap-2"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Google 로그인
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
