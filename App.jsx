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
  "Jalen Brunson": { eff: 1.15, pts: 1.2, reb: 1.0, ast: 1.1 },
  "Domantas Sabonis": { eff: 0.85, pts: 0.9, reb: 0.95, ast: 0.9 },
  "Joel Embiid": { eff: 0.9, pts: 0.95, reb: 0.9, ast: 0.9 }
};

const calculatePercentile = (val, arr, key) => {
  const sorted = [...arr].sort((a, b) => a[key] - b[key]);
  const index = sorted.findIndex(p => p.id === val.id);
  return Math.round((index / (sorted.length - 1)) * 100);
};

const generateCareerHistory = (player) => {
  const history = [];
  const years = ['21-22', '22-23', '23-24', '24-25', '25-26'];
  const trajectoryFactor = player.age < 26 ? 0.75 : (player.age > 33 ? 1.2 : 0.9);

  years.forEach((year, i) => {
    if (i === 4) {
      history.push({ year, pts: player.pts, reb: player.reb, ast: player.ast, eff: player.efficiency });
    } else {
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
  const opponents = ["BOS", "LAL", "GSW", "NYK", "MIA", "DEN", "DAL", "PHI", "PHX"];
  const randomOpp = opponents.filter(t => t !== team)[Math.floor(Math.random() * opponents.length)];
  return { nextGame: `${team} vs ${randomOpp}`, gameTime: "Tomorrow, 21:30 EST" };
};

const generateAgentInfo = (playerId) => {
  const agents = ["Rich Paul", "Jeff Schwartz", "Mark Bartelstein", "Leon Rose", "Bill Duffy", "Aaron Mintz"];
  const agentName = agents[(playerId || 1) % agents.length];
  const areaCode = ["310", "212", "312", "702", "415"][(playerId || 1) % 5];
  const prefix = String(100 + ((playerId || 1) * 17) % 900).padStart(3, '0');
  const line = String(1000 + ((playerId || 1) * 53) % 9000).padStart(4, '0');
  return { name: agentName, phone: `+1 (${areaCode}) ${prefix}-${line}` };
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
  const [hoveredTablePlayer, setHoveredTablePlayer] = useState(null);
  const [tableMousePos, setTableMousePos] = useState({ x: 0, y: 0 });
  const [seasonMode, setSeasonMode] = useState('Regular');
  const [watchlist, setWatchlist] = useState([]);
  const [isWatchlistModalOpen, setIsWatchlistModalOpen] = useState(false);
  const [revealedContacts, setRevealedContacts] = useState(new Set());
  const [activeStat, setActiveStat] = useState('pts');
  const [selectedPlayerId, setSelectedPlayerId] = useState(null);

  // Simulate Database Connection & API Fetch
  useEffect(() => {
    const fetchFromDB = async () => {
      setLoadingStep(1);
      await new Promise(r => setTimeout(r, 800));
      setLoadingStep(2);
      await new Promise(r => setTimeout(r, 600));
      setLoadingStep(3);
      await new Promise(r => setTimeout(r, 900));

      const mappedData = pipelineData.map(player => ({
        id: player.player_id,
        name: player.name,
        team: player.team_abbreviation || player.team_name || "UNK",
        pos: player.position || "G",
        efficiency: player.efficiency || 0,
        pts: player.pts || 0,
        reb: player.reb || 0,
        ast: player.ast || 0,
        stl: Math.floor(Math.random() * 80 + 30),
        blk: Math.floor(Math.random() * 60 + 10),
        salary: player.annual_salary_usd || 0,
        age: player.age || 25,
        aiAnalysis: `MySQL Pipeline Output: Base value score is ${player.value_score}. Age multiplier applied for predictive ROI.`
      }));

      setDbPlayers(mappedData);
      const initialPlayerId = mappedData.find(p => p.name.includes("Gilgeous"))?.id || mappedData[0]?.id;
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
      let currentReb = p.reb;
      let currentAst = p.ast;

      if (seasonMode === 'Playoffs') {
        const mods = playoffModifiers[p.name] || { eff: 0.95, pts: 0.95, reb: 0.95, ast: 0.95 };
        currentEff *= mods.eff;
        currentPts = Math.round(currentPts * mods.pts);
        currentReb = Math.round(currentReb * mods.reb);
        currentAst = Math.round(currentAst * mods.ast);
      }

      const salaryMil = p.salary / 1000000;
      let score = salaryMil > 0 ? (currentEff / salaryMil) : 0;

      if (p.age < 25) score *= 1.25;
      else if (p.age > 36) score *= 0.85;

      const aiVariance = p.age < 26 ? 1.15 : (p.age > 32 ? 0.9 : 1.05);
      const aiScore = score * aiVariance;

      const updatedPlayer = {
        ...p,
        efficiency: currentEff,
        pts: currentPts,
        reb: currentReb,
        ast: currentAst,
        valueScore: parseFloat(score.toFixed(2)),
        aiScore: parseFloat(aiScore.toFixed(2))
      };

      updatedPlayer.history = generateCareerHistory(updatedPlayer);
      return updatedPlayer;
    }).sort((a, b) => b.valueScore - a.valueScore);

    return processed;
  }, [dbPlayers, seasonMode]);

  const selectedPlayer = fullyProcessedPlayers.find(p => p.id === selectedPlayerId) || fullyProcessedPlayers[0];

  const filteredPlayers = useMemo(() => {
    return fullyProcessedPlayers.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.team.toLowerCase().includes(searchTerm.toLowerCase());
      const matchPos = selectedPos ? p.pos === selectedPos : true;
      return matchSearch && matchPos;
    });
  }, [searchTerm, selectedPos, fullyProcessedPlayers]);

  const formatMoney = (amount) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);

  const teamData = useMemo(() => selectedPlayer ? getTeamData(selectedPlayer.team) : { nextGame: '', gameTime: '' }, [selectedPlayer]);

  const toggleWatchlist = (player) => {
    if (watchlist.find(p => p.id === player.id)) setWatchlist(watchlist.filter(p => p.id !== player.id));
    else setWatchlist([...watchlist, player]);
  };

  const isInWatchlist = (playerId) => watchlist.some(p => p.id === playerId);

  const statOptions = [
    { key: 'pts', label: 'PTS' },
    { key: 'reb', label: 'REB' },
    { key: 'ast', label: 'AST' },
    { key: 'eff', label: 'EFF' }
  ];

  const renderLineChart = () => {
    if (!selectedPlayer || !selectedPlayer.history) return null;
    const history = selectedPlayer.history;
    const values = history.map(d => d[activeStat]);
    const maxVal = Math.max(...values) * 1.1;
    const minVal = Math.min(...values) * 0.9;

    const points = history.map((d, i) => {
      const x = (i / (history.length - 1)) * 300;
      const y = 100 - ((d[activeStat] - minVal) / (maxVal - minVal)) * 100;
      return { x, y, label: d.year, val: d[activeStat] };
    });

    const pathData = points.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');

    return (
      <div className="relative w-full h-[160px]">
        <svg viewBox={`-15 -20 330 140`} className="w-full h-full overflow-visible">
          <line x1="0" y1="100" x2="300" y2="100" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <path d={pathData} fill="none" stroke="#FFAA00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {points.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="4" fill="#130B17" stroke="#FFAA00" strokeWidth="2" />
              <text x={p.x} y="120" fontSize="10" fill="#666" textAnchor="middle" className="font-mono">{p.label}</text>
              {i === points.length - 1 && (
                <text x={p.x} y={p.y - 12} fontSize="12" fill="#FFF" textAnchor="middle" className="font-bold font-mono">{p.val}</text>
              )}
            </g>
          ))}
        </svg>
      </div>
    );
  };

  if (isConnectingDb) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0D0810] font-mono text-gray-300 gap-6 p-4">
        <div className="w-full max-w-md bg-[#130B17] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          <div className="bg-[#1A1121] border-b border-white/5 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Database size={18} className="text-[#FF6B00]" />
              <span className="font-bold tracking-wider text-sm">MySQL DATA PIPELINE</span>
            </div>
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
            </div>
          </div>

          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {loadingStep > 1 ? <CheckCircle2 size={16} className="text-green-500" /> : <Loader2 size={16} className="text-[#FFAA00] animate-spin" />}
                <span className={`text-sm ${loadingStep >= 1 ? 'text-white' : 'text-gray-600'}`}>Authenticating MySQL localhost...</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {loadingStep > 2 ? <CheckCircle2 size={16} className="text-green-500" /> : (loadingStep === 2 ? <Loader2 size={16} className="text-[#FFAA00] animate-spin" /> : <div className="w-4 h-4 rounded-full border-2 border-gray-700"></div>)}
                <span className={`text-sm ${loadingStep >= 2 ? 'text-white' : 'text-gray-600'}`}>Fetching 'nba_analytics' tables...</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {loadingStep > 3 ? <CheckCircle2 size={16} className="text-green-500" /> : (loadingStep === 3 ? <Loader2 size={16} className="text-[#FFAA00] animate-spin" /> : <div className="w-4 h-4 rounded-full border-2 border-gray-700"></div>)}
                <span className={`text-sm ${loadingStep >= 3 ? 'text-white' : 'text-gray-600'}`}>Executing Python ROI Engine...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-sans text-gray-200 bg-[#0D0810] selection:bg-[#FF6B00]/30 pb-20 relative overflow-x-hidden">
      <header className="sticky top-0 z-50 flex justify-between items-center px-6 py-4 border-b border-white/5 bg-[#100A13]/90 backdrop-blur-xl shadow-md">
        <div className="flex items-center space-x-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 shrink-0 rounded-lg bg-gradient-to-tr from-[#FF6B00] to-[#FFAA00] flex items-center justify-center font-black text-black text-xl shadow-[0_0_15px_rgba(255,107,0,0.4)]">V</div>
            <div className="flex flex-col min-w-0">
              <span className="text-xl font-bold tracking-wide text-white leading-tight truncate">Viziball<span className="text-[#FF6B00]">r</span></span>
              <span className="text-[10px] text-[#FFAA00] uppercase tracking-widest truncate">Your Next Diamond 💎</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button onClick={() => setIsWatchlistModalOpen(true)} className="relative text-sm font-semibold text-gray-300 hover:text-white transition flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10 shrink-0">
            <Target size={14} className={watchlist.length > 0 ? "text-[#FF6B00]" : "text-gray-400"} />
            <span className="hidden sm:inline">Watchlist</span>
            {watchlist.length > 0 && <span className="absolute -top-1 -right-1 bg-[#D94B7B] text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">{watchlist.length}</span>}
          </button>
          <button className="px-5 py-2 bg-gradient-to-r from-[#FF6B00] to-[#FF8C00] text-black font-bold rounded-full text-sm hover:opacity-90 transition shadow-[0_0_15px_rgba(255,107,0,0.3)] shrink-0 hidden sm:block">
            GM Dashboard
          </button>
        </div>
      </header>

      {/* Changed xl:grid-cols-12 to lg:grid-cols-12 to fix spacing on laptops */}
      <div className="max-w-[1600px] mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 mt-4 relative">
        <div className="lg:col-span-8 flex flex-col gap-6 min-w-0">
          <div className="bg-[#19101E]/80 border border-white/5 rounded-2xl p-4 flex flex-wrap items-center gap-4 shadow-lg backdrop-blur-sm">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input type="text" placeholder="Search players or teams..." className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-[#FF6B00]/50 text-white placeholder-gray-500 transition-all" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            <div className="flex items-center bg-black/40 rounded-lg p-1 border border-white/10 shrink-0">
              <div className="px-3 py-1.5 text-xs font-bold text-white bg-white/10 rounded-md mr-1">2026</div>
              <div className="flex bg-black/50 rounded-md border border-white/5 overflow-hidden">
                <button onClick={() => setSeasonMode('Regular')} className={`px-4 py-1.5 text-xs font-bold transition-all ${seasonMode === 'Regular' ? 'text-[#FFAA00] bg-[#FFAA00]/10 shadow-inner' : 'text-gray-500 hover:text-gray-300'}`}>Regular</button>
                <button onClick={() => setSeasonMode('Playoffs')} className={`px-4 py-1.5 text-xs font-bold transition-all border-l border-white/5 ${seasonMode === 'Playoffs' ? 'text-[#FFAA00] bg-[#FFAA00]/10 shadow-inner' : 'text-gray-500 hover:text-gray-300'}`}>Playoffs</button>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-black/40 rounded-lg p-1 border border-white/10 shrink-0">
              <span className="text-xs text-gray-500 mr-2 ml-1 font-semibold">Pos:</span>
              {['All', 'G', 'F', 'C'].map(pos => (
                <button key={pos} onClick={() => setSelectedPos(pos === 'All' ? null : pos)} className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${((pos === 'All' && !selectedPos) || selectedPos === pos) ? 'bg-[#FF6B00] text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>{pos}</button>
              ))}
            </div>
          </div>

          <div className="bg-[#130B17] border border-white/5 rounded-2xl overflow-hidden shadow-2xl flex flex-col relative w-full" onMouseMove={(e) => setTableMousePos({ x: e.clientX, y: e.clientY })}>
            {hoveredTablePlayer && (
              <div className="fixed z-[100] w-64 bg-[#1A1121] border border-[#D94B7B]/50 p-4 rounded-xl shadow-[0_15px_40px_rgba(0,0,0,0.9)] pointer-events-none animate-in fade-in zoom-in duration-100" style={{ top: tableMousePos.y + 15, left: tableMousePos.x + 15 }}>
                <div className="flex items-center gap-2 text-[#D94B7B] font-bold text-xs uppercase tracking-widest mb-2 border-b border-white/10 pb-2">
                  <BrainCircuit size={14} /> Neural Analysis
                </div>
                <p className="text-sm text-gray-300 leading-relaxed">{hoveredTablePlayer.aiAnalysis}</p>
              </div>
            )}

            {/* Adjusted widths to handle long names properly */}
            <div className="bg-[#1A1121] text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-white/10 sticky top-0 z-10 w-full">
              <div className="flex items-center px-4 py-3">
                <div className="w-[26%]">Player</div>
                <div className="w-[8%] text-center border-l border-white/5">Profile</div>
                <div className="w-[18%] text-center border-l border-white/5"><span className="text-[#FFAA00]">Impact ROI</span></div>
                <div className="w-[15%] text-center border-l border-[#FF6B00]/30 bg-[#FF6B00]/5 flex items-center justify-center gap-1 text-[#FF6B00]"><Sparkles size={12} className="hidden sm:block" /> AI</div>
                <div className="w-[15%] text-center border-l border-white/5">Stats</div>
                <div className="w-[14%] text-right border-l border-white/5">Contract</div>
                <div className="w-[4%]"></div>
              </div>
            </div>

            <div className="flex flex-col relative w-full">
              {filteredPlayers.length === 0 ? <div className="p-8 text-center text-gray-500">No players found.</div> : (
                filteredPlayers.map((player) => (
                  <div key={player.id} onClick={() => setSelectedPlayerId(player.id)} onMouseEnter={() => setHoveredTablePlayer(player)} onMouseLeave={() => setHoveredTablePlayer(null)} className={`flex items-center px-4 py-3 text-sm border-b border-white/5 cursor-pointer transition-all group w-full ${selectedPlayer?.id === player.id ? 'bg-gradient-to-r from-[#FF6B00]/15 to-transparent border-l-4 border-l-[#FF6B00]' : 'hover:bg-[#19101E] border-l-4 border-l-transparent'}`}>

                    {/* FIXED: Long name overlapping age using min-w-0 and truncate */}
                    <div className="w-[26%] flex items-center gap-3 pr-2 overflow-hidden">
                      <div className={`w-9 h-9 shrink-0 rounded-full border flex items-center justify-center text-xs font-black shadow-inner ${selectedPlayer?.id === player.id ? 'bg-[#FF6B00] border-[#FF6B00] text-black' : 'bg-black border-white/10 text-white/80'}`}>{player.team}</div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-sm sm:text-base text-gray-200 truncate" title={player.name}>{player.name}</div>
                        <div className="text-xs text-gray-500 font-mono mt-0.5 truncate">{player.team} • <span className={player.pos === 'G' ? 'text-blue-400' : player.pos === 'F' ? 'text-green-400' : 'text-red-400'}>{player.pos}</span></div>
                      </div>
                    </div>

                    <div className="w-[8%] text-center text-gray-400 font-mono border-l border-white/5 truncate">Age {player.age}</div>
                    <div className="w-[18%] text-center border-l border-white/5">
                      <div className={`font-bold font-mono text-base sm:text-lg ${player.valueScore > 1.5 ? 'text-[#4ADE80]' : 'text-white'}`}>{player.valueScore.toFixed(2)}</div>
                    </div>
                    <div className="w-[15%] text-center border-l border-[#FF6B00]/20 bg-[#FF6B00]/[0.03]">
                      <span className={`font-black font-mono text-base sm:text-lg ${player.aiScore > player.valueScore ? 'text-[#FF6B00]' : 'text-[#D94B7B]'}`}>{player.aiScore.toFixed(2)}</span>
                    </div>
                    <div className="w-[15%] text-center font-mono border-l border-white/5 text-xs text-gray-300 truncate px-1">{player.pts} / {player.reb} / {player.ast}</div>
                    <div className="w-[14%] text-right font-mono text-gray-400 border-l border-white/5 pr-2 sm:pr-4 truncate">{formatMoney(player.salary).replace('$', '')}</div>
                    <div className="w-[4%] flex justify-end items-center">
                      <button onClick={(e) => { e.stopPropagation(); toggleWatchlist(player); }} onMouseEnter={(e) => { e.stopPropagation(); setHoveredTablePlayer(null); }} className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl shrink-0 flex items-center justify-center transition-all ${isInWatchlist(player.id) ? 'bg-[#FF6B00]/20 text-[#FF6B00] border border-[#FF6B00]/30' : 'bg-[#19101E] text-gray-400 border border-white/10 hover:bg-white/10'}`}>
                        {isInWatchlist(player.id) ? <BookmarkCheck size={16} /> : <BookmarkPlus size={16} />}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-6 min-w-0">
          {selectedPlayer && (
            <div className="bg-[#19101E] border border-white/5 rounded-2xl flex flex-col shadow-[0_0_20px_rgba(255,107,0,0.05)] overflow-hidden">
              <div className="p-5 border-b border-white/5 bg-gradient-to-r from-black/40 to-transparent">
                <div className="flex justify-between items-start gap-4">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl sm:text-2xl font-black text-white truncate" title={selectedPlayer.name}>{selectedPlayer.name}</h3>
                    <div className="text-xs text-gray-400 mt-1 flex gap-2 items-center truncate"><span className="font-bold text-[#FFAA00]">{selectedPlayer.team}</span><span>• {selectedPlayer.pos} • Age {selectedPlayer.age}</span></div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className={`text-2xl sm:text-3xl font-black font-mono ${selectedPlayer.valueScore > 1.5 ? 'text-[#4ADE80]' : 'text-white'}`}>{selectedPlayer.valueScore.toFixed(2)}</div>
                    <div className="text-[9px] text-gray-500 uppercase tracking-widest">Base ROI</div>
                  </div>
                </div>
                <div className="mt-5">
                  <button onClick={() => setRevealedContacts(prev => new Set(prev).add(selectedPlayer.id))} className="w-full py-3 bg-gradient-to-r from-[#D94B7B] to-[#A82B5A] hover:opacity-90 text-white font-bold rounded-xl flex justify-center items-center gap-2 group shadow-lg duration-300 border border-white/10">
                    {revealedContacts.has(selectedPlayer.id) ? <span className="font-mono text-xs sm:text-sm tracking-wide truncate"><Phone size={14} className="inline mr-2" />{generateAgentInfo(selectedPlayer.id).phone}</span> : <><MessageSquare size={18} className="group-hover:scale-110 transition-transform" /> Contact Agent</>}
                  </button>
                </div>
              </div>
              <div className="p-5 flex flex-col gap-6 bg-black/20">
                <div>
                  <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-2 uppercase tracking-widest"><Calendar size={12} /> Next Matchup</div>
                  <div className="bg-[#130B17] p-3 rounded-lg border border-white/5 flex flex-wrap justify-between items-center text-sm shadow-inner gap-2"><span className="font-bold text-gray-200">{teamData.nextGame}</span><span className="text-xs text-[#FFAA00]">{teamData.gameTime}</span></div>
                </div>
                <div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest shrink-0"><LineChart size={12} /> Trajectory</div>
                    <div className="flex bg-[#100A13] rounded-md border border-white/10 overflow-hidden w-full sm:w-auto">
                      {statOptions.map(stat => (
                        <button key={stat.key} onClick={() => setActiveStat(stat.key)} className={`flex-1 sm:flex-none px-2 py-1 text-[9px] font-bold border-r border-white/5 ${activeStat === stat.key ? 'bg-[#FFAA00]/20 text-[#FFAA00]' : 'text-gray-500'}`}>{stat.label}</button>
                      ))}
                    </div>
                  </div>
                  <div className="bg-[#130B17] p-4 rounded-lg border border-white/5 shadow-inner">{renderLineChart()}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {isWatchlistModalOpen && (
        <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-[#100A13] border-l border-white/10 h-full p-6 flex flex-col shadow-2xl">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
              <h2 className="text-xl font-bold text-white flex items-center gap-2"><Target className="text-[#FF6B00]" size={24} /> My Watchlist</h2>
              <button onClick={() => setIsWatchlistModalOpen(false)} className="p-2 hover:bg-white/5 rounded-lg transition-colors"><X className="text-gray-400 hover:text-white" size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar pr-2">
              {watchlist.length === 0 ? (
                <div className="text-center text-gray-500 mt-10">
                  <BookmarkPlus size={48} className="mx-auto opacity-20 mb-4" />
                  <p>Your watchlist is empty.</p>
                  <p className="text-xs mt-2">Add players from the main dashboard.</p>
                </div>
              ) : (
                watchlist.map(player => (
                  <div key={player.id} className="bg-[#19101E] border border-white/5 p-4 rounded-xl flex flex-col gap-4 relative group">
                    <button onClick={() => toggleWatchlist(player)} className="absolute top-2 right-2 text-gray-500 hover:text-[#D94B7B] transition-colors bg-[#130B17] rounded-full p-1 border border-white/5 hover:border-[#D94B7B]/50 z-10" title="Remove from Watchlist"><X size={12} /></button>
                    <div className="flex justify-between items-start mt-1 gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 shrink-0 rounded-full bg-[#130B17] border border-white/10 flex items-center justify-center font-black text-[#FFAA00]">{player.team}</div>
                        <div className="min-w-0">
                          <div className="font-bold text-white truncate" title={player.name}>{player.name}</div>
                          <div className="text-[10px] text-gray-500 uppercase tracking-widest">{player.pos} • Age {player.age}</div>
                        </div>
                      </div>
                      <div className="text-right pr-4 shrink-0">
                        <div className="text-lg font-black font-mono text-[#4ADE80]">{player.valueScore.toFixed(2)}</div>
                        <div className="text-[8px] text-gray-500 uppercase tracking-widest">ROI Score</div>
                      </div>
                    </div>
                    <button onClick={() => setRevealedContacts(prev => new Set(prev).add(player.id))} className="w-full py-2 bg-gradient-to-r from-[#D94B7B] to-[#A82B5A] hover:opacity-90 text-white font-bold rounded-lg text-sm transition-all flex justify-center items-center gap-2">
                       {revealedContacts.has(player.id) ? <span className="font-mono text-[11px] tracking-wide truncate"><Phone size={12} className="inline mr-2" />{generateAgentInfo(player.id).name} - {generateAgentInfo(player.id).phone}</span> : <><MessageSquare size={14} /> Contact Agent</>}
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}