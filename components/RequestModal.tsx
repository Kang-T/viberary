
import React, { useState } from 'react';

interface RequestItem {
  id: string;
  title: string;
  grade: string;
  description: string;
  nickname: string;
  status: '대기중' | '제작완료';
}

const dummyRequests: RequestItem[] = [
  { id: 'req-1', title: '초등 수학 분수 퍼즐', grade: '3학년', description: '분수의 개념을 퍼즐 게임처럼 맞추면서 익히는 도구가 필요해요.', nickname: '퍼즐러', status: '대기중' },
  { id: 'req-2', title: '중등 영어 단어 랜덤 퀴즈', grade: '1학년', description: '교과서 단어를 입력하면 랜덤하게 섞어서 퀴즈로 내주는 앱을 만들어주세요.', nickname: '영어쌤', status: '제작완료' },
  { id: 'req-3', title: '유치원 동물 색칠 공부', grade: '공통', description: '동물 그림을 클릭하면 미리 지정된 색상으로 칠해지는 아주 간단한 도구입니다.', nickname: '햇살반', status: '대기중' },
  { id: 'req-4', title: '고등 물리 등가속도 시뮬레이션', grade: '2학년', description: '물체의 초기 속도와 가속도를 조절해서 운동 경로를 그래프로 보여주고 싶어요.', nickname: '뉴턴지망생', status: '제작완료' },
];

interface RequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RequestModal: React.FC<RequestModalProps> = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState('');
  const [grade, setGrade] = useState('');
  const [desc, setDesc] = useState('');
  const [nickname, setNickname] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("새로운 앱 아이디어 요청:", { title, grade, desc, nickname });
    alert("요청이 성공적으로 등록되었습니다!");
    setTitle('');
    setGrade('');
    setDesc('');
    setNickname('');
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-lg" onClick={onClose} />
      <div className="relative bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col border border-white/20">
        
        {/* Header */}
        <div className="p-8 border-b border-slate-100 flex items-center justify-between shrink-0 bg-white">
          <div>
            <h2 className="text-2xl font-black text-slate-900">💡 앱 만들어주세요!</h2>
            <p className="text-sm text-slate-400 font-medium mt-1">코딩을 몰라도 괜찮아요. 멋진 아이디어를 남겨주세요.</p>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-slate-100 rounded-2xl transition-all">
            <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50 space-y-12">
          
          {/* Section: Request Form */}
          <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
            <h3 className="text-xs font-black text-orange-500 uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-orange-500"></span>
              새로운 아이디어 제안
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 ml-1">요청 제목</label>
                  <input 
                    type="text" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="예: 분수 덧셈 게임"
                    className="w-full px-5 py-3.5 rounded-xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-orange-500 outline-none transition-all font-semibold text-sm"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 ml-1">대상 학년</label>
                  <input 
                    type="text" 
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    placeholder="예: 초등 4학년"
                    className="w-full px-5 py-3.5 rounded-xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-orange-500 outline-none transition-all font-semibold text-sm"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 ml-1">상세 설명</label>
                <textarea 
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="어떤 기능이 꼭 필요한가요? 구체적일수록 제작될 확률이 높아져요!"
                  className="w-full h-32 px-5 py-4 rounded-xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-orange-500 outline-none transition-all font-semibold text-sm resize-none leading-relaxed"
                  required
                />
              </div>
              <div className="flex items-end gap-4">
                <div className="flex-1 space-y-2">
                  <label className="text-xs font-bold text-slate-500 ml-1">닉네임</label>
                  <input 
                    type="text" 
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    placeholder="닉네임"
                    className="w-full px-5 py-3.5 rounded-xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-orange-500 outline-none transition-all font-semibold text-sm"
                    required
                  />
                </div>
                <button 
                  type="submit"
                  className="px-8 py-3.5 bg-slate-900 text-white font-black rounded-xl hover:bg-orange-600 transition-all text-sm shadow-xl shadow-slate-200"
                >
                  요청 등록하기
                </button>
              </div>
            </form>
          </section>

          {/* Section: List of Requests */}
          <section className="space-y-6">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center justify-between">
              <span>현재 올라온 아이디어 요청들</span>
              <span className="text-[10px] bg-slate-200 text-slate-500 px-2 py-0.5 rounded-full">{dummyRequests.length} 건</span>
            </h3>
            <div className="space-y-4">
              {dummyRequests.map((req) => (
                <div key={req.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 group hover:border-orange-200 transition-all">
                  <div className={`shrink-0 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                    req.status === '제작완료' ? 'bg-green-100 text-green-600' : 'bg-orange-50 text-orange-600'
                  }`}>
                    {req.status}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-slate-900">{req.title}</h4>
                      <span className="text-[10px] text-slate-400 font-bold">| {req.grade}</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-3">{req.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-400 italic">by {req.nickname}</span>
                      {req.status === '대기중' && (
                        <button className="text-[10px] font-black text-orange-400 hover:text-orange-600 flex items-center gap-1 transition-colors">
                          나도 필요해요 
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" /></svg>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
