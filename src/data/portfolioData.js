/**
 * Central portfolio configuration for Ishika Patel.
 * B.Tech Artificial Intelligence student portfolio with verified academics, skills, projects, and socials.
 */

export const portfolioData = {
  personal: {
    name: 'Ishika Patel',
    firstName: 'Ishika',
    lastName: 'Patel',
    initials: 'IP',
    roleHeadline: 'Artificial Intelligence Student | Aspiring AI Engineer | Python Developer',
    tagline:
      'Exploring Artificial Intelligence and building intelligent, practical solutions for real-world problems.',
    shortIntro:
      'B.Tech student specializing in Artificial Intelligence at SR Group of Institutions, Management and Technology. Focused on building strong foundations in Python, AI concepts, and interactive web applications.',
    institution: 'SR Group of Institutions, Management and Technology',
    hometown: 'Kannauj, Uttar Pradesh',
    degreeLabel: 'B.Tech in Artificial Intelligence',
    availability: 'Open to Internships & Collaborations',
    avatarImage: './images/ishika-profile.jpg',
    resumeUrl: './resume/Ishika_Patel_CV.pdf',
  },

  about: {
    headline: 'Building strong foundations in Artificial Intelligence & software.',
    paragraphs: [
      'I am a B.Tech student specializing in Artificial Intelligence (AI) at SR Group of Institutions, Management and Technology, with a strong curiosity for how intelligent systems reason, automate tasks, and solve meaningful real-world problems.',
      'My academic and technical journey centers on Python programming, core computer science fundamentals, Artificial Intelligence concepts, and interactive web development using HTML, CSS, JavaScript, and React.',
      'I am continuously learning emerging AI technologies, sharpening my problem-solving mindset, and building practical software projects that turn ideas into clean, usable applications.',
    ],
    quickFacts: [
      { label: 'Degree', value: 'B.Tech (Artificial Intelligence)' },
      { label: 'Institution', value: 'SR Group of Institutions' },
      { label: 'Primary Stack', value: 'Python, C/C++, Java, JS' },
      { label: 'Availability', value: 'Internships & Entry Roles' },
    ],
    coreStrengths: [
      {
        id: 'ai',
        title: 'Artificial Intelligence',
        description:
          'Studying core Artificial Intelligence concepts, neural architectures, and intelligent problem-solving.',
        accent: 'berry',
      },
      {
        id: 'python',
        title: 'Python & Core Programming',
        description:
          'Writing structured code across Python, C, C++, and Java alongside foundational libraries like NumPy and Pandas.',
        accent: 'orchid',
      },
      {
        id: 'web',
        title: 'Interactive Web Development',
        description:
          'Building responsive browser applications and full-stack tools using HTML5, CSS3, JavaScript, and React.',
        accent: 'amber',
      },
    ],
  },

  education: {
    metrics: [
      {
        id: 'sem1',
        label: 'Semester 1 SGPA',
        valueText: '8.77',
        scaleText: '/ 10.00',
        percentage: 87.7,
        subtext: 'B.Tech AI',
        accent: 'berry',
      },
      {
        id: 'sem2',
        label: 'Semester 2 SGPA',
        valueText: '7.68',
        scaleText: '/ 10.00',
        percentage: 76.8,
        subtext: 'B.Tech AI',
        accent: 'orchid',
      },
      {
        id: 'class12',
        label: 'Class 12th Score',
        valueText: '83.3%',
        scaleText: 'Senior Secondary',
        percentage: 83.3,
        subtext: 'SD Inter College, Kannauj',
        accent: 'berry',
      },
      {
        id: 'class10',
        label: 'Class 10th Score',
        valueText: '84%',
        scaleText: 'Secondary School',
        percentage: 84,
        subtext: 'KS Higher Secondary School',
        accent: 'amber',
      },
    ],
    timeline: [
      {
        id: 'btech',
        period: 'Undergraduate (B.Tech)',
        level: 'Bachelor of Technology — Artificial Intelligence (AI)',
        institution: 'SR Group of Institutions, Management and Technology',
        status: 'Pursuing',
        highlights: ['Semester 1 SGPA: 8.77 / 10.00', 'Semester 2 SGPA: 7.68 / 10.00'],
        summary:
          'Semester-wise SGPA is reported individually; overall CGPA will be added upon completion of further semesters.',
      },
      {
        id: 'class12',
        period: 'Senior Secondary',
        level: 'Class 12th',
        institution: 'SD Inter College, Kannauj',
        status: 'Completed',
        highlights: ['Board Percentage: 83.3%'],
        summary:
          'Higher Secondary Education with strong analytical and foundational science coursework.',
      },
      {
        id: 'class10',
        period: 'Secondary School',
        level: 'Class 10th',
        institution: 'KS Higher Secondary School, Kannauj',
        status: 'Completed',
        highlights: ['Board Percentage: 84%'],
        summary:
          'Secondary Education building a strong academic foundation in mathematics and core subjects.',
      },
    ],
  },

  skillGroups: [
    {
      id: 'programming',
      label: 'Programming & Web',
      tagline: 'Core languages & frontend technologies',
      items: [
        { name: 'Python', level: 'Primary AI & Scripting Language' },
        { name: 'C / C++', level: 'Structured & OOP Fundamentals' },
        { name: 'Java', level: 'Object-Oriented Programming' },
        { name: 'JavaScript (ES6+)', level: 'Interactive Web Logic' },
        { name: 'React.js & Tailwind CSS', level: 'Modern Responsive Interfaces' },
        { name: 'HTML5 & CSS3', level: 'Semantic Web Foundations' },
      ],
    },
    {
      id: 'ai',
      label: 'Artificial Intelligence',
      tagline: 'Academic specialization & core concepts',
      items: [
        { name: 'Artificial Intelligence', level: 'Search, Reasoning & Agents' },
        { name: 'Deep Learning', level: 'Layered Representation Learning' },
        { name: 'Neural Networks', level: 'Perceptrons & Training Flows' },
        { name: 'Problem Solving', level: 'Algorithmic & Logical Thinking' },
      ],
    },
    {
      id: 'libraries',
      label: 'Python Libraries',
      tagline: 'Numerical & AI ecosystem',
      items: [
        { name: 'NumPy', level: 'Numerical Arrays & Linear Algebra' },
        { name: 'Pandas', level: 'Data Manipulation & Analysis' },
        { name: 'Matplotlib', level: 'Data Visualization & Plots' },
        { name: 'TensorFlow', level: 'Deep Learning Workflows' },
        { name: 'PyTorch', level: 'Neural Network Prototyping' },
      ],
    },
    {
      id: 'tools',
      label: 'Tools & Technologies',
      tagline: 'Development environments & version control',
      items: [
        { name: 'Jupyter Notebook', level: 'Interactive AI Notebooks' },
        { name: 'Google Colab', level: 'Cloud GPU Experimentation' },
        { name: 'Git & GitHub', level: 'Version Control & Pages' },
        { name: 'VS Code', level: 'Primary Code Editor' },
      ],
    },
  ],

  projects: [
    {
      id: 'campus-id-maker',
      featured: true,
      category: 'Full-Stack Website',
      filterKey: 'fullstack',
      title: 'Campus ID Maker',
      subtitle: 'Smart College ID Card Generator',
      description:
        'A full-stack web application for colleges and students to design, customize, export (CR80 PNG, PDF, Print), manage, and QR-verify digital student identity cards.',
      highlights: [
        'Live 3D CR80 card studio with PNG, PDF & Print export',
        'QR-code identity verification & student/admin dashboards',
        'Node.js + Express + MongoDB API with JWT & Multer uploads',
      ],
      techStack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
      image: './images/project-campus-id.png',
      githubUrl: 'https://github.com/ishikapatel927/campus-id-maker',
      liveDemoUrl: 'https://ishikapatel927.github.io/campus-id-maker/',
    },
    {
      id: 'sweet-crumbs-bakery',
      featured: false,
      category: 'E-Commerce UI',
      filterKey: 'frontend',
      title: 'Sweet Crumbs Bakery',
      subtitle: 'Artisan Bakery Storefront',
      description:
        'A multi-page bakery storefront and ordering web application featuring an interactive menu, product quick-view modal, custom cake orders, slide-over cart drawer, and checkout flow.',
      highlights: [
        'Multi-page React storefront (Home, Menu, Custom Order, Contact)',
        'Slide-over shopping cart drawer & quick-view product modal',
        'Responsive design built with React, Vite & Tailwind CSS',
      ],
      techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Lucide React'],
      image: './images/project-bakery.png',
      githubUrl: 'https://github.com/ishikapatel927/sweet-crumbs-bakery',
      liveDemoUrl: 'https://ishikapatel927.github.io/sweet-crumbs-bakery/',
    },
    {
      id: 'real-time-clock',
      featured: false,
      category: 'Web Application',
      filterKey: 'interactive',
      title: 'Real-Time Analog Clock',
      subtitle: 'Precision Timepiece in Vanilla JS',
      description:
        'A live analog clock built with HTML, CSS, and JavaScript that synchronizes hour, minute, and second hands every second using the Date API and dynamic CSS rotation transforms.',
      highlights: [
        '1-second interval updates via JavaScript Date()',
        'Clean circular dial with cardinal hour markers',
        'Smooth CSS transform-origin hand rotation',
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'DOM API'],
      image: './images/project-clock.png',
      githubUrl: 'https://github.com/ishikapatel927/real-time-clock',
      liveDemoUrl: 'https://ishikapatel927.github.io/real-time-clock/',
    },
    {
      id: 'tic-tac-toe',
      featured: false,
      category: 'Interactive Game',
      filterKey: 'interactive',
      title: 'Tic Tac Toe',
      subtitle: 'Two-Player Strategy Board',
      description:
        'An interactive two-player strategy game featuring turn tracking, automated winning-line detection with visual highlights, draw evaluation, and persistent session scorekeeping.',
      highlights: [
        'Automated 8-way win & draw state evaluation',
        'Live scoreboard for Player X, Draws, and Player O',
        'Restart round and full score reset controls',
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'CSS Grid'],
      image: './images/project-tictactoe.png',
      githubUrl: 'https://github.com/ishikapatel927/tic-tac-toe',
      liveDemoUrl: 'https://ishikapatel927.github.io/tic-tac-toe/',
    },
    {
      id: 'rock-paper-scissors',
      featured: false,
      category: 'Interactive Game',
      filterKey: 'interactive',
      title: 'Rock Paper Scissors',
      subtitle: 'Player vs Computer Arena',
      description:
        'A responsive Player vs Computer game featuring randomized computer move selection, animated move comparison arena, round result banners, and real-time score tracking.',
      highlights: [
        'Randomized computer opponent move engine',
        'Animated VS comparison arena & result feedback',
        'Responsive card layout with session score tracking',
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'CSS Animations'],
      image: './images/project-rps.png',
      githubUrl: 'https://github.com/ishikapatel927/rock-paper-scissors',
      liveDemoUrl: 'https://ishikapatel927.github.io/rock-paper-scissors/',
    },
  ],

  certifications: [
    {
      id: 'hp-life-data-science',
      category: 'AI & Data Certifications',
      title: 'Data Science & Analytics — HP LIFE',
      issuer: 'HP LIFE | HP Foundation',
      status: 'Verified',
      date: '6/5/2026',
      credentialId: 'f53271b1-1471-4ca3-92c5-c56d5b2826f7',
      certificateImage: './images/cert-hp-life-data-science.png',
      certificatePdf: './certificates/HP_LIFE_Data_Science_Analytics.pdf',
      description:
        'Completed the HP LIFE online course on Data Science & Analytics, covering leading data science practices, methodologies, tools, and data-driven business approaches.',
    },
    {
      id: 'build-with-srimt-hackathon',
      category: 'Hackathons & Workshops',
      title: '"Build with SRIMT" Hackathon — Participation',
      issuer: 'SR Institute of Management & Technology (SRIMT) × CodeNestia',
      status: 'Verified',
      date: 'SRIMT Lucknow',
      credentialId: '',
      certificateImage: './images/cert-build-with-srimt.png',
      certificatePdf: './certificates/Build_With_SRIMT_Certificate.pdf',
      description:
        'Awarded for active participation in the "Build with SRIMT" Hackathon held in collaboration with CodeNestia, demonstrating creativity, collaboration, and problem-solving skills.',
    },
  ],

  socials: [
    {
      id: 'linkedin',
      name: 'LinkedIn',
      handle: 'linkedin.com/in/ishika-patel',
      displayUrl: 'linkedin.com/in/ishika-patel-586612403',
      url: 'https://www.linkedin.com/in/ishika-patel-586612403?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
      description: 'Connect professionally & follow academic updates',
    },
    {
      id: 'github',
      name: 'GitHub',
      handle: 'github.com/ishikapatel927',
      displayUrl: 'github.com/ishikapatel927',
      url: 'https://github.com/ishikapatel927',
      description: 'Explore repositories, projects & source code',
    },
    {
      id: 'email',
      name: 'Email',
      handle: 'ishikapatel768@gmail.com',
      displayUrl: 'ishikapatel768@gmail.com',
      url: 'mailto:ishikapatel768@gmail.com',
      description: 'Direct inquiries, internships & collaborations',
    },
  ],
};
