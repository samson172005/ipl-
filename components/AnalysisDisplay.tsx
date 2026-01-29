
import React, { useState, useMemo } from 'react';
import { AnalysisResult, MatchInput, KeyPlayer, CommentaryEvent, PlayerRunPrediction, PlayerWicketPrediction, Encounter, RecentMatch } from '../types';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, AreaChart, Area, Legend
} from 'recharts';
import { TEAM_DATA, VENUE_STATS } from '../data';

interface AnalysisDisplayProps {
  data: AnalysisResult;
  input: MatchInput;
}

const COLORS = ['#3b82f6', '#ef4444', '#94a3b8'];

const EventIcon = ({ type }: { type: string }) => {
  if (type === 'Wicket') return <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-black">W</div>;
  if (type === 'Boundary') return <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs font-black">4/6</div>;
  return <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-black">!</div>;
};

const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ data, input }) => {
  const [selectedTeam, setSelectedTeam] = useState<'team1' | 'team2'>('team1');
  const todayStr = useMemo(() => new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), []);

  const h2hTrendData = useMemo(() => {
    // Group and sort encounters for the timeline
    const sorted = [...data.headToHead.recentEncounters].sort((a, b) => a.year - b.year);
    const years = Array.from(new Set(sorted.map(e => e.year)));
    let team1Cumulative = 0;
    let team2Cumulative = 0;

    return years.map(year => {
      const encounters = sorted.filter(e => e.year === year);
      const team1WinsInYear = encounters.filter(e => e.winner === input.team1).length;
      const team2WinsInYear = encounters.filter(e => e.winner === input.team2).length;
      
      team1Cumulative += team1WinsInYear;
      team2Cumulative += team2WinsInYear;

      return {
        year,
        team1Wins: team1WinsInYear,
        team2Wins: team2WinsInYear,
        team1Total: team1Cumulative,
        team2Total: team2Cumulative,
        dominance: team1Cumulative - team2Cumulative
      };
    });
  }, [data.headToHead.recentEncounters, input.team1, input.team2]);

  const h2hTossStats = useMemo(() => {
    const encounters = data.headToHead.recentEncounters;
    const total = encounters.length;
    if (total === 0) return { team1Perc: 0, team2Perc: 0, team1Wins: 0, team2Wins: 0, total: 0 };
    
    const team1Wins = encounters.filter(e => e.tossWinner === input.team1).length;
    const team2Wins = encounters.filter(e => e.tossWinner === input.team2).length;
    
    return {
      team1Wins,
      team2Wins,
      team1Perc: Math.round((team1Wins / total) * 100),
      team2Perc: Math.round((team2Wins / total) * 100),
      total
    };
  }, [data.headToHead.recentEncounters, input.team1, input.team2]);

  const FormBadge = ({ result }: { result: string }) => {
    const colors: Record<string, string> = { 'W': 'bg-emerald-500', 'L': 'bg-red-500', 'NR': 'bg-slate-400' };
    return (
      <div className={`w-6 h-6 rounded-md ${colors[result] || 'bg-slate-400'} flex items-center justify-center text-[10px] font-black text-white shadow-sm`}>
        {result}
      </div>
    );
  };

  return (
    <div className="space-y-12 pb-20 animate-in fade-in duration-700">
      
      {/* Broadcast Header */}
      <div className="bg-slate-900 dark:bg-black rounded-[3rem] p-10 shadow-2xl relative overflow-hidden border-b-8 border-b-blue-600">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center font-black text-white text-xl shadow-xl" style={{ backgroundColor: TEAM_DATA[input.team1]?.color || '#3b82f6' }}>
              {TEAM_DATA[input.team1]?.shortName || 'T1'}
            </div>
            <div className="text-3xl font-black text-slate-500">VS</div>
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center font-black text-white text-xl shadow-xl" style={{ backgroundColor: TEAM_DATA[input.team2]?.color || '#ef4444' }}>
              {TEAM_DATA[input.team2]?.shortName || 'T2'}
            </div>
          </div>
          <div className="text-center md:text-right">
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">{input.team1} <span className="text-slate-500">v</span> {input.team2}</h2>
            <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-blue-600/20 rounded-full border border-blue-600/30">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-ping"></span>
              <span className="text-xs font-black text-blue-400 uppercase tracking-widest">{input.venue} | {todayStr}</span>
            </div>
          </div>
        </div>

        {/* Prediction Summary Strip */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 relative z-10">
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex items-center justify-between col-span-2 md:col-span-1">
            <div>
              <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Win Probability</span>
              <span className="text-2xl font-black text-blue-400">{data.winProbability.team1 > data.winProbability.team2 ? input.team1.split(' ').pop() : input.team2.split(' ').pop()} ({Math.max(data.winProbability.team1, data.winProbability.team2)}%)</span>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex items-center justify-between col-span-2 md:col-span-1">
            <div>
              <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Projected 1st Inn</span>
              <span className="text-2xl font-black text-emerald-400">{data.predictedScore}</span>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex items-center justify-between col-span-2 lg:col-span-1">
            <div>
              <span className="block text-[10px] font-black text-amber-500 uppercase tracking-widest mb-1">Toss Advantage</span>
              <span className="text-2xl font-black text-white">{data.tossAdvantagePercentage}%</span>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex items-center justify-around col-span-2">
            <div className="text-center">
              <span className="block text-[8px] font-black text-slate-500 uppercase tracking-widest">Toss Win Rate (T1)</span>
              <span className="text-lg font-black text-blue-400">{data.tossWinAverage.team1}%</span>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="text-center">
              <span className="block text-[8px] font-black text-slate-500 uppercase tracking-widest">Toss Win Rate (T2)</span>
              <span className="text-lg font-black text-red-400">{data.tossWinAverage.team2}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          
          {/* Recent Form Section */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-10 shadow-xl">
             <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-8">Recent Team Form</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
               {[
                 { team: input.team1, form: data.recentForm.team1 },
                 { team: input.team2, form: data.recentForm.team2 }
               ].map((t, idx) => (
                 <div key={idx} className="space-y-4">
                   <div className="flex items-center justify-between">
                     <span className="text-sm font-black uppercase text-slate-900 dark:text-white">{t.team}</span>
                     <div className="flex gap-1">
                        {t.form.map((m, i) => <FormBadge key={i} result={m.result} />)}
                     </div>
                   </div>
                   <div className="space-y-3">
                     {t.form.map((m, i) => (
                       <div key={i} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-700/50">
                         <div className="flex flex-col">
                           <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">vs {m.opponent}</span>
                           <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">{m.date}</span>
                         </div>
                         <div className="text-right">
                           <span className={`text-xs font-black ${m.result === 'W' ? 'text-emerald-500' : 'text-red-500'}`}>{m.result}</span>
                           <span className="block text-[9px] font-bold text-slate-500">{m.score}</span>
                         </div>
                       </div>
                     ))}
                   </div>
                 </div>
               ))}
             </div>
          </div>

          {/* Head-to-Head History & Visualization */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-10 shadow-xl overflow-hidden">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
              <div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Historical Rivalry Analysis</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Deep Dive into All Past Encounters</p>
              </div>
              <div className="flex items-center gap-6 bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700">
                <div className="text-center">
                  <span className="block text-[8px] font-black text-slate-500 uppercase">{TEAM_DATA[input.team1]?.shortName}</span>
                  <span className="text-xl font-black text-blue-600">{data.headToHead.team1Wins}</span>
                </div>
                <div className="w-px h-6 bg-slate-200 dark:bg-slate-700"></div>
                <div className="text-center">
                  <span className="block text-[8px] font-black text-slate-500 uppercase">{TEAM_DATA[input.team2]?.shortName}</span>
                  <span className="text-xl font-black text-red-600">{data.headToHead.team2Wins}</span>
                </div>
              </div>
            </div>

            {/* H2H Area Graph (Dominance Trend) */}
            <div className="mb-12">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 text-center">Rivalry Mastery Timeline</p>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={h2hTrendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorT1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={TEAM_DATA[input.team1]?.color} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={TEAM_DATA[input.team1]?.color} stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorT2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={TEAM_DATA[input.team2]?.color} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={TEAM_DATA[input.team2]?.color} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.05} />
                    <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '10px' }} 
                    />
                    <Area type="monotone" dataKey="team1Total" stroke={TEAM_DATA[input.team1]?.color} fillOpacity={1} fill="url(#colorT1)" strokeWidth={3} name={`${TEAM_DATA[input.team1]?.shortName} Wins`} />
                    <Area type="monotone" dataKey="team2Total" stroke={TEAM_DATA[input.team2]?.color} fillOpacity={1} fill="url(#colorT2)" strokeWidth={3} name={`${TEAM_DATA[input.team2]?.shortName} Wins`} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Detailed All Match Archive Table */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center justify-between">
                <span>Match Archive ({data.headToHead.recentEncounters.length} Predicted Records)</span>
              </h4>
              <div className="max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                <table className="w-full text-left border-separate border-spacing-y-3">
                  <thead>
                    <tr className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                      <th className="pb-2 px-4">Season</th>
                      <th className="pb-2 px-4">Matchup (Scoreline)</th>
                      <th className="pb-2 px-4">Venue</th>
                      <th className="pb-2 px-4 text-right">Outcome</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.headToHead.recentEncounters.map((enc, idx) => {
                      const isTeam1Winner = enc.winner === input.team1;
                      return (
                        <tr key={idx} className="bg-slate-50 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 transition-all rounded-xl">
                          <td className="py-4 px-4 text-xs font-black text-slate-900 dark:text-slate-100 rounded-l-xl border-l-4" style={{ borderColor: isTeam1Winner ? TEAM_DATA[input.team1]?.color : TEAM_DATA[input.team2]?.color }}>
                            {enc.year}
                          </td>
                          <td className="py-4 px-4 text-[11px] font-bold text-slate-700 dark:text-slate-300 tabular-nums">
                            {enc.score}
                          </td>
                          <td className="py-4 px-4 text-[10px] font-bold text-slate-500 uppercase">
                            {enc.venue.split(',')[0]}
                          </td>
                          <td className="py-4 px-4 text-right rounded-r-xl">
                            <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-md ${isTeam1Winner ? 'bg-blue-600/10 text-blue-600' : 'bg-red-600/10 text-red-600'}`}>
                              {enc.winner.split(' ').pop()} {enc.margin.includes('runs') ? 'WON BY ' + enc.margin : enc.margin}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Tactical Blueprint & Other Sections */}
        <div className="lg:col-span-4 space-y-10">
          <div className="bg-slate-900 dark:bg-black rounded-[2.5rem] p-10 shadow-2xl text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-amber-500"></div>
            <h4 className="text-xs font-black text-amber-500 uppercase tracking-widest mb-6">MVP Spotlight</h4>
            <div className="text-center mb-8">
              <div className="w-24 h-24 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500 mx-auto mb-4 border border-amber-500/20">
                 <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              </div>
              <h5 className="text-2xl font-black uppercase tracking-tight">{data.manOfTheMatch.name}</h5>
              <p className="text-xs font-bold text-slate-500 uppercase mt-1">Projected Player of the Match</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <p className="text-sm font-medium text-slate-400 italic leading-relaxed">"{data.manOfTheMatch.predictionReason}"</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-8 shadow-xl">
             <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 text-center">Final AI Verdict</h4>
             <div className="p-6 bg-blue-600/5 dark:bg-blue-600/10 rounded-[2rem] border border-blue-600/20 text-center">
               <p className="text-xl font-black text-slate-900 dark:text-white italic leading-tight">"{data.verdict}"</p>
             </div>
          </div>
        </div>
      </div>

      {/* Match Commentary Simulation */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden">
        <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-12">Match Simulation Flow</h3>
        <div className="space-y-12 relative">
          <div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-slate-100 dark:bg-slate-800"></div>
          {data.commentary.map((c, i) => (
            <div key={i} className="relative pl-12 group">
              <div className="absolute left-0 top-0 z-10">
                <EventIcon type={c.event} />
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-700 rounded-3xl p-8 hover:bg-white dark:hover:bg-slate-800 transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-[11px] font-black bg-blue-600 text-white px-3 py-1.5 rounded-xl shadow-lg">OVER {c.over}</span>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{c.event}</span>
                </div>
                <p className="text-lg font-bold text-slate-800 dark:text-slate-200 italic leading-relaxed">
                  "{c.description}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalysisDisplay;
