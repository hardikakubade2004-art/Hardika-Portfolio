/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO DATA (src/data/portfolioData.js)
 * ============================================================================
 * Edit this single file to update your personal information, projects,
 * Figma designs, achievements, certifications, workshops, and contact links.
 *
 * Guidelines for updating:
 * - For unavailable links, images, or PDFs, use "" (empty string) or null.
 *   Unavailable buttons will hide automatically so no broken links appear.
 * - Add new items to arrays (projects, figmaDesigns, achievements, etc.)
 *   following the exact structure of existing items, and the UI updates
 *   automatically.
 * - Put image files inside public/assets/... and reference them starting with
 *   "/assets/..." (for example: "/assets/projects/safehaven/cover.png").
 * ============================================================================
 */

export const personalInfo = {
  fullName: 'Hardika Dinesh Kubade',
  displayName: 'Hardika Kubade',
  firstName: 'HARDIKA',
  lastName: 'KUBADE.',
  greeting: "HELLO, I'M",
  headline: 'Aspiring Frontend Developer | Creative Problem Solver | UI/UX Enthusiast',
  rotatingRoles: [
    'Aspiring Frontend Developer',
    'Creative Problem Solver',
    'UI/UX Enthusiast',
  ],
  tagline: 'Where creativity meets code.',
  availabilityText: 'Available for opportunities',
  availabilityDetail: 'Open to internships and entry-level opportunities.',
  location: 'Navi Mumbai, Maharashtra, India',
  email: 'hardika.kubade@gmail.com',
  currentEducationBadge: 'Master of Computer Applications (MCA)',
  // Replace this path if you upload a new portrait in public/assets/profile/
  profileImage: '/assets/profile/my_img.jpeg',
  profileAlt: 'Portrait of Hardika Kubade in a navy-blue formal blazer, white shirt, and round glasses',
  // Replace this path if you upload an updated resume PDF in public/resume/
  resumePath: '/resume/Hardika_Kubade_UI_Resume.pdf',
  resumeFileName: 'Hardika_Kubade_UI_Resume.pdf',
  introParagraphs: [
    'I am an aspiring software developer passionate about building responsive, intuitive web interfaces and translating thoughtful UI/UX design into reliable, clean code.',
    'With a background in computer applications and a curiosity for modern web technologies, I enjoy bridging the gap between design and development to create meaningful digital experiences.',
  ],
  social: {
    github: 'https://github.com/hardikakubade2004',
    linkedin: 'https://www.linkedin.com/in/hardikakubade/',
    email: 'mailto:hardika.kubade@gmail.com',
  },
  careerInterests: [
    'Frontend Development',
    'Software Development',
    'UI/UX Design',
    'Web Development',
    'Creative Problem-Solving',
  ],
};

export const aboutData = {
  heading: 'A Little About Me.',
  subheading: 'Curiosity. Creativity. Code.',
  paragraphs: [
    "Hello! I'm Hardika Kubade, an MCA student and aspiring frontend developer with a strong interest in UI/UX design, software development, and creative problem-solving.",
    'I enjoy creating digital experiences that are visually engaging, functional, responsive, and easy to use. My interests include frontend development, interface design, wireframing, prototyping, and transforming ideas into meaningful web applications.',
    'With an academic background in computer applications, I am continuously developing my technical knowledge while exploring how thoughtful design and clean code can work together to solve real-world problems.',
    "I believe that great digital experiences are built through curiosity, attention to detail, continuous learning, and an understanding of users' needs.",
    'I am currently looking for opportunities where I can contribute my creativity, strengthen my development skills, collaborate with others, and grow as a software professional.',
  ],
  interestCards: [
    {
      id: 'frontend',
      title: 'Frontend Development',
      description: 'Building responsive and intuitive web interfaces.',
      icon: 'Code2',
    },
    {
      id: 'uiux',
      title: 'UI/UX Design',
      description: 'Creating user-centered and visually engaging experiences.',
      icon: 'Palette',
    },
    {
      id: 'problem-solving',
      title: 'Creative Problem-Solving',
      description: 'Exploring practical and innovative solutions.',
      icon: 'Lightbulb',
    },
    {
      id: 'learning',
      title: 'Continuous Learning',
      description: 'Developing new skills and exploring modern technologies.',
      icon: 'Sparkles',
    },
  ],
};

export const skillsData = {
  heading: 'My Tech Stack & Creative Toolkit',
  subheading: 'The technologies, tools, and design principles I explore to bring ideas to life.',
  categories: [
    {
      id: 'uiux-core',
      title: 'UI/UX Design & Research',
      levelLabel: 'Core Design Focus',
      description: 'Human-centered design workflows from discovery to interactive prototyping.',
      icon: 'Figma',
      accent: 'cyan',
      items: [
        'Figma',
        'User Research',
        'Wireframing',
        'Prototyping',
        'User Personas',
        'User Journeys',
        'Usability Testing',
      ],
    },
    {
      id: 'visual-systems',
      title: 'Visual Design & Systems',
      levelLabel: 'Core Design Focus',
      description: 'Structured visual craft, scalable UI components, and accessible interfaces.',
      icon: 'Layers',
      accent: 'teal',
      items: [
        'Color Theory',
        'Typography',
        'Layout and Spacing',
        'Visual Hierarchy',
        'Accessibility',
        'Responsive UI Design',
        'Components',
        'Auto Layout',
        'Reusable UI Elements',
      ],
    },
    {
      id: 'frontend-dev',
      title: 'Frontend Development',
      levelLabel: 'Developing Frontend Skills',
      description: 'Translating interface concepts into clean, responsive browser experiences.',
      icon: 'Code2',
      accent: 'sky',
      items: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'React.js',
        'Tailwind CSS',
        'Responsive Web Design',
      ],
    },
    {
      id: 'academic-tech',
      title: 'Academic Project Stack',
      levelLabel: 'Explored in Academic Projects',
      description: 'Backend and data technologies applied in coursework and academic builds.',
      icon: 'Database',
      accent: 'mint',
      items: ['Java', 'Spring Boot', 'REST APIs', 'H2 Database'],
    },
    {
      id: 'tools-workflow',
      title: 'Development Tools',
      levelLabel: 'Daily Environment',
      description: 'Essential tools for version control, authoring, and collaboration.',
      icon: 'Terminal',
      accent: 'cyan',
      items: ['GitHub', 'Visual Studio Code'],
    },
    {
      id: 'professional-skills',
      title: 'Professional Skills',
      levelLabel: 'Collaboration & Mindset',
      description: 'How I approach challenges, user empathy, and team projects.',
      icon: 'Users',
      accent: 'teal',
      items: [
        'Creative Thinking',
        'Problem-Solving',
        'User-Centered Design',
        'Team Collaboration',
      ],
    },
  ],
};

export const educationData = {
  heading: 'My Academic Journey',
  subheading: 'Building a foundation for a career in technology.',
  items: [
    {
      id: 'mca',
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Bharati Vidyapeeth Institute of Management and Information Technology, Navi Mumbai',
      period: '2025 – 2027',
      resultLabel: 'Status',
      resultValue: 'Currently Pursuing',
      isCurrent: true,
      highlights: [
        'Deepening foundations in software engineering, web technologies, and user-centered design.',
      ],
    },
    {
      id: 'bca',
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Dr. D.Y. Patil Arts, Commerce and Science College, Pimpri, Pune',
      period: '2022 – 2025',
      resultLabel: 'CGPA',
      resultValue: '8.36',
      isCurrent: false,
      highlights: [
        'Built strong fundamentals in programming, databases, and full-stack academic projects.',
      ],
    },
    {
      id: 'hsc',
      degree: 'Higher Secondary – PCB',
      institution: 'Shri Pancham Khemraj Mahavidyalay, Sawantwadi',
      period: '2020 – 2022',
      resultLabel: 'Percentage',
      resultValue: '67%',
      isCurrent: false,
      highlights: [],
    },
    {
      id: 'ssc',
      degree: 'Secondary School',
      institution: 'Milagris High School, Sawantwadi',
      period: '2019 – 2020',
      resultLabel: 'Percentage',
      resultValue: '80%',
      isCurrent: false,
      highlights: [],
    },
  ],
};

/**
 * TECHNICAL PROJECTS
 * Add screenshots into public/assets/projects/<project-folder>/ and list them
 * in the `screenshots` array (e.g., [{ src: '/assets/projects/safehaven/cover.png', caption: 'Dashboard' }]).
 * Add `githubUrl` and `liveUrl` when published; leave as '' to keep buttons hidden.
 */
export const projectsData = {
  heading: 'Selected Works.',
  subheading: 'Turning ideas into functional and meaningful digital experiences.',
  items: [
    {
      id: 'safehaven',
      number: '01',
      name: 'SafeHaven',
      fullTitle: 'SafeHaven – Intelligent Disaster Relief & Emergency Coordination Platform',
      category: 'Web Application | Social Impact | UI/UX',
      projectType: 'Academic Project',
      description:
        'SafeHaven is a disaster relief and emergency coordination platform designed to make important disaster-related information more accessible. It combines interactive dashboards, disaster alerts, shelter information, and emergency assistance features through a user-friendly interface.',
      problemStatement:
        'During emergencies, accessing relevant disaster information and nearby relief resources can be difficult. SafeHaven aims to simplify access to this information through a centralized and intuitive digital platform.',
      solution:
        'Designed and structured a unified emergency portal featuring an interactive map of India, color-coded risk zones, live weather context, shelter discovery, multilingual support, and streamlined help-request flows.',
      features: [
        'Interactive map of India',
        'Color-coded disaster risk indicators',
        'Live weather information',
        'Disaster information and alerts',
        'Nearby shelter discovery',
        'Emergency assistance requests',
        'Volunteer coordination',
        'Multilingual interface',
        'Informative dashboards',
      ],
      designFocus: [
        'Accessible information presentation',
        'Clear emergency risk indicators',
        'Simplified navigation',
        'Consistent UI components',
        'Reduced complexity during emergency situations',
      ],
      technologies: [
        'Java',
        'Spring Boot',
        'HTML',
        'CSS',
        'JavaScript',
        'REST APIs',
        'H2 Database',
      ],
      contribution:
        'Led interface architecture, user-flow design for shelter lookup and emergency requests, multilingual layout accessibility, and consistent component styling alongside Spring Boot REST API integration.',
      learningOutcomes: [
        'Designing calm, scannable, high-clarity interfaces for high-stress emergency scenarios.',
        'Structuring multi-language UI flows and consistent dashboard component hierarchies.',
        'Connecting frontend views cleanly with Java Spring Boot REST endpoints and H2 data.',
      ],
      conceptPreviewType: 'safehaven',
      screenshots: [],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'ridecompare',
      number: '02',
      name: 'RideCompare',
      fullTitle: 'RideCompare – Intelligent Ride Aggregation & Recommendation Platform',
      category: 'Frontend Development | Mobility | UI/UX',
      projectType: 'Academic / Personal Project',
      description:
        'RideCompare is a ride comparison platform designed to simplify travel decisions by presenting ride options through an intuitive interface with clear pricing information, route visualization, and estimated travel times.',
      problemStatement:
        'Comparing prices and ride options across multiple transportation providers can be time-consuming. RideCompare explores a centralized and visually organized approach to simplify this process.',
      solution:
        'Created a clean, map-centered comparison interface where commuters can select pickup and drop-off points, inspect route distance and ETA estimates, and scan structured comparison cards highlighting best-value recommendations.',
      features: [
        'Pickup and destination selection',
        'Ride fare comparison interface',
        'Interactive map-based layout',
        'Route visualization',
        'Distance and travel-time estimates',
        'Visually structured comparison cards',
        'Best-value ride recommendations',
        'Responsive user interface',
      ],
      designFocus: [
        'Clear pricing hierarchy',
        'Streamlined location selection',
        'Easy-to-understand ride comparison cards',
        'Minimal and intuitive user flows',
        'Responsive design',
      ],
      technologies: ['React.js', 'Tailwind CSS', 'JavaScript'],
      contribution:
        'Designed the end-to-end user flow, fare comparison card hierarchy, and map-first layout, and implemented the responsive frontend components using React.js and Tailwind CSS.',
      learningOutcomes: [
        'Applying visual hierarchy so pricing, ETA, and best-value badges are scannable at a glance.',
        'Building modular, responsive UI cards with React.js and Tailwind CSS.',
        'Designing friction-free location selection and comparison flows across mobile and desktop.',
      ],
      conceptPreviewType: 'ridecompare',
      screenshots: [],
      githubUrl: '',
      liveUrl: '',
    },
  ],
};

/**
 * FIGMA UI DESIGNS GALLERY
 * Replace `coverImage` with paths like "/assets/designs/figma-design-01.png"
 * and set `isConceptPlaceholder: false` once your actual Figma screens and
 * `figmaUrl` / `prototypeUrl` links are added.
 */
export const figmaDesignsData = {
  heading: 'Designed With Purpose.',
  subheading: 'Exploring visual design, intuitive interfaces, and meaningful user experiences.',
  filters: ['All', 'Web Design', 'Mobile UI', 'Dashboard', 'Prototypes'],
  items: [
    {
      id: 'design-safehaven-dashboard',
      title: 'SafeHaven – Emergency Dashboard',
      category: 'Dashboard',
      shortDescription:
        'Illustrative concept exploring high-contrast disaster alert cards, regional risk indicators, and rapid shelter-discovery navigation.',
      tags: ['Dashboard UI', 'Information Hierarchy', 'Accessibility'],
      coverImage: '',
      conceptType: 'safehaven-dashboard',
      isConceptPlaceholder: true,
      figmaUrl: '',
      prototypeUrl: '',
      caseStudyNotes:
        'Designed to test calm visual hierarchy under urgency: clear severity badges, scannable shelter availability cards, and prominent SOS action affordances.',
    },
    {
      id: 'design-ridecompare-web',
      title: 'RideCompare – Ride Selection Interface',
      category: 'Web Design',
      shortDescription:
        'Illustrative concept demonstrating split-pane route visualization alongside structured ride fare and ETA comparison cards.',
      tags: ['Web Interface', 'Pricing Hierarchy', 'Comparison Cards'],
      coverImage: '',
      conceptType: 'ridecompare-web',
      isConceptPlaceholder: true,
      figmaUrl: '',
      prototypeUrl: '',
      caseStudyNotes:
        'Focuses on reducing decision fatigue through clean tabular price alignment, best-value pill callouts, and compact route timeline badges.',
    },
    {
      id: 'design-mobile-ui',
      title: 'Mobile Application Interface',
      category: 'Mobile UI',
      shortDescription:
        'Illustrative mobile-first concept focusing on thumb-friendly navigation, compact cards, and responsive spacing grids.',
      tags: ['Mobile UI', 'Auto Layout', 'Touch Targets'],
      coverImage: '',
      conceptType: 'mobile-ui',
      isConceptPlaceholder: true,
      figmaUrl: '',
      prototypeUrl: '',
      caseStudyNotes:
        'Explores 8pt spacing rhythm, bottom-sheet quick actions, and accessible typographic contrast on compact mobile viewports.',
    },
    {
      id: 'design-interactive-flow',
      title: 'Interactive User Flow',
      category: 'Prototypes',
      shortDescription:
        'Illustrative wireflow concept mapping user journeys from onboarding and search input to confirmation states.',
      tags: ['User Flow', 'Wireframing', 'Prototyping'],
      coverImage: '',
      conceptType: 'user-flow',
      isConceptPlaceholder: true,
      figmaUrl: '',
      prototypeUrl: '',
      caseStudyNotes:
        'Maps core decision nodes, empty states, and feedback loops to validate usability before front-end component implementation.',
    },
  ],
};

/**
 * ACHIEVEMENTS & EXTRACURRICULAR ACTIVITIES
 * Add real event photos into public/assets/achievements/ and set `image`
 * (e.g., "/assets/achievements/technical-fest.jpg").
 */
export const achievementsData = {
  heading: 'Beyond the Classroom.',
  subheading: 'Experiences that have shaped my creativity, teamwork, and leadership.',
  items: [
    {
      id: 'tech-fest',
      title: 'Technical Fest Competition Coordinator',
      category: 'Leadership & Event Management',
      description:
        'Organized and coordinated a technical fest competition at college, managing event planning, participant engagement, and coordination.',
      icon: 'Award',
      image: '',
    },
    {
      id: 'qastech-fair',
      title: 'QAStech Job Fair Volunteer',
      category: 'Volunteering & Professional Engagement',
      description:
        'Volunteered at the QAStech Job Fair, assisting in event operations and coordination between recruiters and students.',
      icon: 'Handshake',
      image: '',
    },
    {
      id: 'manthan-event',
      title: 'Manthan – Event Participation',
      category: 'Teamwork & Event Coordination',
      description:
        'Contributed to the successful execution of a college event through coordination and team collaboration.',
      icon: 'Users',
      image: '',
    },
  ],
};

/**
 * CERTIFICATIONS
 * Add PDF or image certificates into public/assets/certificates/ and set
 * `certificateFile` (e.g., "/assets/certificates/data-analytics-certificate.pdf")
 * or `credentialUrl`. When empty, the "View Certificate" button stays hidden.
 */
export const certificationsData = {
  heading: 'Always Learning.',
  subheading: 'Expanding my knowledge through continuous learning and professional development.',
  items: [
    {
      id: 'nptel-data-analytics',
      title: 'Data Analytics with Python',
      issuer: 'NPTEL',
      category: 'Data Analytics',
      certificateFile: '',
      certificateType: 'pdf', // 'pdf' or 'image'
      credentialUrl: '',
      description:
        'Completed structured coursework exploring Python-based data analysis fundamentals, data handling, and analytical workflows.',
    },
    {
      id: 'nptel-cloud-computing',
      title: 'Cloud Computing',
      issuer: 'NPTEL',
      category: 'Cloud Technology',
      certificateFile: '',
      certificateType: 'pdf', // 'pdf' or 'image'
      credentialUrl: '',
      description:
        'Studied core cloud computing architectures, virtualization concepts, and distributed service models.',
    },
  ],
};

export const workshopsData = {
  heading: 'Workshops & Seminars',
  subheading: 'Focused learning sessions on emerging tools, security practices, and AI fundamentals.',
  items: [
    {
      id: 'genai-workshop',
      title: 'Generative AI Career Workshop',
      type: 'Workshop',
      icon: 'Sparkles',
      description:
        'Explored practical applications of AI tools for resume building, career planning, and skill development while gaining awareness of industry trends and job expectations.',
    },
    {
      id: 'cybersecurity-seminar',
      title: 'Cyber Security Seminar',
      type: 'Seminar',
      icon: 'ShieldCheck',
      description:
        'Learned about common cyber threats, basic security practices, data protection, and the importance of secure systems and ethical hacking.',
    },
    {
      id: 'aiml-seminar',
      title: 'AI & ML Seminar',
      type: 'Seminar',
      icon: 'Cpu',
      description:
        'Gained a basic understanding of artificial intelligence, machine learning, predictive models, and their real-world applications.',
    },
  ],
};

export const contactData = {
  heading: "Let's Build Something Meaningful.",
  supportingParagraphs: [
    "I'm always open to exploring new opportunities, collaborating on creative projects, and connecting with people who share a passion for technology and design.",
    "Whether you have an opportunity, a project idea, or simply want to say hello, I'd love to hear from you.",
  ],
  cards: [
    {
      id: 'github',
      title: 'GitHub',
      description: 'Explore my projects and development journey.',
      href: 'https://github.com/hardikakubade2004',
      handle: 'github.com/hardikakubade2004',
      icon: 'Github',
      external: true,
    },
    {
      id: 'linkedin',
      title: 'LinkedIn',
      description: "Let's connect professionally.",
      href: 'https://www.linkedin.com/in/hardikakubade/',
      handle: 'linkedin.com/in/hardikakubade',
      icon: 'Linkedin',
      external: true,
    },
    {
      id: 'email',
      title: 'Email',
      description: 'Start a conversation.',
      href: 'mailto:hardika.kubade@gmail.com',
      handle: 'hardika.kubade@gmail.com',
      icon: 'Mail',
      external: false,
    },
  ],
};

export const footerData = {
  tagline: 'Designed with curiosity. Built with purpose.',
  roleSummary: 'Aspiring Frontend Developer & UI/UX Enthusiast',
};
