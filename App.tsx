
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { vibeService } from './services/vibeService';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { UploadModal } from './components/UploadModal';
import { SnippetCard } from './components/SnippetCard';
import { PreviewModal } from './components/PreviewModal';
import { RequestModal } from './components/RequestModal';
import { HtmlSnippet, SchoolLevel } from './types';

// 6 Mock Educational Vibes as requested
const mockVibes: HtmlSnippet[] = [
  {
    id: 'vibe-1',
    title: '태양계 행성 궤도 시뮬레이터',
    description: '태양계 행성들의 궤도를 시각적으로 보여주는 시뮬레이터입니다.',
    category: '과학',
    level: SchoolLevel.ELEMENTARY,
    grade: '5학년',
    aiTool: 'Claude',
    prompt: '행성들이 태양 주위를 도는 애니메이션을 보여주고 싶어요.',
    code: '<!DOCTYPE html><html><body style="background:#000;color:#fff;display:flex;justify-content:center;align-items:center;height:100vh;margin:0;font-family:sans-serif"><div><h2 style="color:#F7941D">Solar System Vibe</h2><div style="width:100px;height:100px;background:radial-gradient(circle, #f00, #ff0);border-radius:50%;box-shadow:0 0 50px #f70"></div><p>궤도 시뮬레이션 구동 중...</p></div></body></html>',
    teacherName: '강과학',
    createdAt: Date.now() - 1000000,
    tags: ['우주', '시뮬레이션', 'Canvas'],
    viewCount: 450,
    appType: 'CODE'
  },
  {
    id: 'vibe-2',
    title: '정렬 알고리즘 시각화 도구',
    description: '버블 정렬 과정을 실시간으로 확인할 수 있는 도구입니다.',
    category: '정보',
    level: SchoolLevel.MIDDLE,
    grade: '공통',
    aiTool: 'Gemini',
    prompt: '버블 정렬이 일어나는 과정을 막대 그래프로 보여주는 코드가 필요해요.',
    code: '<!DOCTYPE html><html><body style="background:#f8fafc;padding:20px;font-family:sans-serif"><h2 style="color:#EF2A2D">Sorting Vibe</h2><div style="display:flex;align-items:flex-end;gap:5px;height:150px"><div style="width:20px;height:40px;background:#EF2A2D"></div><div style="width:20px;height:80px;background:#F7941D"></div><div style="width:20px;height:60px;background:#EF2A2D"></div><div style="width:20px;height:100px;background:#F7941D"></div></div></body></html>',
    teacherName: '이정보',
    createdAt: Date.now() - 2000000,
    tags: ['코딩', '알고리즘', '정렬'],
    viewCount: 890,
    appType: 'CODE'
  },
  {
    id: 'vibe-3',
    title: '인터랙티브 구구단 퀴즈',
    description: '초등학교 2학년을 위한 재미있는 구구단 퀴즈 앱입니다.',
    category: '수학',
    level: SchoolLevel.ELEMENTARY,
    grade: '2학년',
    aiTool: 'ChatGPT',
    prompt: '학생들이 답을 맞추면 풍선이 터지는 효과를 넣어주세요.',
    code: '<!DOCTYPE html><html><body style="text-align:center;padding-top:50px;background:#fff5f5;font-family:sans-serif"><h1 style="color:#EF2A2D">7 x 8 = ?</h1><input type="number" style="padding:10px;font-size:20px;border-radius:10px;border:2px solid #F7941D"></body></html>',
    teacherName: '박수학',
    createdAt: Date.now() - 3000000,
    tags: ['연산', '퀴즈', '초등수학'],
    viewCount: 1200,
    appType: 'CODE'
  },
  {
    id: 'vibe-4',
    title: '화학 원소 주기율표 탐험',
    description: '고등학생을 위한 인터랙티브 원소 주기율표 탐색 앱입니다.',
    category: '과학',
    level: SchoolLevel.HIGH,
    grade: '1학년',
    aiTool: 'Cursor',
    prompt: '원소를 클릭하면 상세 정보가 팝업으로 뜨는 주기율표를 만들고 싶어요.',
    code: '<!DOCTYPE html><html><body style="background:#0f172a;color:#fff;padding:20px;font-family:sans-serif"><h2>Periodic Table Vibe</h2><div style="display:grid;grid-template-columns:repeat(5, 50px);gap:5px"><div style="background:#EF2A2D;padding:10px;text-align:center">H</div><div style="background:#F7941D;padding:10px;text-align:center">He</div></div></body></html>',
    teacherName: '최화학',
    createdAt: Date.now() - 4000000,
    tags: ['화학', '주기율표', '인터랙티브'],
    viewCount: 630,
    appType: 'CODE'
  },
  {
    id: 'vibe-5',
    title: '생활 일본어 단어장',
    description: '생활 일본어 필수 단어를 익히는 플래시 카드 앱입니다.',
    category: '제2외국어',
    level: SchoolLevel.HIGH,
    grade: '공통',
    aiTool: 'v0.dev',
    prompt: '단어 카드를 뒤집으면 뜻이 나오는 플래시 카드 앱을 원해요.',
    code: '<!DOCTYPE html><html><body style="display:flex;justify-content:center;align-items:center;height:100vh;background:#fffaf0;font-family:sans-serif"><div style="width:200px;height:300px;background:#fff;border:4px solid #EF2A2D;border-radius:20px;display:flex;justify-content:center;align-items:center;font-size:40px;color:#EF2A2D;box-shadow:0 10px 20px rgba(0,0,0,0.1)">こんにちは</div></body></html>',
    teacherName: '나일본',
    createdAt: Date.now() - 5000000,
    tags: ['외국어', '일본어', '플래시카드'],
    viewCount: 310,
    appType: 'CODE'
  },
  {
    id: 'vibe-6',
    title: '동물 친구들 짝맞추기 게임',
    description: '유치원생을 위한 귀여운 동물 그림 짝맞추기 게임입니다.',
    category: '통합교과',
    level: SchoolLevel.KINDERGARTEN,
    grade: '공통',
    aiTool: 'Claude',
    prompt: '어린 아이들이 즐길 수 있는 귀여운 그림 짝맞추기 게임입니다.',
    code: '<!DOCTYPE html><html><body style="background:#fff9c4;padding:20px;text-align:center;font-family:sans-serif"><h2 style="color:#F7941D">Animal Match Vibe</h2><div style="display:grid;grid-template-columns:repeat(3, 80px);gap:10px;justify-content:center"><div style="background:#fff;height:80px;border-radius:15px;border:3px solid #F7941D">🦁</div><div style="background:#fff;height:80px;border-radius:15px;border:3px solid #F7941D">🐯</div><div style="background:#fff;height:80px;border-radius:15px;border:3px solid #F7941D">🦁</div></div></body></html>',
    teacherName: '유치원샘',
    createdAt: Date.now() - 6000000,
    tags: ['놀이', '유아교육', '게임'],
    viewCount: 1540,
    appType: 'CODE'
  }
];

const App: React.FC = () => {
  const [snippets, setSnippets] = useState<HtmlSnippet[]>([]);
  const [levelFilter, setLevelFilter] = useState<SchoolLevel>(SchoolLevel.ALL);
  const [gradeFilter, setGradeFilter] = useState('전체 학년');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'latest' | 'relevance' | 'popular'>('relevance');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [selectedSnippet, setSelectedSnippet] = useState<HtmlSnippet | null>(null);
  const [uploadInitialData, setUploadInitialData] = useState<Partial<HtmlSnippet> | null>(null);

  const libraryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadVibes();
  }, []);

  const loadVibes = async () => {
    const data = await vibeService.getVibes();
    if (data.length === 0) {
      setSnippets(mockVibes); // Fallback to mock data if DB is empty for demo purposes
    } else {
      setSnippets(data);
    }
  };

  const handleUpload = async (newSnippet: HtmlSnippet) => {
    const savedVibe = await vibeService.createVibe(newSnippet);
    if (savedVibe) {
      setSnippets(prev => [savedVibe, ...prev]);
    }
  };

  const handleOpenPreview = async (snippet: HtmlSnippet) => {
    // Optimistic update
    const updated = snippets.map(s =>
      s.id === snippet.id ? { ...s, viewCount: (s.viewCount || 0) + 1 } : s
    );
    setSnippets(updated);
    setSelectedSnippet(updated.find(s => s.id === snippet.id) || snippet);

    // DB update
    await vibeService.updateViewCount(snippet.id, (snippet.viewCount || 0) + 1);
  };

  const handleOpenUpload = (initialData: Partial<HtmlSnippet> | null = null) => {
    setUploadInitialData(initialData);
    setIsUploadModalOpen(true);
  };

  const handleRemix = (snippet: HtmlSnippet) => {
    setSelectedSnippet(null);
    handleOpenUpload({
      title: `[리믹스] ${snippet.title}`,
      description: snippet.description,
      prompt: snippet.prompt,
      code: snippet.code,
      level: snippet.level,
      grade: snippet.grade,
      category: snippet.category,
      aiTool: snippet.aiTool
    });
  };

  const handleExploreClick = () => {
    libraryRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const availableGrades = useMemo(() => {
    if (levelFilter === SchoolLevel.ALL) return ['전체 학년'];
    const gradesSet = new Set<string>(['전체 학년']);
    snippets
      .filter(s => s.level === levelFilter)
      .forEach(s => gradesSet.add(s.grade));
    return Array.from(gradesSet);
  }, [levelFilter, snippets]);

  const processedSnippets = useMemo(() => {
    let filtered = snippets.filter(s => {
      const matchesLevel = levelFilter === SchoolLevel.ALL || s.level === levelFilter;
      const matchesGrade = gradeFilter === '전체 학년' || s.grade === gradeFilter;
      const q = searchQuery.toLowerCase();
      const matchesSearch = q === '' ||
        s.title.toLowerCase().includes(q) ||
        s.prompt.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.tags.some(t => t.toLowerCase().includes(q));
      return matchesLevel && matchesGrade && matchesSearch;
    });

    const scored = filtered.map(s => {
      let score = 0;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (s.title.toLowerCase().includes(q)) score += 10;
        if (s.category.toLowerCase().includes(q)) score += 8;
        if (s.tags.some(t => t.toLowerCase().includes(q))) score += 5;
        if (s.prompt.toLowerCase().includes(q)) score += 3;
      }
      return { ...s, relevanceScore: score };
    });

    return scored.sort((a, b) => {
      if (sortOrder === 'latest') return b.createdAt - a.createdAt;
      if (sortOrder === 'popular') return (b.viewCount || 0) - (a.viewCount || 0);
      if (b.relevanceScore !== a.relevanceScore) {
        return b.relevanceScore - a.relevanceScore;
      }
      return b.createdAt - a.createdAt;
    });
  }, [snippets, levelFilter, gradeFilter, searchQuery, sortOrder]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header onRequestClick={() => setIsRequestModalOpen(true)} />

      <main className="flex-grow">
        <Hero
          onUploadClick={() => handleOpenUpload(null)}
          onExploreClick={handleExploreClick}
        />

        <section className="container mx-auto px-4 -mt-10 relative z-10 pb-20">
          <div ref={libraryRef} className="bg-white/90 backdrop-blur-2xl p-8 rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.06)] border border-white mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-4">
                <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest ml-1">Vibe Search</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="제목, 교과, 키워드 검색..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-5 py-4 rounded-2xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-red-500 outline-none transition-all font-semibold"
                  />
                  <svg className="w-5 h-5 absolute left-4 top-4.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest ml-1">Level</label>
                  <select
                    value={levelFilter}
                    onChange={(e) => {
                      setLevelFilter(e.target.value as SchoolLevel);
                      setGradeFilter('전체 학년');
                    }}
                    className="w-full px-4 py-4 rounded-2xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-red-500 outline-none font-bold text-sm appearance-none cursor-pointer"
                  >
                    {Object.values(SchoolLevel).map(level => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest ml-1">Grade</label>
                  <select
                    value={gradeFilter}
                    onChange={(e) => setGradeFilter(e.target.value)}
                    className="w-full px-4 py-4 rounded-2xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-red-500 outline-none font-bold text-sm appearance-none cursor-pointer"
                  >
                    {availableGrades.map(grade => (
                      <option key={grade} value={grade}>{grade}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest ml-1">Sort</label>
                  <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value as any)}
                    className="w-full px-4 py-4 rounded-2xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-red-500 outline-none font-bold text-sm appearance-none cursor-pointer"
                  >
                    <option value="relevance">관련성순</option>
                    <option value="latest">최신순</option>
                    <option value="popular">인기순</option>
                  </select>
                </div>
              </div>
              <div className="lg:col-span-2 py-4 flex flex-col items-center justify-center border-l border-slate-100 bg-red-50/30 rounded-2xl">
                <span className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-1">Total Vibes</span>
                <span className="text-3xl font-black text-vibe-gradient">{processedSnippets.length}</span>
              </div>
            </div>
          </div>

          {processedSnippets.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {processedSnippets.map((snippet) => (
                <SnippetCard
                  key={snippet.id}
                  snippet={snippet}
                  onPreview={handleOpenPreview}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-32 bg-white rounded-[3rem] border-4 border-dashed border-slate-100">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.051.53c-.353.332-.472.825-.345 1.28l.41 1.456a2 2 0 001.928 1.456H16.89a2 2 0 001.933-1.46l.411-1.464c.126-.452.007-.944-.345-1.275zM12 7V3m0 0l-3 3m3-3l3 3" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-2 tracking-tight">바이브를 찾을 수 없습니다</h3>
              <p className="text-slate-400 font-medium max-w-sm mx-auto">검색 조건에 맞는 결과가 없습니다. 필터를 초기화하거나 다른 검색어를 입력해 보세요.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setLevelFilter(SchoolLevel.ALL);
                  setGradeFilter('전체 학년');
                }}
                className="mt-8 px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all"
              >
                필터 초기화
              </button>
            </div>
          )}
        </section>
      </main>

      <footer className="bg-slate-950 text-white py-20 mt-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-10 bg-vibe-gradient rounded-xl flex items-center justify-center font-bold">V</div>
            <span className="text-2xl font-black tracking-tight italic">Viberary</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-lg mx-auto">
            교사크리에이터협회 AI디지털교육부서 바이브코딩팀의 핵심 사업입니다.
            선생님들의 바이브 넘치는 코딩 자산이 아이들의 미래를 바꿉니다.
          </p>
          <div className="border-t border-slate-900 mt-20 pt-10">
            <p className="text-slate-600 text-xs font-bold">© 2024 Viberary. 교사크리에이터협회 AI디지털교육부서 바이브코딩팀 Powered Platform</p>
          </div>
        </div>
      </footer>

      <UploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={handleUpload}
        initialData={uploadInitialData}
      />

      <PreviewModal
        snippet={selectedSnippet}
        onClose={() => setSelectedSnippet(null)}
        onRemix={handleRemix}
      />

      <RequestModal
        isOpen={isRequestModalOpen}
        onClose={() => setIsRequestModalOpen(false)}
      />
    </div>
  );
};

export default App;
