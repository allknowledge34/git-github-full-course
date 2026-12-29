import heroCampus from '../assets/hero-campus.jpg';
import aboutLibrary from '../assets/about-library.jpg';
import campusLife from '../assets/campus-life.jpg';
import facilityLab from '../assets/facility-lab.jpg';
import facilityAuditorium from '../assets/facility-auditorium.jpg';

export const UNIVERSITY_MEDIA = {
  heroCampus,
  aboutLibrary,
  campusLife,
  facilityLab,
  facilityAuditorium,
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Campus Life', href: '#campus-life' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_STATS = [
  { value: '1892', label: 'Year Founded' },
  { value: '94%', label: 'Graduate Placement' },
  { value: '14:1', label: 'Student-to-Faculty Ratio' },
  { value: '65+', label: 'Degree Programs' },
];

export const ABOUT_PILLARS = [
  {
    title: 'Interdisciplinary Inquiry',
    description:
      'Students combine humanities, sciences, and engineering in seminar-sized cohorts guided by active scholars.',
  },
  {
    title: 'Global Perspective',
    description:
      'Partner exchanges with 42 universities across four continents prepare graduates to lead in international contexts.',
  },
  {
    title: 'Lasting Mentorship',
    description:
      'Dedicated faculty advisors work directly with every undergraduate from first-year seminar through capstone thesis.',
  },
];

export const PROGRAM_CATEGORIES = [
  'All',
  'Undergraduate',
  'Graduate',
  'Research',
];

export const PROGRAMS = [
  {
    id: 'cs-ai',
    category: 'Undergraduate',
    degree: 'B.S.',
    title: 'Computer Science & Artificial Intelligence',
    duration: '4 Years',
    school: 'School of Engineering & Computing',
    summary:
      'Rigorous foundations in algorithms, distributed systems, human-centered AI, and ethical software engineering.',
    highlights: [
      'Senior capstone partnered with industry and civic research labs',
      'Direct access to the Robotics & Autonomous Systems studio',
      'Optional accelerated five-year B.S./M.S. pathway',
    ],
    careerPaths: 'Software Engineer, ML Researcher, Systems Architect',
  },
  {
    id: 'architecture',
    category: 'Undergraduate',
    degree: 'B.Arch.',
    title: 'Sustainable Architecture & Urban Design',
    duration: '4 Years',
    school: 'School of Design & Environment',
    summary:
      'Hands-on studio instruction uniting architectural craft, climate-responsive materials, and resilient civic planning.',
    highlights: [
      '24-hour digital fabrication and timber workshop',
      'One-semester urban studio abroad in Copenhagen or Kyoto',
      'Portfolio reviews with practicing principals every term',
    ],
    careerPaths: 'Architectural Designer, Urban Planner, Sustainability Lead',
  },
  {
    id: 'economics',
    category: 'Undergraduate',
    degree: 'B.A.',
    title: 'Economics, Policy & Global Affairs',
    duration: '4 Years',
    school: 'College of Arts & Sciences',
    summary:
      'Quantitative policy analysis paired with history, diplomacy, and ethics to tackle complex economic challenges.',
    highlights: [
      'Data visualization and econometrics lab sequence',
      'Fellowships with municipal agencies and policy institutes',
      'Honors thesis seminar mentored by senior economists',
    ],
    careerPaths: 'Policy Analyst, Economic Consultant, Diplomatic Fellow',
  },
  {
    id: 'biomedical',
    category: 'Graduate',
    degree: 'M.S.',
    title: 'Biomedical Engineering & Diagnostics',
    duration: '2 Years',
    school: 'School of Engineering & Computing',
    summary:
      'Translational engineering for imaging devices, wearable biosensors, and accessible healthcare technologies.',
    highlights: [
      'Wet-lab rotations inside the Northfield Innovation Wing',
      'Clinical immersion alongside regional hospital partners',
      'Patent literacy and medical regulatory coursework',
    ],
    careerPaths: 'Biomedical R&D Engineer, Clinical Systems Specialist',
  },
  {
    id: 'mba',
    category: 'Graduate',
    degree: 'MBA',
    title: 'Executive Management & Social Enterprise',
    duration: '2 Years',
    school: 'School of Business & Leadership',
    summary:
      'Strategic finance, organizational design, and sustainable venture building designed for principled leaders.',
    highlights: [
      'Live consulting engagements with mission-driven founders',
      'Small cohort seminars limited to 36 professionals',
      'Dedicated career coaching and alumni board mentorship',
    ],
    careerPaths: 'Product Director, Operations Leader, Social Founder',
  },
  {
    id: 'climate-phd',
    category: 'Research',
    degree: 'Ph.D.',
    title: 'Climate Systems & Renewable Energy',
    duration: '4–5 Years',
    school: 'Graduate School of Research',
    summary:
      'Fully funded doctoral research advancing grid-scale storage, atmospheric modeling, and clean energy policy.',
    highlights: [
      'Full tuition fellowship plus annual research stipend',
      'Inter-departmental collaborations across physics and policy',
      'Annual international symposium hosted on the Northfield Quad',
    ],
    careerPaths: 'Principal Scientist, Faculty Researcher, Energy Strategist',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'faculty',
    icon: 'faculty',
    title: 'Distinguished Faculty Mentors',
    description:
      '92% of courses are taught directly by tenured or tenure-track professors—never large anonymous lecture halls.',
  },
  {
    id: 'research',
    icon: 'research',
    title: 'Undergraduate Research Funding',
    description:
      'Over $4.2M awarded annually in stipends supporting student-led field work, prototypes, and published papers.',
  },
  {
    id: 'careers',
    icon: 'careers',
    title: 'Lifelong Career Outcomes',
    description:
      '94% of recent graduates secure career roles or top graduate placements within six months of commencement.',
  },
  {
    id: 'aid',
    icon: 'aid',
    title: 'Accessible Merit & Need Aid',
    description:
      'Transparent scholarship packages ensure talented scholars can focus on discovery rather than tuition burden.',
  },
];

export const CAMPUS_LIFE_HIGHLIGHTS = [
  { value: '120+', label: 'Student Clubs & Societies' },
  { value: '18', label: 'Collegiate Athletic Teams' },
  { value: '9', label: 'Residential Quad Communities' },
  { value: '300+', label: 'Annual Concerts, Talks & Exhibitions' },
];

export const CAMPUS_EXPERIENCES = [
  {
    title: 'Residential Commons',
    description:
      'Walkable stone quadrangles unite housing, dining halls, seminar rooms, and faculty residences in one supportive neighborhood.',
  },
  {
    title: 'Arts, Music & Debate',
    description:
      'From chamber ensembles to parliamentary debate and independent film screenings, creative expression thrives every evening.',
  },
  {
    title: 'Athletics & Wellness',
    description:
      'Varsity fields, an indoor aquatic center, trail running clubs, and dedicated counseling support whole-student wellbeing.',
  },
];

export const FACILITIES = [
  {
    id: 'innovation-lab',
    name: 'Alder Science & Innovation Lab',
    tag: 'Engineering & STEM',
    image: facilityLab,
    imageAlt:
      'Sunlit university engineering innovation lab with robotics arm, microscopes, and students collaborating with a professor',
    description:
      'Equipped with robotics prototyping bays, optical microscopy suites, clean benches, and collaborative project studios open seven days a week.',
    specs: ['48,000 sq ft facility', 'Open 7 AM – 11 PM', 'Dedicated lab staff'],
  },
  {
    id: 'auditorium',
    name: 'Whitman Performing Arts & Lecture Hall',
    tag: 'Arts & Symposia',
    image: facilityAuditorium,
    imageAlt:
      'Contemporary timber-paneled university auditorium with tiered deep navy seating and warm recessed lighting',
    description:
      'An acoustically tuned 620-seat hall hosting visiting keynote scholars, commencement ceremonies, orchestral concerts, and annual TEDx forums.',
    specs: ['620 tiered seats', 'Tuned oak acoustics', 'Broadcast studio'],
  },
  {
    id: 'library',
    name: 'Central Research Library & Commons',
    tag: 'Academic Heart',
    image: aboutLibrary,
    imageAlt:
      'Grand double-height university library atrium lined with warm oak bookshelves, arched windows, and collaborative study tables',
    description:
      'Over 1.4 million print and digital volumes, sunlit reading tables, rare-archive consultation rooms, and private group study suites.',
    specs: ['1.4M+ catalog volumes', '24/5 exam hours', 'Digital archives'],
  },
];

export const TESTIMONIALS = [
  {
    id: 'maya',
    quote:
      'My sophomore robotics prototype turned into a published paper because my advisor invited me straight into her lab on day one. Northfield rewards curiosity with genuine trust.',
    name: 'Maya Patel',
    program: 'B.S. Computer Science, Class of 2025',
    initials: 'MP',
  },
  {
    id: 'daniel',
    quote:
      'The seminar conversations feel alive. You debate economics with policy fellows in the morning and attend a student string quartet at Whitman Hall the same evening.',
    name: 'Daniel Okafor',
    program: 'B.A. Economics & Global Affairs, Class of 2024',
    initials: 'DO',
  },
  {
    id: 'elena',
    quote:
      'Choosing Northfield for my graduate work gave me both clinical access and a tight-knit community that championed every milestone of my thesis defense.',
    name: 'Elena Morales',
    program: 'M.S. Biomedical Engineering, Class of 2026',
    initials: 'EM',
  },
];

export const ADMISSION_DEADLINES = [
  { cycle: 'Early Action', date: 'November 1' },
  { cycle: 'Regular Decision', date: 'January 15' },
  { cycle: 'Graduate Priority', date: 'February 1' },
];

export const CONTACT_DETAILS = {
  addressLines: ['400 College Green, Northfield', 'Vermont 05663, United States'],
  phone: '+1 (802) 555-0194',
  email: 'admissions@northfield.edu',
  hours: 'Mon – Fri: 8:30 AM – 5:00 PM EST',
};

export const FOOTER_COLUMNS = [
  {
    heading: 'Academics',
    links: [
      { label: 'Degree Programs', href: '#programs' },
      { label: 'Research & Labs', href: '#facilities' },
      { label: 'Central Library', href: '#about' },
      { label: 'Faculty Mentorship', href: '#why-choose-us' },
    ],
  },
  {
    heading: 'Admissions',
    links: [
      { label: 'Request Information', href: '#admissions' },
      { label: 'Application Deadlines', href: '#admissions' },
      { label: 'Scholarships & Aid', href: '#why-choose-us' },
      { label: 'Visit Campus', href: '#contact' },
    ],
  },
  {
    heading: 'Campus',
    links: [
      { label: 'Student Life', href: '#campus-life' },
      { label: 'Campus Facilities', href: '#facilities' },
      { label: 'Alumni Voices', href: '#testimonials' },
      { label: 'Contact Directory', href: '#contact' },
    ],
  },
];
