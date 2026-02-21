import React from 'react';

const mockTimeline = [
    {
        time: '23:00 - Prev Shift',
        nurse: 'S. Patel, RN',
        event: 'Patient admitted via ED with right flank pain.',
        type: 'admission'
    },
    {
        time: '02:00 - Update',
        nurse: 'J. Doe, RN (Current)',
        event: 'Reported mild pain (3/10). Analgesics administered.',
        type: 'intervention',
        current: true
    },
    {
        time: '08:00 - Next',
        nurse: 'Pending Assignment',
        event: 'Dr. Smith to review morning labs. Monitor vitals.',
        type: 'upcoming'
    }
];

const ShiftTimeline = () => {
    return (
        <div className="card-base p-4 md:p-6">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-5 md:mb-6 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Shift History
            </h3>

            <div className="relative border-l-2 border-slate-200 ml-3 space-y-6 pb-2">
                {mockTimeline.map((item, index) => (
                    <div key={index} className="relative pl-6">
                        <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white flex justify-center items-center
              ${item.type === 'admission' ? 'bg-slate-400' :
                                item.type === 'intervention' ? 'bg-brand-500 animate-pulse' : 'bg-amber-400'}
            `}></div>

                        <div className={`flex flex-col ${item.current ? 'bg-brand-50 p-3 -mt-2 rounded-lg border border-brand-100 shadow-sm' : ''}`}>
                            <div className="flex items-center gap-2 mb-1">
                                <span className={`text-xs font-bold ${item.current ? 'text-brand-700' : 'text-slate-500'}`}>{item.time}</span>
                                <span className="text-[10px] uppercase font-semibold text-slate-400">• {item.nurse}</span>
                            </div>
                            <p className={`text-sm ${item.current ? 'text-brand-900 font-medium' : 'text-slate-600'}`}>
                                {item.event}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ShiftTimeline;
