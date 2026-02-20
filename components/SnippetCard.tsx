
import React from 'react';
import { HtmlSnippet } from '../types';

interface SnippetCardProps {
  snippet: HtmlSnippet;
  onPreview: (snippet: HtmlSnippet) => void;
}

export const SnippetCard: React.FC<SnippetCardProps> = ({ snippet, onPreview }) => {
  return (
    <div className="group bg-white rounded-3xl border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-12px_rgba(239,42,45,0.12)] hover:border-red-100 transition-all duration-500 overflow-hidden flex flex-col h-full">
      <div className="relative aspect-video bg-slate-50 overflow-hidden">
        <iframe
          title={snippet.title}
          srcDoc={snippet.code}
          className="w-full h-full pointer-events-none origin-top-left scale-[0.4] w-[250%] h-[250%]"
          sandbox="allow-scripts"
        />
        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-red-900/20 transition-all duration-500 flex items-center justify-center">
           <button 
             onClick={() => onPreview(snippet)}
             className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 px-6 py-3 bg-white text-red-600 rounded-xl font-bold shadow-xl transition-all duration-500 hover:bg-red-50"
           >
             바이브 미리보기
           </button>
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-2.5 py-1 bg-red-50 text-red-600 text-[10px] font-black rounded-lg uppercase tracking-wider">
            {snippet.level}
          </span>
          <span className="px-2.5 py-1 bg-orange-50 text-orange-600 text-[10px] font-black rounded-lg uppercase tracking-wider">
            {snippet.grade}
          </span>
          <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-[10px] font-black rounded-lg uppercase tracking-wider">
            {snippet.category}
          </span>
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-red-600 transition-colors line-clamp-1 leading-tight">
          {snippet.title}
        </h3>
        
        <p className="text-sm text-slate-400 mb-6 line-clamp-2 flex-1 font-medium leading-relaxed">
          {snippet.prompt}
        </p>
        
        <div className="flex items-center justify-between pt-5 border-t border-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-vibe-gradient flex items-center justify-center text-xs font-bold text-white shadow-sm">
              {snippet.teacherName[0]}
            </div>
            <div>
               <p className="text-[12px] font-bold text-slate-900 leading-none">{snippet.teacherName} 선생님</p>
               <p className="text-[10px] text-slate-400 mt-1">Creator</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              {snippet.viewCount || 0}
            </div>
            <div className="flex gap-1.5">
              {snippet.tags.slice(0, 1).map(tag => (
                <span key={tag} className="text-[11px] font-semibold text-red-400">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
