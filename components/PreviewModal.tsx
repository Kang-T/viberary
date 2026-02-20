
import React, { useState, useMemo } from 'react';
import { HtmlSnippet } from '../types';
import { sanitizeAndInject } from '../services/securityService';

interface PreviewModalProps {
  snippet: HtmlSnippet | null;
  onClose: () => void;
  onRemix: (snippet: HtmlSnippet) => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({ snippet, onClose, onRemix }) => {
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  const [copied, setCopied] = useState(false);

  if (!snippet) return null;

  const handleCopy = () => {
    if (snippet.appType === 'CODE') {
      navigator.clipboard.writeText(snippet.code);
    } else {
      navigator.clipboard.writeText(snippet.externalUrl || '');
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getPreviewContent = () => {
    if (snippet.appType === 'URL') {
      return (
        <iframe
          title="External App Preview"
          src={snippet.externalUrl}
          className="w-full h-full bg-white"
          sandbox="allow-scripts allow-forms allow-modals allow-same-origin allow-popups"
        />
      );
    }

    if (snippet.appType === 'GITHUB') {
      // Convert GitHub URL to StackBlitz Embed URL
      // Example: https://github.com/user/repo -> https://stackblitz.com/github/user/repo?embed=1&view=preview
      const githubUrl = snippet.externalUrl || '';
      const stackBlitzUrl = githubUrl.replace('github.com', 'stackblitz.com/github') + '?embed=1&view=preview';

      return (
        <iframe
          title="GitHub Repo Preview"
          src={stackBlitzUrl}
          className="w-full h-full bg-white"
          allow="cross-origin-isolated"
        />
      );
    }

    // Default: CODE
    return (
      <iframe
        title="Execution Preview"
        srcDoc={sanitizeAndInject(snippet.code)}
        className="w-full h-full bg-white"
        sandbox="allow-scripts allow-forms allow-modals"
      />
    );
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-0 md:p-10">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl" onClick={onClose} />
      <div className="relative bg-white md:rounded-[2.5rem] shadow-2xl w-full h-full max-w-7xl overflow-hidden flex flex-col border border-white/10">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-6">
            <div className="flex bg-slate-100 p-1.5 rounded-2xl">
              <button
                onClick={() => setViewMode('preview')}
                className={`px-6 py-2 rounded-xl text-sm font-black transition-all ${viewMode === 'preview' ? 'bg-white shadow-md text-red-600' : 'text-slate-400 hover:text-slate-600'
                  }`}
              >
                미리보기
              </button>
              <button
                onClick={() => setViewMode('code')}
                className={`px-6 py-2 rounded-xl text-sm font-black transition-all ${viewMode === 'code' ? 'bg-white shadow-md text-red-600' : 'text-slate-400 hover:text-slate-600'
                  }`}
              >
                {snippet.appType === 'CODE' ? '소스 코드' : '링크 정보'}
              </button>
            </div>
            <h2 className="hidden sm:block text-xl font-black text-slate-900 truncate max-w-sm tracking-tight">{snippet.title}</h2>
          </div>
          <div className="flex items-center gap-4">
            {viewMode === 'code' && (
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-black hover:bg-slate-800 transition-all shadow-lg"
              >
                {copied ? '복사 완료!' : (snippet.appType === 'CODE' ? '코드 복사하기' : '링크 복사하기')}
              </button>
            )}
            <button onClick={onClose} className="p-3 hover:bg-slate-100 rounded-2xl transition-all">
              <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-50 overflow-hidden relative">
          {viewMode === 'preview' ? (
            getPreviewContent()
          ) : (
            <div className="w-full h-full overflow-auto p-10 font-mono text-sm text-slate-300 bg-slate-950">
              {snippet.appType === 'CODE' ? (
                <pre className="leading-relaxed"><code>{snippet.code}</code></pre>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
                  <p className="text-lg">
                    {snippet.appType === 'URL' ? '외부 웹사이트 링크입니다.' : 'GitHub 레포지토리 링크입니다.'}
                  </p>
                  <a
                    href={snippet.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 underline text-xl break-all max-w-2xl text-center"
                  >
                    {snippet.externalUrl}
                  </a>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Remix Button Overlay */}
        <div className="absolute bottom-10 right-10 flex gap-4">
          <button
            onClick={() => onRemix(snippet)}
            className="px-8 py-4 bg-vibe-gradient text-white font-black text-lg rounded-2xl shadow-[0_10px_40px_rgba(239,42,45,0.3)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            이 앱 리믹스하기 (Remix ⚡)
          </button>
        </div>
      </div>
    </div>
  );
};
