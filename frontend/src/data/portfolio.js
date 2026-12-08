/**
 * All portfolio content lives in this one file.
 *
 * Everything here comes from Ganesh's resume or from details he stated
 * directly. Where a detail is not known yet it is set to `null` and the UI
 * simply leaves it out (no placeholder text, no fake links):
 *   - repoUrl / demoUrl      -> the GitHub / Live demo buttons stay hidden
 *   - certificate url / date -> "View certificate" / the date stay hidden
 *   - Elewate dates          -> the date line stays hidden
 */

export const profile = {
  name: 'Ganesh K B',
  headline:
    'Aspiring Full-Stack Developer | Python Developer | Cloud Computing Enthusiast',
  intro:
    "I'm a Computer Science student who enjoys building database-driven web applications and REST APIs with Python. Through internships and projects I have worked with FastAPI, SQL databases and core AWS services, and I'm now looking for a Software Developer Trainee role where I can keep learning while contributing to real products.",
  email: 'k.b.ganesh07@gmail.com',
  github: 'https://github.com/ganesh-k-b',
  linkedin: 'https://www.linkedin.com/in/ganesh-k-b-709058328/',
  // The PDF lives in frontend/public/. Replace that file to update the resume.
  resumeUrl: '/Ganesh_K_B_Resume.pdf',
  resumeFileName: 'Ganesh_K_B_Resume.pdf',
}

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
  facts: [
    { label: 'Degree', value: 'B.Sc Computer Science' },
    { label: 'University', value: 'Jeppiaar University, Chennai' },
    { label: 'Expected graduation', value: '2027' },
    { label: 'CGPA', value: '9.38 / 10 (up to 4th semester)' },
    { label: 'Languages', value: 'Tamil, Telugu, English' },
    { label: 'Interests', value: 'Backend, Full-Stack, Cloud Computing' },
  ],
}

/** No percentages or proficiency levels: skills are listed, not scored. */
export const skillGroups = [
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript'] },
  { title: 'Backend', items: ['Python', 'FastAPI', 'SQLAlchemy', 'RESTful APIs'] },
  { title: 'Programming Languages', items: ['Python', 'JavaScript', 'SQL'] },
  { title: 'Database', items: ['MySQL', 'SQLite', 'SQL'] },
  {
    title: 'Cloud Computing',
    items: ['AWS EC2', 'AWS S3', 'AWS IAM', 'AWS Athena'],
  },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code'] },
  {
    title: 'Currently Learning',
    learning: true,
    items: ['React.js', 'Django', 'Django REST Framework'],
  },
]

/** Newest first. `dates: null` hides the date line. */
export const experience = [
  {
    role: 'Angular Stack Intern',
    organisation: 'Infosys Springboard',
    // Taken from the resume as written. Update when the programme ends.
    dates: 'July 2026 – Present',
    duration: '8-week internship',
    note: 'My role on the BuildTrack project was backend and database development.',
    bullets: [
      'Worked on the BuildTrack project, focusing on backend development and database management.',
      'Developed and tested database-driven REST API workflows using FastAPI, SQLAlchemy and SQLite.',
      'Worked on database implementation and backend integration for the team project.',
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
      'Completed a 45-day Full Stack Developer internship, gaining hands-on experience through real-world projects.',
      'Practised full-stack development fundamentals with HTML, CSS, JavaScript, Python and SQL.',
      'Was introduced to AI and Large Language Models (LLMs).',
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
    tech: ['AWS EC2', 'AWS S3', 'AWS IAM'],
  },
]

export const projects = [
  {
    title: 'BuildTrack',
    subtitle: 'Construction Project Management & Site Monitoring Platform',
    kind: 'Team project · Backend & database',
    description:
      'A role-based construction project management and site monitoring platform built by a team during my Infosys Springboard internship. My focus was backend API workflows and database integration.',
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
  },
]

export const education = [
  {
    title: 'B.Sc – Computer Science',
    institution: 'Jeppiaar University, Chennai',
    period: '2024 – 2027 (expected graduation)',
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
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]
