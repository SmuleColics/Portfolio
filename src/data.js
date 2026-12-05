// All portfolio content lives here, so text and links can be updated without touching the layout.
import profilePhoto from './assets/profile.webp';
import awegreenShot from './assets/projects/awegreen.webp';
import garaheShot from './assets/projects/garahe.webp';
import cinevaultShot from './assets/projects/cinevault.webp';
import ihiveShot from './assets/projects/ihive.webp';
import robloxShot from './assets/projects/roblox.webp';
import presentation from './assets/photos/system-presentation.webp';
import presentationSm from './assets/photos/system-presentation-sm.webp';
import ladder from './assets/photos/cctv-ladder-install.webp';
import ladderSm from './assets/photos/cctv-ladder-install-sm.webp';
import poleBinan from './assets/photos/pole-cabling-binan.webp';
import poleBinanSm from './assets/photos/pole-cabling-binan-sm.webp';
import poleFiber from './assets/photos/pole-fiber-work.webp';
import poleFiberSm from './assets/photos/pole-fiber-work-sm.webp';
import splicer from './assets/photos/fusion-splicer.webp';
import splicerSm from './assets/photos/fusion-splicer-sm.webp';
import wallCabling from './assets/photos/ladder-wall-cabling-2026-10-22.webp';
import wallCablingSm from './assets/photos/ladder-wall-cabling-2026-10-22-sm.webp';

export const profile = {
  name: 'John Lenard B. Colico',
  initials: 'JC',
  role: 'Full-Stack Web Developer | BSIT Student',
  location: 'General Mariano Alvarez, Cavite, Philippines',
  email: 'johnlenard.colico@cvsu.edu.ph',
  // Email buttons open Gmail's compose window addressed to this email, in a new tab.
  gmailCompose: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent('johnlenard.colico@cvsu.edu.ph')}&su=${encodeURIComponent('Portfolio Inquiry')}`,
  phone: '+63 992 469 9535',
  phoneHref: 'tel:+639924699535',
  photo: profilePhoto,
  // Put the PDF at public/resume/John-Lenard-Colico-Resume.pdf
  resumeUrl: '/resume/John-Lenard-Colico-Resume.pdf',
  workStart: new Date(2025, 7, 1), // August 2025, start of part-time technical work
  about: [
    "I'm John Lenard B. Colico, a 4th-year BS Information Technology student and full-stack web developer from General Mariano Alvarez, Cavite. I build complete web applications, from Laravel back-ends and MySQL databases to responsive React and Bootstrap interfaces.",
    'Alongside my studies I work part-time in CCTV installation and network troubleshooting, which keeps me just as comfortable on a ladder with a drill as I am in a code editor.',
  ],
  atWorkPhoto: { src: poleFiber, alt: 'John Lenard on a ladder working on the wires of a utility pole' },
};

// Social links. A link set to null is hidden.
export const socials = [
  { key: 'github', label: 'GitHub', url: 'https://github.com/SmuleColics' },
  { key: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/john-lenard-colico-96b442427/' },
  { key: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/lenardcolico/' },
  { key: 'jobstreet', label: 'JobStreet', url: 'https://ph.jobstreet.com/profiles/johnlenard-colico-p16yjzqqrr' },
];

const projectList = [
  {
    title: 'Online Assessment-Based Quotation and Project Monitoring System',
    description: 'Capstone system for assessment scheduling, quotation generation and project monitoring for CCTV, solar, street light and public address services.',
    highlights: [
      'Full-stack system for client assessment scheduling, quotation generation and project monitoring for a company offering CCTV, solar, street light and public address services.',
      'Role-based access control for super administrator, administrator, technician and client accounts.',
      'Modules for task allocation, material checklist tracking and automated report generation.',
    ],
    tags: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'HTML', 'CSS'],
    image: awegreenShot,
    liveUrl: 'https://www.awegreenenterprise.online',
  },
  {
    title: 'Garahe, Vehicle Records Management System',
    description: 'Full-stack vehicle records app with admin and client portals, role-based access and Chart.js analytics, deployed on Vercel.',
    highlights: [
      'Full-stack web app with two portals: an admin console for managing every vehicle and user, and a client portal where owners manage only their own vehicles.',
      'Role-based access control, vehicle records with search, sorting and pagination, and dashboard analytics built with Chart.js.',
      'One-click demo accounts so visitors can explore both portals without signing up, deployed on Vercel.',
    ],
    tags: ['Laravel', 'PHP', 'MySQL', 'Blade', 'Bootstrap', 'Chart.js', 'DataTables', 'Vercel'],
    image: garaheShot,
    liveUrl: 'https://garahe-theta.vercel.app',
  },
  {
    title: 'CineVault, Movie Website',
    description: 'Responsive movie browsing site with search, details and category browsing on a PHP and MySQL back-end.',
    highlights: [
      'Responsive movie browsing site with search, movie details (synopsis, genre, rating) and category browsing.',
      'PHP and MySQL backend for dynamic, database-driven pages.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'PHP', 'MySQL'],
    image: cinevaultShot,
    liveUrl: 'https://cinevaultph.rf.gd/LANDING-PAGE/LandingPageMovie.php',
  },
  {
    title: '1BSF Roblox Dev Team, Task Management System',
    description: 'Task management system for a Roblox development team, where admins assign work and members track their progress in one place.',
    highlights: [
      'Admin and member accounts, with tasks assigned, tracked and updated by the team.',
      'Email notices for new tasks through Gmail, and live updates through Pusher.',
      'Deployed on Vercel with a TiDB Cloud database and Cloudflare R2 for profile pictures.',
    ],
    tags: ['Laravel 12', 'React', 'Inertia.js', 'TypeScript', 'Tailwind CSS', 'MySQL', 'Vercel'],
    image: robloxShot,
    liveUrl: 'https://1bsf-roblox-dev-team.vercel.app',
  },
  {
    title: 'iHive, Forum Website',
    description: 'Forum front-end with trending topics, thread listings and jQuery-powered interactions in a responsive Bootstrap layout.',
    highlights: [
      'Front-end for a discussion forum: trending topics page, thread listings and individual thread layouts.',
      'jQuery interactions that update content without page reloads, in a responsive Bootstrap layout.',
    ],
    tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'jQuery'],
    image: ihiveShot,
    liveUrl: 'https://smulecolics.github.io/FinalForumProject/forum.html',
  },
];

// Display order. The first three are shown under Featured Projects on the Dashboard.
const projectOrder = ['Online Assessment', 'CineVault', 'Garahe', '1BSF', 'iHive'];
// A name that matches no project is skipped instead of breaking the page.
export const projects = projectOrder
  .map((start) => {
    const p = projectList.find((item) => item.title.startsWith(start));
    return p && { ...p, slug: start.toLowerCase().replace(/[^a-z0-9]+/g, '-') };
  })
  .filter(Boolean);

export const skills = [
  { group: 'Frontend', icon: 'code', items: ['HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'JavaScript', 'jQuery', 'React.js'] },
  { group: 'Backend', icon: 'server', items: ['PHP', 'Laravel'] },
  { group: 'Database', icon: 'database', items: ['MySQL'] },
  { group: 'Tools', icon: 'wrench', items: ['Git', 'GitHub', 'Figma', 'VS Code'] },
  {
    group: 'Technical',
    icon: 'cctv',
    items: ['CCTV installation (analog and IP)', 'DVR/NVR setup', 'Structured cabling', 'Network connectivity', 'Troubleshooting'],
  },
];

export const experience = [
  {
    kind: 'Experience',
    title: 'Part-Time Technical Staff',
    place: 'A We Green Enterprise',
    period: 'Aug 2025 to Present',
    points: [
      'Configure and install analog and IP CCTV systems, including cameras, DVR/NVR and network connectivity.',
      'Troubleshoot and maintain existing CCTV and network systems.',
      'Assist with on-site installation, testing, cable routing and system assessment for residential and commercial clients.',
    ],
  },
  {
    kind: 'Experience',
    title: 'On-the-Job Training (320 hours)',
    place: 'OJT Host',
    period: 'June 2023',
    points: [
      'Assisted technicians with CCTV installation, equipment preparation, testing and basic troubleshooting.',
      'Hands-on work with cameras, DVR/NVR, cabling and networking.',
      'Joined field installations and site assessments.',
    ],
  },
  {
    kind: 'Education',
    title: 'BS Information Technology',
    place: 'Cavite State University, Carmona Campus',
    period: '2023 to Present (4th year)',
    points: [],
  },
  {
    kind: 'Education',
    title: 'TVL, Broadband Installation',
    place: 'General Mariano Alvarez Technical High School',
    period: 'S.Y. 2022 to 2023',
    points: [],
  },
];

export const timeline = [
  { date: 'November 2026', title: 'EF SET English Certificate, C2 Proficient', text: 'Scored 75/100 on the EF SET English test, C2 Proficient on the CEFR scale.' },
  { date: 'April 2026', title: 'Certified in Security and Connectivity Support', text: 'Earned the Cisco Networking Academy certification.' },
  { date: 'August 2025', title: 'Started part-time technical work', text: 'Joined A We Green Enterprise as part-time technical staff, installing and maintaining CCTV and network systems.' },
  { date: 'July 2024', title: 'Responsive Web Design certified', text: 'Completed the freeCodeCamp Responsive Web Design certification (about 300 hours).' },
  { date: 'August 2023', title: 'Started BS Information Technology', text: 'Enrolled at Cavite State University, Carmona Campus.' },
  { date: 'June 2023', title: 'Completed 320-hour on-the-job training', text: 'Assisted with CCTV installation, testing and troubleshooting in the field.' },
  { date: 'June 2022', title: 'TVL, Broadband Installation', text: 'Studied broadband installation at General Mariano Alvarez Technical High School.' },
];

export const certifications = [
  {
    title: 'Responsive Web Design Developer Certification',
    issuer: 'freeCodeCamp',
    date: 'July 8, 2024',
    detail: 'approx. 300 hours',
    url: 'https://www.freecodecamp.org/certification/fcca7fe0231-84f7-42d0-8e05-d074795281e4/responsive-web-design',
  },
  {
    title: 'Security and Connectivity Support',
    issuer: 'Cisco Networking Academy',
    date: 'April 14, 2026',
    url: 'https://www.netacad.com/certificates/?issuanceId=926524d3-6448-4e5c-a309-4809b80dbcd1',
  },
  {
    title: 'EF SET English Certificate',
    issuer: 'EF Standard English Test',
    date: 'November 11, 2026',
    detail: '75/100, C2 Proficient',
    url: 'https://cert.efset.org/en/eLK5RS',
  },
];

export const awards = [
  { title: 'High Honors', place: 'General Mariano Alvarez Technical High School, S.Y. 2022 to 2023' },
  { title: 'Best in Mathematics', place: 'General Mariano Alvarez Technical High School, S.Y. 2022 to 2023' },
  { title: 'Best in TVL, Broadband Installation', place: 'General Mariano Alvarez Technical High School, S.Y. 2022 to 2023' },
  { title: 'Makatao Awardee', place: 'General Mariano Alvarez Technical High School, S.Y. 2022 to 2023' },
];

export const gallery = [
  { src: ladder, thumb: ladderSm, caption: 'CCTV camera installation on a ladder with the A We Green team' },
  { src: poleBinan, thumb: poleBinanSm, caption: 'Pole cabling work, LIIP Avenue, Biñan, Laguna, October 29, 2025' },
  { src: presentation, thumb: presentationSm, caption: 'Presenting the A We Green Enterprise system at the company office' },
  { src: splicer, thumb: splicerSm, caption: 'Using a fiber optic fusion splicing machine', stretch: true },
  { src: poleFiber, thumb: poleFiberSm, caption: "Working on a utility pole's fiber and cable lines" },
  // Last on purpose: in the 3-column desktop masonry it fills the gap under the pole photo.
  {
    src: wallCabling,
    thumb: wallCablingSm,
    caption: 'Overhead cable work on a ladder in my A We Green Enterprise uniform, October 22, 2026',
    alt: 'John Lenard on a red ladder against a wall, in a navy A We Green Enterprise uniform and cap, working on overhead cables',
  },
];
