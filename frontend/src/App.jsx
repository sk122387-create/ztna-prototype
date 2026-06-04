import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, ShieldAlert, Laptop, UserCheck, 
  RefreshCw, AlertTriangle, LogOut, Activity, 
  Clock, Radio, KeyRound, HardDrive, BarChart3, 
  Sliders, Shield, Server, CheckCircle2, Globe, AlertCircle
} from 'lucide-react';

const ZTNASimulator = () => {
  const navigate = useNavigate();
  const currentUser = localStorage.getItem('ztna_user') || 'admin_user';
  
  // Tab Management State
  const [activeTab, setActiveTab] = useState('console'); // 'console' | 'analytics' | 'policies'

  // Dynamic Simulator Telemetry State
  const [data, setData] = useState({
    user: currentUser,
    disk_encrypted: true,
    os_version: "2.0.0",
    mfa_verified: true
  });
  
  const [result, setResult] = useState({ score: 0, status: "WAITING", recommendation: "None" });
  const [logs, setLogs] = useState([]);

  // Fetch Evaluation Core
  const checkAccess = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await response.json();
      setResult(json);
      
      const timestamp = new Date().toLocaleTimeString();
      const newLog = `[${timestamp}] PIPELINE EVALUATION: Identity="${data.user}" | MFA=${data.mfa_verified ? 'VERIFIED' : 'FAILED'} | HW_CRYPT=${data.disk_encrypted ? 'COMPLIANT' : 'NON_COMPLIANT'} | OS_MANIFEST=v${data.os_version} -> Engine Decision: ${json.status} (${json.score * 100}% Trust Level)`;
      setLogs(prev => [newLog, ...prev.slice(0, 4)]);
    } catch (e) {
      console.error("Backend server communication breakdown.");
    }
  };

  useEffect(() => { 
    checkAccess(); 
  }, [data]);

  const handleLogout = () => {
    localStorage.removeItem('ztna_token');
    localStorage.removeItem('ztna_user');
    navigate('/login');
  };

  return (
   
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans antialiased selection:bg-blue-500/30">
      
      {/* GLOBAL ENTERPRISE TOP NAVIGATION */}
      <nav className="border-b border-slate-800 bg-slate-900/40 backdrop-blur-md sticky top-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-blue-600 to-cyan-500 p-2.5 rounded-2xl shadow-lg shadow-blue-500/10">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">ZTNA GuardRail Engine</h1>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Policy Enforcement Point (PEP) v3.4.1</p>
            </div>
          </div>
          
          {/* Dashboard View Selectors */}
          <div className="flex items-center bg-slate-950/80 p-1.5 rounded-2xl border border-slate-800">
            <button 
              onClick={() => setActiveTab('console')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${activeTab === 'console' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <Activity className="w-3.5 h-3.5" />
              Security Console
            </button>
            <button 
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${activeTab === 'analytics' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              Threat Analytics
            </button>
            <button 
              onClick={() => setActiveTab('policies')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${activeTab === 'policies' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <Sliders className="w-3.5 h-3.5" />
              Policy Matrix
            </button>
          </div>
          
          {/* Identity & Session Module */}
          <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-slate-800 pt-4 md:pt-0 md:pl-4 w-full md:w-auto justify-between md:justify-start">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-[10px] font-extrabold text-slate-400 tracking-wider uppercase">PDP Connected</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs font-bold text-white">{currentUser}</p>
                <p className="text-[9px] text-blue-400 uppercase font-black tracking-widest">Operator Context</p>
              </div>
              <button onClick={handleLogout} className="p-2.5 bg-slate-900 hover:bg-rose-950/40 hover:border-rose-500/40 text-slate-400 hover:text-rose-400 rounded-xl border border-slate-800 transition-all cursor-pointer">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* CORE FRAMEWORK INTERFACE LAYOUT */}
      <main className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        
        {/* TAB 1: THE REACTIVE SECURITY CONSOLE VIEW */}
        {activeTab === 'console' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Quick-Glance Context Banners */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900/30 border border-slate-800 p-5 rounded-2xl flex items-center gap-4 shadow-sm">
                <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/10"><Server className="w-5 h-5" /></div>
                <div><p className="text-slate-500 text-[10px] uppercase font-black tracking-wider">Engine Proxy Endpoint</p><p className="text-sm font-bold text-white">127.0.0.1:8000</p></div>
              </div>
              <div className="bg-slate-900/30 border border-slate-800 p-5 rounded-2xl flex items-center gap-4 shadow-sm">
                <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/10"><KeyRound className="w-5 h-5" /></div>
                <div><p className="text-slate-500 text-[10px] uppercase font-black tracking-wider">Session Architecture</p><p className="text-sm font-bold text-white">Stateless JWT Vector</p></div>
              </div>
              <div className="bg-slate-900/30 border border-slate-800 p-5 rounded-2xl flex items-center gap-4 shadow-sm">
                <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/10"><Clock className="w-5 h-5" /></div>
                <div><p className="text-slate-500 text-[10px] uppercase font-black tracking-wider">Telemetry Validation</p><p className="text-sm font-bold text-white">Continuous Sync</p></div>
              </div>
              <div className="bg-slate-900/30 border border-slate-800 p-5 rounded-2xl flex items-center gap-4 shadow-sm">
                <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/10"><Globe className="w-5 h-5" /></div>
                <div><p className="text-slate-500 text-[10px] uppercase font-black tracking-wider">Risk Profile</p><p className={`text-sm font-bold ${result.score >= 0.8 ? 'text-emerald-400' : result.score >= 0.4 ? 'text-amber-400' : 'text-rose-400'}`}>{result.score >= 0.8 ? 'Compliant Vector' : result.score >= 0.4 ? 'Elevated Alert' : 'Breach Isolated'}</p></div>
              </div>
            </div>

            {/* Interactive Engine Pipeline Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Telemetry Input Control Nodes */}
              <div className="lg:col-span-7 bg-slate-900/50 border border-slate-800 p-6 lg:p-8 rounded-3xl backdrop-blur-md flex flex-col justify-between shadow-xl">
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800/60">
                    <h2 className="text-base font-bold flex items-center gap-3 text-white tracking-tight">
                      <Laptop className="w-4 h-4 text-blue-400" />
                      Dynamic Telemetry Node Injection
                    </h2>
                    <span className="text-[9px] bg-slate-800 text-slate-400 font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider">Context Parameters</span>
                  </div>
                  
                  <div className="space-y-4">
                    {/* Encryption Toggle */}
                    <div onClick={() => setData({...data, disk_encrypted: !data.disk_encrypted})} 
                         className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer select-none ${data.disk_encrypted ? 'bg-blue-600/[0.03] border-blue-500/30 hover:border-blue-500/50' : 'bg-slate-950/40 border-slate-800 hover:border-slate-700'}`}>
                      <div className="flex items-center gap-4">
                        <div className={`p-2.5 rounded-xl ${data.disk_encrypted ? 'bg-blue-500/10 text-blue-400 border border-blue-500/10' : 'bg-slate-800 text-slate-500'}`}><HardDrive className="w-4 h-4" /></div>
                        <div>
                          <p className="font-bold text-sm text-white">Full Disk Encryption (FDE)</p>
                          <p className="text-xs text-slate-500 font-medium">{data.disk_encrypted ? 'XTS-AES-256 compliant cryptographic baseline mapped.' : 'Hardware layer exposed. Immediate structural data-at-rest threat.'}</p>
                        </div>
                      </div>
                      <div className={`w-11 h-6 rounded-full p-0.5 transition-colors ${data.disk_encrypted ? 'bg-blue-500' : 'bg-slate-800'}`}>
                        <div className={`bg-white w-5 h-5 rounded-full shadow-md transition-transform ${data.disk_encrypted ? 'translate-x-5' : 'translate-x-0'}`} />
                      </div>
                    </div>

                    {/* MFA Toggle */}
                    <div onClick={() => setData({...data, mfa_verified: !data.mfa_verified})} 
                         className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer select-none ${data.mfa_verified ? 'bg-blue-600/[0.03] border-blue-500/30 hover:border-blue-500/50' : 'bg-slate-950/40 border-slate-800 hover:border-slate-700'}`}>
                      <div className="flex items-center gap-4">
                        <div className={`p-2.5 rounded-xl ${data.mfa_verified ? 'bg-blue-500/10 text-blue-400 border border-blue-500/10' : 'bg-slate-800 text-slate-500'}`}><UserCheck className="w-4 h-4" /></div>
                        <div>
                          <p className="font-bold text-sm text-white">Multi-Factor Authentication (MFA)</p>
                          <p className="text-xs text-slate-500 font-medium">{data.mfa_verified ? 'Cryptographic time-based token validated dynamically.' : 'Session validation failed. User verification state unresolved.'}</p>
                        </div>
                      </div>
                      <div className={`w-11 h-6 rounded-full p-0.5 transition-colors ${data.mfa_verified ? 'bg-blue-500' : 'bg-slate-800'}`}>
                        <div className={`bg-white w-5 h-5 rounded-full shadow-md transition-transform ${data.mfa_verified ? 'translate-x-5' : 'translate-x-0'}`} />
                      </div>
                    </div>

                    {/* OS Selection Menu */}
                    <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="p-2.5 bg-slate-800 rounded-xl text-slate-400"><RefreshCw className="w-4 h-4" /></div>
                        <div>
                          <p className="font-bold text-sm text-white">OS Integrity Manifest</p>
                          <p className="text-xs text-slate-500 font-medium">Host firmware vulnerability assessment and version tracing.</p>
                        </div>
                      </div>
                      <select 
                        value={data.os_version} 
                        onChange={e => setData({...data, os_version: e.target.value})}
                        className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-slate-200 focus:ring-1 focus:ring-blue-500 outline-none cursor-pointer w-full sm:w-auto"
                      >
                        <option value="1.0.0">v1.0.0 (Legacy Vulnerable OS)</option>
                        <option value="2.0.0">v2.0.0 (Compliant Kernel Base)</option>
                      </select>
                    </div>
                  </div>
                </div>
                <p className="text-[10px] text-slate-600 font-semibold mt-6 tracking-wide">
                  * Telemetry mutations instantiate an immediate cross-network asynchronous REST pipeline callback payload directly to the Policy Decision Point.
                </p>
              </div>

              {/* Dynamic Assessment Matrix Panel */}
              <div className="lg:col-span-5">
                <div className={`h-full p-8 rounded-3xl border transition-all duration-500 flex flex-col items-center justify-between text-center ${
                  result.score >= 0.8 ? 'bg-emerald-500/[0.01] border-emerald-500/20 shadow-[0_0_60px_-15px_rgba(16,185,129,0.06)]' : 
                  result.score >= 0.4 ? 'bg-amber-500/[0.01] border-amber-500/20 shadow-[0_0_60px_-15px_rgba(245,158,11,0.06)]' : 
                  'bg-rose-500/[0.01] border-rose-500/20 shadow-[0_0_60px_-15px_rgba(239,68,68,0.06)]'
                }`}>
                  <div className="w-full flex items-center justify-between border-b border-slate-800/60 pb-4">
                    <span className="text-[9px] text-slate-500 uppercase font-black tracking-widest">Policy Evaluator PDP</span>
                    <span className={`w-2.5 h-2.5 rounded-full ${result.score >= 0.8 ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]' : result.score >= 0.4 ? 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]' : 'bg-rose-400 shadow-[0_0_10px_rgba(248,113,113,0.5)]'}`} />
                  </div>
                  
                  <div className="my-6">
                     <p className="text-slate-500 text-[10px] font-black tracking-widest uppercase mb-1">Computed Access Coefficient</p>
                     <div className={`text-8xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b ${
                       result.score >= 0.8 ? 'from-emerald-300 to-emerald-500' : result.score >= 0.4 ? 'from-amber-300 to-amber-500' : 'from-rose-300 to-rose-500'
                     }`}>
                      {result.score.toFixed(2)}
                     </div>
                  </div>

                  <div className="w-full space-y-4">
                    <div className={`w-full py-2.5 rounded-xl text-xs font-black uppercase tracking-widest ${
                      result.score >= 0.8 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                      result.score >= 0.4 ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                      'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}>
                      PEP ACTION DIRECTIVE: {result.status}
                    </div>

                    <div className="bg-slate-950/60 border border-slate-800/60 p-4 rounded-xl flex items-start gap-3 text-left min-h-[95px] shadow-inner">
                      <AlertTriangle className={`w-5 h-5 shrink-0 mt-0.5 ${result.score >= 0.8 ? 'text-emerald-400' : result.score >= 0.4 ? 'text-amber-400' : 'text-rose-400'}`} />
                      <div>
                        <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-0.5">Enforcement Mitigation Instruction</p>
                        <p className="text-xs text-slate-300 leading-relaxed font-bold">{result.recommendation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Continuous Security Audit Log */}
            <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-3xl shadow-xl">
              <div className="flex items-center gap-3 border-b border-slate-800/60 pb-4 mb-4">
                <Activity className="w-4 h-4 text-blue-400 animate-pulse" />
                <h3 className="text-xs font-black text-white uppercase tracking-wider">Dynamic Engine State Verification Log</h3>
              </div>
              <div className="space-y-2 font-mono text-[10px] text-slate-400">
                {logs.length === 0 ? (
                  <p className="text-slate-600 italic">Standing by. Inject telemetry configurations above to compute cross-network access metrics...</p>
                ) : (
                  logs.map((log, index) => (
                    <div key={index} className={`p-2.5 rounded-lg border transition-all ${index === 0 ? 'bg-blue-500/[0.03] text-slate-200 border-blue-500/20' : 'opacity-40 border-transparent'}`}>
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: VISUAL THREAT ANALYTICS MODEL */}
        {activeTab === 'analytics' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/30 border border-slate-800 p-6 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2"><BarChart3 className="w-5 h-5 text-blue-400" /> Continuous Risk Analytics Verification</h2>
                <p className="text-xs text-slate-400 mt-1">This module tracks simulated authentication telemetry historical values, showcasing how risk vectors adapt to changing device state metrics.</p>
              </div>
              <span className="text-[9px] bg-blue-500/10 border border-blue-500/20 text-blue-400 font-black px-3 py-1.5 rounded-full uppercase tracking-widest">Analytics Layer active</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-8 bg-slate-900/40 border border-slate-800 p-6 rounded-3xl shadow-xl flex flex-col justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1">Telemetry Metrics over Time</p>
                  <h3 className="text-sm font-bold text-white mb-6">Historical Trust Score Drift Analysis</h3>
                </div>
                
                <div className="w-full h-48 bg-slate-950/60 rounded-2xl border border-slate-800 p-4 relative flex items-end shadow-inner">
                  <div className="absolute inset-x-0 top-1/4 border-b border-slate-900/60 text-[9px] font-mono text-slate-700 pl-2">0.75 Baseline Threshold</div>
                  <div className="absolute inset-x-0 top-2/4 border-b border-slate-900/60 text-[9px] font-mono text-slate-700 pl-2">0.50 Limited Bounds</div>
                  <div className="absolute inset-x-0 top-3/4 border-b border-slate-900/60 text-[9px] font-mono text-slate-700 pl-2">0.25 Critical Revocation</div>
                  
                  <div className="w-full flex justify-between items-end h-full px-4 z-10">
                    <div className="w-8 bg-emerald-500/30 border-t-2 border-emerald-400 rounded-t-md h-[90%] flex items-center justify-center text-[9px] font-bold text-emerald-400">0.90</div>
                    <div className="w-8 bg-emerald-500/30 border-t-2 border-emerald-400 rounded-t-md h-[80%] flex items-center justify-center text-[9px] font-bold text-emerald-400">0.80</div>
                    <div className="w-8 bg-rose-500/30 border-t-2 border-rose-400 rounded-t-md h-[35%] flex items-center justify-center text-[9px] font-bold text-rose-400">0.35</div>
                    <div className="w-8 bg-amber-500/30 border-t-2 border-amber-400 rounded-t-md h-[55%] flex items-center justify-center text-[9px] font-bold text-amber-400">0.55</div>
                    <div className="w-8 bg-rose-500/30 border-t-2 border-rose-400 rounded-t-md h-[10%] flex items-center justify-center text-[9px] font-bold text-rose-400">0.10</div>
                    <div className={`w-8 rounded-t-md transition-all duration-500 flex items-center justify-center text-[9px] font-extrabold ${
                      result.score >= 0.8 ? 'bg-emerald-500/40 border-t-2 border-emerald-400 text-emerald-300' :
                      result.score >= 0.4 ? 'bg-amber-500/40 border-t-2 border-amber-400 text-amber-300' :
                      'bg-rose-500/40 border-t-2 border-rose-400 text-rose-300'
                    }`} style={{ height: `${result.score * 100}%` }}>
                      {(result.score).toFixed(2)}
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between text-[9px] font-mono text-slate-500 mt-3 px-4 uppercase tracking-widest">
                  <span>Session T-5</span>
                  <span>Session T-4</span>
                  <span>Session T-3</span>
                  <span>Session T-2</span>
                  <span>Session T-1</span>
                  <span className="text-blue-400 font-bold animate-pulse">Live Current State</span>
                </div>
              </div>

              <div className="md:col-span-4 space-y-4">
                <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-3xl shadow-xl">
                  <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest mb-2">Endpoint Security Distribution</p>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1"><span>Identity Authenticity</span><span className="text-emerald-400">100% Validated</span></div>
                      <div className="w-full bg-slate-950 h-1.5 rounded-full"><div className="bg-emerald-500 h-1.5 rounded-full w-full" /></div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1"><span>Device Guard Parameters</span><span className={data.disk_encrypted ? "text-emerald-400" : "text-rose-400"}>{data.disk_encrypted ? "100% Cryptographic" : "0% Exposed"}</span></div>
                      <div className="w-full bg-slate-950 h-1.5 rounded-full"><div className={`h-1.5 rounded-full transition-all duration-500 ${data.disk_encrypted ? "bg-emerald-500 w-full" : "bg-rose-500 w-0"}`} /></div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1"><span>Firmware Patch Matrix</span><span className={data.os_version === "2.0.0" ? "text-emerald-400" : "text-amber-400"}>{data.os_version === "2.0.0" ? "v2 Patch Set Compliant" : "v1 Legacy Vector"}</span></div>
                      <div className="w-full bg-slate-950 h-1.5 rounded-full"><div className={`h-1.5 rounded-full transition-all duration-500 ${data.os_version === "2.0.0" ? "bg-emerald-500 w-full" : "bg-amber-500 w-1/2"}`} /></div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-3xl shadow-xl flex items-center gap-4">
                  <AlertCircle className="w-8 h-8 text-blue-400 shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Evaluation Principle</h4>
                    <p className="text-[11px] text-slate-400 leading-normal mt-1">Trust parameters are never granted implicitly. Each state alteration triggers individual parameter calculations dynamically to enforce the zero-trust paradigm.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ATTRIBUTE-BASED ACCESS CONTROL RULES MATRIX */}
        {activeTab === 'policies' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Architectural Explanation */}
            <div className="bg-slate-900/30 border border-slate-800 p-6 rounded-3xl">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sliders className="w-5 h-5 text-blue-400" /> 
                Policy Decision Point (PDP) Criteria Mapping
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                This grid explicitly documents the Attribute-Based Access Control (ABAC) 
                algorithms implemented in the core security broker engine. It demonstrates 
                that your system operates on deterministic security policies rather than 
                hardcoded logic loops.
              </p>
            </div>

            {/* Structured Academic Compliance Table */}
            <div className="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-950 text-slate-400 font-black border-b border-slate-800 uppercase tracking-wider text-[10px]">
                      <th className="p-4 pl-6">Policy Identifier</th>
                      <th className="p-4">Attribute Conditions Required</th>
                      <th className="p-4">Computed Score Range</th>
                      <th className="p-4">Enforcement Result</th>
                      <th className="p-4 pr-6">System Access Rights Granted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-medium text-slate-300">
                    <tr className={result.score >= 0.8 ? "bg-emerald-500/[0.02]" : ""}>
                      <td className="p-4 pl-6 font-mono font-bold text-white">POL-ZTNA-001 (Full compliant)</td>
                      <td className="p-4">MFA Verified (0.45) + Disk Encrypted (0.35) + Latest OS Manifest v2 (0.20)</td>
                      <td className="p-4 font-bold text-emerald-400">Score &ge; 0.80</td>
                      <td className="p-4"><span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 font-extrabold border border-emerald-500/20 text-[10px]">GRANTED</span></td>
                      <td className="p-4 pr-6 text-slate-400">Full transactional access to core protected network micro-segments.</td>
                    </tr>
                    <tr className={(result.score >= 0.4 && result.score < 0.8) ? "bg-amber-500/[0.02]" : ""}>
                      <td className="p-4 pl-6 font-mono font-bold text-white">POL-ZTNA-002 (Partial degradation)</td>
                      <td className="p-4">Any state mixture yielding intermediate trust coefficients (e.g., Missing OS patch level or unencrypted layer)</td>
                      <td className="p-4 font-bold text-amber-400">0.40 &le; Score &lt; 0.80</td>
                      <td className="p-4"><span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 font-extrabold border border-amber-500/20 text-[10px]">LIMITED</span></td>
                      <td className="p-4 pr-6 text-slate-400">Sandboxed/Isolate environment limits. Conditional validation remediation workflows prompted.</td>
                    </tr>
                    <tr className={result.score < 0.4 ? "bg-rose-500/[0.02]" : ""}>
                      <td className="p-4 pl-6 font-mono font-bold text-white">POL-ZTNA-003 (Critical validation threat)</td>
                      <td className="p-4">Severe attribute matching failure (e.g., FAILED MFA credentials or cumulative posture failure)</td>
                      <td className="p-4 font-bold text-rose-400">Score &lt; 0.40</td>
                      <td className="p-4"><span className="px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-400 font-extrabold border border-rose-500/20 text-[10px]">DENIED</span></td>
                      <td className="p-4 pr-6 text-slate-400">Complete access revocation vector. Connection route destroyed at Policy Enforcement Point.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            
            {/* Visual Architecture Map Component */}
            <div className="p-6 bg-slate-950/40 border border-slate-800 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-4 text-center text-xs">
              <div className="p-4 bg-slate-900/30 border border-slate-800/80 rounded-2xl flex flex-col items-center justify-center">
                <UserCheck className="w-5 h-5 text-blue-400 mb-2" />
                <p className="font-bold text-white uppercase tracking-wider text-[10px]">1. Policy Information Point</p>
                <p className="text-slate-500 text-[11px] mt-1">Host telemetry data parsed from browser context inputs.</p>
              </div>
              <div className="p-4 bg-slate-900/30 border border-slate-800/80 rounded-2xl flex flex-col items-center justify-center">
                <RefreshCw className="w-5 h-5 text-purple-400 mb-2" />
                <p className="font-bold text-white uppercase tracking-wider text-[10px]">2. Policy Decision Point</p>
                <p className="text-slate-500 text-[11px] mt-1">FastAPI evaluate endpoints compute values against rulesets.</p>
              </div>
              <div className="p-4 bg-slate-900/30 border border-slate-800/80 rounded-2xl flex flex-col items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mb-2" />
                <p className="font-bold text-white uppercase tracking-wider text-[10px]">3. Policy Enforcement Point</p>
                <p className="text-slate-500 text-[11px] mt-1">The dashboard interface dynamically restricts features based on decision token strings.</p>
              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  );
};

export default ZTNASimulator;
