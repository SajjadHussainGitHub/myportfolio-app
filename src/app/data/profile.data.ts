import {
  EducationItem,
  ExperienceItem,
  Profile,
  ProjectItem,
  SkillCategory,
} from '../models/profile.models';

export const PROFILE: Profile = {
  name: 'Sajjad Hussain',
  role: 'Senior Software Engineer (Java)',
  summary:
    'Results-driven IT professional with 9+ years of experience delivering enterprise and e-commerce applications using Java/J2EE, Spring Boot, Spring Cloud, and modern architecture patterns.',
  location: 'Dubai, UAE | Nationality: Pakistani',
  email: 'engr.sajad83@gmail.com',
  phone: '+971501342836',
  availability: 'Available for senior engineering and architecture roles',
  resumeUrl: '/resume.pdf',
  socialLinks: [
    { label: 'Email', url: 'mailto:engr.sajad83@gmail.com' },
    { label: 'Phone', url: 'tel:+971501342836' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/' },
    { label: 'GitHub', url: 'https://github.com/' },
  ],
  experiences: [],
  education: [],
  skills: [],
  projects: [],
  settings: {
    darkModeDefault: false,
  },
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Precision Industries, Dubai UAE',
    role: 'Senior Software Engineer (Java)',
    duration: '01/2024 - Present',
    highlights: [
      'Working on enterprise resource planning related services and integrations.',
      'Collaborating with cross-functional teams to analyze and deliver scalable system solutions.',
    ],
  },
  {
    company: 'Avanza Solutions (Fintech), Karachi Pakistan',
    role: 'Senior Software Engineer',
    duration: '09/2022 - 01/2024',
    highlights: [
      'Worked as full stack Java developer, troubleshooting production issues and implementing custom features.',
      'Delivered deployments for major clients including Dubai Islamic, JS Bank, Summit Bank, and Meezan Bank.',
    ],
  },
  {
    company: 'Royal Cyber, Karachi Pakistan',
    role: 'Software Engineer (Java)',
    duration: '04/2018 - 08/2022',
    highlights: [
      'Built end-to-end Sublimation Builder integrated with HCL Commerce using Angular, TypeScript, and 3D technologies.',
      'Implemented garment customization with real-time 3D preview and JSON/REST-driven product attributes.',
      'Developed summary and roster features supporting pricing, bulk orders, and reusable custom designs.',
    ],
  },
  {
    company: 'Premiere Insurance Limited, Karachi Pakistan',
    role: 'Software Developer (Java)',
    duration: '03/2016 - 02/2018',
    highlights: [
      'Developed secure and scalable insurance portal architecture using JSF, PrimeFaces, and Oracle ADF.',
      'Implemented maker-checker workflows and real-time policy validation for regulatory compliance.',
      'Delivered analytics and reporting modules with extensive QA and user training support.',
    ],
  },
  {
    company: 'Royal Cyber, Karachi Pakistan',
    role: 'Junior Software Engineer (Java)',
    duration: '11/2013 - 02/2016',
    highlights: [
      'Contributed to IBM WebSphere Commerce projects including catalog, cart, and checkout enhancements.',
      'Supported migration from WebSphere Commerce v6 to v7 and optimized platform performance.',
      'Collaborated with QA and cross-functional teams to deliver stable client-specific e-commerce solutions.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Mehran University of Engineering and Technology, Jamshoro',
    degree: 'Bachelor of Engineering in Software Engineering (B.E)',
    duration: '01/2009 - 04/2013',
    details: 'Passing Year: 2013 | Division: 1st Division',
  },
];

export const SKILLS: SkillCategory[] = [
  {
    title: 'Programming and Front-End',
    skills: ['Java/J2EE', 'HTML', 'JSP', 'jQuery', 'Angular 11'],
  },
  {
    title: 'Back-End Frameworks',
    skills: [
      'Spring Boot',
      'Spring Cloud',
      'Spring DI',
      'JPA',
      'Hibernate ORM',
      'EJB 3.0',
      'RESTful APIs',
    ],
  },
  {
    title: 'Architecture and Messaging',
    skills: [
      'Microservices Architecture',
      'Event-Driven Architecture',
      'Kafka',
      'Distributed Systems',
    ],
  },
  {
    title: 'Platforms and Databases',
    skills: [
      'IBM WebSphere Commerce',
      'HCL Commerce',
      'iDempiere ERP',
      'Oracle',
      'DB2',
      'MySQL',
      'SQL Server',
      'MongoDB',
      'Redis',
    ],
  },
  {
    title: 'DevOps and Cloud',
    skills: [
      'Maven',
      'Git',
      'GitHub',
      'JIRA',
      'Jenkins Pipeline',
      'Docker',
      'AWS EC2/RDS/ECR/ECS/EKS/S3',
      'Linux CentOS 7',
      'Ubuntu',
      'Windows',
    ],
  },
  {
    title: 'Languages',
    skills: ['Urdu', 'Hindi', 'Sindhi (Mother Tongue)', 'English'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Under Armour UA - Sublimation Builder',
    description:
      'End-to-end customizable sportswear experience with real-time 3D visualization and commerce integration.',
    technologies: ['Angular', 'TypeScript', 'HCL Commerce', 'REST APIs'],
    projectUrl: 'https://example.com/ua-sublimation',
    repositoryUrl: 'https://github.com/example/ua-sublimation',
  },
  {
    title: 'Augusta Sports Wear - Sublimation Builder',
    description:
      'Garment personalization platform supporting design, color, logo, roster, and order summary workflows.',
    technologies: ['Angular', '3D Rendering', 'HCL Commerce'],
    projectUrl: 'https://example.com/augusta-builder',
    repositoryUrl: 'https://github.com/example/augusta-builder',
  },
  {
    title: 'Fintech Stack Modules',
    description:
      'Enterprise fintech modules delivered to multiple banking clients with customization and go-live support.',
    technologies: ['Java', 'Spring', 'Oracle', 'SQL Server'],
    projectUrl: 'https://example.com/fintech-stack',
    repositoryUrl: 'https://github.com/example/fintech-stack',
  },
  {
    title: 'Motor Portal (Oracle ADF)',
    description:
      'Insurance policy portal with maker-checker approval workflows, compliance validation, and analytics.',
    technologies: ['Oracle ADF', 'JSF', 'PrimeFaces', 'Oracle DB'],
    projectUrl: 'https://example.com/motor-portal',
    repositoryUrl: 'https://github.com/example/motor-portal',
  },
  {
    title: '360Training and AlYousifi BEST Commerce',
    description:
      'E-commerce customization and migration projects on IBM WebSphere Commerce platform.',
    technologies: ['IBM WebSphere Commerce', 'Java/J2EE', 'DB2'],
    projectUrl: 'https://example.com/websphere-commerce',
    repositoryUrl: 'https://github.com/example/websphere-commerce',
  },
];
