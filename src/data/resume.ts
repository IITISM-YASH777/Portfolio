import type {
  AcademicMetric,
  Certification,
  EducationEntry,
  ExperienceEntry,
  Project,
  Publication,
  SkillCategory,
  SocialLink,
} from '../types';

export const education: EducationEntry[] = [
  {
    institution: 'IIT (ISM) Dhanbad',
    degree: 'Bachelor of Technology in Environmental Engineering',
    detail: 'CGPA: 9.02 / 10.00',
    timeline: 'Expected May 2028',
    logo: '/logos/IITISM_LOGO.jpeg',
  },
  {
    institution: 'IIT (ISM) Dhanbad & IIM Mumbai',
    degree: 'Diploma in Management Studies',
    detail: 'Dual degree MBA (SM) IIM Mumbai',
    timeline: 'Expected May 2029',
    logo: '/logos/IITISM_LOGO.jpeg',
  },
];

export const academicMetrics: AcademicMetric[] = [
  { label: 'JEE Mains 2024', value: '99.2 %ile' },
  { label: 'JEE Advanced 2024', value: 'Top 7 %ile' },
  { label: 'Class 12th (ISC)', value: '96.4%' },
  { label: 'Class 10th', value: '95%' },
];

export const environmentalCoursework: string[] = [
  'Air Pollution Control',
  'Wastewater Engineering',
  'Drinking Water Supply and Treatment',
  'Environmental Aspects of Industries',
  'Environmental Policy and Legislation',
  'Environmental Geotechnology',
  'Microbiology and Ecology',
  'Applied Statistics',
];

export const managementCoursework: string[] = [
  'Supply Chain Management',
  'Managerial Economics',
  'Human Resource Management',
  'Research Methodologies and Statistics',
];

export const experiences: ExperienceEntry[] = [
  {
    id: 'eternal',
    role: 'Climate Tech Intern, Sustainability Team',
    organization: 'Eternal Limited',
    location: 'Bengaluru · parent of Zomato, Blinkit, Hyperpure & District',
    period: 'October 2026 – Present',
    accent: 'aqua',
    logo: '/logos/eternal.jpg',
    logoStyle: 'chip',
    stats: [
      { value: '120+', label: 'climate tech startups profiled' },
      { value: '3', label: 'focus areas: waste, cooling & water' },
      { value: '100+', label: 'attendees at a co-organised sustainability event' },
    ],
    highlights: [
      'Find and evaluate climate solutions for operations across dark stores, kitchens and warehouses.',
      "Built the team's climate tech startup tracker, profiling 120+ startups on technology, traction and operational fit.",
      'Building a warehouse waste strategy across organic waste, plastic circularity and compliance: disposal-record analysis, composting vs depackaging comparisons, and pilot payback modelling.',
      'Compared evaporative, refrigerant-based and emerging dark store cooling systems on space, water, power and cost to help shortlist pilot options.',
      'Modelled atmospheric water generation against conventional supply; the analysis informed the decision not to proceed at this stage.',
      'Compared pick-and-pack methods at two dark stores and proposed an added verification step to reduce order errors.',
    ],
  },
  {
    id: 'ongc',
    role: 'Summer Intern',
    organization: 'ONGC Jorhat',
    location: 'Assam-Arakan Basin, INBIGS/Cinnamara Complex',
    period: 'May 2026 – July 2026',
    accent: 'emerald',
    logo: '/logos/ongc.jpeg',
    logoStyle: 'chip',
    stats: [
      { value: '20', label: 'FC sites benchmarked via PARIVESH' },
      { value: '14', label: 'drilling sites on live GEE dashboard' },
      { value: '4', label: 'bioremediation methods cost-modelled' },
    ],
    highlights: [
      'Benchmarked Forest Clearance timelines for 20 ONGC, Oil India & Vedanta sites using PARIVESH data; proposed milestone-level interventions to shorten approval cycles.',
      'Built a live Forest Clearance dashboard in Google Earth Engine covering 14 drilling sites in the A&AA basin.',
      'Turned bioremediation research into a cost model and treatment-selection map for crude-contaminated soil and water at INBIGS.',
    ],
  },
  {
    id: 'volvo',
    role: 'Sustainable Development Intern',
    organization: 'Volvo Trucks',
    location: 'Bengaluru, Karnataka',
    period: 'May 2025 – July 2025',
    accent: 'aqua',
    logo: '/logos/volvo-mark.png',
    logoStyle: 'mark',
    stats: [
      { value: '21', label: 'paint shop stacks analyzed' },
      { value: 'Rs 3.36L', label: 'projected savings per month' },
      { value: '4', label: 'water-quality parameters tracked' },
    ],
    highlights: [
      'Analyzed PM, NOx & SOx emissions across 21 paint shop stacks; flagged the Drying Off Oven as the top PM source and proposed exhaust optimizations.',
      'Designed a Hybrid IGBT-Contactor alternative to diesel-fired ovens — Rs 3.36L/month projected savings through electrification.',
      'Trend-analyzed STP/ETP water quality (COD, BOD, TSS, AmmN2); traced anomalies back to root causes with remedial measures.',
    ],
  },
];

export const publication: Publication = {
  title: "Greening AI or AI's Greenwashing? A Net Impact Assessment on Environmental Sustainability",
  role: 'Sole Author',
  venue: 'Published via IISPPR Paper',
  presented: 'Presented at AI + Environment Summit 2026 · Zurich, Switzerland',
  contributions: [
    'Built a Net Impact Assessment Framework covering lifecycle carbon, water stress, and climate-modelling applications of AI.',
    'Audited Microsoft and Google sustainability disclosures; surfaced systemic greenwashing in AI-infrastructure and net-zero narratives.',
  ],
  image: '/logos/greening_ai_featured_final.png',
};

export const projects: Project[] = [
  {
    id: 'career-architect',
    title: 'Career Architect AI',
    tag: 'Live Agentic App',
    tools: ['LangGraph', 'Llama 3.3 70B', 'Groq', 'Tavily', 'Streamlit'],
    description:
      'Autonomous ReAct agent that reads your resume against a target job, finds the skill gaps, scouts live learning resources, and builds a four-week roadmap.',
    metric: 'ReAct reasoning loop · live web scouting',
    accent: 'emerald',
    app: 'https://catalyst-ai-agent-yashsaxena3779.streamlit.app/',
    thumb: '/thumbs/career-architect.jpg',
  },
  {
    id: 'resume-ranker',
    title: 'AI Resume Screening & Ranking',
    tag: 'Live AI App',
    tools: ['Python', 'scikit-learn', 'NLTK', 'TF-IDF', 'Streamlit'],
    description:
      'End-to-end NLP app that scores and ranks candidate resumes against any job description using TF-IDF and cosine similarity, giving instant, interpretable shortlists.',
    metric: 'Instant ranked shortlist · interpretable match scores',
    accent: 'aqua',
    app: 'https://resumerankerld-jw2dguaztp8nkrkkwcmdpp.streamlit.app/',
    thumb: '/thumbs/resume-ranker.jpg',
  },
  {
    id: 'landslide',
    title: 'Landslide Susceptibility Mapping',
    tag: 'Geospatial Risk Intelligence',
    tools: ['QGIS', 'SRTM DEM', 'CHIRPS', 'GSI Data', 'Python'],
    description:
      'Landslide susceptibility map of Karnaprayag (Uttarakhand) built from six causative factors in a QGIS weighted-overlay model, marking high-risk corridors for disaster planning.',
    metric: '6 causative factors, weighted-overlay model',
    accent: 'emerald',
    pdf: '/docs/landslide-susceptibility-mapping.pdf',
    thumb: '/thumbs/landslide.jpg',
  },
  {
    id: 'bccl-dust',
    title: 'Industrial Dust Emission Control',
    tag: 'BCCL, Dhanbad',
    tools: ['Air Pollution Engg', 'Techno-Economic Analysis', 'PM10 Mitigation'],
    description:
      'Three-tier dust mitigation design — dry-fog crushers, sealed conveyors, IoT ambient monitoring, bringing PM10 down to NAAQS-compliant levels at BCCL coal handling plants.',
    metric: '75-85% PM10 reduction · Rs 11.55 Cr CAPEX',
    accent: 'aqua',
    pdf: '/docs/bccl-dust-emission-control.pdf',
    thumb: '/thumbs/bccl-dust.jpg',
  },
  {
    id: 'switch-energy',
    title: 'Switch Energy Case Competition 2025',
    tag: 'Top 25 Globally',
    tools: ['MEPI Index', 'Renewable Strategy', 'Energy Finance'],
    description:
      '$2B zone-based renewable strategy for Bolivia (1,150 MW solar/wind/micro-hydro) using the MEPI Index, financed through a lithium-for-renewables barter with Chile.',
    metric: '$2B strategy · 1,150 MW · Top 25 global',
    accent: 'emerald',
    pdf: '/docs/switch-energy-2025.pdf',
    thumb: '/thumbs/switch-energy.jpg',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'tools',
    label: 'Languages & Tools',
    accent: 'emerald',
    items: [
      'Python (Pandas, NumPy, TensorFlow, Matplotlib)',
      'R',
      'QGIS',
      'Google Earth Engine',
      'Power BI',
      'Excel',
    ],
  },
  {
    id: 'domain',
    label: 'Domain Knowledge',
    accent: 'aqua',
    items: [
      'ESG Reporting (GRI, ISSB, BRSR)',
      'Techno-Economic Analysis',
      'Technology & Vendor Evaluation',
      'Waste Regulation (SWM Rules 2026, EPR)',
      'Sustainability & Emissions Analysis',
      'Water & Wastewater Treatment (COD, BOD, TSS, AmmN2 parameters)',
      'RS & Geospatial Analysis',
      'Climate & Energy Transition',
      'Environmental Clearance & Regulatory Frameworks',
    ],
  },
  {
    id: 'leadership',
    label: 'Activities & Leadership',
    accent: 'aqua',
    items: [
      'Founding Contributor — Carbon Markets, Decoding Sustainability',
      'President — Society of Environmental Science and Engineering',
      'Associate — Product Management Club',
      'Debatist — LitC (Debating society)',
      'State-level Kabaddi',
      'Athletics',
    ],
  },
];

/**
 * Small icons shown before matching skill/leadership chips. `bg` matches each
 * logo's own baked-in background so the contained logo blends seamlessly.
 */
export const skillItemIcons: Record<string, { src: string; bg: string }> = {
  'Founding Contributor — Carbon Markets, Decoding Sustainability': {
    src: '/logos/decoding-sustainability.png',
    bg: 'bg-white',
  },
  'President — Society of Environmental Science and Engineering': {
    src: '/logos/sese.png',
    bg: 'bg-[#2f2c39]',
  },
  'Associate — Product Management Club': {
    src: '/logos/pm-club.png',
    bg: 'bg-black',
  },
  'Debatist — LitC (Debating society)': {
    src: '/logos/litc.png',
    bg: 'bg-black',
  },
};

export const certifications: Certification[] = [
  {
    name: 'ESG Reporting — GRI, ISSB & BRSR',
    issuer: 'The ESG Institute · CPD-accredited · Jan 2026',
    image: '/certs/thumbs/esg-reporting.jpg',
    pdf: '/certs/esg-reporting.pdf',
  },
  {
    name: 'Artificial Intelligence Mentorship Program',
    issuer: 'LaunchED Global · Skill India / MSME-recognized',
    image: '/certs/thumbs/ai-mentorship-launched.jpg',
    pdf: '/certs/ai-mentorship-launched.pdf',
  },
  {
    name: 'Remote Sensing & GIS Summer Training',
    issuer: 'India Space Academy · Jul–Aug 2025',
    image: '/certs/thumbs/remote-sensing-gis.jpg',
    pdf: '/certs/remote-sensing-gis.pdf',
  },
  {
    name: 'Dewatering & Groundwater Modeling',
    issuer: 'IIT (ISM) Dhanbad · Dec 2025',
    image: '/certs/thumbs/groundwater-modeling.jpg',
    pdf: '/certs/groundwater-modeling.pdf',
  },
  {
    name: 'Power BI: AI-Powered Dashboards',
    issuer: 'OfficeMaster · Jan 2026',
    image: '/certs/thumbs/powerbi-dashboards.jpg',
    pdf: '/certs/powerbi-dashboards.pdf',
  },
  {
    name: 'ESG Expert Training',
    issuer: 'Udemy · Oct 2025',
    image: '/certs/thumbs/esg-expert-udemy.jpg',
    pdf: '/certs/esg-expert-udemy.pdf',
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: 'Email',
    href: 'mailto:yashsaxena37779@gmail.com',
    handle: 'yashsaxena37779@gmail.com',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/yashsaxena',
    handle: 'linkedin.com/in/yashsaxena',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/IITISM-YASH777',
    handle: 'github.com/IITISM-YASH777',
  },
];
