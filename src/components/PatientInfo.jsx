import React from 'react';

const PatientInfo = ({ patient }) => {
    return (
        <div className="card-base">
            <div className="bg-slate-50 border-b border-slate-200 px-4 md:px-6 py-3 md:py-4 flex justify-between items-center">
                <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Patient Information</h2>
                <span className="bg-white text-xs font-semibold px-2 py-1 rounded shadow-sm border border-slate-200 text-slate-600">
                    Room {patient.room}
                </span>
            </div>

            <div className="p-4 md:p-6 flex-1 flex flex-col justify-center">
                <div className="flex items-center gap-3 md:gap-4 mb-5 md:mb-6">
                    <div className="w-16 h-16 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-2xl font-bold shadow-inner">
                        {patient.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900">{patient.name}</h3>
                        <p className="text-sm font-medium text-slate-500">{patient.age} yrs • {patient.mrn}</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
                    <div>
                        <p className="text-slate-500 font-medium text-xs uppercase mb-1">Code Status</p>
                        <p className="font-semibold text-slate-800 bg-slate-100 inline-block px-2 py-0.5 rounded">{patient.codeStatus}</p>
                    </div>

                    <div>
                        <p className="text-slate-500 font-medium text-xs uppercase mb-1">Allergies</p>
                        <div className="flex flex-wrap gap-1">
                            {patient.allergies.map((allergy, i) => (
                                <span key={i} className="font-semibold text-rose-700 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded text-xs">
                                    {allergy}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientInfo;
