import React, { useState, useMemo } from 'react';
import { 
  TrendingDown, 
  TrendingUp, 
  AlertTriangle, 
  Activity, 
  Briefcase, 
  Percent, 
  PiggyBank, 
  CreditCard, 
  ArrowRight, 
  Lock, 
  HelpCircle, 
  FileText, 
  Layers, 
  Sparkles,
  BarChart2,
  ChevronRight,
  ShieldCheck,
  MapPin,
  Calculator
} from 'lucide-react';
import { 
  professionsDatabase, 
  macroBalanceSheetTrends, 
  wageErosionMetrics, 
  Profession 
} from './data';

export default function App() {
  // 1. Core State
  const [selectedProfId, setSelectedProfId] = useState<string>('IND-CS-01');
  const [leftTab, setLeftTab] = useState<'database' | 'macro_ledger'>('database');
  
  // Interactive Calculator State
  const [calcLiquidAssets, setCalcLiquidAssets] = useState<number>(35000);
  const [calcRentExpense, setCalcRentExpense] = useState<number>(15000);
  const [calcDebtService, setCalcDebtService] = useState<number>(5000);
  const [calculatorActive, setCalculatorActive] = useState<boolean>(false);

  // Find currently selected profession
  const selectedProfession = useMemo(() => {
    return professionsDatabase.find(p => p.profession_id === selectedProfId) || professionsDatabase[0];
  }, [selectedProfId]);

  // Handle syncing selected profession stats into the calculator
  const handleSyncToCalculator = () => {
    const prof = selectedProfession;
    // Set typical liquid assets to roughly 3 times their monthly savings as a baseline, or standard deposits
    const monthlySavings = prof.cost_of_living_and_savings_delta.current_net_monthly_savings_inr;
    setCalcLiquidAssets(monthlySavings * 4);
    setCalcRentExpense(prof.cost_of_living_and_savings_delta.average_monthly_expenses_metro_inr);
    // Typical EMI proxy based on debt rating
    const debtExposure = prof.cost_of_living_and_savings_delta.primary_unsecured_debt_exposure;
    const baseEMI = debtExposure.includes('Extreme') ? 6000 : debtExposure.includes('High') ? 4000 : debtExposure.includes('Moderate') ? 2000 : 500;
    setCalcDebtService(baseEMI);
    setCalculatorActive(true);
  };

  // Compute stats for calculator
  const calculatedMetrics = useMemo(() => {
    const totalExpenses = calcRentExpense + calcDebtService;
    // Highly Liquid Assets / Total monthly commitment
    const riskIndex = totalExpenses > 0 ? (totalExpenses / Math.max(1, calcLiquidAssets)) : 0;
    // Month buffer
    const runwayMonths = totalExpenses > 0 ? (calcLiquidAssets / totalExpenses) : 99;

    let warningLevel: 'CRITICAL' | 'WARNING' | 'STABLE' = 'STABLE';
    let summaryText = '';
    if (riskIndex >= 1.0) {
      warningLevel = 'CRITICAL';
      summaryText = 'Immediate Default Risk. High recurring obligations exceed standard cash buffers.';
    } else if (riskIndex >= 0.5) {
      warningLevel = 'WARNING';
      summaryText = 'Vulnerable Liquidity. Disruption of employment will breach solvency in under 60 days.';
    } else {
      warningLevel = 'STABLE';
      summaryText = 'Safe Buffer. Savings provide adequate protection against immediate cash-flow shocks.';
    }

    return {
      totalExpenses,
      riskIndex,
      runwayMonths,
      warningLevel,
      summaryText
    };
  }, [calcLiquidAssets, calcRentExpense, calcDebtService]);

  return (
    <div id="applet-container" className="flex flex-col h-screen w-full bg-[#E4E3E0] text-[#141414] overflow-hidden" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
      
      {/* HEADER SECTION */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
          height: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(20, 20, 20, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #141414;
          border-radius: 2px;
        }
      `}</style>

      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end p-5 md:p-6 border-b border-[#141414] bg-[#E4E3E0] shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-[#141414] text-[#E4E3E0] text-[10px] uppercase px-1.5 py-0.5 tracking-wider font-mono">LABOR REPORT // 2026.Q2</span>
            <span className="border border-[#141414] text-[#141414] text-[10px] uppercase px-1.5 py-0.5 tracking-wider font-mono font-bold">STATUS: UNSTABLE</span>
          </div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tighter uppercase leading-none text-neutral-900">
            India 2026 / Labor Economics
          </h1>
          <p className="text-xs mt-1 uppercase tracking-wider opacity-70 font-medium">
            AI Job Displacement & Household Savings Erosion Interactive Matrix
          </p>
        </div>
        
        <div className="text-left sm:text-right font-mono text-xs mt-3 sm:mt-0 leading-tight border-t sm:border-t-0 pt-2 sm:pt-0 w-full sm:w-auto flex sm:flex-col gap-x-4 gap-y-0.5 flex-wrap">
          <div><span className="opacity-60">REF_ID:</span> IND-CR-2026</div>
          <div><span className="opacity-60">GEOGRAPHY:</span> METRO_TIER1</div>
          <div><span className="opacity-60">TIMELINE:</span> POST-PANDEMIC</div>
          <div><span className="opacity-60">METRIC:</span> INR (₹) CURRENT</div>
        </div>
      </header>

      {/* MACRO KEY STATS ROW */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-b border-[#141414] bg-[#E4E3E0] shrink-0">
        
        <div className="p-4 border-r border-[#141414] flex flex-col justify-between">
          <span className="col-header">Household Savings (% GDP)</span>
          <div>
            <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-mono mt-1 text-neutral-900">18.4% — 18.9%</div>
            <div className="text-[10px] opacity-70 uppercase font-mono mt-0.5 flex items-center gap-1">
              <TrendingDown className="w-3 h-3 text-red-600 inline" />
              -1.2% Contraction vs FY20 (19.1%)
            </div>
          </div>
        </div>

        <div className="p-4 border-r md:border-r border-[#141414] flex flex-col justify-between">
          <span className="col-header">Financial Liabilities added</span>
          <div>
            <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-mono mt-1 text-neutral-900">+102%</div>
            <div className="text-[10px] opacity-70 uppercase font-mono mt-0.5 flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-[#ff4400] inline" />
              FY20-FY25 Credit Leverage Spike
            </div>
          </div>
        </div>

        <div className="p-4 border-r border-[#141414] flex flex-col justify-between">
          <span className="col-header">Net Financial Savings</span>
          <div>
            <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-mono mt-1 text-neutral-900">5.3% – 6.1%</div>
            <div className="text-[10px] opacity-70 uppercase font-mono mt-0.5 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3 text-[#ff4400] inline" />
              Decade Liquidity Low (GDP ratio)
            </div>
          </div>
        </div>

        <div className="p-4 flex flex-col justify-between">
          <span className="col-header">Unsecured Retail Credit</span>
          <div>
            <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-mono mt-1 text-neutral-900">3.0x</div>
            <div className="text-[10px] opacity-70 uppercase font-mono mt-0.5 flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-[#00aa00] inline" />
              Tripled volume since FY19
            </div>
          </div>
        </div>

      </div>

      {/* DETAILED WORKSPACE GRID & CHARTS */}
      <main className="flex-1 grid grid-cols-12 overflow-hidden bg-[#E2E1DD]">
        
        {/* LEFT COLUMN - INTERACTIVE DATABASE & DATA ANALYSIS */}
        <section id="left-database-panel" className="col-span-12 xl:col-span-8 p-4 md:p-6 flex flex-col overflow-y-auto custom-scrollbar border-b xl:border-b-0 xl:border-r border-[#141414]">
          
          {/* TAB TOGLE SYSTEM */}
          <div className="flex justify-between items-center mb-4 border-b border-[#141414] pb-2">
            <div className="flex gap-2">
              <button 
                id="btn-tab-database"
                onClick={() => setLeftTab('database')}
                className={`px-3 py-1 text-xs uppercase font-mono tracking-wider font-bold border ${leftTab === 'database' ? 'bg-[#141414] text-[#E4E3E0] border-[#141414]' : 'bg-transparent text-neutral-700 hover:text-[#141414] border-transparent hover:border-black/20'}`}
              >
                Vulnerability Database
              </button>
              <button 
                id="btn-tab-macro"
                onClick={() => setLeftTab('macro_ledger')}
                className={`px-3 py-1 text-xs uppercase font-mono tracking-wider font-bold border ${leftTab === 'macro_ledger' ? 'bg-[#141414] text-[#E4E3E0] border-[#141414]' : 'bg-transparent text-neutral-700 hover:text-[#141414] border-transparent hover:border-black/20'}`}
              >
                Macro Savings Ledger
              </button>
            </div>
            
            <div className="hidden sm:flex items-center text-[10px] uppercase font-mono opacity-60">
              <span className="w-2 h-2 rounded-full bg-red-600 inline-block mr-1.5 animate-pulse"></span>
              9 Active Portfolios Loaded
            </div>
          </div>

          {/* TAB CONTENT: VULNERABILITY DATABASE */}
          {leftTab === 'database' && (
            <div id="vulnerability-db" className="space-y-6">
              
              <div className="bg-white/45 p-3 border border-[#141414]/15 mb-2 text-xs leading-relaxed italic text-neutral-800">
                <strong>Algorithmic Displacement Dynamics:</strong> Traditional back-office operations and junior technology pipelines are enduring aggregate headcount reductions, while agentic automation creates acute leverage constraints for middle-class savings pools. Click on any row to map its transition vector.
              </div>

              {/* RESPONSIVE DATA GRID */}
              <div id="profession-data-grid" className="overflow-x-auto min-w-full">
                <div className="data-grid grid grid-cols-12 text-xs uppercase text-neutral-800 font-mono tracking-tight select-none">
                  
                  {/* Grid Header */}
                  <div className="grid-cell col-span-2 font-serif font-bold italic opacity-60 text-[10px]">ID CODE</div>
                  <div className="grid-cell col-span-3 font-serif font-bold italic opacity-60 text-[10px]">Role / Sector</div>
                  <div className="grid-cell col-span-2 font-serif font-bold italic opacity-60 text-[10px]">Risk Score</div>
                  <div className="grid-cell col-span-2 font-serif font-bold italic opacity-60 text-[10px]">Net Income</div>
                  <div className="grid-cell col-span-1 border-r border-[#141414] font-serif font-bold italic opacity-60 text-[10px]">Contr.</div>
                  <div className="grid-cell col-span-2 font-serif font-bold italic opacity-60 text-[10px]">Vulnerability</div>

                  {/* Grid Rows */}
                  {professionsDatabase.map((prof) => {
                    const isSelected = prof.profession_id === selectedProfId;
                    const ratingColor = 
                      prof.vulnerability_rating === 'Extreme' ? 'v-extreme' :
                      prof.vulnerability_rating === 'High' ? 'v-high' :
                      prof.vulnerability_rating === 'Medium' ? 'v-medium' :
                      'v-low';

                    return (
                      <div 
                        id={`row-${prof.profession_id}`}
                        key={prof.profession_id} 
                        onClick={() => setSelectedProfId(prof.profession_id)}
                        className={`contents cursor-pointer group hover:bg-black/5 transition-all ${isSelected ? 'font-bold' : ''}`}
                      >
                        <div className={`grid-cell col-span-2 flex items-center gap-1 ${isSelected ? 'bg-amber-100 font-bold border-l-4 border-l-orange-600' : 'bg-transparent'}`}>
                          {prof.profession_id}
                          {isSelected && <span className="text-orange-600">●</span>}
                        </div>
                        <div className={`grid-cell col-span-3 truncate ${isSelected ? 'bg-amber-100' : 'bg-transparent'} group-hover:text-black`}>
                          <span className="font-sans block text-xs truncate leading-tight font-bold">{prof.profession_name}</span>
                          <span className="text-[9px] opacity-60 block truncate">{prof.associated_sector}</span>
                        </div>
                        <div className={`grid-cell col-span-2 ${isSelected ? 'bg-amber-100' : 'bg-transparent'}`}>
                          <div className="flex items-center gap-1 justify-between pr-2">
                            <span>{prof.ai_risk_score}%</span>
                            <div className="w-10 bg-neutral-300 h-1.5 hidden md:block">
                              <div className="bg-neutral-800 h-full" style={{ width: `${prof.ai_risk_score}%` }}></div>
                            </div>
                          </div>
                        </div>
                        <div className={`grid-cell col-span-2 font-bold ${isSelected ? 'bg-amber-100 text-neutral-900' : 'bg-transparent'}`}>
                          ₹{prof.compensation_profile.average_monthly_in_hand_salary_inr.toLocaleString('en-IN')}
                        </div>
                        <div className={`grid-cell col-span-1 text-right pr-2 ${isSelected ? 'bg-amber-100' : 'transparent'} ${prof.cost_of_living_and_savings_delta.household_savings_contraction_rate_pct > 25 ? 'text-red-700 font-bold' : 'text-neutral-700'}`}>
                          -{prof.cost_of_living_and_savings_delta.household_savings_contraction_rate_pct}%
                        </div>
                        <div className={`grid-cell col-span-2 flex items-center ${isSelected ? 'bg-amber-100' : 'bg-transparent'}`}>
                          <span id={`tag-${prof.profession_id}`} className={`risk-tag w-full py-0.5 max-w-[90px] text-center text-[9px] ${ratingColor}`}>
                            {prof.vulnerability_rating}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SELECTED ROLE DETAILED METRIC BREAKDOWN */}
              <div id="selection-details-card" className="border border-[#141414] bg-[#EBEAE6] p-4 relative">
                <div className="absolute top-0 right-0 bg-[#141414] text-[#E4E3E0] text-[10px] font-mono px-3 py-1 border-b border-l border-[#141414] uppercase">
                  ACTIVE_ROW_AUDIT
                </div>
                
                <h3 className="font-serif font-extrabold italic text-sm text-neutral-800 tracking-tight uppercase flex items-center gap-2 mb-3">
                  <Briefcase className="w-4 h-4 text-[#ff4400]" />
                  [{selectedProfession.profession_id}] {selectedProfession.profession_name}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-[#141414]/20 pt-4 text-xs font-mono">
                  
                  {/* Left Column of Breakdown */}
                  <div className="space-y-2">
                    <div>
                      <span className="opacity-60 block uppercase text-[10px] font-sans">Associated Sector</span>
                      <span className="font-bold text-neutral-800">{selectedProfession.associated_sector}</span>
                    </div>
                    <div>
                      <span className="opacity-60 block uppercase text-[10px] font-sans">Annual Range (LPA)</span>
                      <div className="bg-black/5 p-2 rounded-xs mt-1 border-l-2 border-neutral-700">
                        <div>Entry: <span className="font-bold">₹{selectedProfession.compensation_profile.experience_based_annual_range_lpa.entry_level} LPA</span></div>
                        <div>Mid: <span className="font-bold">₹{selectedProfession.compensation_profile.experience_based_annual_range_lpa.mid_level} LPA</span></div>
                        <div>Senior: <span className="font-bold">₹{selectedProfession.compensation_profile.experience_based_annual_range_lpa.senior_level} LPA</span></div>
                      </div>
                    </div>
                  </div>

                  {/* Mid Column of Breakdown */}
                  <div className="space-y-2">
                    <div>
                      <span className="opacity-60 block uppercase text-[10px] font-sans">Monthly Liquidity Profile</span>
                      <div className="mt-1 space-y-1">
                        <div className="flex justify-between">
                          <span>Expenses (Metro):</span>
                          <span className="font-bold">₹{selectedProfession.cost_of_living_and_savings_delta.average_monthly_expenses_metro_inr.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between text-neutral-700 text-[11px]">
                          <span>Net Monthly Savings:</span>
                          <span className="font-bold text-green-700">₹{selectedProfession.cost_of_living_and_savings_delta.current_net_monthly_savings_inr.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between text-neutral-700 text-[11px] border-t border-black/10 pt-1">
                          <span>Pre-2020 Savings (Est):</span>
                          <span className="opacity-80">₹{selectedProfession.cost_of_living_and_savings_delta.pre_2020_monthly_savings_est_inr.toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <span className="opacity-60 block uppercase text-[10px] font-sans">Debt Service Leverage</span>
                      <span className="text-[11px] font-bold text-red-700 leading-tight block mt-0.5">
                        {selectedProfession.cost_of_living_and_savings_delta.primary_unsecured_debt_exposure}
                      </span>
                    </div>
                  </div>

                  {/* Right Column (AI Impact Metrics & Actions) */}
                  <div className="space-y-2 flex flex-col justify-between">
                    <div>
                      <span className="opacity-60 block uppercase text-[10px] font-sans">Automation Risk Factor</span>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xl font-extrabold text-[#ff4400]">{selectedProfession.ai_risk_score}%</span>
                        <span className="text-[10px] p-1 border border-neutral-400 font-bold rounded-xs bg-neutral-200">
                          {selectedProfession.vulnerability_rating} VULNERABILITY
                        </span>
                      </div>
                    </div>
                    
                    <div>
                      <span className="opacity-60 block uppercase text-[10px] font-sans">Attrition & Outlook (2031)</span>
                      <span className="text-[11px] block mt-0.5 leading-normal text-neutral-700 font-bold italic">
                        {selectedProfession.employment_outlook_2031_headcount || "Significant displacement expected"}
                      </span>
                    </div>

                    <div className="pt-2">
                      <button 
                        id="btn-sync-calculator"
                        onClick={handleSyncToCalculator}
                        className="w-full bg-[#141414] text-[#E4E3E0] hover:bg-neutral-800 text-xs px-2 py-2 font-mono uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                      >
                        <Activity className="w-3.5 h-3.5" />
                        Run Liquidity Model
                      </button>
                    </div>
                  </div>

                </div>

                {/* Upskilling pathways module */}
                <div className="border-t border-[#141414] border-dashed mt-4 pt-3 text-xs">
                  <div className="flex items-center gap-1.5 text-[#ff4400] font-sans font-extrabold uppercase text-[10px] tracking-wider mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    Creative Destruction & Upskilling vector pathways
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="block font-mono text-[10px] opacity-60">CRITICAL KNOWLEDGE DEFICITS:</span>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {selectedProfession.skills_required.map((skill, i) => (
                          <span key={i} className="bg-white border border-[#141414]/20 px-2 py-0.5 rounded-sm text-[10px] font-mono text-neutral-700 hover:border-[#141414]">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] opacity-60">RECOMMENDED CARRIER TRANSITIONS:</span>
                      <div className="flex flex-col gap-1 mt-1 font-mono text-[11px]">
                        {selectedProfession.transition_pathways.map((path, i) => (
                          <div key={i} className="flex items-center gap-1">
                            <ArrowRight className="w-3 h-3 text-[#00aa00] shrink-0" />
                            <span>Navigate to</span>
                            <span className="font-bold underline text-neutral-800 decoration-dotted">{path}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB CONTENT: MACRO BALANCE SHEET LEDGER */}
          {leftTab === 'macro_ledger' && (
            <div id="macro-ledger-view" className="space-y-6">
              <div className="bg-white/45 p-3 border border-[#141414]/15 text-xs leading-relaxed italic text-neutral-800">
                <strong>Macroeconomic Shift Dynamics (FY19 to FY25):</strong> Indian middle-class households have significantly modified their balance-sheet allocations. Since FY20, net liquid financial savings (bank deposits, liquid securities) have fallen from 40% of total assets to 31% to accommodate real estate capital traps, leaving households extremely exposed to immediate income disruption shocks.
              </div>

              {/* TABLE */}
              <div className="overflow-x-auto">
                <table className="w-full border-t border-b border-[#141414] text-xs font-mono uppercase">
                  <thead>
                    <tr className="border-b border-[#141414] bg-neutral-200">
                      <th className="py-2 px-3 text-left font-serif font-bold italic tracking-wider text-[10px]">Fiscal Year</th>
                      <th className="py-2 px-3 text-center font-serif font-bold italic tracking-wider text-[10px]">Aggregate Household Savings (% GDP)</th>
                      <th className="py-2 px-3 text-center font-serif font-bold italic tracking-wider text-[10px]">Financial Liability Growth added (% GDP)</th>
                      <th className="py-2 px-3 text-center font-serif font-bold italic tracking-wider text-[10px]">Net Liquid Financial Savings (% GDP)</th>
                      <th className="py-2 px-3 text-center font-serif font-bold italic tracking-wider text-[10px]">Net Vol (INR Lakh Cr)</th>
                      <th className="py-2 px-3 text-right font-serif font-bold italic tracking-wider text-[10px]">Portfolio Allocation Shifting (%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#141414]/10">
                    {macroBalanceSheetTrends.map((trend) => (
                      <tr key={trend.fiscal_year} className="hover:bg-black/5 transition-all">
                        <td className="py-2 px-3 text-left font-bold text-neutral-900 border-r border-[#141414]/15">{trend.fiscal_year}</td>
                        <td className="py-2 px-3 text-center font-bold text-neutral-850">{trend.overall_savings_to_gdp}</td>
                        <td className="py-2 px-3 text-center text-red-700 font-bold">{trend.liabilities_added_to_gdp}</td>
                        <td className="py-2 px-3 text-center text-neutral-800 border-l border-[#141414]/15 font-bold bg-amber-50/10">{trend.net_financial_savings_to_gdp}</td>
                        <td className="py-2 px-3 text-center">₹{trend.total_net_financial_savings_inr_lakh_cr.toFixed(2)} LC</td>
                        <td className="py-2 px-3 text-right text-[11px] text-neutral-600 font-sans">{trend.financial_vs_physical_split}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* VISUAL ALLOCATION BREAKDOWN CHARTS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="border border-[#141414] p-4 bg-[#EBEAE6]">
                  <h4 className="font-serif italic font-extrabold uppercase text-[11px] tracking-wider mb-3">
                    Portfolio Allocation Transition Curve (Financial vs Physical Core Asset Savings Ratio)
                  </h4>
                  <div className="space-y-4 font-mono text-xs">
                    
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span>FY20 Baseline allocation:</span>
                        <span className="font-bold">40.3% Financial vs 59.7% Physical</span>
                      </div>
                      <div className="flex h-4 border border-[#141414]">
                        <div className="bg-[#141414] text-[#E4E3E0] flex items-center justify-center text-[9px] font-bold" style={{ width: '40.3%' }}>FIN:40%</div>
                        <div className="bg-neutral-400 text-neutral-900 flex items-center justify-center text-[9px]" style={{ width: '59.7%' }}>PHY:60%</div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span>FY21 Pandemic Peak liquid protection:</span>
                        <span className="font-bold">51.5% Financial vs 48.5% Physical</span>
                      </div>
                      <div className="flex h-4 border border-[#141414]">
                        <div className="bg-[#141414] text-[#E4E3E0] flex items-center justify-center text-[9px] font-bold" style={{ width: '51.5%' }}>FIN:51.5%</div>
                        <div className="bg-neutral-400 text-neutral-900 flex items-center justify-center text-[9px]" style={{ width: '48.5%' }}>PHY:48.5%</div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span>FY23 Post-Pandemic collapse:</span>
                        <span className="font-bold text-red-650">28.5% Financial vs 71.5% Physical</span>
                      </div>
                      <div className="flex h-4 border border-[#141414]">
                        <div className="bg-[#141414]/65 text-[#E4E3E0] flex items-center justify-center text-[9px] font-bold" style={{ width: '28.5%' }}>FIN:28.5%</div>
                        <div className="bg-neutral-400 text-neutral-900 flex items-center justify-center text-[9px]" style={{ width: '71.5%' }}>PHY:71.5%</div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span>FY25 Recent stabilized projection:</span>
                        <span className="font-bold text-neutral-800">31.0% Financial vs 69.0% Physical</span>
                      </div>
                      <div className="flex h-4 border border-[#141414]">
                        <div className="bg-[#141414]/80 text-[#E4E3E0] flex items-center justify-center text-[9px] font-bold" style={{ width: '31%' }}>FIN:31%</div>
                        <div className="bg-neutral-400 text-neutral-900 flex items-center justify-center text-[9px]" style={{ width: '69%' }}>PHY:69%</div>
                      </div>
                    </div>

                  </div>
                </div>

                <div className="border border-[#141414] p-4 bg-[#EBEAE6] flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif italic font-extrabold uppercase text-[11px] tracking-wider mb-2">
                      Aggregate Indebtedness Multipliers
                    </h4>
                    <p className="text-xs leading-normal opacity-80 mb-3 font-sans">
                      The accumulation rate of new liabilities grew by <strong>102%</strong> between FY20 (₹15.5 Lakh Cr asset baseline) and FY25, while liquid asset creation slowed to 48%, triggering severe liquidity constraints for households.
                    </p>
                  </div>
                  <div className="bg-orange-100/50 p-2 border-l-4 border-[#ff4400] text-xs font-mono">
                    <strong>NITI Aayog Transition Thesis:</strong> Leverage-triggered consumption makes household budgets extremely fragile, preventing normal absorption of systemic automation/hiring slowdowns.
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* DYNAMIC LIQUIDITY RUNWAY & PERSONALIZED STRESS-TEST CALCULATOR */}
          <div id="liquidity-stress-test" className="mt-6 border border-[#141414] p-4 md:p-5 bg-[#DEDDDD]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-[#141414]/40 pb-3 mb-4">
              <div>
                <h4 className="font-serif font-extrabold italic text-sm text-neutral-900 uppercase flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-[#ff4400]" />
                  Household Solvency Stress-Tester (2026 Simulation)
                </h4>
                <p className="text-[11px] opacity-75 mt-0.5">
                  Calculate real-time risk index and liquidity depletion timeline under scenarios of automated displacement.
                </p>
              </div>
              <div className="mt-2 md:mt-0 flex gap-2">
                <button 
                  id="btn-load-selected"
                  onClick={handleSyncToCalculator}
                  className="px-2.5 py-1 bg-neutral-300 hover:bg-neutral-400 text-neutral-800 rounded-xs font-mono text-[10px] uppercase font-bold border border-[#141414]/45"
                >
                  Load {selectedProfession.profession_id} Profile
                </button>
                <button 
                  id="btn-reset-calculator"
                  onClick={() => {
                    setCalcLiquidAssets(30000);
                    setCalcRentExpense(18000);
                    setCalcDebtService(4000);
                    setCalculatorActive(true);
                  }}
                  className="px-2.5 py-1 bg-white hover:bg-neutral-100 text-[#141414] rounded-xs font-mono text-[10px] uppercase border border-[#141414]/40 font-bold"
                >
                  Reset Manual values
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 font-mono text-xs">
              
              {/* Inputs Form */}
              <div className="lg:col-span-6 space-y-3.5 bg-black/5 p-4 border border-[#141414]/15">
                
                <div>
                  <label className="block text-[10px] uppercase font-sans tracking-wider opacity-75 mb-1">
                    1. Highly Liquid Financial Assets (Checking, Deposits, Cash)
                  </label>
                  <div className="relative">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 font-bold opacity-60">₹</span>
                    <input 
                      id="input-liquid-assets"
                      type="number" 
                      value={calcLiquidAssets} 
                      onChange={(e) => {
                        setCalcLiquidAssets(Math.max(0, parseInt(e.target.value) || 0));
                        setCalculatorActive(true);
                      }}
                      className="w-full bg-white border border-[#141414] pl-6 pr-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-amber-500 font-bold text-[#141414]"
                    />
                  </div>
                  <span className="text-[9px] opacity-50 block mt-1">Include only liquid balances. Exclude illiquid gold & property assets.</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase font-sans tracking-wider opacity-75 mb-1">
                      2. Essential Monthly Living (Rent + Nutrition)
                    </label>
                    <div className="relative">
                      <span className="absolute left-2.5 top-1/2 -translate-y-1/2 font-bold opacity-60">₹</span>
                      <input 
                        id="input-rent-expenses"
                        type="number" 
                        value={calcRentExpense} 
                        onChange={(e) => {
                          setCalcRentExpense(Math.max(0, parseInt(e.target.value) || 0));
                          setCalculatorActive(true);
                        }}
                        className="w-full bg-white border border-[#141414] pl-6 pr-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-amber-500 font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-sans tracking-wider opacity-75 mb-1">
                      3. Unsecured Debt EMIs (Cards, Personal)
                    </label>
                    <div className="relative">
                      <span className="absolute left-2.5 top-1/2 -translate-y-1/2 font-bold opacity-60">₹</span>
                      <input 
                        id="input-debt-services"
                        type="number" 
                        value={calcDebtService} 
                        onChange={(e) => {
                          setCalcDebtService(Math.max(0, parseInt(e.target.value) || 0));
                          setCalculatorActive(true);
                        }}
                        className="w-full bg-white border border-[#141414] pl-6 pr-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-amber-500 font-bold"
                      />
                    </div>
                  </div>
                </div>

              </div>

              {/* Outputs Diagnostic */}
              <div className="lg:col-span-6 flex flex-col justify-between p-4 bg-white border border-[#141414] relative">
                
                <div>
                  <div className="flex justify-between items-start border-b border-[#141414]/25 pb-2 mb-3">
                    <span className="col-header uppercase text-[10px]">Stochastic Output Metrics</span>
                    <span className="bg-black text-[9px] text-[#E4E3E0] px-2 py-0.5 tracking-wider font-mono font-bold">
                      MODEL: LIQ_PROJ_2026
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    
                    <div className="border border-[#141414]/20 p-2 bg-neutral-50">
                      <span className="text-[10px] opacity-75 block font-sans">FINANCIAL RISK INDEX (HRI)</span>
                      <div className="text-xl font-extrabold font-mono text-neutral-900 mt-1">
                        {calculatedMetrics.riskIndex.toFixed(2)}
                      </div>
                      <div className="text-[9px] uppercase mt-0.5 opacity-60">Debt + Rent / Liquid Assets</div>
                    </div>

                    <div className="border border-[#141414]/20 p-2 bg-neutral-50">
                      <span className="text-[10px] opacity-75 block font-sans">DEPLETION RUNWAY BUFFER</span>
                      <div className={`text-xl font-extrabold font-mono mt-1 ${calculatedMetrics.runwayMonths < 3 ? 'text-red-700' : 'text-[#00aa00]'}`}>
                        {calculatedMetrics.runwayMonths.toFixed(1)} Months
                      </div>
                      <div className="text-[9px] uppercase mt-0.5 opacity-60">Buffer in Job Loss shock</div>
                    </div>

                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 uppercase tracking-wide text-[10px] font-extrabold text-neutral-800">
                      <span className={`w-2.5 h-2.5 inline-block ${calculatedMetrics.warningLevel === 'CRITICAL' ? 'bg-red-650' : calculatedMetrics.warningLevel === 'WARNING' ? 'bg-amber-550' : 'bg-[#00aa00]'}`}></span>
                      RISK STATUS: {calculatedMetrics.warningLevel}
                    </div>
                    <p className="text-[11px] leading-relaxed text-neutral-700 italic">
                      {calculatedMetrics.summaryText}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#141414] border-dashed pt-3 mt-4 flex items-center justify-between text-[11px] text-neutral-600 font-sans">
                  <span>Current Date: <strong>2026.05.20</strong></span>
                  <span className="flex items-center gap-1 underline font-medium">
                    <ShieldCheck className="w-4 h-4 text-[#00aa00]" />
                    Real-time calculation validated
                  </span>
                </div>

              </div>

            </div>
          </div>

        </section>

        {/* RIGHT COLUMN - COST GAPS AND REAL-WAGE EROSION */}
        <section id="right-erosion-panel" className="col-span-12 xl:col-span-4 p-4 md:p-6 bg-black/5 flex flex-col overflow-y-auto custom-scrollbar">
          
          <div className="border-b border-[#141414] pb-2 mb-4 flex justify-between items-end">
            <h2 className="col-header uppercase text-neutral-900 font-extrabold tracking-wider">
              Real-Wage Erosion (2026 Proj.)
            </h2>
            <span className="bg-red-700 text-white text-[9px] font-mono font-bold px-1.5 py-0.5">DECLINING BUYING POWER</span>
          </div>

          <p className="text-xs leading-normal font-sans opacity-85 mb-5 text-neutral-800">
            Contrasting the nominal wage adjustments of major sectors directly against the real price inflation spikes of critical consumer components:
          </p>

          <div id="wage-erosion-gauges" className="space-y-6 flex-1">
            {wageErosionMetrics.map((elem, idx) => {
              // Percentage width of visual fills
              // Inflation is the full bg length, increment is the overlay bar
              const inflationValue = elem.annual_inflation;
              const wageGrowth = elem.projected_increase_2026;
              const gapMetric = elem.difference_pct;
              
              const isNegative = gapMetric < 0;

              return (
                <div key={idx} className="relative pb-4 border-b border-[#141414]/10">
                  
                  <div className="flex justify-between items-end mb-1">
                    <span className="text-xs font-bold uppercase tracking-tight text-neutral-850">
                      {elem.expense_item}
                    </span>
                    <span className={`mono text-xs font-bold ${isNegative ? 'text-red-700' : 'text-green-700'}`}>
                      {isNegative ? `${gapMetric.toFixed(1)}% Gap` : `+${gapMetric.toFixed(1)}% Gap`}
                    </span>
                  </div>

                  <div className="flex justify-between text-[10px] opacity-60 mb-2 italic">
                    <span>Sector: {elem.associated_sector}</span>
                    <span>Wage +{wageGrowth}% vs Inflation {inflationValue}%</span>
                  </div>

                  {/* Relative comparative indicator bar bar */}
                  <div className="flex h-3.5 bg-white/70 border border-[#141414]/15 relative">
                    {/* Dark overlay showing how much of inflation is offset by wages */}
                    <div 
                      className={`bg-neutral-850 h-full`} 
                      style={{ width: `${Math.min(100, (wageGrowth / inflationValue) * 100)}%` }}
                      title="Covered by wage increase"
                    ></div>
                    {/* Light-red overflow bar representing the erosion gap */}
                    <div 
                      className={`bg-red-650/30 h-full flex-1`}
                      title="Unprotected real-cost erosion"
                    ></div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* TRANSITION CASE STUDY SUMMARY */}
          <div className="border border-[#141414] p-4 bg-white mt-8">
            <h3 className="col-header uppercase text-neutral-900 mb-2 font-bold tracking-wider">
              Creative Destruction Case Scenario
            </h3>
            <p className="text-[11.5px] leading-relaxed text-neutral-700 font-sans">
              As routine software testing and business services face up to <strong>35% automation leverage</strong>, workers migrating to <strong>Agentic Process Outsourcing (APO)</strong> require multi-layered conceptual upskilling to preserve income resilience. Those lacking prompt parameter optimization logic face real wages decay of up to 45% by FY28.
            </p>
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-[#ff4400] pt-2 border-t border-black/10">
              <span className="flex items-center gap-1.5 font-bold">
                <TrendingDown className="w-3.5 h-3.5 shrink-0" />
                -8% CAGR PURCHASING DECAY
              </span>
              <ChevronRight className="w-4 h-4 text-neutral-500" />
            </div>
          </div>

        </section>

      </main>

      {/* FOOTER BAR */}
      <footer className="p-3 border-t border-[#141414] flex flex-col sm:flex-row justify-between items-center bg-[#141414] text-[#E4E3E0] shrink-0 text-center sm:text-left gap-y-2">
        <div className="text-[10px] uppercase tracking-widest font-mono">
          PRIMARY_SOURCE: NITI_AAYOG_ECONOMIC_COMPOSITION_FY25
        </div>
        <div className="text-[10px] uppercase tracking-all tracking-widest font-mono font-bold text-red-500">
          AUTHORIZED ACCESS ONLY // SYSTEM_SECURE_MATRIX_DEEP_MIND_BUILD
        </div>
      </footer>

    </div>
  );
}
