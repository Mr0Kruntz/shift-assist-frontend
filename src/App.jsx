import React, { useState } from 'react';
import PatientInfo from './components/PatientInfo';
import NotesInput from './components/NotesInput';
import SummaryPanel from './components/SummaryPanel';
import PriorityHeatmap from './components/PriorityHeatmap';
import ShiftTimeline from './components/ShiftTimeline';

function App() {
  const [patient, setPatient] = useState({
    name: 'Jane Doe',
    age: 65,
    room: '402B',
    mrn: 'MRN-847291',
    codeStatus: 'Full Code',
    allergies: ['Penicillin', 'Sulfa']
  });

  const [handoffData, setHandoffData] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [viewMode, setViewMode] = useState('outgoing'); // 'outgoing' or 'incoming'

  const handleGenerateSummary = async (notes) => {
    setIsGenerating(true);
    try {
      const response = await fetch('http://localhost:8000/api/generate-handoff', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          patient_name: patient.name,
          nurse_notes: notes
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate summary');
      }

      const data = await response.json();
      setHandoffData(data);
    } catch (error) {
      console.error('Error:', error);
      // Fallback data for demo if backend is offline
      setHandoffData({
        priority: 'MEDIUM',
        status_summary: 'Connection error: Backend unreachable. Displaying fallback mockup. Patient remains stable but requires observation.',
        alerts_risks: ['Unable to reach API.'],
        pending_tasks: ['Retry system connection.']
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-3 md:p-8 font-sans transition-colors">
      <header className="mb-6 md:mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center text-white shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Shift Sign-Off</h1>
            <p className="text-sm text-brand-600 font-bold tracking-wide uppercase">AI Assistant</p>
          </div>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 self-center w-full md:w-auto mt-2 md:mt-0">
          <button
            onClick={() => setViewMode('outgoing')}
            className={`flex-1 md:flex-none px-4 py-1.5 text-sm font-semibold rounded-md transition-all ${viewMode === 'outgoing' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Outgoing
          </button>
          <button
            onClick={() => setViewMode('incoming')}
            className={`flex-1 md:flex-none px-4 py-1.5 text-sm font-semibold rounded-md transition-all ${viewMode === 'incoming' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Incoming
          </button>
        </div>

        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-white rounded-full shadow-sm border border-slate-200">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-semibold text-slate-600">System Online</span>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto">
        <div className="col-span-1 lg:col-span-4 flex flex-col gap-6">
          <PatientInfo patient={patient} />
          <PriorityHeatmap />
          <ShiftTimeline />
        </div>

        <div className="col-span-1 lg:col-span-8 flex flex-col gap-6">
          {viewMode === 'outgoing' ? (
            <>
              <NotesInput onGenerate={handleGenerateSummary} isGenerating={isGenerating} />
              {handoffData && (
                <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
                  <SummaryPanel data={handoffData} />
                </div>
              )}
            </>
          ) : (
            <div className="animate-fade-in flex flex-col gap-6">
              {handoffData ? (
                <>
                  <SummaryPanel data={handoffData} />
                </>
              ) : (
                <div className="card-base p-12 flex flex-col items-center justify-center text-center bg-slate-50 border-dashed border-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <h3 className="text-lg font-bold text-slate-700">No Handoff Active</h3>
                  <p className="text-slate-500 mt-2 max-w-sm">The outgoing nurse has not generated a handoff report for this shift yet.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div >
  );
}

export default App;
