import React, { useState, useMemo, useEffect } from 'react';
import { Search, Activity, Calendar, Target, Sparkles, TrendingUp, MessageSquare, LineChart, BrainCircuit, BookmarkPlus, BookmarkCheck, X, Phone, Database, Loader2, CheckCircle2 } from 'lucide-react';

// ==========================================
// 1. DATA INJECTION (From Python/MySQL)
// ==========================================
const pipelineData = [{"player_id":1,"external_nba_id":2544,"name":"LeBron James","team_id":1,"efficiency":28.66,"pts":1710,"reb":546,"ast":575,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":48721860,"position":"F","age":41,"team_abbreviation":"LAL","team_name":"Los Angeles Lakers","salary_cap_limit":140588000,"current_wins":47,"current_losses":35,"conference":"West","value_score":0.5},{"player_id":2,"external_nba_id":1629029,"name":"Luka Doncic","team_id":1,"efficiency":31.95,"pts":1408,"reb":409,"ast":383,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":43031940,"position":"G","age":27,"team_abbreviation":"LAL","team_name":"Los Angeles Lakers","salary_cap_limit":140588000,"current_wins":47,"current_losses":35,"conference":"West","value_score":0.74},{"player_id":3,"external_nba_id":201939,"name":"Stephen Curry","team_id":2,"efficiency":24.29,"pts":1718,"reb":310,"ast":421,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":51915615,"position":"G","age":38,"team_abbreviation":"GSW","team_name":"Golden State Warriors","salary_cap_limit":140588000,"current_wins":46,"current_losses":36,"conference":"West","value_score":0.4},{"player_id":4,"external_nba_id":203999,"name":"Nikola Jokic","team_id":3,"efficiency":41.34,"pts":2071,"reb":892,"ast":716,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":51415938,"position":"C","age":31,"team_abbreviation":"DEN","team_name":"Denver Nuggets","salary_cap_limit":140588000,"current_wins":57,"current_losses":25,"conference":"West","value_score":0.8},{"player_id":5,"external_nba_id":203507,"name":"Giannis Antetokounmpo","team_id":4,"efficiency":36.71,"pts":2036,"reb":798,"ast":433,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":48787676,"position":"F","age":31,"team_abbreviation":"MIL","team_name":"Milwaukee Bucks","salary_cap_limit":140588000,"current_wins":49,"current_losses":33,"conference":"East","value_score":0.75},{"player_id":6,"external_nba_id":203954,"name":"Joel Embiid","team_id":5,"efficiency":25.61,"pts":452,"reb":155,"ast":85,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":51415938,"position":"C","age":32,"team_abbreviation":"PHI","team_name":"Philadelphia 76ers","salary_cap_limit":140588000,"current_wins":47,"current_losses":35,"conference":"East","value_score":0.5},{"player_id":7,"external_nba_id":1628983,"name":"Shai Gilgeous-Alexander","team_id":6,"efficiency":32.49,"pts":2484,"reb":379,"ast":486,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":35859950,"position":"G","age":27,"team_abbreviation":"OKC","team_name":"Oklahoma City Thunder","salary_cap_limit":140588000,"current_wins":57,"current_losses":25,"conference":"West","value_score":0.91},{"player_id":9,"external_nba_id":1628369,"name":"Jayson Tatum","team_id":7,"efficiency":29.45,"pts":1932,"reb":623,"ast":431,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":34848340,"position":"F","age":28,"team_abbreviation":"BOS","team_name":"Boston Celtics","salary_cap_limit":140588000,"current_wins":64,"current_losses":18,"conference":"East","value_score":0.85},{"player_id":10,"external_nba_id":201142,"name":"Kevin Durant","team_id":8,"efficiency":25.52,"pts":1647,"reb":374,"ast":263,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":51179020,"position":"F","age":37,"team_abbreviation":"HOU","team_name":"Houston Rockets","salary_cap_limit":140588000,"current_wins":41,"current_losses":41,"conference":"West","value_score":0.42},{"player_id":11,"external_nba_id":203076,"name":"Anthony Davis","team_id":9,"efficiency":29.86,"pts":1261,"reb":590,"ast":181,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":43219440,"position":"C","age":33,"team_abbreviation":"WAS","team_name":"Washington Wizards","salary_cap_limit":140588000,"current_wins":15,"current_losses":67,"conference":"East","value_score":0.69},{"player_id":12,"external_nba_id":1626164,"name":"Devin Booker","team_id":10,"efficiency":25.25,"pts":1923,"reb":305,"ast":529,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":49350000,"position":"G","age":29,"team_abbreviation":"PHX","team_name":"Phoenix Suns","salary_cap_limit":140588000,"current_wins":49,"current_losses":33,"conference":"West","value_score":0.51},{"player_id":13,"external_nba_id":1630169,"name":"Tyrese Haliburton","team_id":11,"efficiency":24.27,"pts":1359,"reb":258,"ast":673,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":42176400,"position":"G","age":26,"team_abbreviation":"IND","team_name":"Indiana Pacers","salary_cap_limit":140588000,"current_wins":47,"current_losses":35,"conference":"East","value_score":0.58},{"player_id":14,"external_nba_id":1627734,"name":"Domantas Sabonis","team_id":12,"efficiency":30.45,"pts":1337,"reb":972,"ast":423,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":40600000,"position":"C","age":29,"team_abbreviation":"SAC","team_name":"Sacramento Kings","salary_cap_limit":140588000,"current_wins":46,"current_losses":36,"conference":"West","value_score":0.75},{"player_id":15,"external_nba_id":1628389,"name":"Bam Adebayo","team_id":13,"efficiency":24.06,"pts":1410,"reb":749,"ast":337,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":34848340,"position":"C","age":28,"team_abbreviation":"MIA","team_name":"Miami Heat","salary_cap_limit":140588000,"current_wins":46,"current_losses":36,"conference":"East","value_score":0.69},{"player_id":16,"external_nba_id":1628368,"name":"De'Aaron Fox","team_id":14,"efficiency":23.94,"pts":1459,"reb":298,"ast":392,"last_updated":"2026-04-16T10:31:14.000","annual_salary_usd":34848340,"position":"G","age":28,"team_abbreviation":"SAS","team_name":"San Antonio Spurs","salary_cap_limit":140588000,"current_wins":22,"current_losses":60,"conference":"West","value_score":0.69},{"player_id":17,"external_nba_id":1629027,"name":"Trae Young","team_id":9,"efficiency":26.38,"pts":1841,"reb":236,"ast":880,"last_updated":"2026-04-16T10:31:14.000","annual_salary_usd":43031940,"position":"G","age":29,"team_abbreviation":"WAS","team_name":"Washington Wizards","salary_cap_limit":140588000,"current_wins":15,"current_losses":67,"conference":"East","value_score":0.61},{"player_id":18,"external_nba_id":202710,"name":"Jimmy Butler","team_id":2,"efficiency":22.95,"pts":964,"reb":296,"ast":298,"last_updated":"2026-04-16T10:31:14.000","annual_salary_usd":48798677,"position":"F","age":33,"team_abbreviation":"GSW","team_name":"Golden State Warriors","salary_cap_limit":140588000,"current_wins":46,"current_losses":36,"conference":"West","value_score":0.47},{"player_id":19,"external_nba_id":1627759,"name":"Jaylen Brown","team_id":7,"efficiency":22.29,"pts":1398,"reb":368,"ast":286,"last_updated":"2026-04-16T10:31:14.000","annual_salary_usd":52350000,"position":"F","age":27,"team_abbreviation":"BOS","team_name":"Boston Celtics","salary_cap_limit":140588000,"current_wins":64,"current_losses":18,"conference":"East","value_score":0.43},{"player_id":20,"external_nba_id":1628973,"name":"Jalen Brunson","team_id":15,"efficiency":25.35,"pts":1690,"reb":187,"ast":475,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":37123920,"position":"G","age":29,"team_abbreviation":"NYK","team_name":"New York Knicks","salary_cap_limit":140588000,"current_wins":50,"current_losses":32,"conference":"East","value_score":0.68},{"player_id":21,"external_nba_id":1630162,"name":"Anthony Edwards","team_id":16,"efficiency":25.59,"pts":2177,"reb":450,"ast":359,"last_updated":"2026-04-16T10:31:14.000","annual_salary_usd":42176400,"position":"G","age":24,"team_abbreviation":"MIN","team_name":"Minnesota Timberwolves","salary_cap_limit":140588000,"current_wins":56,"current_losses":26,"conference":"West","value_score":0.76},{"player_id":22,"external_nba_id":202331,"name":"Paul George","team_id":5,"efficiency":18.2,"pts":665,"reb":219,"ast":178,"last_updated":"2026-04-16T10:31:14.000","annual_salary_usd":49205800,"position":"F","age":36,"team_abbreviation":"PHI","team_name":"Philadelphia 76ers","salary_cap_limit":140588000,"current_wins":47,"current_losses":35,"conference":"East","value_score":0.37},{"player_id":23,"external_nba_id":1641705,"name":"Victor Wembanyama","team_id":14,"efficiency":27.49,"pts":1116,"reb":506,"ast":168,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":12768960,"position":"C","age":22,"team_abbreviation":"SAS","team_name":"San Antonio Spurs","salary_cap_limit":140588000,"current_wins":22,"current_losses":60,"conference":"West","value_score":2.69},{"player_id":24,"external_nba_id":1631096,"name":"Chet Holmgren","team_id":6,"efficiency":18.61,"pts":479,"reb":257,"ast":63,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":10880640,"position":"C","age":23,"team_abbreviation":"OKC","team_name":"Oklahoma City Thunder","salary_cap_limit":140588000,"current_wins":57,"current_losses":25,"conference":"West","value_score":2.14},{"player_id":25,"external_nba_id":1630178,"name":"Tyrese Maxey","team_id":5,"efficiency":24.64,"pts":1369,"reb":174,"ast":317,"last_updated":"2026-04-16T10:26:40.000","annual_salary_usd":35147000,"position":"G","age":25,"team_abbreviation":"PHI","team_name":"Philadelphia 76ers","salary_cap_limit":140588000,"current_wins":47,"current_losses":35,"conference":"East","value_score":0.7},{"player_id":26,"external_nba_id":1628378,"name":"Donovan Mitchell","team_id":17,"efficiency":23.42,"pts":1701,"reb":322,"ast":354,"last_updated":"2026-04-16T10:31:14.000","annual_salary_usd":34848340,"position":"G","age":29,"team_abbreviation":"CLE","team_name":"Cleveland Cavaliers","salary_cap_limit":140588000,"current_wins":48,"current_losses":34,"conference":"East","value_score":0.67},{"player_id":27,"external_nba_id":202695,"name":"Kawhi Leonard","team_id":18,"efficiency":21.8,"pts":796,"reb":219,"ast":116,"last_updated":"2026-04-16T10:31:14.000","annual_salary_usd":49350000,"position":"F","age":35,"team_abbreviation":"LAC","team_name":"Los Angeles Clippers","salary_cap_limit":140588000,"current_wins":51,"current_losses":31,"conference":"West","value_score":0.44},{"player_id":28,"external_nba_id":202681,"name":"Kyrie Irving","team_id":19,"efficiency":23.75,"pts":1234,"reb":240,"ast":231,"last_updated":"2026-04-16T10:31:14.000","annual_salary_usd":40060390,"position":"G","age":34,"team_abbreviation":"DAL","team_name":"Dallas Mavericks","salary_cap_limit":140588000,"current_wins":50,"current_losses":32,"conference":"West","value_score":0.59},{"player_id":29,"external_nba_id":1630166,"name":"Deni Avdija","team_id":20,"efficiency":24.5,"pts":1200,"reb":580,"ast":310,"last_updated":"2026-04-16T11:25:30.000","annual_salary_usd":6500000,"position":"F","age":25,"team_abbreviation":"POR","team_name":"Portland Trail Blazers","salary_cap_limit":140588000,"current_wins":21,"current_losses":61,"conference":"West","value_score":3.77}];

// ==========================================
// 2. Playoff Modifiers & Utils
// ==========================================
const playoffModifiers = {
  "Jimmy Butler": { eff: 1.35, pts: 1.4, reb: 1.2, ast: 1.2 },
  "Kawhi Leonard": { eff: 1.25, pts: 1.3, reb: 1.1, ast: 1.1 },
  "Anthony Edwards": { eff: 1.2, pts: 1.25, reb: 1.1, ast: 1.1 },
  "LeBron James": { eff: 1.15, pts: 1.15, reb: 1.2, ast: 1.2 },
  "Nikola Jokic": { eff: 1.1, pts: 1.1, reb: 1.15, ast: 1.15 },
  "Luka Doncic": { eff: 1.1, pts: 1.15, reb: 1.1, ast: 1.1 },
  "Jalen Brunson": { eff: 1.15, pts: 1.2, reb: 1.0, ast: 1.1 }
};

const generateCareerHistory = (player) => {
  const history = [];
  const years = ['21-22', '22-23', '23-24', '24-25', '25-26'];
  const trajectoryFactor = player.age < 26 ? 0.75 : (player.age > 33 ? 1.2 : 0.9);
  years.forEach((year, i) => {
    if (i === 4) history.push({ year, pts: player.pts, reb: player.reb, ast: player.ast, eff: player.efficiency });
    else {
      const factor = trajectoryFactor + (i * 0.05) + (Math.random() * 0.1 - 0.05);
      history.push({
        year,
        pts: Math.max(10, Math.round(player.pts * factor)),
        reb: Math.max(5, Math.round(player.reb * factor)),
        ast: Math.max(5, Math.round(player.ast * factor)),
        eff: Math.max(5, Number((player.efficiency * factor).toFixed(1)))
      });
    }
  });
  return history;
};

const getTeamData = (team) => {
  const opponents = ["BOS", "LAL", "GSW", "NYK", "MIA", "DEN", "DAL"];
  return { nextGame: `${team} vs ${opponents[Math.floor(Math.random() * opponents.length)]}`, gameTime: "Tomorrow, 21:30 EST" };
};

const generateAgentInfo = (playerId) => {
  const agents = ["Rich Paul", "Jeff Schwartz", "Mark Bartelstein", "Leon Rose", "Bill Duffy"];
  return { name: agents[(playerId || 1) % agents.length], phone: `+1 (310) ${String(100 + (playerId * 17) % 900).padStart(3, '0')}-${String(1000 + (playerId * 53) % 9000).padStart(4, '0')}` };
};

// ==========================================
// 3. MAIN COMPONENT
// ==========================================
export default function App() {
  const [dbPlayers, setDbPlayers] = useState([]);
  const [isConnectingDb, setIsConnectingDb] = useState(true);
  const [loadingStep, setLoadingStep] = useState(0);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPos, setSelectedPos] = useState(null);
  const [hoveredPlayer, setHoveredPlayer] = useState(null); // Unified hover state
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const [seasonMode, setSeasonMode] = useState('Regular');
  const [selectedYear, setSelectedYear] = useState(2026);

  const [watchlist, setWatchlist] = useState([]);
  const [isWatchlistModalOpen, setIsWatchlistModalOpen] = useState(false);
  const [revealedContacts, setRevealedContacts] = useState(new Set());
  const [activeStat, setActiveStat] = useState('pts');
  const [selectedPlayerId, setSelectedPlayerId] = useState(null);

  useEffect(() => {
    const fetchFromDB = async () => {
      setLoadingStep(1); await new Promise(r => setTimeout(r, 600));
      setLoadingStep(2); await new Promise(r => setTimeout(r, 500));
      setLoadingStep(3); await new Promise(r => setTimeout(r, 700));

      const mappedData = pipelineData.map(player => ({
        id: player.player_id,
        name: player.name,
        team: player.team_abbreviation || "UNK",
        pos: player.position || "G",
        efficiency: player.efficiency || 0,
        pts: player.pts || 0,
        reb: player.reb || 0,
        ast: player.ast || 0,
        salary: player.annual_salary_usd || 0,
        age: player.age || 25,
        aiAnalysis: `Neural Insights: High predictive ROI for ${player.name} in current team scheme based on production trends.`
      }));

      setDbPlayers(mappedData);
      const initialPlayerId = mappedData.find(p => p.name.includes("Deni"))?.id || mappedData[0]?.id;
      if (initialPlayerId) setSelectedPlayerId(initialPlayerId);
      setIsConnectingDb(false);
    };
    fetchFromDB();
  }, []);

  const fullyProcessedPlayers = useMemo(() => {
    if (dbPlayers.length === 0) return [];
    const processed = dbPlayers.map(p => {
      let currentEff = p.efficiency;
      let currentPts = p.pts;
      if (selectedYear === 2025) {
        const growthFactor = p.age < 26 ? 0.85 : 1.05;
        currentEff *= growthFactor;
        currentPts = Math.round(currentPts * growthFactor);
      }
      if (seasonMode === 'Playoffs') {
        const mods = playoffModifiers[p.name] || { eff: 0.95, pts: 0.95, reb: 0.95, ast: 0.95 };
        currentEff *= mods.eff;
        currentPts = Math.round(currentPts * mods.pts);
      }
      const salaryMil = p.salary / 1000000;
      let score = salaryMil > 0 ? (currentEff / salaryMil) : 0;
      if (p.age < 25) score *= 1.25;
      else if (p.age > 36) score *= 0.85;
      return {
        ...p,
        efficiency: currentEff,
        pts: currentPts,
        valueScore: parseFloat(score.toFixed(2)),
        aiScore: parseFloat((score * 1.15).toFixed(2))
      };
    }).sort((a, b) => b.valueScore - a.valueScore);

    return processed.map(p => ({ ...p, history: generateCareerHistory(p) }));
  }, [dbPlayers, seasonMode, selectedYear]);

  const selectedPlayer = fullyProcessedPlayers.find(p => p.id === selectedPlayerId) || fullyProcessedPlayers[0];

  const filteredPlayers = useMemo(() => {
    return fullyProcessedPlayers.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.team.toLowerCase().includes(searchTerm.toLowerCase());
      const matchPos = selectedPos ? p.pos === selectedPos : true;
      return matchSearch && matchPos;
    });
  }, [searchTerm, selectedPos, fullyProcessedPlayers]);

  const chartBounds = useMemo(() => {
    if (fullyProcessedPlayers.length === 0) return { minX: 0, maxX: 10, minY: 0, maxY: 50 };
    return {
      minX: Math.max(0, Math.min(...fullyProcessedPlayers.map(p => p.valueScore)) - 0.5),
      maxX: Math.max(...fullyProcessedPlayers.map(p => p.valueScore)) + 0.5,
      minY: Math.max(0, Math.min(...fullyProcessedPlayers.map(p => p.efficiency)) - 2),
      maxY: Math.max(...fullyProcessedPlayers.map(p => p.efficiency)) + 2,
    };
  }, [fullyProcessedPlayers]);

  const renderLineChart = () => {
    if (!selectedPlayer) return null;
    const history = selectedPlayer.history;
    const values = history.map(d => d[activeStat]);
    const maxVal = Math.max(...values) * 1.1;
    const minVal = Math.min(...values) * 0.9;
    const points = history.map((d, i) => ({
      x: (i / (history.length - 1)) * 300,
      y: 100 - ((d[activeStat] - minVal) / (maxVal - minVal)) * 100,
      label: d.year, val: d[activeStat]
    }));
    const pathData = points.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');
    return (
      <div className="relative w-full h-[150px]">
        <svg viewBox={`-15 -20 330 140`} className="w-full h-full overflow-visible">
          <line x1="0" y1="100" x2="300" y2="100" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <path d={pathData} fill="none" stroke="#FFAA00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {points.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="4" fill="#130B17" stroke="#FFAA00" strokeWidth="2" />
              <text x={p.x} y="120" fontSize="10" fill="#666" textAnchor="middle" className="font-mono">{p.label}</text>
              {i === points.length - 1 && <text x={p.x} y={p.y - 12} fontSize="12" fill="#FFF" textAnchor="middle" className="font-bold font-mono">{p.val}</text>}
            </g>
          ))}
        </svg>
      </div>
    );
  };

  const toggleWatchlist = (player) => {
    if (watchlist.find(p => p.id === player.id)) setWatchlist(watchlist.filter(p => p.id !== player.id));
    else setWatchlist([...watchlist, player]);
  };

  if (isConnectingDb) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0D0810] font-mono text-gray-300 gap-6">
        <div className="w-full max-w-md bg-[#130B17] border border-white/10 rounded-2xl p-6 shadow-2xl">
          <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4 text-[#FF6B00] font-black uppercase tracking-widest text-sm"> <Database size={18} /> SQL Secure Link </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3"> {loadingStep >= 1 ? <CheckCircle2 size={16} className="text-green-500" /> : <Loader2 size={16} className="animate-spin text-[#FFAA00]" />} <span className={loadingStep >= 1 ? "text-white" : "text-gray-600"}>Localhost Authentication...</span> </div>
            <div className="flex items-center gap-3"> {loadingStep >= 2 ? <CheckCircle2 size={16} className="text-green-500" /> : (loadingStep === 2 ? <Loader2 size={16} className="animate-spin text-[#FFAA00]" /> : <div className="w-4 h-4 rounded-full border-2 border-gray-700" />)} <span className={loadingStep >= 2 ? "text-white" : "text-gray-600"}>Fetching Data Tables...</span> </div>
            <div className="flex items-center gap-3"> {loadingStep >= 3 ? <CheckCircle2 size={16} className="text-green-500" /> : (loadingStep === 3 ? <Loader2 size={16} className="animate-spin text-[#FFAA00]" /> : <div className="w-4 h-4 rounded-full border-2 border-gray-700" />)} <span className={loadingStep >= 3 ? "text-white" : "text-gray-600"}>Executing ROI Logic...</span> </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-sans text-gray-200 bg-[#0D0810] selection:bg-[#FF6B00]/30 pb-20 relative overflow-x-hidden"
         onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}>

      {/* 🚀 SMART GLOBAL FIXED TOOLTIP: PREVENTS CLIPPING 🚀 */}
      {hoveredPlayer && (
        <div className="fixed z-[999] w-72 bg-[#1A1121] border border-[#D94B7B]/50 p-4 rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.9)] pointer-events-none animate-in fade-in zoom-in duration-75"
             style={{
               top: mousePos.y + (mousePos.y > window.innerHeight - 250 ? -220 : 20),
               left: mousePos.x + (mousePos.x > window.innerWidth - 320 ? -300 : 20)
             }}>
          <div className="flex items-center gap-2 text-[#D94B7B] font-bold text-[10px] uppercase tracking-widest mb-2 border-b border-white/10 pb-2">
            <BrainCircuit size={14} /> Neural Insights
          </div>
          <div className="font-black text-white text-lg mb-1">{hoveredPlayer.name}</div>
          <p className="text-[11px] text-gray-400 leading-relaxed italic mb-3">"{hoveredPlayer.aiAnalysis}"</p>
          <div className="flex justify-between pt-2 border-t border-white/5">
             <div className="flex flex-col"><span className="text-[8px] text-gray-500 font-bold uppercase">Strategic ROI</span><span className="text-[#4ADE80] font-black font-mono">{hoveredPlayer.valueScore}</span></div>
             <div className="flex flex-col text-right"><span className="text-[8px] text-gray-500 font-bold uppercase">Efficiency Index</span><span className="text-white font-black font-mono">{hoveredPlayer.efficiency.toFixed(1)}</span></div>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-50 flex justify-between items-center px-6 py-4 border-b border-white/5 bg-[#100A13]/95 backdrop-blur-xl shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-[#FF6B00] to-[#FFAA00] flex items-center justify-center font-black text-black text-xl">V</div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-wide text-white">Viziball<span className="text-[#FF6B00]">r</span></span>
            <span className="text-[10px] text-[#FFAA00] uppercase font-bold italic tracking-wider">Your Next Diamond 💎</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button onClick={() => setIsWatchlistModalOpen(true)} className="relative text-sm font-semibold text-gray-300 hover:text-white transition flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
            <Target size={14} className={watchlist.length > 0 ? "text-[#FF6B00]" : "text-gray-400"} /> Watchlist
            {watchlist.length > 0 && <span className="absolute -top-1 -right-1 bg-[#D94B7B] text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">{watchlist.length}</span>}
          </button>
          <button className="px-5 py-2 bg-gradient-to-r from-[#FF6B00] to-[#FF8C00] text-black font-bold rounded-full text-sm">GM Dashboard</button>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto p-4 md:p-6 mt-4">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">

          {/* Main Table Area (8 cols) */}
          <div className="xl:col-span-8 flex flex-col gap-6 w-full">
            <div className="bg-[#19101E]/80 border border-white/5 rounded-2xl p-4 flex flex-wrap items-center gap-4 shadow-lg backdrop-blur-sm">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input type="text" placeholder="Search assets..." className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-[#FF6B00]/50" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
              <div className="flex bg-black/40 rounded-lg p-1 border border-white/10">
                <button onClick={() => setSelectedYear(2025)} className={`px-4 py-1.5 text-xs font-black transition-all rounded-md ${selectedYear === 2025 ? 'bg-white/10 text-white shadow-inner' : 'text-gray-500'}`}>2025</button>
                <button onClick={() => setSelectedYear(2026)} className={`px-4 py-1.5 text-xs font-black transition-all rounded-md ${selectedYear === 2026 ? 'bg-white/10 text-white shadow-inner' : 'text-gray-500'}`}>2026</button>
              </div>
              <div className="flex bg-black/40 rounded-lg p-1 border border-white/10">
                <button onClick={() => setSeasonMode('Regular')} className={`px-4 py-1.5 text-xs font-black rounded-md ${seasonMode === 'Regular' ? 'text-[#FFAA00] bg-[#FFAA00]/10 shadow-inner' : 'text-gray-500'}`}>Regular</button>
                <button onClick={() => setSeasonMode('Playoffs')} className={`px-4 py-1.5 text-xs font-black rounded-md ${seasonMode === 'Playoffs' ? 'text-[#FFAA00] bg-[#FFAA00]/10 shadow-inner' : 'text-gray-500'}`}>Playoffs</button>
              </div>
              <div className="flex items-center gap-1 bg-black/40 rounded-lg p-1 border border-white/10">
                {['All', 'G', 'F', 'C'].map(pos => (
                  <button key={pos} onClick={() => setSelectedPos(pos === 'All' ? null : pos)} className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${((pos === 'All' && !selectedPos) || selectedPos === pos) ? 'bg-[#FF6B00] text-white' : 'text-gray-400'}`}>{pos}</button>
                ))}
              </div>
            </div>

            <div className="bg-[#130B17] border border-white/5 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
              <div className="bg-[#1A1121] text-[10px] font-black text-gray-500 uppercase tracking-widest border-b border-white/10">
                <div className="flex items-center px-4 py-3">
                  <div className="w-[22%]">Player</div>
                  <div className="w-[10%] text-center border-l border-white/5">Profile</div>
                  <div className="w-[18%] text-center border-l border-white/5">Strategic ROI</div>
                  <div className="w-[15%] text-center border-l border-[#FF6B00]/30 bg-[#FF6B00]/5 flex items-center justify-center gap-1 text-[#FF6B00] font-black">AI Predicted</div>
                  <div className="w-[15%] text-center border-l border-white/5">Stats</div>
                  <div className="w-[15%] text-right border-l border-white/5 pr-4">Contract ($)</div>
                  <div className="w-[5%]"></div>
                </div>
              </div>
              <div className="flex flex-col max-h-[750px] overflow-y-auto custom-scrollbar">
                {filteredPlayers.map((p) => (
                  <div key={p.id} onClick={() => setSelectedPlayerId(p.id)} onMouseEnter={() => setHoveredPlayer(p)} onMouseLeave={() => setHoveredPlayer(null)} className={`flex items-center px-4 py-4 text-sm border-b border-white/5 cursor-pointer transition-all group ${selectedPlayer?.id === p.id ? 'bg-gradient-to-r from-[#FF6B00]/15 to-transparent border-l-4 border-l-[#FF6B00]' : 'hover:bg-[#19101E] border-l-4 border-l-transparent'}`}>
                    <div className="w-[22%] flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full border flex items-center justify-center text-[10px] font-black ${selectedPlayer?.id === p.id ? 'bg-[#FF6B00] border-[#FF6B00] text-black' : 'bg-black border-white/10 text-white/80'}`}>{p.team}</div>
                      <div> <div className="font-bold text-base text-gray-200">{p.name}</div> <div className="text-[10px] text-gray-500 font-mono tracking-tighter uppercase font-bold">{p.team} • <span className={p.pos === 'G' ? 'text-blue-400' : p.pos === 'F' ? 'text-green-400' : 'text-red-400'}>{p.pos}</span></div> </div>
                    </div>
                    {/* CLEAN NUMBERS ONLY */}
                    <div className="w-[10%] text-center text-gray-300 font-black font-mono border-l border-white/5">{p.age}</div>
                    <div className="w-[18%] text-center border-l border-white/5 font-black font-mono text-lg text-white">{p.valueScore.toFixed(2)}</div>
                    <div className="w-[15%] text-center border-l border-[#FF6B00]/20 bg-[#FF6B00]/[0.03] font-black font-mono text-lg text-[#FF6B00]">{p.aiScore.toFixed(2)}</div>
                    <div className="w-[15%] text-center font-mono border-l border-white/5 text-xs text-gray-300 font-bold">{p.pts} / {p.reb} / {p.ast}</div>
                    <div className="w-[15%] text-right font-mono text-gray-400 border-l border-white/5 pr-4 text-xs font-black">{new Intl.NumberFormat('en-US').format(p.salary)}</div>
                    <div className="w-[5%] flex justify-end">
                      <button onClick={(e) => { e.stopPropagation(); toggleWatchlist(p); }} onMouseEnter={(e) => { e.stopPropagation(); setHoveredPlayer(null); }} className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${watchlist.some(w => w.id === p.id) ? 'bg-[#FF6B00] text-black' : 'bg-[#19101E] border border-white/10 text-gray-500 hover:text-white'}`}>
                         {watchlist.some(w => w.id === p.id) ? <BookmarkCheck size={16} /> : <BookmarkPlus size={16} />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Sidebar Analytics (4 cols) */}
          <div className="xl:col-span-4 flex flex-col gap-6 w-full">
            <div className="bg-[#19101E] border border-white/5 rounded-2xl flex flex-col shadow-2xl overflow-hidden h-fit">
              <div className="p-6 border-b border-white/5 bg-gradient-to-r from-black/40 to-transparent">
                <div className="flex justify-between items-start mb-6">
                  <div> <h3 className="text-2xl font-black text-white tracking-tight">{selectedPlayer?.name}</h3> <div className="text-xs text-gray-400 flex gap-2 mt-1 font-bold"> <span className="text-[#FFAA00]">{selectedPlayer?.team}</span> • {selectedPlayer?.pos} • Age {selectedPlayer?.age} </div> </div>
                  <div className="text-right"> <div className="text-4xl font-black font-mono tracking-tighter text-white">{selectedPlayer?.valueScore.toFixed(2)}</div> <div className="text-[8px] text-gray-500 uppercase font-black tracking-widest">Base ROI</div> </div>
                </div>
                <button onClick={() => setRevealedContacts(prev => new Set(prev).add(selectedPlayer.id))} className="w-full py-3.5 bg-gradient-to-r from-[#D94B7B] to-[#A82B5A] text-white font-black rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2">
                   {revealedContacts.has(selectedPlayer?.id) ? <span className="font-mono text-sm tracking-widest"><Phone size={14} className="inline mr-2" />{generateAgentInfo(selectedPlayer.id).name} : {generateAgentInfo(selectedPlayer.id).phone}</span> : <><MessageSquare size={18} /> Contact Agent</>}
                </button>
              </div>

              <div className="p-6 flex flex-col gap-8 bg-black/20">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[10px] text-gray-500 font-black uppercase tracking-widest"><LineChart size={14} /> Trajectory Analysis</div>
                  <div className="flex bg-[#100A13] rounded-lg p-1 border border-white/10 w-fit">
                    {['pts', 'reb', 'ast', 'eff'].map(s => <button key={s} onClick={() => setActiveStat(s)} className={`px-3 py-1 text-[10px] font-black rounded transition-all ${activeStat === s ? 'bg-[#FFAA00]/20 text-[#FFAA00] shadow-inner' : 'text-gray-500 hover:text-gray-300'}`}>{s.toUpperCase()}</button>)}
                  </div>
                  <div className="bg-[#130B17] p-4 rounded-xl border border-white/5 shadow-inner"> {renderLineChart()} </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[10px] text-gray-500 font-black uppercase tracking-widest"><Activity size={14}/> Market Positioning</div>
                  <div className="h-72 bg-[#100A13] rounded-xl border border-white/10 relative p-6 shadow-inner overflow-hidden">
                    {/* Background Grid */}
                    <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 divide-x divide-y divide-white/5 pointer-events-none" />
                    {/* Axis Labels */}
                    <div className="absolute left-1 top-1/2 -rotate-90 origin-left text-[8px] text-gray-700 font-black uppercase tracking-[0.25em]">Efficiency Index</div>
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[8px] text-gray-700 font-black uppercase tracking-[0.25em] text-center w-full">ROI Strategic Metric</div>

                    <div className="absolute inset-8">
                      {fullyProcessedPlayers.map(p => (
                        <div
                          key={p.id}
                          onClick={() => setSelectedPlayerId(p.id)}
                          onMouseEnter={() => setHoveredPlayer(p)}
                          onMouseLeave={() => setHoveredPlayer(null)}
                          className={`absolute w-3.5 h-3.5 rounded-full cursor-pointer transition-all duration-300 shadow-xl ${selectedPlayer?.id === p.id ? 'ring-4 ring-white scale-[1.8] z-30' : 'hover:scale-150 z-10 hover:ring-2 hover:ring-white/20'}`}
                          style={{
                            left: `${((p.valueScore - chartBounds.minX) / (chartBounds.maxX - chartBounds.minX)) * 100}%`,
                            bottom: `${((p.efficiency - chartBounds.minY) / (chartBounds.maxY - chartBounds.minY)) * 100}%`,
                            backgroundColor: p.valueScore > 2 ? '#4ADE80' : (selectedPlayer?.id === p.id ? '#FF8C00' : '#8C2B54'),
                            opacity: selectedPlayer?.id === p.id ? 1 : 0.6
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Watchlist Modal */}
      {isWatchlistModalOpen && (
        <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-md flex justify-end animate-in fade-in duration-300">
          <div className="w-full max-w-md bg-[#0D0810] border-l border-white/10 h-full p-8 flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-center mb-8 pb-6 border-b border-white/5">
              <h2 className="text-2xl font-black text-white flex items-center gap-3"><Target className="text-[#FF6B00]" size={28} /> Pipeline Watchlist</h2>
              <button onClick={() => setIsWatchlistModalOpen(false)} className="p-2 hover:bg-white/5 rounded-xl transition-all"><X className="text-gray-400 hover:text-white" size={24} /></button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar pr-2 pb-20">
              {watchlist.length === 0 ? <div className="text-center mt-20 text-gray-700 font-mono text-sm tracking-widest">NO ASSETS IN PIPELINE</div> : watchlist.map(p => (
                <div key={p.id} className="bg-[#19101E] border border-white/5 p-6 rounded-2xl flex flex-col gap-4 relative hover:bg-[#201526] transition-colors group">
                  <button onClick={() => toggleWatchlist(p)} className="absolute top-4 right-4 text-gray-700 hover:text-white transition-all bg-[#130B17] rounded-full p-1.5 border border-white/5 shadow-lg"><X size={14} /></button>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-full bg-[#130B17] border border-white/10 flex items-center justify-center font-black text-lg text-[#FFAA00]">{p.team}</div>
                       <div> <div className="font-bold text-white text-lg">{p.name}</div> <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">{p.pos} • {p.age} YEARS</div> </div>
                    </div>
                    <div className="text-right pr-6"> <div className="text-2xl font-black font-mono text-[#4ADE80] tracking-tighter">{p.valueScore.toFixed(2)}</div> <div className="text-[8px] text-gray-500 uppercase font-black">ROI</div> </div>
                  </div>
                  <button onClick={() => setRevealedContacts(prev => new Set(prev).add(p.id))} className="w-full py-3 bg-gradient-to-r from-[#D94B7B] to-[#A82B5A] text-white font-black rounded-xl text-xs shadow-lg uppercase tracking-widest active:scale-95 transition-all">
                    {revealedContacts.has(p.id) ? <span className="font-mono tracking-tighter flex items-center justify-center gap-2"><Phone size={14} />{generateAgentInfo(p.id).phone}</span> : "Negotiate Terms"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* GLOBAL STYLES */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,107,0,0.1); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,107,0,0.3); }
      `}</style>

    </div>
  );
}
