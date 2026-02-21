import React, { useState } from 'react';
import { vibeService } from '../services/vibeService';

interface ReportModalProps {
    isOpen: boolean;
    onClose: () => void;
    snippetId: string;
}

const REPORT_REASONS = [
    '부적절한 내용 (욕설, 비방, 음란물 등)',
    '저작권 침해',
    '악성 스크립트 또는 피싱 링크',
    '영리 목적/홍보성 내용',
    '기타'
];

export const ReportModal: React.FC<ReportModalProps> = ({ isOpen, onClose, snippetId }) => {
    const [reason, setReason] = useState(REPORT_REASONS[0]);
    const [details, setDetails] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const session = await vibeService.getSession();
            const userId = session?.user?.id;

            const success = await vibeService.submitReport(snippetId, reason, details, userId);

            if (success) {
                alert('신고가 성공적으로 접수되었습니다. 관리자 검토 후 조치될 예정입니다.');
                onClose();
            } else {
                alert('신고 접수 중 오류가 발생했습니다. 다시 시도해 주세요.');
            }
        } catch (error) {
            console.error('Error submitting report:', error);
            alert('신고 접수 중 오류가 발생했습니다.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border border-white/20 animate-in fade-in zoom-in duration-200">

                {/* Header */}
                <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                            <span className="text-xl">🚨</span>
                        </div>
                        <div>
                            <h2 className="text-lg font-black text-slate-900 leading-tight">신고하기</h2>
                            <p className="text-xs text-slate-500 font-medium mt-0.5">안전한 환경을 위해 도움을 주셔서 감사합니다.</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5 bg-slate-50/50">
                    <div className="space-y-3">
                        <label className="text-sm font-bold text-slate-700 block">신고 사유 <span className="text-red-500">*</span></label>
                        <div className="space-y-2">
                            {REPORT_REASONS.map((r, idx) => (
                                <label key={idx} className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-white cursor-pointer hover:border-red-200 transition-colors group">
                                    <input
                                        type="radio"
                                        name="reportReason"
                                        value={r}
                                        checked={reason === r}
                                        onChange={(e) => setReason(e.target.value)}
                                        className="w-4 h-4 text-red-600 border-slate-300 focus:ring-red-600"
                                    />
                                    <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900">{r}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 block gap-2">
                            상세 내용 <span className="text-xs font-normal text-slate-400">(선택사항)</span>
                        </label>
                        <textarea
                            value={details}
                            onChange={(e) => setDetails(e.target.value)}
                            placeholder="신고 사유를 검토하는 데 도움이 될 만한 상세 내용을 적어주세요."
                            className="w-full h-24 px-4 py-3 rounded-xl border border-slate-200 bg-white shadow-sm font-medium text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none resize-none transition-all placeholder:text-slate-300"
                        />
                    </div>

                    <div className="pt-2 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-3.5 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-100 transition-colors"
                        >
                            취소
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`flex-1 px-4 py-3.5 rounded-xl text-white font-bold transition-all shadow-sm flex items-center justify-center gap-2 ${isSubmitting
                                    ? 'bg-slate-300 cursor-not-allowed'
                                    : 'bg-red-500 hover:bg-red-600 hover:shadow-md'
                                }`}
                        >
                            {isSubmitting ? '전송 중...' : '신고 접수하기'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
