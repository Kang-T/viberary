
import React, { useState, useEffect } from 'react';
import { HtmlSnippet, Comment } from '../types';
import { sanitizeAndInject } from '../services/securityService';

interface PreviewModalProps {
  snippet: HtmlSnippet | null;
  onClose: () => void;
  onRemix: (snippet: HtmlSnippet) => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({ snippet, onClose, onRemix }) => {
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  const [copied, setCopied] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // Interaction States (Mocking actual backend data handling here)
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');

  // Reset/Load data when snippet changes
  useEffect(() => {
    if (snippet) {
      setViewMode('preview');
      setLikeCount(snippet.likes?.length || 0);
      setIsLiked(false); // Mock initial state
      setComments(snippet.comments || []);
    }
  }, [snippet]);

  if (!snippet) return null;

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const newCommentObj: Comment = {
      id: Math.random().toString(36).substr(2, 9),
      userId: 'mock-user-id',
      userName: '테스트 유저', // Would come from auth
      text: newComment.trim(),
      createdAt: Date.now()
    };

    setComments([...comments, newCommentObj]);
    setNewComment('');
  };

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
            <button
              onClick={() => setIsReportModalOpen(true)}
              title="이 앱 신고하기"
              className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
              </svg>
            </button>
            <button
              onClick={() => setIsReportModalOpen(true)}
              title="이 앱 신고하기"
              className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </button>
            <button onClick={onClose} className="p-3 hover:bg-slate-100 rounded-2xl transition-all">
              <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">

          {/* Main Preview Area */}
          <div className="flex-1 bg-slate-50 relative overflow-hidden flex flex-col border-r border-slate-100">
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

            {/* Remix Button Overlay */}
            <div className="absolute bottom-6 left-6 z-10">
              <button
                onClick={() => onRemix(snippet)}
                className="px-6 py-3 bg-vibe-gradient text-white font-black text-sm rounded-2xl shadow-xl shadow-red-500/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                이 앱 리믹스하기
              </button>
            </div>
          </div>

          {/* Sidebar Area (Interactions) */}
          <div className="w-full lg:w-[400px] bg-white flex flex-col shadow-[-10px_0_30px_rgba(0,0,0,0.03)] z-20 shrink-0">

            {/* Like Section */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <button
                onClick={handleLike}
                className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-black text-lg transition-all ${isLiked
                  ? 'bg-red-50 text-red-500 border border-red-100 scale-105'
                  : 'bg-slate-50 text-slate-400 border border-slate-100 hover:bg-slate-100'
                  }`}
              >
                <svg className={`w-6 h-6 transition-all ${isLiked ? 'scale-110 fill-current' : 'fill-transparent stroke-current stroke-[2]'}`} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {likeCount}
              </button>

              <div className="text-right">
                <p className="text-xs font-bold text-slate-400">조회수</p>
                <p className="font-black text-slate-700">{snippet.viewCount || 0}</p>
              </div>
            </div>

            {/* Comments List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                댓글 <span className="text-slate-400 font-bold">{comments.length}</span>
              </h3>

              {comments.length === 0 ? (
                <div className="text-center py-10 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-sm font-bold text-slate-400">첫 댓글을 남겨주세요!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <img
                        src={comment.userAvatar || `https://ui-avatars.com/api/?name=${comment.userName}&background=random`}
                        alt={comment.userName}
                        className="w-8 h-8 rounded-full border border-slate-200 shrink-0 mt-1"
                      />
                      <div className="flex-1 bg-slate-50 p-4 rounded-2xl rounded-tl-sm border border-slate-100">
                        <div className="flex items-baseline justify-between mb-1">
                          <span className="font-bold text-sm text-slate-800">{comment.userName}</span>
                          <span className="text-[10px] font-bold text-slate-400">
                            {new Date(comment.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{comment.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Comment Input */}
            <div className="p-4 border-t border-slate-100 bg-slate-50">
              <form onSubmit={handleAddComment} className="relative">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="따뜻한 피드백을 남겨주세요."
                  className="w-full h-24 pl-4 pr-12 pt-3 pb-3 rounded-2xl border border-slate-200 bg-white focus:border-red-500 focus:ring-4 focus:ring-red-500/10 outline-none resize-none text-sm transition-all"
                  required
                />
                <button
                  type="submit"
                  disabled={!newComment.trim()}
                  className="absolute right-3 bottom-3 p-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        snippetId={snippet.id}
      />
    </div>
  );
};
