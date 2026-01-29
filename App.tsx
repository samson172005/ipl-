
import React, { useState, useEffect, useRef } from 'react';
import { MatchInput, AnalysisResult, LoadingPhase } from './types';
import { analyzeMatch, getUpcomingMatch } from './services/geminiService';
import AnalysisDisplay from './components/AnalysisDisplay';
import { TEAM_DATA, VENUE_STATS } from './data';

const IPL_TEAMS = Object.keys(TEAM_DATA);

const VENUES = [
  'Wankhede Stadium, Mumbai',
  'M. Chinnaswamy Stadium, Bengaluru',
  'MA Chidambaram Stadium, Chennai',
  'Narendra Modi Stadium, Ahmedabad',
  'Eden Gardens, Kolkata',
  'Arun Jaitley Stadium, Delhi',
  'HPCA Stadium, Dharamshala',
  'BRSABV Ekana Stadium, Lucknow',
  'Rajiv Gandhi Intl. Stadium, Hyderabad',
  'PCA IS Bindra Stadium, Mohali',
  'Sawai Mansingh Stadium, Jaipur'
];

const PITCH_TYPES = ['Flat/Batting Friendly', 'Green/Pace Friendly', 'Dry/Spin Friendly', 'Slow/Grippy', 'Balanced'];
const WEATHER_TYPES = ['Clear Skies', 'Humid/Sweaty', 'Cloudy/Overcast', 'Hot/Dry', 'Likelihood of Rain'];

const TeamSelect = ({ value, onChange, label }: { value: string, onChange: (val: string) => void, label: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const teamShort = TEAM_DATA[value]?.shortName || value.substring(0, 3).toUpperCase();
  const teamColor = TEAM_DATA[value]?.color || '#cbd5e1';

  return (
    <div className="relative" ref={containerRef}>
      <label className="block text-[10px] font-black text-slate-400 dark:text-slate-600 uppercase mb-2 tracking-[0.2em]">{label}</label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-4 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700/50 rounded-2xl p-4 text-sm focus:ring-4 focus:ring-blue-500/10 outline-none transition-all hover:bg-slate-50 dark:hover:bg-slate-750 shadow-sm"
      >
        <div 
          className="w-12 h-12 flex-shrink-0 rounded-xl flex items-center justify-center font-black text-white text-xs shadow-lg"
          style={{ backgroundColor: teamColor }}
        >
          {teamShort}
        </div>
        <div className="flex-1 text-left">
          <span className="block font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">{value}</span>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{TEAM_DATA[value]?.homeGround.split(',')[1] || 'Global Team'}</span>
        </div>
        <svg className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl max-h-80 overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
          <div className="p-2 space-y-1">
            {IPL_TEAMS.map((team) => (
              <button
                key={team}
                type="button"
                onClick={() => {
                  onChange(team);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 p-3 rounded-xl text-sm transition-all text-left ${value === team ? 'bg-blue-600/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800'}`}
              >
                <div 
                  className="w-10 h-10 flex-shrink-0 rounded-lg flex items-center justify-center font-black text-white text-[10px] shadow-sm"
                  style={{ backgroundColor: TEAM_DATA[team]?.color || '#94a3b8' }}
                >
                  {TEAM_DATA[team]?.shortName || team.substring(0, 3).toUpperCase()}
                </div>
                <div className="flex-1">
                  <span className={`block font-black uppercase tracking-tight ${value === team ? 'text-blue-600 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300'}`}>{team}</span>
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{TEAM_DATA[team].homeGround.split(',')[1]}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const VenueSelect = ({ value, onChange, label }: { value: string, onChange: (val: string) => void, label: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      <label className="block text-[10px] font-black text-slate-400 dark:text-slate-600 uppercase mb-2 tracking-[0.2em]">{label}</label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700/50 rounded-2xl p-4 text-sm focus:ring-4 focus:ring-blue-500/10 outline-none transition-all hover:bg-slate-50 dark:hover:bg-slate-750 shadow-sm"
      >
        <span className="font-black text-slate-900 dark:text-slate-100 uppercase truncate pr-2">{value}</span>
        <svg className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
          <div className="p-2 space-y-1">
            {VENUES.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => {
                  onChange(v);
                  setIsOpen(false);
                }}
                className={`w-full p-3 rounded-xl text-xs transition-all text-left uppercase font-black ${value === v ? 'bg-blue-600/10 text-blue-600' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const LoadingVisual = ({ phase }: { phase: LoadingPhase }) => {
  const getPhaseText = () => {
    switch (phase) {
      case LoadingPhase.ANALYZING: return "Crunching Team Form...";
      case LoadingPhase.PREDICTING: return "Simulating Match Outcomes...";
      case LoadingPhase.FINALIZING: return "Synthesizing AI Verdict...";
      default: return "Initializing...";
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
      <div className="relative w-64 h-64 flex items-center justify-center mb-8">
        <div className="absolute inset-0 border-4 border-blue-600/10 rounded-full"></div>
        <div className="absolute inset-0 border-t-4 border-blue-600 rounded-full animate-spin"></div>
        <div className="w-24 h-24 bg-blue-600/10 rounded-3xl border-2 border-blue-500/40 flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.2)] animate-pulse relative z-10">
          <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
      </div>
      <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-2">{getPhaseText()}</h3>
      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest animate-pulse">This usually takes 20-30 seconds</p>
    </div>
  );
};

const App: React.FC = () => {
  const [hasKey, setHasKey] = useState<boolean>(true);
  const [showSquads, setShowSquads] = useState<boolean>(false);
  const [input, setInput] = useState<MatchInput>({
    team1: 'Mumbai Indians',
    team2: 'Chennai Super Kings',
    venue: 'Wankhede Stadium, Mumbai',
    pitchType: 'Balanced',
    weather: 'Clear Skies'
  });

  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loadingPhase, setLoadingPhase] = useState<LoadingPhase>(LoadingPhase.IDLE);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkKey = async () => {
      const selected = await window.aistudio.hasSelectedApiKey();
      setHasKey(selected);
    };
    checkKey();
  }, []);

  const handleOpenKeyDialog = async () => {
    await window.aistudio.openSelectKey();
    setHasKey(true);
    setError(null);
  };

  const handleAnalyze = async () => {
    setLoadingPhase(LoadingPhase.ANALYZING);
    setError(null);
    
    try {
      const result = await analyzeMatch(input);
      setAnalysis(result);
    } catch (err: any) {
      if (err.message === "QUOTA_EXHAUSTED" || err.message === "API_KEY_NOT_FOUND_OR_INVALID") {
        setHasKey(false);
        setError("API Quota Exhausted. Please select a paid key with billing enabled.");
      } else {
        setError(err.message || 'Analysis failed. Please check your connection.');
      }
      console.error(err);
    } finally {
      setLoadingPhase(LoadingPhase.IDLE);
    }
  };

  const SquadDisplay = ({ team }: { team: string }) => {
    const data = TEAM_DATA[team];
    if (!data) return null;

    const categories = [
      { label: 'Batters', items: data.squad.batters },
      { label: 'All-Rounders', items: data.squad.allRounders },
      { label: 'Keepers', items: data.squad.keepers },
      { label: 'Bowlers', items: data.squad.bowlers },
    ];

    return (
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-white text-[10px]" style={{ backgroundColor: data.color }}>
            {data.shortName}
          </div>
          <h4 className="text-xs font-black uppercase tracking-tight">{team}</h4>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {categories.map((cat) => (
            cat.items.length > 0 && (
              <div key={cat.label} className="bg-slate-50 dark:bg-slate-800/40 rounded-xl p-3 border border-slate-100 dark:border-slate-700/50">
                <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-2">{cat.label}</span>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((player) => (
                    <span key={player} className="text-[10px] font-bold bg-white dark:bg-slate-800 px-2 py-1 rounded-md border border-slate-100 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                      {player}
                    </span>
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    );
  };

  if (!hasKey) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-slate-800 border border-slate-700 rounded-[2.5rem] p-10 text-center shadow-2xl animate-in zoom-in-95 duration-500">
          <div className="w-20 h-20 bg-red-600/10 rounded-full flex items-center justify-center text-red-500 mx-auto mb-6">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-4">Quota Exhausted</h2>
          <p className="text-slate-400 text-sm mb-8 leading-relaxed">
            Your current API key has exceeded its quota or reached its rate limit. To continue using high-precision AI analysis, please select a API key from a paid Google Cloud project.
          </p>
          <div className="space-y-4">
            <button 
              onClick={handleOpenKeyDialog}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-2xl py-4 font-black text-sm uppercase tracking-widest transition-all active:scale-95 shadow-xl shadow-blue-600/20"
            >
              Update API Key
            </button>
            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block text-[10px] font-black text-slate-500 hover:text-blue-400 uppercase tracking-[0.2em] transition-colors"
            >
              Billing Documentation
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        <header className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-blue-600 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl shadow-blue-500/20 transform hover:rotate-12 transition-transform">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-black uppercase tracking-tighter leading-none">CricPredict <span className="text-blue-600">AI</span></h1>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-1">Multi-Model Hybrid Engine</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => {
                const isDark = document.documentElement.classList.toggle('dark');
                localStorage.setItem('theme', isDark ? 'dark' : 'light');
              }}
              className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md transition-all"
            >
              <svg className="w-5 h-5 text-slate-500 dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            </button>
            <button 
              onClick={handleOpenKeyDialog}
              className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:text-blue-500 transition-all"
              title="Change API Key"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </button>
            {analysis && (
              <button 
                onClick={() => setAnalysis(null)}
                className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all"
              >
                New Analysis
              </button>
            )}
          </div>
        </header>

        {loadingPhase !== LoadingPhase.IDLE ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[3rem] shadow-2xl overflow-hidden py-24 animate-in fade-in zoom-in-95 duration-500">
            <LoadingVisual phase={loadingPhase} />
          </div>
        ) : analysis ? (
          <AnalysisDisplay data={analysis} input={input} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="lg:col-span-8 space-y-8">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[3rem] p-8 md:p-12 shadow-2xl">
                <div className="flex items-center gap-4 mb-12">
                  <div className="w-10 h-10 bg-indigo-600/10 text-indigo-600 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-black uppercase tracking-tight">Match Parameters</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  <TeamSelect value={input.team1} onChange={(v) => setInput({...input, team1: v})} label="Team A (Home/Assumed)" />
                  <TeamSelect value={input.team2} onChange={(v) => setInput({...input, team2: v})} label="Team B (Away/Assumed)" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                  <VenueSelect value={input.venue} onChange={(v) => setInput({...input, venue: v})} label="Battleground" />
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Pitch Character</label>
                    <select value={input.pitchType} onChange={(e) => setInput({...input, pitchType: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700/50 rounded-2xl p-4 text-xs font-black uppercase outline-none focus:ring-4 focus:ring-blue-500/10 transition-all appearance-none cursor-pointer">
                      {PITCH_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Weather Matrix</label>
                    <select value={input.weather} onChange={(e) => setInput({...input, weather: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700/50 rounded-2xl p-4 text-xs font-black uppercase outline-none focus:ring-4 focus:ring-blue-500/10 transition-all appearance-none cursor-pointer">
                      {WEATHER_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                {/* Collapsible Squads Section */}
                <div className="mb-12 border-t border-slate-100 dark:border-slate-800 pt-8">
                  <button 
                    onClick={() => setShowSquads(!showSquads)}
                    className="flex items-center justify-between w-full group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-600/10 text-blue-600 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-black uppercase tracking-tight">Team Squads</h3>
                    </div>
                    <svg className={`w-6 h-6 text-slate-400 transition-transform duration-300 ${showSquads ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {showSquads && (
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-12 animate-in fade-in slide-in-from-top-4 duration-300">
                      <SquadDisplay team={input.team1} />
                      <SquadDisplay team={input.team2} />
                    </div>
                  )}
                </div>

                <button onClick={handleAnalyze} className="w-full group relative overflow-hidden bg-blue-600 hover:bg-blue-700 text-white rounded-[2rem] p-6 font-black text-lg uppercase tracking-widest shadow-2xl shadow-blue-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]">
                  <span className="relative z-10 flex items-center justify-center gap-4">Ignite AI Prediction Engine</span>
                </button>
                
                {error && (
                  <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-xs font-bold text-center uppercase tracking-widest leading-relaxed">
                    {error}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-8">
              <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-3xl relative overflow-hidden">
                <h3 className="text-xl font-black uppercase tracking-tighter mb-8">Historical Context</h3>
                <div className="space-y-8">
                  <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4 text-center">
                    <span className="block text-[8px] font-black text-slate-500 uppercase mb-2">Venue Match Statistics</span>
                    <span className="text-lg font-black text-blue-400">{VENUE_STATS[input.venue]?.avgFirstInnings || '165'} AVG SCORE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
