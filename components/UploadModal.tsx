
import React, { useState, useRef, useEffect } from 'react';
import { SchoolLevel, HtmlSnippet, AppType } from '../types';
import { analyzeHtmlCode } from '../services/geminiService';
import { validateCode } from '../services/securityService';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (snippet: HtmlSnippet) => void;
  initialData?: Partial<HtmlSnippet> | null;
}

const AI_TOOLS = ['Claude', 'ChatGPT', 'Gemini', 'Cursor', 'v0.dev', '기타'];

export const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onUpload, initialData }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [schoolLevel, setSchoolLevel] = useState<SchoolLevel>(SchoolLevel.ELEMENTARY);
  const [grade, setGrade] = useState('1학년');
  const [category, setCategory] = useState('');
  const [aiTool, setAiTool] = useState('Claude');
  const [prompt, setPrompt] = useState('');
  const [code, setCode] = useState('');
  const [appType, setAppType] = useState<AppType>('CODE');
  const [externalUrl, setExternalUrl] = useState('');
  const [copyrightConsent, setCopyrightConsent] = useState(false);

  // AI Analysis States
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiTags, setAiTags] = useState<string[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Pre-fill if initialData exists (Remix feature)
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setTitle(initialData.title || '');
        setDescription(initialData.description || '');
        setSchoolLevel(initialData.level || SchoolLevel.ELEMENTARY);
        setGrade(initialData.grade || '1학년');
        setCategory(initialData.category || '');
        setAiTool(initialData.aiTool || 'Claude');
        setPrompt(initialData.prompt || '');
        setCode(initialData.code || '');
        setAppType(initialData.appType || 'CODE');
        setExternalUrl(initialData.externalUrl || '');
        setTeacherName(''); // Keep teacher name empty for remixer
        setAiTags([]);
      } else {
        resetForm();
      }
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const getGrades = (level: SchoolLevel) => {
    switch (level) {
      case SchoolLevel.KINDERGARTEN: return ['공통', '만 3세', '만 4세', '만 5세'];
      case SchoolLevel.ELEMENTARY: return ['공통', '1학년', '2학년', '3학년', '4학년', '5학년', '6학년'];
      case SchoolLevel.MIDDLE:
      case SchoolLevel.HIGH: return ['공통', '1학년', '2학년', '3학년'];
      default: return ['공통'];
    }
  };

  useEffect(() => {
    if (!initialData) {
      setGrade(getGrades(schoolLevel)[0]);
    }
  }, [schoolLevel, initialData]);

  const handleAiAnalysis = async () => {
    if (!code || code.trim().length < 10) {
      alert("분석할 소스 코드를 먼저 입력해주세요.");
      return;
    }

    setIsAnalyzing(true);
    try {
      const analysis = await analyzeHtmlCode(code);
      setDescription(analysis.summary);
      setCategory(analysis.suggestedSubject);
      setAiTags(analysis.suggestedTags);
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("AI 분석 중 오류가 발생했습니다.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!copyrightConsent) {
      alert("저작권 동의가 필요합니다.");
      return;
    }

    // Security Check
    const validation = validateCode(code);
    if (!validation.valid) {
      alert(`보안 경고: ${validation.error}`);
      return;
    }

    const finalTags = Array.from(new Set([category, aiTool, ...aiTags])).filter(Boolean);

    onUpload({
      id: Math.random().toString(36).substr(2, 9),
      appType,
      externalUrl: appType !== 'CODE' ? externalUrl : undefined,
      title,
      description,
      prompt,
      code: appType === 'CODE' ? code : '',
      level: schoolLevel,
      grade,
      category: category || '기타',
      aiTool,
      teacherName,
      createdAt: Date.now(),
      tags: finalTags,
      viewCount: 0,
    });

    resetForm();
    onClose();
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setTeacherName('');
    setSchoolLevel(SchoolLevel.ELEMENTARY);
    setCategory('');
    setAiTool('Claude');
    setPrompt('');
    setCode('');
    setAppType('CODE');
    setExternalUrl('');
    setCopyrightConsent(false);
    setAiTags([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-white rounded-[2.5rem] shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col border border-white/20">

        {/* Header */}
        <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
          <div>
            <h2 className="text-2xl font-black text-slate-900">
              {initialData ? '바이브 리믹스' : '새 바이브 업로드'}
            </h2>
            <p className="text-sm text-slate-400 font-medium">프롬프트와 코드를 함께 공유하여 교육 혁신에 기여하세요.</p>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-slate-100 rounded-2xl transition-all">
            <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs for Upload Type */}
        <div className="px-8 pt-4 pb-0 flex gap-2 border-b border-slate-100 bg-slate-50/50">
          <button
            type="button"
            onClick={() => setAppType('CODE')}
            className={`px-6 py-3 text-sm font-bold rounded-t-xl transition-all ${appType === 'CODE'
              ? 'bg-white text-red-500 border-x border-t border-slate-100 translate-y-[1px] shadow-sm'
              : 'text-slate-400 hover:text-slate-600'
              }`}
          >
            직접 코드 작성
          </button>
          <button
            type="button"
            onClick={() => setAppType('URL')}
            className={`px-6 py-3 text-sm font-bold rounded-t-xl transition-all ${appType === 'URL'
              ? 'bg-white text-blue-500 border-x border-t border-slate-100 translate-y-[1px] shadow-sm'
              : 'text-slate-400 hover:text-slate-600'
              }`}
          >
            외부 링크(URL) 연동
          </button>
          <button
            type="button"
            onClick={() => setAppType('GITHUB')}
            className={`px-6 py-3 text-sm font-bold rounded-t-xl transition-all ${appType === 'GITHUB'
              ? 'bg-white text-slate-800 border-x border-t border-slate-100 translate-y-[1px] shadow-sm'
              : 'text-slate-400 hover:text-slate-600'
              }`}
          >
            GitHub 레포지토리
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="p-8 overflow-y-auto space-y-8 bg-slate-50/30">

          {/* Section 1: Basic Info */}
          <div className="space-y-6">
            <h3 className="text-xs font-black text-red-500 uppercase tracking-widest ml-1">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">앱 제목</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="예: 인터랙티브 소화 과정 시뮬레이션"
                  className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 bg-white shadow-sm focus:border-red-500 outline-none transition-all font-semibold"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">선생님 성함</label>
                <input
                  type="text"
                  value={teacherName}
                  onChange={(e) => setTeacherName(e.target.value)}
                  placeholder="공유자 성함"
                  className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 bg-white shadow-sm focus:border-red-500 outline-none transition-all font-semibold"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">한 줄 설명</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="어떤 기능을 담은 앱인지 한 문장으로 설명해주세요."
                className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 bg-white shadow-sm focus:border-red-500 outline-none transition-all font-semibold"
                required
              />
            </div>
          </div>

          {/* Section 2: Education Category */}
          <div className="space-y-6 pt-4">
            <h3 className="text-xs font-black text-red-500 uppercase tracking-widest ml-1">Target & Category</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 ml-1">학교급</label>
                <select
                  value={schoolLevel}
                  onChange={(e) => setSchoolLevel(e.target.value as SchoolLevel)}
                  className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-100 bg-white focus:border-red-500 outline-none transition-all font-bold text-sm"
                >
                  {Object.values(SchoolLevel).filter(l => l !== SchoolLevel.ALL).map(lvl => (
                    <option key={lvl} value={lvl}>{lvl}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 ml-1">학년</label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-100 bg-white focus:border-red-500 outline-none transition-all font-bold text-sm"
                >
                  {getGrades(schoolLevel).map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 ml-1">과목</label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="예: 과학"
                  className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-100 bg-white focus:border-red-500 outline-none transition-all font-bold text-sm"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 ml-1">사용한 AI</label>
                <select
                  value={aiTool}
                  onChange={(e) => setAiTool(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-100 bg-white focus:border-red-500 outline-none transition-all font-bold text-sm"
                >
                  {AI_TOOLS.map(tool => (
                    <option key={tool} value={tool}>{tool}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Source Content */}
          <div className="space-y-6 pt-4">
            <h3 className="text-xs font-black text-red-500 uppercase tracking-widest ml-1">
              {appType === 'CODE' ? 'Prompt & Source' : appType === 'GITHUB' ? 'Repository Info' : 'External Link'}
            </h3>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-2">
                <svg className="w-4 h-4 text-orange-500" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 100-2h-1a1 1 0 100 2h1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 10-2 0v1a1 1 0 102 0V10zM8 16a1 1 0 100-2H7a1 1 0 100 2h1zM15.657 14.243a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM16 18a1 1 0 100-2h-1a1 1 0 100 2h1z" /></svg>
                핵심 프롬프트
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="AI에게 입력한 프롬프트나, 앱에 대한 추가 설명을 적어주세요."
                className="w-full h-40 px-6 py-5 rounded-[1.5rem] border-2 border-slate-100 bg-white shadow-sm font-medium text-sm focus:border-red-500 outline-none resize-none transition-all leading-relaxed"
                required
              />
            </div>

            {appType === 'CODE' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-2">
                    <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                    소스 코드 (HTML)
                  </label>
                  <button
                    type="button"
                    onClick={handleAiAnalysis}
                    disabled={isAnalyzing}
                    className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 shadow-sm ${isAnalyzing
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : 'bg-vibe-gradient text-white hover:scale-105 active:scale-95'
                      }`}
                  >
                    {isAnalyzing ? (
                      <>
                        <svg className="animate-spin h-3 w-3 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        AI가 분석 중...
                      </>
                    ) : (
                      <>✨ AI로 앱 정보 자동 분석하기</>
                    )}
                  </button>
                </div>
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="완성된 HTML 코드를 붙여넣어주세요."
                  className="w-full h-64 px-6 py-5 rounded-[1.5rem] border-2 border-slate-100 bg-white shadow-sm font-mono text-sm focus:border-red-500 outline-none resize-none transition-all"
                  required
                />

                {aiTags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-1 mt-1.5">Suggested Tags:</span>
                    {aiTags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 bg-red-50 text-red-500 text-[10px] font-bold rounded-full border border-red-100">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {(appType === 'URL' || appType === 'GITHUB') && (
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-2">
                  <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                  {appType === 'URL' ? '외부 사이트 URL' : 'GitHub 레포지토리 URL'}
                </label>
                <input
                  type="url"
                  value={externalUrl}
                  onChange={(e) => setExternalUrl(e.target.value)}
                  placeholder={appType === 'URL' ? "https://example.com" : "https://github.com/username/repository"}
                  className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 bg-white shadow-sm focus:border-blue-500 outline-none transition-all font-medium text-sm"
                  required
                />
                <p className="text-xs text-slate-400 ml-1">
                  {appType === 'URL'
                    ? 'iframe을 허용하는 사이트만 미리보기가 가능합니다.'
                    : '공개(Public) 레포지토리만 연동할 수 있습니다.'}
                </p>
              </div>
            )}
          </div>

          {/* Section 4: Consent */}
          <div className="pt-4 border-t border-slate-100">
            <label className="flex items-start gap-3 cursor-pointer group">
              <div className="relative flex items-center mt-0.5">
                <input
                  type="checkbox"
                  checked={copyrightConsent}
                  onChange={(e) => setCopyrightConsent(e.target.checked)}
                  className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border-2 border-slate-200 transition-all checked:border-red-500 checked:bg-red-500"
                />
                <svg className="absolute h-3.5 w-3.5 text-white opacity-0 peer-checked:opacity-100 left-0.5 top-0.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" /></svg>
              </div>
              <span className="text-sm font-bold text-slate-600 group-hover:text-slate-900 transition-colors">
                본 코드를 누구나 교육용으로 무료 수정 및 배포하는 것에 동의합니다 (CCL)
              </span>
            </label>
          </div>

          {/* Footer Actions */}
          <div className="pt-6 pb-4 flex gap-4">
            <button
              type="submit"
              className="flex-1 py-5 px-8 rounded-2xl text-white font-black text-xl transition-all shadow-2xl shadow-red-200 bg-vibe-gradient hover:scale-[1.02] active:scale-95"
            >
              {initialData ? '리믹스 업로드하기' : '바이브 업로드하기'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-8 py-5 rounded-2xl border-2 border-slate-200 text-slate-500 font-bold hover:bg-slate-50 transition-all"
            >
              취소
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
