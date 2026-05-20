export interface SalaryRange {
  entry_level: string;
  mid_level: string;
  senior_level: string;
}

export interface CompensationProfile {
  average_monthly_in_hand_salary_inr: number;
  experience_based_annual_range_lpa: SalaryRange;
  projected_increment_2026_pct: number;
  attrition_rate_2025_pct: number;
}

export interface SavingsDelta {
  average_monthly_expenses_metro_inr: number;
  current_net_monthly_savings_inr: number;
  pre_2020_monthly_savings_est_inr: number;
  household_savings_contraction_rate_pct: number;
  primary_unsecured_debt_exposure: string;
}

export interface Profession {
  profession_id: string;
  profession_name: string;
  associated_sector: string;
  ai_risk_score: number;
  vulnerability_rating: 'Low' | 'Medium' | 'High' | 'Extreme';
  employment_outlook_2031_headcount?: string;
  compensation_profile: CompensationProfile;
  cost_of_living_and_savings_delta: SavingsDelta;
  transition_pathways: string[];
  skills_required: string[];
}

export interface MacroBalanceSheetTrend {
  fiscal_year: string;
  overall_savings_to_gdp: string;
  gross_financial_savings_to_gdp: string;
  liabilities_added_to_gdp: string;
  net_financial_savings_to_gdp: string;
  total_net_financial_savings_inr_lakh_cr: number;
  financial_vs_physical_split: string;
}

export interface WageErosionMetric {
  expense_item: string;
  annual_inflation: number;
  associated_sector: string;
  salary_increase_2025: number;
  projected_increase_2026: number;
  real_wage_dynamic: string;
  difference_pct: number;
}

export const professionsDatabase: Profession[] = [
  {
    profession_id: "IND-CS-01",
    profession_name: "Customer Support / BPO Agent",
    associated_sector: "Business Process Outsourcing (BPO)",
    ai_risk_score: 95,
    vulnerability_rating: "Extreme",
    employment_outlook_2031_headcount: "1.8 Million (Worst-Case drops to <1M)",
    compensation_profile: {
      average_monthly_in_hand_salary_inr: 22000,
      experience_based_annual_range_lpa: {
        entry_level: "1.8 – 3.0",
        mid_level: "3.6 – 6.6",
        senior_level: "7.0 – 12.0"
      },
      projected_increment_2026_pct: 4.5,
      attrition_rate_2025_pct: 35.0
    },
    cost_of_living_and_savings_delta: {
      average_monthly_expenses_metro_inr: 18000,
      current_net_monthly_savings_inr: 4000,
      pre_2020_monthly_savings_est_inr: 7500,
      household_savings_contraction_rate_pct: 46.7,
      primary_unsecured_debt_exposure: "Extreme Leveraged (Unsecured personal loans & dual Credit Cards)"
    },
    transition_pathways: ["IND-AC-06 (Corp. Accountant)", "IND-AI-09 (Specialized AI Engineer/Analyst)", "Prompt Strategist"],
    skills_required: ["CRM Tools", "English Voice Accent", "SLA Compliance", "Basic Scripting"]
  },
  {
    profession_id: "IND-CW-02",
    profession_name: "Generic Content / SEO Writer",
    associated_sector: "Digital Marketing & Media",
    ai_risk_score: 85,
    vulnerability_rating: "Extreme",
    employment_outlook_2031_headcount: "Downsized 45% (Shift to automated content structures)",
    compensation_profile: {
      average_monthly_in_hand_salary_inr: 23000,
      experience_based_annual_range_lpa: {
        entry_level: "2.9",
        mid_level: "3.8 – 4.3",
        senior_level: "5.1 – 5.3"
      },
      projected_increment_2026_pct: 4.0,
      attrition_rate_2025_pct: 28.0
    },
    cost_of_living_and_savings_delta: {
      average_monthly_expenses_metro_inr: 17000,
      current_net_monthly_savings_inr: 6000,
      pre_2020_monthly_savings_est_inr: 9000,
      household_savings_contraction_rate_pct: 33.3,
      primary_unsecured_debt_exposure: "High Risk (Unsecured BNPL credit and digital wallets)"
    },
    transition_pathways: ["IND-DS-05 (Graphic Designer via Visual Tools)", "IND-AI-09 (AI Prompt Optimizer)", "Brand Copywriter"],
    skills_required: ["Basic WordPress", "SEO Optimization", "Keyword Research", "Grammarly Audit"]
  },
  {
    profession_id: "IND-IT-03",
    profession_name: "Software Engineer (QA / Basic Coding)",
    associated_sector: "Information Technology Services",
    ai_risk_score: 75,
    vulnerability_rating: "High",
    employment_outlook_2031_headcount: "6.0 Million (Worst-Case drops from 8M baseline)",
    compensation_profile: {
      average_monthly_in_hand_salary_inr: 65000,
      experience_based_annual_range_lpa: {
        entry_level: "3.5 – 6.0",
        mid_level: "6.0 – 12.0",
        senior_level: "12.0 – 25.0"
      },
      projected_increment_2026_pct: 6.6,
      attrition_rate_2025_pct: 18.5
    },
    cost_of_living_and_savings_delta: {
      average_monthly_expenses_metro_inr: 45000,
      current_net_monthly_savings_inr: 20000,
      pre_2020_monthly_savings_est_inr: 28000,
      household_savings_contraction_rate_pct: 28.6,
      primary_unsecured_debt_exposure: "High Exposure (Premium Credit Cards, Two-Wheeler/Car EMIs)"
    },
    transition_pathways: ["IND-AI-09 (Specialized AI / Prompt Engineer)", "Full Stack Architect", "DevOps Engineer"],
    skills_required: ["Manual QA Testing", "Basic Selenium/Python", "HTML/CSS Templates", "Jira & Confluence"]
  },
  {
    profession_id: "IND-MF-04",
    profession_name: "Assembly Line Worker",
    associated_sector: "Manufacturing & Automotive",
    ai_risk_score: 70,
    vulnerability_rating: "High",
    employment_outlook_2031_headcount: "Moderate contraction in basic labor; shift to automated robotics operations",
    compensation_profile: {
      average_monthly_in_hand_salary_inr: 25000,
      experience_based_annual_range_lpa: {
        entry_level: "2.0",
        mid_level: "3.3 – 4.2",
        senior_level: "4.7 – 7.6"
      },
      projected_increment_2026_pct: 5.5,
      attrition_rate_2025_pct: 12.0
    },
    cost_of_living_and_savings_delta: {
      average_monthly_expenses_metro_inr: 18000,
      current_net_monthly_savings_inr: 7000,
      pre_2020_monthly_savings_est_inr: 9500,
      household_savings_contraction_rate_pct: 26.3,
      primary_unsecured_debt_exposure: "Moderate (Local cooperative bank debts & Gold Loans)"
    },
    transition_pathways: ["Cobot Supervisor", "Hardware Maintenance Specialist", "QC Inspector"],
    skills_required: ["Component Assemblies", "Basic Tool Calibration", "Heavy Safety Protocols", "Shop-floor reporting"]
  },
  {
    profession_id: "IND-DS-05",
    profession_name: "Graphic / Web Layout Designer",
    associated_sector: "Design & Advertising",
    ai_risk_score: 65,
    vulnerability_rating: "High",
    employment_outlook_2031_headcount: "Fewer layout generalists; 3.5x demand for Generative UI specialists",
    compensation_profile: {
      average_monthly_in_hand_salary_inr: 25000,
      experience_based_annual_range_lpa: {
        entry_level: "2.4 – 4.0",
        mid_level: "5.0 – 10.0",
        senior_level: "10.0 – 22.0"
      },
      projected_increment_2026_pct: 6.5,
      attrition_rate_2025_pct: 22.0
    },
    cost_of_living_and_savings_delta: {
      average_monthly_expenses_metro_inr: 18000,
      current_net_monthly_savings_inr: 7000,
      pre_2020_monthly_savings_est_inr: 9500,
      household_savings_contraction_rate_pct: 26.3,
      primary_unsecured_debt_exposure: "Moderate (Freelancing hardware loans, personal consumer tech leverage)"
    },
    transition_pathways: ["IND-AI-09 (Generative Creative Lead/Artist)", "UI/UX Researcher", "Product Interaction Designer"],
    skills_required: ["Photoshop & Figma Layouts", "Static Vector Design", "Ad Asset Slicing", "SVG Editing"]
  },
  {
    profession_id: "IND-AC-06",
    profession_name: "Corporate Accountant",
    associated_sector: "Professional Services & BFSI",
    ai_risk_score: 55,
    vulnerability_rating: "Medium",
    employment_outlook_2031_headcount: "Stable headcount for compliance, heavy reduction in entry bookkeeping",
    compensation_profile: {
      average_monthly_in_hand_salary_inr: 35000,
      experience_based_annual_range_lpa: {
        entry_level: "4.0 – 7.5",
        mid_level: "7.5 – 15.0",
        senior_level: "18.0 – 35.0"
      },
      projected_increment_2026_pct: 7.8,
      attrition_rate_2025_pct: 15.0
    },
    cost_of_living_and_savings_delta: {
      average_monthly_expenses_metro_inr: 22000,
      current_net_monthly_savings_inr: 13000,
      pre_2020_monthly_savings_est_inr: 16500,
      household_savings_contraction_rate_pct: 21.2,
      primary_unsecured_debt_exposure: "Moderate (Personal debt consolidations, Gold-backed loans)"
    },
    transition_pathways: ["IND-FA-07 (Strategic Corporate Analyst)", "Tax Compliance Partner", "ERP Implementation Auditor"],
    skills_required: ["Bookkeeping Foundations", "Tally ERP", "Excel Formulas", "GST Filing Schedules"]
  },
  {
    profession_id: "IND-FA-07",
    profession_name: "Financial Analyst (Corporate)",
    associated_sector: "BFSI & Strategic Consulting",
    ai_risk_score: 40,
    vulnerability_rating: "Medium",
    employment_outlook_2031_headcount: "Strong growth for specialists merging AI predictive systems with finance",
    compensation_profile: {
      average_monthly_in_hand_salary_inr: 65000,
      experience_based_annual_range_lpa: {
        entry_level: "6.0 – 10.0",
        mid_level: "12.0 – 20.0",
        senior_level: "25.0 – 50.0"
      },
      projected_increment_2026_pct: 8.5,
      attrition_rate_2025_pct: 14.0
    },
    cost_of_living_and_savings_delta: {
      average_monthly_expenses_metro_inr: 30000,
      current_net_monthly_savings_inr: 35000,
      pre_2020_monthly_savings_est_inr: 41000,
      household_savings_contraction_rate_pct: 14.6,
      primary_unsecured_debt_exposure: "Lower Middle (Property-linked home loans & premium vehicle lease)"
    },
    transition_pathways: ["AI Quantitative Risk Modeler", "Equity Director", "Strategic CFO Consultant"],
    skills_required: ["Corporate Valuation Models", "Excel Macros", "DCF Calculations", "SQL database parsing"]
  },
  {
    profession_id: "IND-TE-08",
    profession_name: "Private Primary/TGT School Teacher",
    associated_sector: "Private K-12 Education",
    ai_risk_score: 20,
    vulnerability_rating: "Low",
    employment_outlook_2031_headcount: "High headcount resilience given classroom administration & physical oversight constraints",
    compensation_profile: {
      average_monthly_in_hand_salary_inr: 18000,
      experience_based_annual_range_lpa: {
        entry_level: "1.8 – 3.0",
        mid_level: "3.0 – 4.8",
        senior_level: "5.0 – 10.0"
      },
      projected_increment_2026_pct: 5.0,
      attrition_rate_2025_pct: 10.0
    },
    cost_of_living_and_savings_delta: {
      average_monthly_expenses_metro_inr: 14000,
      current_net_monthly_savings_inr: 4000,
      pre_2020_monthly_savings_est_inr: 4500,
      household_savings_contraction_rate_pct: 11.1,
      primary_unsecured_debt_exposure: "Low Exposure (Small local retail/consumer microfinance)"
    },
    transition_pathways: ["EdTech Digital Program Planner", "Student Mentorship Counselor", "Private Academy Proprietor"],
    skills_required: ["Whiteboard management", "Child psychology basics", "Lesson scheduling", "Exams evaluation"]
  },
  {
    profession_id: "IND-AI-09",
    profession_name: "Specialized AI / Prompt Engineer",
    associated_sector: "Core Tech & Research",
    ai_risk_score: 15,
    vulnerability_rating: "Low",
    employment_outlook_2031_headcount: "High CAGR expansion; massive salary premiums driven by regional Tier-1 tech clusters",
    compensation_profile: {
      average_monthly_in_hand_salary_inr: 125000,
      experience_based_annual_range_lpa: {
        entry_level: "5.0 – 10.0",
        mid_level: "12.0 – 20.0",
        senior_level: "25.0 – 45.0"
      },
      projected_increment_2026_pct: 12.5,
      attrition_rate_2025_pct: 25.0
    },
    cost_of_living_and_savings_delta: {
      average_monthly_expenses_metro_inr: 50000,
      current_net_monthly_savings_inr: 75000,
      pre_2020_monthly_savings_est_inr: 0, 
      household_savings_contraction_rate_pct: 0, 
      primary_unsecured_debt_exposure: "Virtually Nil (Zero-unsecured liabilities, high real equity accounts)"
    },
    transition_pathways: ["Core AI Research Scientist", "Agentic Systems Architect", "Cognitive Systems Director"],
    skills_required: ["LLM Parameter Tuning", "Few-Shot Prompt Chains", "Python Scripting", "Vectordb embeddings"]
  }
];

export const macroBalanceSheetTrends: MacroBalanceSheetTrend[] = [
  {
    fiscal_year: "FY19",
    overall_savings_to_gdp: "20.3%",
    gross_financial_savings_to_gdp: "10.9%",
    liabilities_added_to_gdp: "3.6%",
    net_financial_savings_to_gdp: "7.3%",
    total_net_financial_savings_inr_lakh_cr: 14.80,
    financial_vs_physical_split: "38.5% Financial / 61.5% Physical"
  },
  {
    fiscal_year: "FY20",
    overall_savings_to_gdp: "19.1%",
    gross_financial_savings_to_gdp: "11.0%",
    liabilities_added_to_gdp: "3.8%",
    net_financial_savings_to_gdp: "7.2%",
    total_net_financial_savings_inr_lakh_cr: 15.50,
    financial_vs_physical_split: "40.3% Financial / 59.7% Physical"
  },
  {
    fiscal_year: "FY21",
    overall_savings_to_gdp: "22.7%",
    gross_financial_savings_to_gdp: "15.5%",
    liabilities_added_to_gdp: "3.8%",
    net_financial_savings_to_gdp: "11.7%",
    total_net_financial_savings_inr_lakh_cr: 23.30,
    financial_vs_physical_split: "51.5% Financial / 48.5% Physical"
  },
  {
    fiscal_year: "FY22",
    overall_savings_to_gdp: "20.1%",
    gross_financial_savings_to_gdp: "11.1%",
    liabilities_added_to_gdp: "3.8%",
    net_financial_savings_to_gdp: "7.3%",
    total_net_financial_savings_inr_lakh_cr: 17.20,
    financial_vs_physical_split: "36.3% Financial / 63.7% Physical"
  },
  {
    fiscal_year: "FY23",
    overall_savings_to_gdp: "18.4%",
    gross_financial_savings_to_gdp: "11.0%",
    liabilities_added_to_gdp: "5.8%",
    net_financial_savings_to_gdp: "5.3%",
    total_net_financial_savings_inr_lakh_cr: 14.16,
    financial_vs_physical_split: "28.5% Financial / 71.5% Physical"
  },
  {
    fiscal_year: "FY25",
    overall_savings_to_gdp: "18.9%",
    gross_financial_savings_to_gdp: "10.8%",
    liabilities_added_to_gdp: "4.7%",
    net_financial_savings_to_gdp: "6.1%",
    total_net_financial_savings_inr_lakh_cr: 16.80,
    financial_vs_physical_split: "31.0% Financial / 69.0% Physical"
  }
];

export const wageErosionMetrics: WageErosionMetric[] = [
  {
    expense_item: "Essential Nutrition (Vegetarian Thali)",
    annual_inflation: 11.0,
    associated_sector: "Tech Consulting & Services",
    salary_increase_2025: 7.0,
    projected_increase_2026: 6.6,
    real_wage_dynamic: "-4.4% (Contraction)",
    difference_pct: -4.4
  },
  {
    expense_item: "Primary/Secondary Education (School Fees)",
    annual_inflation: 19.0,
    associated_sector: "Funds & Asset Management",
    salary_increase_2025: 9.7,
    projected_increase_2026: 8.5,
    real_wage_dynamic: "-10.5% (Severe Contraction)",
    difference_pct: -10.5
  },
  {
    expense_item: "Urban Residential Rent (Tier-1 Metros)",
    annual_inflation: 12.0,
    associated_sector: "Real Estate & Infrastructure",
    salary_increase_2025: 10.5,
    projected_increase_2026: 10.2,
    real_wage_dynamic: "-1.8% (Contraction)",
    difference_pct: -1.8
  },
  {
    expense_item: "Healthcare & General Medical Services",
    annual_inflation: 10.0,
    associated_sector: "Non-Banking Financial Companies (NBFC)",
    salary_increase_2025: 10.1,
    projected_increase_2026: 10.1,
    real_wage_dynamic: "0.1% (Flat)",
    difference_pct: 0.1
  },
  {
    expense_item: "Entry-Level Automobiles (Alto)",
    annual_inflation: 8.0,
    associated_sector: "Global Capability Centers (GCCs)",
    salary_increase_2025: 9.2,
    projected_increase_2026: 9.3,
    real_wage_dynamic: "+1.3% (Slight Growth)",
    difference_pct: 1.3
  },
  {
    expense_item: "Entry-Level Two-Wheelers (Splendor)",
    annual_inflation: 7.0,
    associated_sector: "Banking Sector",
    salary_increase_2025: 8.4,
    projected_increase_2026: 8.8,
    real_wage_dynamic: "+1.8% (Slight Growth)",
    difference_pct: 1.8
  }
];
