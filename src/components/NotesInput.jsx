import React, { useState, useEffect, useRef } from 'react';

const loadingMessages = [
    "Analyzing clinical notes...",
    "Extracting key vitals...",
    "Detecting risk indicators...",
    "Structuring handoff report..."
];

const NotesInput = ({ onGenerate, isGenerating }) => {
    const [notes, setNotes] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [loadingIndex, setLoadingIndex] = useState(0);
    const recognitionRef = useRef(null);

    // Setup speech recognition
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            if (SpeechRecognition) {
                const recognition = new SpeechRecognition();
                recognition.continuous = true;
                recognition.interimResults = true;

                recognition.onresult = (event) => {
                    let currentTranscript = '';
                    for (let i = event.resultIndex; i < event.results.length; i++) {
                        currentTranscript += event.results[i][0].transcript;
                    }
                    if (currentTranscript) {
                        setNotes(prev => {
                            // Only append if it's the final result, or just replace with ongoing if interim
                            // For simplicity in prototype, we just append a space and the new thought for final results
                            const result = event.results[event.results.length - 1];
                            if (result.isFinal) {
                                return prev + (prev.endsWith(' ') ? '' : ' ') + result[0].transcript;
                            }
                            return prev;
                        });
                    }
                };

                recognition.onerror = (event) => {
                    console.error('Speech recognition error', event.error);
                    setIsRecording(false);
                };

                recognition.onend = () => {
                    setIsRecording(false);
                };

                recognitionRef.current = recognition;
            }
        }
    }, []);

    const toggleRecording = () => {
        if (isRecording) {
            recognitionRef.current?.stop();
        } else {
            recognitionRef.current?.start();
            setIsRecording(true);
        }
    };

    // Cycle loading messages when generating
    useEffect(() => {
        let interval;
        if (isGenerating) {
            setLoadingIndex(0);
            interval = setInterval(() => {
                setLoadingIndex(prev => (prev + 1) % loadingMessages.length);
            }, 1000); // Change message every second
        }
        return () => clearInterval(interval);
    }, [isGenerating]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isRecording) toggleRecording();
        if (notes.trim() && !isGenerating) {
            onGenerate(notes);
        }
    };

    return (
        <div className="card-base">
            <div className="bg-slate-50 border-b border-slate-200 px-4 md:px-6 py-3 md:py-4 flex justify-between items-center">
                <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                    Shift Notes
                </h2>

                {recognitionRef.current && (
                    <button
                        type="button"
                        onClick={toggleRecording}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full transition-all border ${isRecording ? 'bg-rose-100 text-rose-700 border-rose-200 animate-pulse' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                    >
                        {isRecording ? (
                            <>
                                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping mr-1"></span>
                                RECORDING...
                            </>
                        ) : (
                            <>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                                </svg>
                                DICTATE
                            </>
                        )}
                    </button>
                )}
            </div>

            <form onSubmit={handleSubmit} className="p-4 md:p-6">
                <div className="mb-4 text-sm md:text-base">
                    <label htmlFor="notes" className="sr-only">Clinical Notes</label>
                    <textarea
                        id="notes"
                        rows="5"
                        className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl px-3 md:px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-shadow resize-none"
                        placeholder="E.g., Patient admitted for observation. Vitals stable throughout the night. Reported mild pain (3/10) at 0200, administered prescribed analgesics. Dr. Smith to review morning labs."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        disabled={isGenerating}
                    ></textarea>
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={isGenerating || !notes.trim()}
                        className={`
              flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-sm transition-all shadow-sm w-full md:w-auto
              ${isGenerating || !notes.trim()
                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                : 'bg-brand-600 text-white hover:bg-brand-700 hover:shadow active:scale-95'}
            `}
                    >
                        {isGenerating ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-brand-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <span className="w-40 text-left truncate">{loadingMessages[loadingIndex]}</span>
                            </>
                        ) : (
                            <>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                                Generate Handoff
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default NotesInput;
