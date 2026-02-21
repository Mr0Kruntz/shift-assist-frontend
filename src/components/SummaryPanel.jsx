import React from 'react';

const PriorityBadge = ({ level }) => {
    const styles = {
        LOW: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        MEDIUM: 'bg-amber-100 text-amber-800 border-amber-200',
        HIGH: 'bg-rose-100 text-rose-800 border-rose-200 animate-pulse'
    };

    const label = level || 'MEDIUM';
    const badgeClass = styles[label] || styles.MEDIUM;

    return (
        <span className={`px-3 py-1 text-xs font-bold rounded-full border shadow-sm ${badgeClass}`}>
            {label} PRIORITY
        </span>
    );
};

const SummaryPanel = ({ data }) => {
    if (!data) return null;

    return (
        <div className="bg-white rounded-2xl shadow-lg border border-indigo-100 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-1.5 md:w-2 h-full bg-gradient-to-b from-indigo-500 to-purple-600"></div>

            <div className="bg-gradient-to-r from-indigo-50 to-white border-b border-indigo-100 px-4 md:px-8 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pl-6 md:pl-10">
                <h2 className="text-sm md:text-base font-bold text-indigo-900 flex items-center gap-1.5 md:gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    AI Structured Handoff
                </h2>
                <PriorityBadge level={data.priority} />
            </div>

            <div className="p-5 md:p-8 pl-6 md:pl-10">
                <div className="mb-6 md:mb-8">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Patient Status Summary</h3>
                    <p className="text-slate-800 font-medium text-lg leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 shadow-sm">
                        {data.status_summary}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="text-xs font-bold text-rose-600 uppercase tracking-wider mb-3 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                            Critical Alerts & Risks
                        </h3>
                        <ul className="space-y-3">
                            {data.alerts_risks && data.alerts_risks.length > 0 ? (
                                data.alerts_risks.map((alertObj, idx) => {
                                    // Handle both old string format (fallback) and new object format
                                    const alertMsg = typeof alertObj === 'string' ? alertObj : alertObj.message;
                                    const severityObj = typeof alertObj === 'string' ? 'MEDIUM' : alertObj.severity;

                                    const sevStyles = {
                                        HIGH: 'bg-rose-100/70 border-rose-300 text-rose-800',
                                        MEDIUM: 'bg-amber-100/70 border-amber-300 text-amber-800',
                                        LOW: 'bg-emerald-100/70 border-emerald-300 text-emerald-800'
                                    };
                                    const currentStyle = sevStyles[severityObj] || sevStyles.MEDIUM;

                                    return (
                                        <li key={idx} className={`flex gap-3 items-start p-3 rounded-lg border shadow-sm ${currentStyle}`}>
                                            <span className="font-bold mt-0.5">•</span>
                                            <span className="text-sm font-medium">{alertMsg}</span>
                                        </li>
                                    );
                                })
                            ) : (
                                <li className="text-sm text-slate-500 italic px-3">No critical alerts detected.</li>
                            )}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xs font-bold text-brand-600 uppercase tracking-wider mb-3 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            </svg>
                            Pending Tasks
                        </h3>
                        <ul className="space-y-3">
                            {data.pending_tasks && data.pending_tasks.length > 0 ? (
                                data.pending_tasks.map((task, idx) => (
                                    <li key={idx} className="flex gap-3 items-start bg-indigo-50/70 p-3 rounded-lg border border-indigo-100/50 shadow-sm">
                                        <div className="mt-1 w-3.5 h-3.5 rounded border-2 border-indigo-400 bg-white flex-shrink-0"></div>
                                        <span className="text-slate-800 text-sm font-medium">{task}</span>
                                    </li>
                                ))
                            ) : (
                                <li className="text-sm text-slate-500 italic px-3">No pending tasks.</li>
                            )}
                        </ul>
                    </div>
                </div>

                {data.recommended_monitoring && (
                    <div className="mt-8 pt-6 border-t border-slate-100">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            Recommended Monitoring
                        </h3>
                        <p className="text-slate-700 font-medium text-sm bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 inline-block">
                            {data.recommended_monitoring}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SummaryPanel;
