import { useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Megaphone, 
  Users, 
  Code2, 
  Briefcase, 
  ArrowRight, 
  ArrowDown, 
  Mail, 
  Phone, 
  MapPin,
  Building2,
  CheckCircle,
  GraduationCap,
  ChevronDown,
  CheckCircle2,
  Clock,
  BarChart3,
  Video,
  Handshake
} from 'lucide-react';
import { YellowBox } from '../effects/YellowBox';
import { CareerModal } from '../sections/Careers/CareerModal';
import { CareerApplicationForm } from '../sections/Careers/CareerApplicationForm';

export interface CareerPosition {
  id: string;
  title: string;
  category: 'Marketing' | 'Human Resources' | 'Technical' | 'Business' | 'Creative / Media';
  experience?: string;
  vacancies?: string;
  vacancyCount?: number;
  gender?: 'Male' | 'Female';
  icon: typeof Megaphone;
  summary?: string;
  responsibilities?: string[];
  skills?: string[];
  qualifications?: string[];
  offer?: string[];
  internshipStructure?: {
    duration: string;
    stages: string[];
    note?: string;
  };
  opportunity?: string;
}

export const careerPositions: CareerPosition[] = [
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    category: 'Technical',
    experience: 'Freshers',
    vacancies: '1 Opening',
    vacancyCount: 1,
    icon: Code2,
    summary:
      'We are looking for a passionate and motivated Full Stack Developer to join our development team. The ideal candidate should have a strong foundation in front-end and back-end development, problem-solving abilities, and an interest in building responsive and scalable web applications.',
    responsibilities: [
      'Develop and maintain responsive web applications.',
      'Build user-friendly front-end interfaces using HTML, CSS, JavaScript, and modern frameworks.',
      'Develop back-end applications using Node.js and Express.js.',
      'Design, develop, and manage databases.',
      'Develop and integrate RESTful APIs.',
      'Debug, test, and optimize applications.',
      'Collaborate with designers and team members to deliver quality projects.',
    ],
    skills: [
      'Strong knowledge of HTML, CSS, and JavaScript.',
      'Familiarity with React.js, Angular, or Vue.js.',
      'Knowledge of Node.js and Express.js.',
      'Understanding of REST APIs and database management.',
      'Familiarity with MongoDB, MySQL, or PostgreSQL.',
      'Good problem-solving and analytical skills.',
    ],
    qualifications: [
      "Bachelor's degree in Computer Science, Information Technology, Software Engineering, or a related field.",
      'Freshers with relevant projects and technical knowledge are encouraged to apply.',
    ],
    offer: [
      'Opportunity to work on real-time development projects.',
      'Practical exposure to modern technologies.',
      'Technical learning and career development.',
      'Collaborative and growth-oriented work environment.',
    ],
  },
  {
    id: 'digital-marketing-seo-executive',
    title: 'Digital Marketing & SEO Executive',
    category: 'Marketing',
    experience: 'Freshers',
    vacancies: '1 Opening',
    vacancyCount: 1,
    icon: Megaphone,
    summary:
      'We are looking for a creative and enthusiastic Digital Marketing & SEO Executive to strengthen our online presence and support marketing activities. The ideal candidate should have knowledge of digital marketing strategies, search engine optimization, social media management, and content development.',
    responsibilities: [
      'Plan and execute digital marketing campaigns.',
      'Manage company social media platforms, including Instagram, Facebook, LinkedIn, and YouTube.',
      'Perform keyword research and implement SEO strategies.',
      'Optimize website content to improve search engine rankings.',
      'Monitor website traffic and campaign performance.',
      'Work with Google Analytics and Google Search Console.',
      'Assist in running Google Ads and Meta Ads campaigns.',
      'Create engaging marketing content, blogs, and promotional materials.',
    ],
    skills: [
      'Basic knowledge of Digital Marketing and SEO.',
      'Understanding of On-Page and Off-Page SEO.',
      'Knowledge of keyword research and content optimization.',
      'Familiarity with Google Analytics and Google Search Console.',
      'Basic knowledge of Google Ads and Meta Ads.',
      'Good communication, creativity, and analytical skills.',
    ],
    qualifications: [
      "Bachelor's degree in Marketing, Business Administration, Mass Communication, Computer Science, or a related field.",
      'Freshers with relevant knowledge or certifications are encouraged to apply.',
    ],
    offer: [
      'Hands-on experience in digital marketing.',
      'Exposure to SEO strategies and live campaigns.',
      'Opportunities to develop marketing skills.',
      'Career growth in a professional environment.',
    ],
  },
  {
    id: 'video-editor',
    title: 'Video Editor',
    category: 'Creative / Media',
    experience: 'Freshers',
    vacancies: '1 Opening',
    vacancyCount: 1,
    icon: Video,
    summary:
      'We are looking for a creative and detail-oriented Video Editor to join our team. The ideal candidate should have a passion for video editing, storytelling, and creating engaging visual content for digital platforms. The candidate will work closely with the marketing and creative teams to produce high-quality videos.',
    responsibilities: [
      'Edit and produce engaging videos for social media and digital platforms.',
      'Create promotional videos, reels, shorts, and marketing content.',
      'Add transitions, effects, animations, subtitles, and background music.',
      'Edit raw footage into professional-quality videos.',
      'Ensure video content meets brand guidelines and project requirements.',
      'Collaborate with the marketing team to develop creative video concepts.',
      'Manage multiple editing projects and meet deadlines.',
    ],
    skills: [
      'Knowledge of video editing software such as Adobe Premiere Pro, After Effects, or DaVinci Resolve.',
      'Basic knowledge of motion graphics and visual effects.',
      'Understanding of video formats, transitions, and storytelling.',
      'Creativity and attention to detail.',
      'Ability to create content suitable for social media platforms.',
      'Good time-management and communication skills.',
    ],
    qualifications: [
      "Bachelor's degree or diploma in Multimedia, Visual Communication, Animation, Film Making, or a related field.",
      'Freshers with a strong editing portfolio are encouraged to apply.',
    ],
    offer: [
      'Opportunity to work on creative projects.',
      'Exposure to professional video production.',
      'Opportunities to improve editing and creative skills.',
      'Career development in a creative work environment.',
    ],
  },
  {
    id: 'business-process-analyst',
    title: 'Business Process Analyst',
    category: 'Business',
    gender: 'Female',
    icon: Briefcase,
  },
  {
    id: 'growth-manager',
    title: 'Growth Manager',
    category: 'Business',
    experience: 'Freshers',
    vacancies: '3 Openings',
    vacancyCount: 3,
    gender: 'Male',
    icon: Briefcase,
    summary:
      'We are looking for motivated and result-oriented Growth Managers to drive business growth, identify new opportunities, and support customer acquisition strategies. The ideal candidate should have strong communication, strategic thinking, and business development skills.',
    responsibilities: [
      'Identify new business opportunities and potential growth areas.',
      'Develop and implement strategies to increase customer acquisition.',
      'Build and maintain strong relationships with clients and business partners.',
      'Conduct market research and competitor analysis.',
      'Identify opportunities to improve business performance and revenue.',
      'Coordinate with marketing, sales, and other internal teams.',
      'Track growth performance and prepare regular reports.',
      'Support business expansion and partnership activities.',
    ],
    skills: [
      'Strong communication and interpersonal skills.',
      'Knowledge of business development and marketing strategies.',
      'Good negotiation and presentation skills.',
      'Analytical and problem-solving abilities.',
      'Ability to identify business opportunities.',
      'Strong planning, coordination, and time-management skills.',
      'Basic knowledge of MS Excel and PowerPoint.',
    ],
    qualifications: [
      "Bachelor's degree in Business Administration, Marketing, Commerce, Management, or a related field.",
      'MBA in Marketing or Business Management is an added advantage.',
      'Freshers with strong communication and business development skills are encouraged to apply.',
    ],
    offer: [
      'Exposure to business development and growth strategies.',
      'Opportunities to work with clients and business partners.',
      'Professional development and career growth.',
      'A performance-driven work environment.',
    ],
  },
  {
    id: 'talent-acquisition-executive',
    title: 'Talent Acquisition Executive',
    category: 'Human Resources',
    experience: 'Freshers',
    vacancies: '1 Opening',
    vacancyCount: 1,
    gender: 'Female',
    icon: Users,
    summary:
      "We are looking for an enthusiastic and organized Talent Acquisition Executive to manage recruitment activities and support the company's hiring requirements. The ideal candidate should have good communication skills, strong coordination abilities, and an interest in recruitment and talent management.",
    responsibilities: [
      'Handle end-to-end recruitment activities.',
      'Source candidates through LinkedIn, job portals, and other recruitment platforms.',
      'Screen resumes and shortlist suitable candidates.',
      'Contact candidates and explain job opportunities.',
      'Coordinate and schedule interviews with candidates and hiring managers.',
      'Follow up with candidates throughout the recruitment process.',
      'Maintain candidate databases and recruitment trackers.',
      'Coordinate with colleges and placement officers for campus recruitment.',
      'Prepare recruitment reports and provide regular hiring updates.',
    ],
    skills: [
      'Good verbal and written communication skills.',
      'Basic knowledge of recruitment and talent acquisition processes.',
      'Familiarity with LinkedIn and job portals.',
      'Strong candidate sourcing and coordination skills.',
      'Good organizational and time-management abilities.',
      'Basic knowledge of MS Excel, Word, and Google Workspace.',
      'Professional attitude and ability to handle multiple recruitment activities.',
    ],
    qualifications: [
      "Bachelor's degree in Human Resources, Business Administration, Commerce, or a related field.",
      'MBA in Human Resource Management is an added advantage.',
      'Freshers with good communication and interpersonal skills are encouraged to apply.',
    ],
    offer: [
      'Practical exposure to end-to-end recruitment.',
      'Opportunity to develop HR and talent acquisition skills.',
      'Professional learning and career development.',
      'Supportive and collaborative work environment.',
    ],
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    category: 'Business',
    experience: 'Freshers',
    vacancies: '6 Openings',
    vacancyCount: 6,
    gender: 'Female',
    icon: BarChart3,
    summary:
      'We are looking for analytical and detail-oriented Business Analysts to understand business requirements, analyze processes, and support effective business decisions. The ideal candidate should have strong analytical thinking, communication skills, and the ability to work with different teams.',
    responsibilities: [
      'Gather and analyze business requirements.',
      'Understand client needs and translate them into actionable requirements.',
      'Analyze existing business processes and identify improvement opportunities.',
      'Prepare business requirement documents and reports.',
      'Perform data analysis and interpret business information.',
      'Coordinate with technical, marketing, and business teams.',
      'Support project planning, execution, and monitoring.',
      'Prepare presentations and maintain project documentation.',
      'Track project progress and communicate updates to stakeholders.',
    ],
    skills: [
      'Strong analytical and problem-solving skills.',
      'Knowledge of Microsoft Excel and PowerPoint.',
      'Good documentation and report-writing skills.',
      'Strong verbal and written communication.',
      'Ability to understand business requirements.',
      'Knowledge of data analysis and interpretation.',
      'Good teamwork and coordination skills.',
      'Basic knowledge of SQL or Power BI is an added advantage.',
    ],
    qualifications: [
      "Bachelor's degree in Business Administration, Commerce, Computer Science, Information Technology, Management, or a related field.",
      'MBA or relevant business analytics certification is an added advantage.',
      'Freshers with relevant academic projects or internship experience are encouraged to apply.',
    ],
    offer: [
      'Exposure to real-time business projects.',
      'Opportunity to develop analytical and business skills.',
      'Professional training and learning opportunities.',
      'Career growth in a collaborative work environment.',
    ],
  },
  {
    id: 'corporate-relation-executive',
    title: 'Corporate Relation Executive',
    category: 'Business',
    experience: 'Freshers',
    vacancies: '1 Opening',
    vacancyCount: 1,
    gender: 'Male',
    icon: Handshake,
    summary:
      'We are looking for a confident and relationship-oriented Corporate Relations Executive to build and maintain relationships with corporate organizations, educational institutions, and business partners. The ideal candidate should have excellent communication, networking, and coordination skills.',
    responsibilities: [
      'Build and maintain relationships with corporate organizations and institutions.',
      'Identify potential business partners and collaboration opportunities.',
      'Coordinate meetings, presentations, and corporate visits.',
      'Communicate with company representatives and external stakeholders.',
      'Develop and maintain professional relationships with clients and partners.',
      'Support business development and partnership initiatives.',
      'Coordinate corporate events, meetings, and networking activities.',
      'Maintain records of corporate contacts and partnership activities.',
      'Prepare regular activity reports and follow up on business opportunities.',
    ],
    skills: [
      'Excellent verbal and written communication skills.',
      'Strong interpersonal and relationship-building abilities.',
      'Good presentation and negotiation skills.',
      'Knowledge of business development and corporate communication.',
      'Strong networking and coordination skills.',
      'Professional attitude and confidence in interacting with external stakeholders.',
      'Basic knowledge of MS Office and Google Workspace.',
    ],
    qualifications: [
      "Bachelor's degree in Business Administration, Commerce, Marketing, Management, or a related field.",
      'MBA in Marketing or Business Administration is an added advantage.',
      'Freshers with excellent communication and networking skills are encouraged to apply.',
    ],
    offer: [
      'Opportunity to interact with corporate organizations.',
      'Exposure to business development and partnership management.',
      'Professional networking opportunities.',
      'Career development in corporate relations.',
    ],
  },
];

const categoryTabs = [
  'All Roles',
  'Technical',
  'Marketing',
  'Creative / Media',
  'Human Resources',
  'Business',
] as const;

export function CareersPage() {
  const [selectedCategory, setSelectedCategory] = useState<typeof categoryTabs[number]>('All Roles');
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState<string>('');
  const [expandedPositionId, setExpandedPositionId] = useState<string | null>(null);

  // Reclining Hero Scroll Effect
  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 600], [1, 0.94]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.4]);
  const heroY = useTransform(scrollY, [0, 600], [0, -30]);

  const yellowBlocks = [
    { size: 'w-12 h-12', pos: 'top-[14%] left-[6%]', delay: 0.3, duration: 7 },
    { size: 'w-16 h-16', pos: 'top-[18%] right-[8%]', delay: 1.1, duration: 8.5 },
    { size: 'w-10 h-10', pos: 'bottom-[20%] left-[10%]', delay: 1.6, duration: 6 },
    { size: 'w-14 h-14', pos: 'bottom-[16%] right-[18%]', delay: 0.8, duration: 7.5 },
  ];

  const handleApplyClick = (positionTitle: string) => {
    setSelectedPosition(positionTitle);
    setIsApplyModalOpen(true);
  };

  const toggleExpandPosition = (id: string) => {
    setExpandedPositionId((prev) => (prev === id ? null : id));
  };

  const filteredPositions = careerPositions.filter((pos) => {
    if (selectedCategory === 'All Roles') return true;
    return pos.category === selectedCategory;
  });

  const positionDropdownOptions = careerPositions.map((pos) => ({
    value: pos.title,
    label: pos.title,
  }));

  // Total openings count
  const totalOpenings = careerPositions.reduce((acc, curr) => acc + (curr.vacancyCount ?? 0), 0);

  return (
    <div className="relative w-full min-h-screen bg-csl-bg overflow-x-hidden">
      {/* ==================================================
          1. HERO & CAREERS AT A GLANCE
         ================================================== */}
      <motion.section 
        id="hero"
        style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
        className="sticky top-0 z-0 w-full min-h-[75vh] lg:min-h-[85vh] flex flex-col justify-center bg-[#FBF7F4] pt-28 pb-16 overflow-hidden"
      >
        {/* Floating Voxel Blocks */}
        <div className="absolute inset-0 pointer-events-none z-0 2xl:max-w-[1600px] 2xl:mx-auto">
          {yellowBlocks.map((block, i) => (
            <YellowBox key={i} size={block.size} pos={block.pos} delay={block.delay} duration={block.duration} />
          ))}
        </div>

        <div className="relative z-10 section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Side: Headline & Introduction */}
              <div className="lg:col-span-7 flex flex-col items-start max-w-2xl">
                <div className="section-eyebrow">
                  <span>CAREERS</span>
                  <div></div>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-csl-text leading-[1.1] tracking-tight mb-4 md:mb-5">
                  Build your career <br />
                  <span className="text-csl-blue">with CSL.</span>
                </h1>

                <p className="text-csl-muted font-medium text-sm sm:text-base md:text-lg leading-relaxed mb-6 md:mb-8 max-w-xl">
                  Creator Space Lab offers opportunities for people passionate about technology, continuous learning, professional development, and real-world work across our core multidisciplinary teams.
                </p>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <a
                    href="#openings"
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-csl-deep-blue to-csl-blue text-white px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm md:text-base shadow-lg hover:shadow-csl-blue/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer"
                  >
                    <span>Explore Open Roles</span>
                    <ArrowDown className="w-4 h-4" />
                  </a>

                  <a
                    href="#apply-form"
                    className="inline-flex items-center justify-center gap-2 bg-white border border-csl-gold/40 text-csl-text hover:text-csl-blue hover:border-csl-blue px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm md:text-base transition-all duration-300 cursor-pointer shadow-xs"
                  >
                    <span>General Application</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right Side: Careers at a Glance Card */}
              <div className="lg:col-span-5 w-full">
                <div className="relative bg-white/90 backdrop-blur-md border border-csl-gold/35 rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-7 shadow-lg shadow-csl-blue/5 overflow-hidden">
                  {/* Decorative subtle CSL tint */}
                  <div className="absolute top-0 right-0 w-44 h-44 bg-csl-blue/5 rounded-full blur-2xl pointer-events-none -mr-10 -mt-10" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-csl-gold/10 rounded-full blur-xl pointer-events-none -ml-8 -mb-8" />

                  {/* Card Title */}
                  <div className="relative z-10 flex items-center justify-between pb-3.5 mb-3.5 md:pb-4 md:mb-4 border-b border-csl-gold/25">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-csl-blue/10 flex items-center justify-center text-csl-blue">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <h3 className="font-extrabold text-base sm:text-lg text-csl-text tracking-tight">
                        Careers at a Glance
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Hiring Active
                    </span>
                  </div>

                  {/* Compact Info Rows */}
                  <div className="relative z-10 flex flex-col divide-y divide-csl-gold/20 text-xs sm:text-sm">
                    {/* Row 1: Open Roles */}
                    <div className="flex items-center justify-between py-2.5 md:py-3">
                      <span className="text-csl-muted font-semibold">Open Roles</span>
                      <span className="font-extrabold text-csl-text text-right">
                        {careerPositions.length} Positions ({totalOpenings} Openings)
                      </span>
                    </div>

                    {/* Row 2: Interns / Freshers */}
                    <div className="flex items-center justify-between py-2.5 md:py-3">
                      <span className="text-csl-muted font-semibold">Interns / Freshers</span>
                      <span className="font-extrabold text-csl-blue text-right">
                        Eligible & Encouraged
                      </span>
                    </div>

                    {/* Row 3: Location */}
                    <div className="flex items-center justify-between py-2.5 md:py-3">
                      <span className="text-csl-muted font-semibold">Location</span>
                      <span className="font-extrabold text-csl-text text-right flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-csl-blue inline" />
                        Medavakkam, Chennai
                      </span>
                    </div>

                    {/* Row 4: Domain */}
                    <div className="flex items-center justify-between py-2.5 md:py-3">
                      <span className="text-csl-muted font-semibold">Domain</span>
                      <span className="font-extrabold text-csl-text text-right">
                        Tech • Digital • HR • Business
                      </span>
                    </div>

                    {/* Row 5: Work Format */}
                    <div className="flex items-center justify-between pt-2.5 md:pt-3">
                      <span className="text-csl-muted font-semibold">Environment</span>
                      <span className="font-extrabold text-csl-text text-right">
                        Collaborative & Hands-on
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ==================================================
            FOREGROUND SLIDING CONTENT WRAPPER
           ================================================== */}
        <div className="relative z-10 bg-csl-bg shadow-[0_-25px_60px_rgba(0,0,0,0.06)] border-t border-csl-gold/20">
          
          {/* ==================================================
              2. CURRENT OPENINGS SECTION (WITH DETAILED EXPANDABLE JDS)
             ================================================== */}
          <section id="openings" className="relative w-full py-12 md:py-16 lg:py-24 section-container">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10 lg:mb-12">
              <div>
                <div className="section-eyebrow">
                  <span>CURRENT OPENINGS</span>
                  <div></div>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-csl-text section-heading tracking-tight mb-2.5">
                  Open roles. Apply directly.
                </h2>
                <p className="text-csl-muted font-medium text-xs sm:text-sm md:text-base section-subheading max-w-xl">
                  Explore our official openings below. Click any role or "View Details" to inspect the job description, key responsibilities, and required qualifications.
                </p>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {categoryTabs.map((tab) => {
                  const isActive = selectedCategory === tab;
                  const count = tab === 'All Roles' 
                    ? careerPositions.length 
                    : careerPositions.filter(p => p.category === tab).length;

                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setSelectedCategory(tab)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-csl-blue text-white shadow-sm shadow-csl-blue/20'
                          : 'bg-white/80 text-csl-text border border-csl-gold/25 hover:border-csl-gold hover:text-csl-blue'
                      }`}
                    >
                      <span>{tab}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                          isActive ? 'bg-white/20 text-white' : 'bg-csl-gold/15 text-csl-text'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Grouped Job-List / Table Presentation */}
            <div className="bg-white/90 backdrop-blur-sm border border-csl-gold/30 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden">
              {/* Desktop Table Header (1024px+) */}
              <div className="hidden lg:grid grid-cols-12 gap-4 px-7 py-4 bg-[#FAF7F2] border-b border-csl-gold/25 text-xs font-bold text-csl-muted uppercase tracking-wider items-center">
                <div className="col-span-5">Role & Department</div>
                <div className="col-span-3">Experience / Eligibility</div>
                <div className="col-span-2 text-center">Vacancies</div>
                <div className="col-span-2 text-right">Action</div>
              </div>

              {/* Rows List */}
              <div className="divide-y divide-csl-gold/20">
                {filteredPositions.map((pos) => {
                  const Icon = pos.icon;
                  const isExpanded = expandedPositionId === pos.id;

                  return (
                    <div
                      key={pos.id}
                      className="p-4 sm:p-5 md:p-6 lg:px-7 lg:py-5 hover:bg-[#FAF8F5]/80 transition-colors duration-200"
                    >
                      {/* Desktop Full 12-Column Row (lg: 1024px+) */}
                      <div className="hidden lg:grid grid-cols-12 gap-4 items-center">
                        {/* Col 5: Role & Icon & Department */}
                        <div className="col-span-5 flex items-center gap-3 pr-2">
                          <div className="w-11 h-11 rounded-xl bg-csl-blue/10 border border-csl-blue/20 text-csl-blue flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5 stroke-[1.8]" />
                          </div>
                          <div className="min-w-0">
                            <button
                              type="button"
                              onClick={() => toggleExpandPosition(pos.id)}
                              className="font-extrabold text-base text-csl-text hover:text-csl-blue transition-colors text-left flex items-center gap-1.5 group/title cursor-pointer leading-snug"
                            >
                              <span className="truncate">{pos.title}</span>
                              <ChevronDown
                                className={`w-4 h-4 text-csl-muted shrink-0 transition-transform duration-200 group-hover/title:text-csl-blue ${
                                  isExpanded ? 'rotate-180 text-csl-blue' : ''
                                }`}
                              />
                            </button>
                            <span className="text-xs font-medium text-csl-muted block">
                              {pos.category}
                            </span>
                          </div>
                        </div>

                        {/* Col 3: Experience / Gender */}
                        <div className="col-span-3 flex flex-wrap items-center gap-1.5">
                          {pos.experience && (
                            <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold bg-[#F4EFE6] text-csl-text border border-csl-gold/20 max-w-full truncate">
                              {pos.experience}
                            </span>
                          )}
                          {pos.gender && (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-csl-blue/10 text-csl-blue border border-csl-blue/20 whitespace-nowrap">
                              {pos.gender}
                            </span>
                          )}
                          {!pos.experience && !pos.gender && (
                            <span className="text-xs font-medium text-csl-muted">
                              Not specified
                            </span>
                          )}
                        </div>

                        {/* Col 2: Openings / Vacancies */}
                        <div className="col-span-2 text-center">
                          {pos.vacancies ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              {pos.vacancies}
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-csl-bg text-csl-muted border border-csl-gold/20 whitespace-nowrap">
                              Not specified
                            </span>
                          )}
                        </div>

                        {/* Col 2: Actions (Details & Apply Now) */}
                        <div className="col-span-2 flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => toggleExpandPosition(pos.id)}
                            className="px-3 py-2 rounded-xl text-xs font-bold text-csl-muted hover:text-csl-blue hover:bg-csl-blue/5 transition-all cursor-pointer whitespace-nowrap"
                          >
                            {isExpanded ? 'Hide' : 'Details'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleApplyClick(pos.title)}
                            className="inline-flex items-center justify-center gap-1 px-4 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-csl-deep-blue to-csl-blue text-white shadow-xs hover:shadow-md hover:shadow-csl-blue/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                          >
                            <span>Apply</span>
                          </button>
                        </div>
                      </div>

                    {/* Mobile & Tablet (iPad Mini) Clean Stacked Layout (<1024px) */}
                    <div className="flex flex-col lg:hidden gap-3.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-csl-blue/10 border border-csl-blue/20 text-csl-blue flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5 stroke-[1.8]" />
                          </div>
                          <div>
                            <h3 className="font-extrabold text-base md:text-lg text-csl-text leading-tight">
                              {pos.title}
                            </h3>
                            <span className="text-xs font-medium text-csl-muted">
                              {pos.category}
                            </span>
                          </div>
                        </div>

                        {pos.vacancies ? (
                          <span className="inline-flex items-center gap-1 md:gap-1.5 px-2.5 md:px-3 py-1 rounded-full text-[11px] md:text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            {pos.vacancies}
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 md:px-3 py-1 rounded-full text-[11px] md:text-xs font-semibold bg-csl-bg text-csl-muted border border-csl-gold/20 shrink-0">
                            Not specified
                          </span>
                        )}
                      </div>

                      {(pos.experience || pos.gender) && (
                        <div className="flex items-center justify-between bg-[#FAF7F2] p-2.5 md:p-3 rounded-xl border border-csl-gold/20 text-xs md:text-sm gap-2">
                          <span className="text-csl-muted font-bold uppercase tracking-wider text-[10px] md:text-xs">
                            Experience / Eligibility
                          </span>
                          <div className="flex items-center gap-1.5 flex-wrap justify-end">
                            {pos.experience && (
                              <span className="font-extrabold text-csl-text">
                                {pos.experience}
                              </span>
                            )}
                            {pos.gender && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-csl-blue/10 text-csl-blue border border-csl-blue/20">
                                {pos.gender}
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => toggleExpandPosition(pos.id)}
                          className="py-2.5 md:py-3 px-3 md:px-4 rounded-xl font-bold text-xs md:text-sm bg-white border border-csl-gold/35 text-csl-text hover:text-csl-blue flex items-center justify-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                        >
                          <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
                          <ChevronDown className={`w-3.5 h-3.5 md:w-4 md:h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleApplyClick(pos.title)}
                          className="py-2.5 md:py-3 px-4 rounded-xl font-bold text-xs md:text-sm bg-gradient-to-r from-csl-deep-blue to-csl-blue text-white flex items-center justify-center gap-1.5 shadow-xs cursor-pointer active:scale-[0.99] hover:shadow-md transition-all"
                        >
                          <span>Apply Now</span>
                          <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Expandable Accordion: Full Official JD Details */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 pt-5 border-t border-csl-gold/25 bg-[#FCFAF6] rounded-2xl p-5 sm:p-7 flex flex-col gap-6">
                            {!pos.summary &&
                              (!pos.responsibilities || pos.responsibilities.length === 0) &&
                              (!pos.skills || pos.skills.length === 0) &&
                              (!pos.qualifications || pos.qualifications.length === 0) && (
                                <p className="text-xs sm:text-sm text-csl-muted font-medium leading-relaxed">
                                  Detailed job description is not specified for this position. Please apply or contact our HR team for more information.
                                </p>
                              )}

                            {/* Job Summary */}
                            {pos.summary && (
                              <div>
                                <span className="text-xs font-bold text-csl-blue uppercase tracking-wider block mb-1.5">
                                  About the Role
                                </span>
                                <p className="text-xs sm:text-sm text-csl-text font-medium leading-relaxed">
                                  {pos.summary}
                                </p>
                              </div>
                            )}

                            {/* Full-time Opportunity Callout if present */}
                            {pos.opportunity && (
                              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3.5 flex items-start gap-2.5">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                <div className="text-xs sm:text-sm font-semibold text-emerald-900 leading-snug">
                                  <span className="font-extrabold">Full-Time Opportunity: </span>
                                  {pos.opportunity}
                                </div>
                              </div>
                            )}

                            {/* Key Responsibilities */}
                            {pos.responsibilities && pos.responsibilities.length > 0 && (
                              <div>
                                <span className="text-xs font-bold text-csl-text uppercase tracking-wider block mb-2.5">
                                  Key Responsibilities
                                </span>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs sm:text-sm text-csl-muted font-medium">
                                  {pos.responsibilities.map((resp, rIdx) => (
                                    <li key={rIdx} className="flex items-start gap-2">
                                      <span className="w-1.5 h-1.5 rounded-full bg-csl-blue mt-1.5 shrink-0" />
                                      <span className="leading-relaxed text-csl-text/90">{resp}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Required Skills */}
                            {pos.skills && pos.skills.length > 0 && (
                              <div>
                                <span className="text-xs font-bold text-csl-text uppercase tracking-wider block mb-2.5">
                                  Required Skills
                                </span>
                                <div className="flex flex-wrap gap-2">
                                  {pos.skills.map((skill, sIdx) => (
                                    <span
                                      key={sIdx}
                                      className="px-3 py-1.5 rounded-xl bg-white border border-csl-gold/30 text-xs font-bold text-csl-text shadow-2xs"
                                    >
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Qualifications, What We Offer & Structure */}
                            {((pos.qualifications && pos.qualifications.length > 0) ||
                              (pos.offer && pos.offer.length > 0) ||
                              pos.internshipStructure) && (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-csl-gold/20">
                                {/* Qualifications */}
                                {pos.qualifications && pos.qualifications.length > 0 && (
                                  <div>
                                    <span className="text-xs font-bold text-csl-text uppercase tracking-wider block mb-1.5">
                                      Educational Qualifications
                                    </span>
                                    <ul className="flex flex-col gap-1.5 text-xs sm:text-sm text-csl-muted font-medium">
                                      {pos.qualifications.map((qual, qIdx) => (
                                        <li key={qIdx} className="flex items-start gap-2">
                                          <GraduationCap className="w-4 h-4 text-csl-blue shrink-0 mt-0.5" />
                                          <span className="leading-snug text-csl-text/90">{qual}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}

                                {/* What We Offer */}
                                {pos.offer && pos.offer.length > 0 && (
                                  <div>
                                    <span className="text-xs font-bold text-csl-text uppercase tracking-wider block mb-1.5">
                                      What We Offer
                                    </span>
                                    <ul className="flex flex-col gap-1.5 text-xs sm:text-sm text-csl-muted font-medium">
                                      {pos.offer.map((item, oIdx) => (
                                        <li key={oIdx} className="flex items-start gap-2">
                                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                          <span className="leading-snug text-csl-text/90">{item}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}

                                {/* Internship Structure */}
                                {pos.internshipStructure && (
                                  <div>
                                    <span className="text-xs font-bold text-csl-text uppercase tracking-wider block mb-1.5">
                                      Internship Structure
                                    </span>
                                    <div className="flex flex-col gap-2 text-xs sm:text-sm text-csl-muted font-medium">
                                      <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-csl-gold shrink-0" />
                                        <span className="text-csl-text/90">
                                          <strong className="text-csl-text">Duration:</strong> {pos.internshipStructure.duration}
                                        </span>
                                      </div>
                                      {pos.internshipStructure.stages && pos.internshipStructure.stages.length > 0 && (
                                        <ul className="flex flex-col gap-1 pl-6 list-disc list-outside text-csl-text/85 text-xs sm:text-[13px]">
                                          {pos.internshipStructure.stages.map((stage, stIdx) => (
                                            <li key={stIdx}>{stage}</li>
                                          ))}
                                        </ul>
                                      )}
                                      {pos.internshipStructure.note && (
                                        <p className="text-[11px] sm:text-xs text-csl-muted italic pt-1">
                                          <strong className="text-csl-text not-italic font-bold">Note: </strong>
                                          {pos.internshipStructure.note}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                )}
                              </div>
                            )}

                            {/* Bottom Apply Bar in expanded view */}
                            <div className="flex items-center justify-between pt-3 border-t border-csl-gold/20 flex-wrap gap-3">
                              <span className="text-xs font-semibold text-csl-muted">
                                Ready to join? Submit your details directly to our recruitment team.
                              </span>
                              <button
                                type="button"
                                onClick={() => handleApplyClick(pos.title)}
                                className="inline-flex items-center gap-2 bg-gradient-to-r from-csl-deep-blue to-csl-blue text-white px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                              >
                                <span>Apply for {pos.title}</span>
                                <ArrowRight className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================================================
            3. CONCISE CSL CAREER ADVANTAGE HIGHLIGHTS
           ================================================== */}
        <section className="relative w-full py-12 md:py-16 border-t border-csl-gold/20 bg-[#FAF7F2]/60">
          <div className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/80 border border-csl-gold/30 rounded-2xl p-6 shadow-xs flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-csl-blue/10 flex items-center justify-center text-csl-blue shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-csl-text text-base mb-1">
                    Continuous Learning
                  </h4>
                  <p className="text-xs text-csl-muted leading-relaxed">
                    Access to structured mentorship, training materials, and workshops across modern digital skills.
                  </p>
                </div>
              </div>

              <div className="bg-white/80 border border-csl-gold/30 rounded-2xl p-6 shadow-xs flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-csl-blue/10 flex items-center justify-center text-csl-blue shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-csl-text text-base mb-1">
                    Collaborative Culture
                  </h4>
                  <p className="text-xs text-csl-muted leading-relaxed">
                    Work directly with cross-functional teams in technology, marketing, human resources, and business growth.
                  </p>
                </div>
              </div>

              <div className="bg-white/80 border border-csl-gold/30 rounded-2xl p-6 shadow-xs flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-csl-blue/10 flex items-center justify-center text-csl-blue shrink-0">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-csl-text text-base mb-1">
                    Direct Impact
                  </h4>
                  <p className="text-xs text-csl-muted leading-relaxed">
                    Engage with genuine client deliverables and educational initiatives from day one.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================
            4. RESTORED ORIGINAL FULL-PAGE APPLICATION FORM
           ================================================== */}
        <section 
          id="apply-form" 
          className="relative w-full py-16 md:py-24 border-t border-csl-gold/20 bg-gradient-to-b from-transparent via-[#F7F4EE]/60 to-[#F2EDE3]/50"
        >
          <div className="section-container">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
              <div className="section-eyebrow justify-center">
                <span>DIRECT APPLICATION</span>
                <div></div>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-csl-text section-heading tracking-tight mb-4">
                Submit Your Application
              </h2>
              <p className="text-csl-muted font-medium text-sm sm:text-base section-subheading">
                Prefer to apply right here? Fill out the form below to forward your profile directly to our recruitment team.
              </p>
            </div>

            {/* Layout: Main Form Box + Contact Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-10 items-start max-w-5xl mx-auto">
              {/* Application Form Box */}
              <div className="relative overflow-hidden bg-white/90 backdrop-blur-sm border border-csl-gold/30 rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm w-full">
                <CareerApplicationForm
                  initialPosition={selectedPosition}
                  positions={positionDropdownOptions}
                  context="full-page"
                />
              </div>

              {/* Sidebar: Recruitment & Office Details */}
              <div className="flex flex-col gap-4 w-full">
                {/* Office Info Card */}
                <div className="relative overflow-hidden bg-gradient-to-br from-csl-deep-blue via-[#062B82] to-csl-blue backdrop-blur-sm border border-csl-gold/30 rounded-2xl p-5 sm:p-6 flex items-start gap-4 shadow-md text-white">
                  <MapPin 
                    className="absolute -right-4 -bottom-4 w-28 h-28 text-white/10 pointer-events-none" 
                    strokeWidth={2.5}
                  />

                  <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/25 text-white flex items-center justify-center shrink-0 relative z-10 shadow-sm">
                    <MapPin className="w-5 h-5 stroke-[1.75]" />
                  </div>

                  <div className="flex flex-col relative z-10">
                    <h4 className="text-base font-bold text-white mb-1">
                      Office Location
                    </h4>
                    <p className="text-xs font-medium text-white/85 leading-relaxed">
                      Creator Space Lab, <br />
                      11/330, Perumbakkam Main Rd, <br />
                      Next to eagle mobiles, <br />
                      Opp. to AIMORE TECHNOLOGIES, <br />
                      Medavakkam, <br />
                      Tamil Nadu, India - 600 100
                    </p>
                  </div>
                </div>

                {/* HR Contacts Card */}
                <div className="relative overflow-hidden bg-white/80 border border-csl-gold/30 rounded-2xl p-5 sm:p-6 flex items-start gap-4 shadow-sm">
                  <div className="w-11 h-11 rounded-xl bg-csl-blue/10 border border-csl-blue/20 text-csl-blue flex items-center justify-center shrink-0 shadow-xs">
                    <Mail className="w-5 h-5 stroke-[1.75]" />
                  </div>

                  <div className="flex flex-col">
                    <h4 className="text-base font-bold text-csl-text mb-1">
                      Recruitment Contact
                    </h4>
                    <div className="flex flex-col gap-1 text-xs sm:text-sm font-semibold text-csl-text">
                      <a
                        href="mailto:careers@creatorspacelab.org.in"
                        className="text-xs sm:text-[12.5px] lg:text-[11.5px] xl:text-sm font-semibold text-csl-text hover:text-csl-blue transition-colors [overflow-wrap:anywhere] leading-snug"
                      >
                        careers@creatorspacelab.org.in
                      </a>
                                          
                      <a
                        href="mailto:hr@creatorspacelab.org.in"
                        className="hover:text-csl-blue transition-colors break-words"
                      >
                        hr@creatorspacelab.org.in
                      </a>
                      <a
                        href="mailto:hr.info@creatorspacelab.org.in"
                        className="hover:text-csl-blue transition-colors break-words"
                      >
                        hr.info@creatorspacelab.org.in
                      </a>
                    </div>
                  </div>
                </div>

                {/* WhatsApp & Phone Card */}
                <div className="relative overflow-hidden bg-white/80 border border-csl-gold/30 rounded-2xl p-5 sm:p-6 flex items-start gap-4 shadow-sm">
                  <div className="w-11 h-11 rounded-xl bg-csl-blue/10 border border-csl-blue/20 text-csl-blue flex items-center justify-center shrink-0 shadow-xs">
                    <Phone className="w-5 h-5 stroke-[1.75]" />
                  </div>

                  <div className="flex flex-col">
                    <h4 className="text-base font-bold text-csl-text mb-1">
                      Direct Helplines
                    </h4>
                    <div className="flex flex-col gap-1 text-xs sm:text-sm font-semibold text-csl-text">
                      <a
                        href="https://wa.me/918056052806"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-csl-blue transition-colors"
                      >
                        +91 80560 52806
                      </a>
                      <a
                        href="https://wa.me/919500802806"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-csl-blue transition-colors"
                      >
                        +91 95008 02806
                      </a>
                      <a
                        href="https://wa.me/919500802806"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-csl-blue transition-colors"
                      >
                        +91 96801 00306
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* Career Application Modal (Triggered by Apply Now buttons) */}
      <CareerModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        initialPosition={selectedPosition}
        positions={positionDropdownOptions}
      />
    </div>
  );
}

export default CareersPage;
