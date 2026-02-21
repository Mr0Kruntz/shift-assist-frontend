import React from 'react';

const mockPatients = [
    { room: '401A', priority: 'LOW' },
    { room: '401B', priority: 'MEDIUM' },
    { room: '402B', priority: 'MEDIUM' }, // Current patient
    { room: '403A', priority: 'HIGH' },
    { room: '404A', priority: 'LOW' },
    { room: '405A', priority: 'LOW' },
    { room: '406B', priority: 'MEDIUM' },
    { room: '407B', priority: 'HIGH' }
];

const PriorityHeatmap = () => {
    const getBadgeColor = (priority) => {
        switch (priority) {
            case 'HIGH': return 'bg-rose-500 border-rose-600 animate-pulse-ring';
            case 'MEDIUM': return 'bg-amber-400 border-amber-500';
            case 'LOW': return 'bg-emerald-400 border-emerald-500';
            default: return 'bg-slate-300 border-slate-400';
        }
    };

    return (
        <div className="card-base p-4 md:p-6">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-brand-500" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                    Unit Heatmap
                </h3>
                <span className="text-xs font-semibold text-slate-500">Ward 4 East</span>
            </div>

            <div className="grid grid-cols-4 gap-2 md:gap-3">
                {mockPatients.map((patient, idx) => (
                    <div
                        key={idx}
                        className="flex flex-col items-center justify-center bg-slate-50 border border-slate-100 rounded-lg p-2 hover:bg-slate-100 transition-colors"
                    >
                        <div className={`w-3 h-3 rounded-full border mb-1.5 ${getBadgeColor(patient.priority)}`} />
                        <span className={`text-[10px] font-bold ${patient.room === '402B' ? 'text-brand-600' : 'text-slate-600'}`}>
                            {patient.room}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PriorityHeatmap;
