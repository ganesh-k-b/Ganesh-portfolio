/**
 * All portfolio content lives in this one file.
 *
<<<<<<< HEAD
 * Sources: Ganesh's latest resume (the primary source) plus details he stated
 * directly. Where a detail is not known it is set to `null` and the UI simply
 * leaves it out (no placeholder text, no fake links):
=======
 * Everything here comes from Ganesh's resume or from details he stated
 * directly. Where a detail is not known yet it is set to `null` and the UI
 * simply leaves it out (no placeholder text, no fake links):
 *   - repoUrl / demoUrl      -> the GitHub / Live demo buttons stay hidden
>>>>>>> origin/main
 *   - certificate url / date -> "View certificate" / the date stay hidden
 *   - Elewate dates          -> the date line stays hidden
 */

export const profile = {
  name: 'Ganesh K B',
<<<<<<< HEAD
  headline: 'Aspiring Web Developer | Backend Developer | Cloud Computing Enthusiast',
  intro:
    "I'm a Computer Science student who enjoys building database-driven web applications and REST APIs with Python. Through internships and projects I have worked with FastAPI, SQL databases and core AWS services, and I'm now looking for a Software Developer Trainee role where I can keep learning while contributing to real products.",
  email: 'k.b.ganesh07@gmail.com',
  phone: '7418987805',
  phoneHref: 'tel:+917418987805',
  github: 'https://github.com/ganesh-k-b',
  linkedin: 'https://www.linkedin.com/in/ganesh-k-b-709058328',
=======
  headline:
    'Aspiring Full-Stack Developer | Python Developer | Cloud Computing Enthusiast',
  intro:
    "I'm a Computer Science student who enjoys building database-driven web applications and REST APIs with Python. Through internships and projects I have worked with FastAPI, SQL databases and core AWS services, and I'm now looking for a Software Developer Trainee role where I can keep learning while contributing to real products.",
  email: 'k.b.ganesh07@gmail.com',
  github: 'https://github.com/ganesh-k-b',
  linkedin: 'https://www.linkedin.com/in/ganesh-k-b-709058328/',
>>>>>>> origin/main
  // The PDF lives in frontend/public/. Replace that file to update the resume.
  resumeUrl: '/Ganesh_K_B_Resume.pdf',
  resumeFileName: 'Ganesh_K_B_Resume.pdf',
}

<<<<<<< HEAD
export const about = {
  paragraphs: [
    "I'm a third-year B.Sc. Computer Science student at Jeppiaar University, Chennai, with hands-on experience in Python, JavaScript, React, backend development, REST APIs and database-driven applications.",
    'Through internships and academic projects, I have gained practical experience in backend development, database integration, full-stack development and cloud computing.',
    "I'm interested in building reliable web applications, solving technical problems and exploring cloud technologies. I'm currently looking for opportunities where I can apply my technical knowledge while continuing to learn and grow as a developer.",
  ],
  objective:
    'To start my career as a web developer where I can apply my knowledge of Python, backend development and databases to build reliable, user-friendly applications, while continuing to grow in web development and cloud computing.',
=======
/** Shown as the JSON card in the hero. Keep every value truthful. */
export const heroCard = {
  name: 'Ganesh K B',
  role: 'Aspiring Full-Stack Developer',
  education: 'B.Sc Computer Science, Jeppiaar University (2027)',
  primary_stack: ['Python', 'FastAPI', 'SQL', 'JavaScript'],
  learning: ['React.js', 'Django'],
  cloud: ['AWS EC2', 'S3', 'IAM'],
  interests: ['Backend Development', 'Full-Stack Development', 'Cloud Computing'],
  open_to: ['Software Developer Trainee', 'Python Developer', 'Backend Developer'],
  github: 'github.com/ganesh-k-b',
}

export const about = {
  paragraphs: [
    "I'm a third-year B.Sc. Computer Science student at Jeppiaar University, Chennai, with a CGPA of 9.38 / 10 (up to the 4th semester). I'm most interested in backend development, databases and cloud computing, and in how they come together in complete web applications.",
    'My foundation is in HTML, CSS, JavaScript and Python. My internships have since covered full-stack development, AI and LLM basics, core AWS services, and a team backend project built with FastAPI, SQLAlchemy and SQLite. That work also gave me practical experience with REST APIs, Git and GitHub collaboration, and presenting my work to a team.',
    "I'm currently learning React.js and Django, and this portfolio is my first full project in that stack: a React frontend, a Django REST Framework API and a MySQL database.",
  ],
  objective:
    'To start my career as a software developer where I can apply my knowledge of Python, backend development and databases to build reliable, user-friendly applications, while continuing to grow in full-stack development and cloud computing.',
>>>>>>> origin/main
  facts: [
    { label: 'Degree', value: 'B.Sc Computer Science' },
    { label: 'University', value: 'Jeppiaar University, Chennai' },
    { label: 'Expected graduation', value: '2027' },
    { label: 'CGPA', value: '9.38 / 10 (up to 4th semester)' },
    { label: 'Languages', value: 'Tamil, Telugu, English' },
<<<<<<< HEAD
    { label: 'Interests', value: 'Web Development, Backend, Cloud Computing' },
=======
    { label: 'Interests', value: 'Backend, Full-Stack, Cloud Computing' },
>>>>>>> origin/main
  ],
}

/** No percentages or proficiency levels: skills are listed, not scored. */
export const skillGroups = [
<<<<<<< HEAD
  { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'Angular'] },
  { title: 'Backend', items: ['Python', 'FastAPI', 'RESTful APIs'] },
  { title: 'Database', items: ['SQL', 'MySQL', 'SQLite'] },
  {
    title: 'Cloud Computing',
    items: ['Amazon EC2', 'Amazon S3', 'AWS IAM', 'Amazon Athena', 'AWS Glue'],
=======
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript'] },
  { title: 'Backend', items: ['Python', 'FastAPI', 'SQLAlchemy', 'RESTful APIs'] },
  { title: 'Programming Languages', items: ['Python', 'JavaScript', 'SQL'] },
  { title: 'Database', items: ['MySQL', 'SQLite', 'SQL'] },
  {
    title: 'Cloud Computing',
    items: ['AWS EC2', 'AWS S3', 'AWS IAM', 'AWS Athena'],
>>>>>>> origin/main
  },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code'] },
  {
    title: 'Currently Learning',
    learning: true,
<<<<<<< HEAD
    items: ['React.js', 'Django'],
  },
]

/**
 * Cloud computing, kept honest: `practical` is hands-on exposure from projects
 * or practical learning; `theoretical` is conceptual knowledge only.
 */
export const cloud = {
  intro:
    'I have hands-on exposure to some AWS services and a conceptual understanding of others. The two are kept separate here.',
  practical: [
    {
      name: 'Amazon EC2',
      description: 'Virtual server and compute infrastructure.',
      usedIn: 'AWS internship (Elewate)',
    },
    {
      name: 'Amazon S3',
      description: 'Object storage.',
      usedIn: 'Serverless ETL Pipeline',
    },
    {
      name: 'AWS IAM',
      description: 'Identity and access management.',
      usedIn: 'Serverless ETL Pipeline',
    },
    {
      name: 'Amazon Athena',
      description: 'SQL-based analytics.',
      usedIn: 'Serverless ETL Pipeline',
    },
    {
      name: 'AWS Glue',
      description: 'Data integration and ETL workflows.',
      usedIn: 'Serverless ETL Pipeline',
    },
  ],
  theoreticalNote:
    'Conceptual understanding of these topics. They are separate from the hands-on experience above.',
  theoretical: [
    { name: 'Compute Services', description: 'Virtual servers and managed compute options.' },
    { name: 'Cloud Storage', description: 'Object, block and file storage models.' },
    { name: 'Load Balancing', description: 'Spreading traffic across multiple servers.' },
    {
      name: 'Elastic Load Balancing (ELB)',
      description: "AWS's managed load-balancing service.",
    },
    {
      name: 'Networking Fundamentals',
      description: 'How cloud resources connect and communicate.',
    },
    {
      name: 'Cloud Security',
      description: 'Protecting cloud data, access and infrastructure.',
    },
    {
      name: 'Identity and Access Management',
      description: 'Controlling who can access which resources.',
    },
    { name: 'Cloud Infrastructure', description: 'The building blocks behind cloud platforms.' },
  ],
}

=======
    items: ['React.js', 'Django', 'Django REST Framework'],
  },
]

>>>>>>> origin/main
/** Newest first. `dates: null` hides the date line. */
export const experience = [
  {
    role: 'Angular Stack Intern',
    organisation: 'Infosys Springboard',
<<<<<<< HEAD
    dates: 'July 2026 – September 2026',
    duration: '8-week internship',
    note: 'My role on the BuildTrack project was backend and database development.',
    bullets: [
      'Completed an 8-week internship through Infosys Springboard, gaining hands-on experience in backend development, database management, REST APIs and Git/GitHub through the BuildTrack project.',
      'Contributed to database implementation and backend integration for the project.',
      'Developed and tested database-driven REST API workflows using FastAPI, SQLAlchemy and SQLite.',
=======
    // Taken from the resume as written. Update when the programme ends.
    dates: 'July 2026 – Present',
    duration: '8-week internship',
    note: 'My role on the BuildTrack project was backend and database development.',
    bullets: [
      'Worked on the BuildTrack project, focusing on backend development and database management.',
      'Developed and tested database-driven REST API workflows using FastAPI, SQLAlchemy and SQLite.',
      'Worked on database implementation and backend integration for the team project.',
>>>>>>> origin/main
      'Collaborated with the team through Git and GitHub, presented a module, and managed my time against project deadlines.',
    ],
    tech: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'REST APIs', 'Git', 'GitHub'],
  },
  {
    role: 'Full Stack Developer Intern',
    organisation: 'Aristo verse Deep Tech',
    dates: 'May 2026 – July 2026',
    duration: '45 days',
    bullets: [
<<<<<<< HEAD
      'Completed a 45-day Full Stack Developer internship, gaining hands-on experience in full-stack development, AI and LLM-based projects through practical project work.',
      'Worked with HTML, CSS, JavaScript, Python and SQL.',
=======
      'Completed a 45-day Full Stack Developer internship, gaining hands-on experience through real-world projects.',
      'Practised full-stack development fundamentals with HTML, CSS, JavaScript, Python and SQL.',
      'Was introduced to AI and Large Language Models (LLMs).',
>>>>>>> origin/main
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'SQL'],
  },
  {
    role: 'AWS Cloud Intern',
    organisation: 'Elewate',
    dates: null, // not stated on the resume: add when confirmed
    duration: null,
    bullets: [
      'Learned cloud computing concepts and core AWS services.',
      'Worked with virtual servers (EC2), cloud storage (S3) and identity and access management (IAM).',
    ],
<<<<<<< HEAD
    tech: ['Amazon EC2', 'Amazon S3', 'AWS IAM'],
  },
]

/** Every project has a repository: the "View Project" button opens it in a new tab. */
=======
    tech: ['AWS EC2', 'AWS S3', 'AWS IAM'],
  },
]

>>>>>>> origin/main
export const projects = [
  {
    title: 'BuildTrack',
    subtitle: 'Construction Project Management & Site Monitoring Platform',
<<<<<<< HEAD
    kind: 'Team Project | Backend Development & Database Integration',
    description:
      'A role-based construction project management and site monitoring platform developed collaboratively during my Infosys Springboard internship. The platform includes project management, site progress monitoring, resource management, inventory, workforce, procurement, notifications, budget management and reporting functionalities.',
=======
    kind: 'Team project · Backend & database',
    description:
      'A role-based construction project management and site monitoring platform built by a team during my Infosys Springboard internship. My focus was backend API workflows and database integration.',
>>>>>>> origin/main
    tech: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'REST APIs', 'Git', 'GitHub'],
    modulesTitle: 'Platform modules (team project)',
    modules: [
      'Role-Based Access Control',
      'Project Management',
      'Site Progress Monitoring',
      'Resource Management',
      'Inventory Management',
      'Workforce Management',
      'Procurement',
      'Notifications',
      'Dashboard and Analytics',
      'Reports and Documentation',
      'Budget and Cost Management',
    ],
<<<<<<< HEAD
    contribution: [
      'Backend API development using FastAPI.',
      'Database models and database management using SQLAlchemy and SQLite.',
      'Worked with project, resource, attendance, inventory, procurement and reporting modules.',
      'Developed and tested database-driven API workflows.',
      'Contributed to backend integration and Git/GitHub collaboration.',
    ],
    repoUrl: 'https://github.com/ganesh-k-b/Buildtrack.git',
  },
  {
    title: 'Internship Tracker System',
    subtitle: 'Intern attendance, task and performance tracking',
    kind: 'Web Application | Python & SQLite',
    description:
      'A web-based Internship Tracker System built with Python and SQLite to manage intern attendance, task progress and performance. It implements user and admin authentication with database integration for secure and efficient data management.',
    tech: ['Python', 'SQLite'],
    contribution: [
      'Developed application functionality using Python.',
      'Implemented SQLite database integration.',
      'Worked on user and admin authentication.',
      'Managed internship attendance and task progress.',
    ],
    repoUrl: 'https://github.com/ganesh-k-b/internship-tracker.git',
  },
  {
    title: 'Serverless ETL Pipeline',
    subtitle: 'Serverless ETL workflow on AWS',
    kind: 'Cloud Computing | AWS Project',
    description:
      'An end-to-end serverless ETL workflow using AWS Glue Crawlers and Jobs, automating data ingestion, cataloguing and transformation. It enables cost-effective SQL-based analytics on S3 data via Amazon Athena, removing the need for a provisioned database, and uses IAM roles and policies to enforce least-privilege, secure cross-service access.',
    tech: ['AWS Glue', 'Amazon S3', 'Amazon Athena', 'AWS IAM'],
    contribution: [
      'Designed the serverless ETL workflow.',
      'Worked with AWS Glue Crawlers and Jobs.',
      'Used Amazon S3 for data storage.',
      'Used Amazon Athena for SQL-based analytics.',
      'Configured IAM roles and policies for secure access.',
    ],
    repoUrl: 'https://github.com/ganesh-k-b/ETL.git',
=======
    featuresTitle: 'My contribution',
    features: [
      'Backend API development with FastAPI',
      'Database models and database management with SQLAlchemy and SQLite',
      'Worked with SQLite for the project, resource, attendance, inventory, procurement and reporting modules',
      'Developed and tested database-driven API workflows',
      'Backend integration and Git/GitHub collaboration with the team',
    ],
    repoUrl: null, // add the real GitHub URL when available
    demoUrl: null,
  },
  {
    title: 'Internship Tracker System',
    subtitle: 'Web-based intern management application',
    kind: 'Personal project',
    description:
      'A web-based Internship Tracker built with Python and SQLite to manage intern attendance, task progress and performance.',
    tech: ['Python', 'SQLite'],
    featuresTitle: 'Key features',
    features: [
      'Tracks intern attendance, task progress and performance',
      'User and admin authentication',
      'Database integration for secure and efficient data management',
    ],
    repoUrl: null,
    demoUrl: null,
  },
  {
    title: 'Personal Portfolio Website',
    subtitle: 'This website',
    kind: 'Personal project · Full-stack',
    description:
      'A full-stack portfolio with a React frontend, a Django REST Framework API and a MySQL database. The contact form stores messages in MySQL, and I read them privately in the Django admin.',
    tech: ['React.js', 'Python', 'Django', 'Django REST Framework', 'MySQL', 'Axios'],
    featuresTitle: 'Key features',
    features: [
      'Responsive layout with light and dark themes',
      'Contact form validated in the browser and again on the server',
      'REST API that saves messages to MySQL, with spam protection and rate limiting',
      'Messages are viewable only in the Django admin, never through a public API',
      'Resume download and social profile links',
    ],
    repoUrl: null, // add after creating the repository
    demoUrl: null, // add after deployment
>>>>>>> origin/main
  },
]

export const education = [
  {
    title: 'B.Sc – Computer Science',
    institution: 'Jeppiaar University, Chennai',
<<<<<<< HEAD
    period: '2024 – 2027',
=======
    period: '2024 – 2027 (expected graduation)',
>>>>>>> origin/main
    result: 'CGPA: 9.38 / 10 (up to 4th semester)',
    note: 'Currently in 3rd year',
  },
  {
    title: 'Higher Secondary (12th Grade)',
    institution: 'Government Boys Higher Secondary School, Madharpakkam',
    period: '2024',
    result: 'Percentage: 80.6%',
  },
]

/** `date` and `url` stay null until real values exist. */
export const certifications = [
  {
    name: 'AWS Internship Completion Certificate',
    issuer: 'Elewate',
    date: null,
    url: null,
  },
  {
    name: 'Full Stack Developer Internship Certificate',
    issuer: 'Aristo verse Deep Tech',
    date: null,
    url: null,
  },
  {
    name: 'HTML, CSS, JavaScript, Python',
    issuer: 'Simplilearn',
    date: null,
    url: null,
  },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
<<<<<<< HEAD
  { id: 'cloud', label: 'Cloud' },
=======
>>>>>>> origin/main
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]
