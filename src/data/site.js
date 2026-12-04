// Everything on this site comes from the resume (public/resume.pdf) and the
// project documentation in each repository. Keep it that way: no invented numbers.

export const profile = {
  name: 'S Balaji Rao',
  shortName: 'Balaji',
  role: 'Software Engineer',
  email: 'sbalaj.rahul@gmail.com',
  phone: '+91 63724 57414',
  location: 'Vijayawada, India',
  status: 'Open to SDE roles · Graduating 2027',
  resume: '/resume.pdf',
  links: {
    github: 'https://github.com/Balaji30589kl',
    linkedin: 'https://www.linkedin.com/in/balaji-rao-2027-klu/',
    leetcode: 'https://leetcode.com/u/klu2300030589',
  },
};

// The short "why me" signals shown under the hero.
export const signals = [
  { value: 'Patent filed', label: 'Indian Patent Office, co-inventor' },
  { value: '385', label: 'automated tests written across 4 projects' },
  { value: '1650+', label: 'LeetCode rating · Diamond Smart Coder' },
  { value: '8.95', label: 'CGPA, B.Tech CSE, KL University' },
];

// What a hiring team gets. Each claim points at evidence on the page.
export const principles = [
  {
    title: 'I ship whole products',
    body: 'Not just features. FiTrack runs live on Render and MongoDB Atlas with CI on every push; StudyNest has a Windows installer and auto-update.',
  },
  {
    title: 'I design for concurrency and failure',
    body: 'Row locks with a fixed lock order, atomic conditional updates, a post-save conflict check, an AI classifier that fails closed. Each one tested with simultaneous requests.',
  },
  {
    title: 'I audit my own code',
    body: 'I reviewed the first version of FiTrack and found a NoSQL-injection login bypass, an IDOR and plaintext passwords: 16 security issues and 22 bugs, all fixed.',
  },
  {
    title: 'I prove it with tests',
    body: 'API integration tests on real database engines, Playwright suites against production builds, and concurrency tests that would fail if the fix regressed.',
  },
];

export const experience = [
  {
    role: 'Software Engineer Intern',
    org: 'YugaYatra Retail OPC Pvt Ltd',
    period: 'Nov 2025 – Jan 2026',
    points: [
      'Worked on FreshIn10, a fresh fruit and vegetable delivery platform. Built reusable Express.js middleware that validates incoming requests and rejects malformed payloads before they reach business logic.',
      'Developed 2 responsive client portfolio websites with React.js, refactoring components and fixing UI defects from code-review feedback in an Agile team.',
    ],
    tags: ['Express.js', 'Node.js', 'React.js', 'Agile'],
  },
  {
    role: 'Grievance Cell Head',
    org: 'Nexus Realm Student Council, KL University',
    period: 'Jan 2024 – Present',
    points: [
      'Coordinated 3+ events with 200+ participants and streamlined communication between students and faculty.',
    ],
    tags: ['Leadership'],
  },
];

export const skills = [
  { group: 'Languages', items: ['Java', 'JavaScript', 'TypeScript', 'Python', 'SQL'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'Spring Boot', 'REST APIs', 'JWT', 'Passport.js', 'FastAPI'] },
  { group: 'Frontend', items: ['React.js', 'Next.js', 'Electron', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'] },
  { group: 'Data', items: ['MongoDB', 'Mongoose', 'MySQL', 'JPA / Hibernate'] },
  { group: 'Testing & DevOps', items: ['Playwright', 'Supertest', 'JUnit 5', 'Vitest', 'GitHub Actions', 'Render', 'Git', 'Postman'] },
  { group: 'AI', items: ['Claude Code', 'LLM APIs (Claude, Gemini)', 'PyTorch'] },
  { group: 'Core CS', items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems'] },
];

export const credentials = [
  {
    kind: 'Patent',
    title: 'Pre-Render, Item-Level Study-Relevance Gating of Web Content with Language-Model Prediction and Fail-Closed Policy',
    detail: 'Patent application filed, Indian Patent Office, Dec 2026. App. No. 202641144280. Co-inventor; drafted all 16 claims.',
    href: '/work/studynest',
    internal: true,
  },
  {
    kind: 'Certification',
    title: 'MongoDB Certified Associate Developer (Node.js)',
    detail: 'MongoDB, Mar 2026 · License MDBlt7n0n5tzc',
  },
  {
    kind: 'Certification',
    title: 'GitHub Foundations',
    detail: 'GitHub (Microsoft), Aug 2026 · Credential ID F323AA96B076B8EF',
  },
  {
    kind: 'Competitive programming',
    title: 'Diamond Smart Coder, Smart Interviews',
    detail: 'Top 15 in college · LeetCode 1650+ · CodeChef 1450+',
    href: 'https://leetcode.com/u/klu2300030589',
  },
];

export const education = {
  school: 'KL University, Vijayawada',
  degree: 'B.Tech in Computer Science and Engineering',
  period: '2023 – 2027',
  score: 'CGPA 8.95 / 10',
};
