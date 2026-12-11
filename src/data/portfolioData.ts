export const IMAGES = {
  heroBackdrop:
    'https://lh3.googleusercontent.com/aida/ALJJyrAE65ZbRnCav7CCO4-OzYEpsY_CWtyKg1BWKovM2vf05IFG9RqLRjobdzQASO4hdmiVm_29-IVxLAhrzjOraz2jHteviVAK9H__GBgERloIJYYXM1dhd64HNUzTFss5C4f9n_WHpp3L7Sa25rXSeRlHI5I1nM7YJcbt5NOEoZVorhYaV6bzExKuK4Jw7UTngC4YM1MrtUcQSwPPpxryDlwvW6gFE9asuYX9-xYNAPeLwtC_uNCmhi3JUgAPdGnt',
  portrait:
    '/src/assets/images/rifat_portrait_clean_1796966826072.jpg',
};

export interface CareerSummaryItem {
  id: string;
  period: string;
  organization: string;
  role: string;
  isCurrent?: boolean;
}

export const CAREER_SUMMARY: CareerSummaryItem[] = [
  {
    id: 'oxfam',
    period: '2021 – 2026',
    organization: 'Oxfam in Bangladesh',
    role: 'Programme Quality & KM Officer / Senior MEAL Officer',
    isCurrent: true,
  },
  {
    id: 'bdrcs',
    period: '2019 – 2021',
    organization: 'Bangladesh Red Crescent Society',
    role: 'Senior PMER Officer',
  },
  {
    id: 'actionaid',
    period: '2014 – 2019',
    organization: 'ActionAid Bangladesh',
    role: 'Senior Officer – Sponsorship',
  },
  {
    id: 'concern',
    period: '2011 – 2013',
    organization: 'Concern Worldwide Bangladesh',
    role: 'Project Officer',
  },
  {
    id: 'koica',
    period: '2008 – 2011',
    organization: 'KOICA',
    role: 'Program Officer',
  },
];

export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  icon:
    | 'folder'
    | 'analytics'
    | 'verified'
    | 'handshake'
    | 'database'
    | 'shield'
    | 'book'
    | 'globe';
}

export const EXPERTISE_AREAS: ExpertiseItem[] = [
  {
    id: 'sponsorship-im',
    title: 'Sponsorship Information Management',
    description:
      'Sponsorship reporting, global database support, child-tracking MIS, supporter communications and query resolution.',
    icon: 'folder',
  },
  {
    id: 'meal',
    title: 'Monitoring, Evaluation, Accountability & Learning (MEAL)',
    description:
      'MEAL system development, indicator tracking, monitoring frameworks, evaluations and organizational learning.',
    icon: 'analytics',
  },
  {
    id: 'programme-quality',
    title: 'Programme Quality & Assurance',
    description:
      'Programme planning, implementation monitoring, quality assurance, results verification and reporting.',
    icon: 'verified',
  },
  {
    id: 'partnership',
    title: 'Partnership & Capacity Strengthening',
    description:
      'Partner coordination, technical guidance, staff development, mentoring and institutional capacity building.',
    icon: 'handshake',
  },
  {
    id: 'data-management',
    title: 'Data Management & Analysis',
    description:
      'Digital data collection, database management, data quality assurance, analysis and evidence-based reporting.',
    icon: 'database',
  },
  {
    id: 'accountability',
    title: 'Accountability, Safeguarding & Inclusion',
    description:
      'Community feedback mechanisms, safeguarding, gender equality, social inclusion and responsible data management.',
    icon: 'shield',
  },
  {
    id: 'knowledge-management',
    title: 'Knowledge Management & Learning',
    description:
      'Outcome harvesting, programme reviews, learning documentation and knowledge-sharing processes.',
    icon: 'book',
  },
  {
    id: 'humanitarian',
    title: 'Humanitarian Action & Resilience',
    description:
      'Disaster risk reduction, climate justice, community resilience and natural resource rights.',
    icon: 'globe',
  },
];

export interface ExperienceRole {
  id: string;
  shortName: string;
  organization: string;
  role: string;
  subtitle: string;
  period: string;
  isCurrent?: boolean;
  responsibilities: string[];
  highlight?: {
    text: string;
    type: 'award' | 'promotion';
  };
}

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'oxfam',
    shortName: 'Oxfam',
    organization: 'Oxfam in Bangladesh',
    role: 'Programme Quality & Knowledge Management Officer / Senior MEAL Officer',
    subtitle:
      'Programme areas: Humanitarian Action and Disaster Resilience; Climate Justice and Natural Resource Rights',
    period: 'October 2021 – November 2026',
    isCurrent: true,
    responsibilities: [
      'Supported the design and operationalization of MEAL systems to strengthen programme quality, monitoring and accountability.',
      'Provided technical guidance and capacity-strengthening support to implementing partners on monitoring, reporting, data management and quality assurance.',
      'Conducted field monitoring and programme reviews to assess implementation progress and identify improvements.',
      'Coordinated needs assessments, post-distribution monitoring and evaluations.',
      'Strengthened community feedback and response mechanisms.',
      'Promoted safeguarding, gender equality, social inclusion and responsible data management.',
      'Supported digital data collection, database management, data validation and analysis.',
      'Facilitated outcome harvesting, learning documentation and knowledge sharing.',
      'Contributed technical inputs to proposals, Theories of Change, results frameworks, indicators and MEAL plans.',
    ],
    highlight: {
      text: 'Highlight: Oxfam 2024 – “Silent but Significant Contribution” Award',
      type: 'award',
    },
  },
  {
    id: 'bdrcs',
    shortName: 'BDRCS',
    organization: 'Bangladesh Red Crescent Society',
    role: 'Senior PMER Officer',
    subtitle: 'Programme: Coastal Disaster Risk Reduction Programme',
    period: 'July 2019 – September 2021',
    responsibilities: [
      'Supported programme planning, monitoring and reporting.',
      'Conducted field monitoring, KAP surveys and focus group discussions.',
      'Assessed community preparedness and disaster risk reduction outcomes.',
      'Coordinated with community representatives, volunteers and local stakeholders.',
      'Supported community mobilization, beneficiary selection and simulation exercises.',
      'Maintained indicator tracking and reporting systems.',
    ],
  },
  {
    id: 'actionaid',
    shortName: 'ActionAid',
    organization: 'ActionAid Bangladesh',
    role: 'Senior Officer – Sponsorship',
    subtitle: 'Promoted from Officer – Sponsorship in 2016',
    period: 'January 2014 – June 2019',
    responsibilities: [
      'Led organizational sponsorship reporting and annual facts-and-figures publications.',
      'Produced community-centred reports highlighting programme achievements and results.',
      'Supported global sponsorship database management.',
      'Maintained country-level child-tracking MIS and data quality.',
      'Managed supporter complaints and queries.',
      'Provided technical guidance and capacity-building support to staff and implementing partners.',
      'Reviewed partner reports and strengthened reporting quality and compliance.',
    ],
    highlight: {
      text: 'Highlight: Promotion to Senior Officer in 2016',
      type: 'promotion',
    },
  },
  {
    id: 'concern',
    shortName: 'Concern',
    organization: 'Concern Worldwide Bangladesh',
    role: 'Project Officer',
    subtitle: 'Project: Amrao Manush – Supporting Pavement Dwellers in Dhaka',
    period: 'March 2011 – December 2013',
    responsibilities: [
      'Monitored project implementation and programme quality with partner NGOs.',
      'Prepared programme reports, government reports, case studies and good-practice documentation.',
      'Strengthened partner capacity in monitoring, data management, analysis and donor reporting.',
      'Coordinated with Dhaka City Corporation and supported community access to services.',
    ],
  },
  {
    id: 'koica',
    shortName: 'KOICA',
    organization: 'Korea International Cooperation Agency (KOICA)',
    role: 'Program Officer',
    subtitle: 'Programme: Korean Overseas Volunteers Programme',
    period: 'October 2008 – February 2011',
    responsibilities: [
      'Conducted programme reviews and field visits.',
      'Supported annual planning and programme coordination.',
      'Liaised with government ministries and recipient organizations.',
      'Supported training arrangements for government officials.',
    ],
  },
];

export interface AchievementMetric {
  value: string;
  description: string;
  tone: 'primary' | 'secondary' | 'tertiary';
}

export const ACHIEVEMENTS: AchievementMetric[] = [
  {
    value: '15+ Years',
    description: 'Professional experience in humanitarian and development programmes.',
    tone: 'primary',
  },
  {
    value: '5 Organizations',
    description: 'Experience across international and national development organizations.',
    tone: 'primary',
  },
  {
    value: '15–16 Partners',
    description:
      'Implementing partners supported through MEAL technical guidance and capacity strengthening.',
    tone: 'primary',
  },
  {
    value: '2024 Recognition',
    description: 'Oxfam’s “Silent but Significant Contribution” Award.',
    tone: 'tertiary',
  },
  {
    value: '2016 Promotion',
    description: 'Promoted to Senior Officer at ActionAid Bangladesh.',
    tone: 'secondary',
  },
  {
    value: 'Post Graduation',
    description: 'Master of Social Science (MSS) in Sociology from the University of Dhaka.',
    tone: 'primary',
  },
];

export interface EducationItem {
  year: string;
  degree: string;
  institution: string;
}

export const EDUCATION_LIST: EducationItem[] = [
  {
    year: '2023',
    degree: 'Postgraduate Diploma in MEAL',
    institution: 'Academy of Business Professionals (ABP)',
  },
  {
    year: '2008',
    degree: 'Master of Social Science (MSS) in Sociology',
    institution: 'University of Dhaka',
  },
  {
    year: '2005',
    degree: 'Bachelor of Social Science (BSS Honours) in Sociology',
    institution: 'University of Dhaka',
  },
];

export interface TrainingItem {
  title: string;
  provider: string;
  year: string;
  spanFull?: boolean;
}

export const TRAINING_LIST: TrainingItem[] = [
  {
    title: 'Leadership Lab',
    provider: 'Change Mantras',
    year: '2025',
  },
  {
    title: 'Professional Data Analysis Bootcamp',
    provider: 'Data Solution 360',
    year: '2025',
  },
  {
    title: 'Graduate Research Methodology Course',
    provider: 'Youth Society for Research and Action',
    year: '2024',
  },
  {
    title: 'KoBoToolbox Technical Training',
    provider: 'Udemy',
    year: '2022',
  },
  {
    title: 'Regional Monitoring & Evaluation Training',
    provider: 'American Red Cross, Thailand',
    year: '2019',
  },
  {
    title: 'Enhanced Vulnerability & Capacity Analysis (EVCA)',
    provider: 'Bangladesh Red Crescent Society',
    year: '2019',
  },
  {
    title: 'International Fellowship Research Program',
    provider: 'Chonbuk National University, South Korea',
    year: '2006',
    spanFull: true,
  },
];

export interface SkillGroup {
  title: string;
  icon: 'tablet' | 'chart' | 'document' | 'map';
  tools: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Digital MEAL & Data Collection',
    icon: 'tablet',
    tools: ['KoBoToolbox', 'SurveyCTO'],
  },
  {
    title: 'Data Analysis & Visualization',
    icon: 'chart',
    tools: [
      'Power BI',
      'SPSS',
      'Advanced Microsoft Excel',
      'Data cleaning and pivot tables',
    ],
  },
  {
    title: 'Productivity & Reporting',
    icon: 'document',
    tools: ['Microsoft Word', 'Microsoft PowerPoint'],
  },
  {
    title: 'Geospatial',
    icon: 'map',
    tools: ['Basic QGIS'],
  },
];

export const LANGUAGES = [
  { name: 'Bangla', level: 'Native', highlight: true },
  { name: 'English', level: 'Fluent', highlight: true },
  { name: 'Korean', level: 'Intermediate', highlight: false },
];

export const PRINCIPLES = [
  {
    numeral: 'Principle I',
    title: 'Evidence-Based Programming',
    description: 'Turning data and evidence into meaningful programme decisions.',
  },
  {
    numeral: 'Principle II',
    title: 'Accountability & Transparency',
    description:
      'Ensuring responsible information management and meaningful community engagement.',
  },
  {
    numeral: 'Principle III',
    title: 'Partnership & Collaboration',
    description: 'Strengthening the capacities of partners and teams.',
  },
  {
    numeral: 'Principle IV',
    title: 'Learning & Continuous Improvement',
    description: 'Promoting reflection, knowledge sharing and adaptive programming.',
  },
];

export const CONTACT_INFO = {
  name: 'Rifat Farzana Sumi',
  email: 'rifat309@yahoo.com',
  phoneDisplay: '+88 01714 024727',
  phoneHref: 'tel:+8801714024727',
  location: 'Dhaka, Bangladesh',
  linkedinNote: 'Profile URL configurable upon deployment',
};
