export const resume = '/Taranvir_Khakh_Resume.pdf'
export const email = 'taranvirkhakh@hotmail.com'
export const github = 'https://github.com/taranvirk'
export const linkedIn = 'https://www.linkedin.com/in/taranvir-k-094146199/'

export const projects = [
  {
    id: 'relay',
    title: 'Relay',
    type: 'Real-time messaging',
    tags: ['React', 'TypeScript', 'Node.js', 'Socket.IO', 'Redis', 'PostgreSQL', 'Docker', 'AWS'],
    summary: 'I built Relay to keep chats in sync when a connection drops. I tested it twice with 1,000 simultaneous WebSocket connections per run.',
    details: 'I deployed Relay on AWS. I save messages to PostgreSQL before sending them across servers with Redis and Socket.IO. When someone reconnects, Relay recovers missed messages and filters out duplicates.',
    evidence: 'I ran 51 automated tests. Both local runs with 1,000 connections finished with zero connection, messaging, or recovery errors.',
    links: [['GitHub', 'relay-messaging']],
  },
  {
    id: 'stock',
    title: 'Stock Strategy Dashboard',
    type: 'Paper trading & machine learning',
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'scikit-learn', 'Docker'],
    summary: 'I designed a simulator to compare three trading strategies across 65 U.S. and Canadian securities, including the impact of fees.',
    details: 'I used 24 technical features to compare machine learning models. I kept the data in time order and tested on three successive windows so future prices couldn’t influence earlier predictions.',
    evidence: 'My backtests account for commissions and slippage. Separate portfolios let each user track their simulated positions and risk.',
    links: [['GitHub', 'Stock_Strategy_Dashboard']],
  },
  {
    id: 'snapshare',
    title: 'Snapshare',
    type: 'Social platform',
    tags: ['React', 'JavaScript', 'Node.js', 'Express', 'PostgreSQL', 'Supabase'],
    summary: 'I built a photo and video sharing app with personalized recommendations, profiles, and private messaging.',
    details: 'I wrote SQL queries to rank posts using engagement signals and load the next group of recommendations as you scroll. New messages appear immediately, with unique IDs to keep retries from creating duplicates.',
    evidence: 'I used PostgreSQL access policies to keep messages private and database constraints and triggers to keep follows and engagement counts consistent.',
    links: [['Frontend', 'snapshare-fe'], ['Backend', 'snapshare-be']],
  },
  {
    id: 'apply',
    title: 'ApplyIQ',
    type: 'Job application tracker',
    tags: ['React', 'Vite', 'Express', 'Recharts', 'REST APIs'],
    summary: 'I made a dashboard to track applications, interview stages, and notes. I can paste in a job posting to see which skills I’m missing.',
    details: 'I made each application searchable and editable, then grouped applications by status for the dashboard. The analyzer extracts keywords from job descriptions and compares them with a saved skill list.',
    evidence: 'The preview shows how a posting can be matched against a sample skill set. It runs entirely in this page.',
    links: [['GitHub', 'ApplyIQ']],
  },
]

export const jobs = [
  {
    company: 'Walmart Canada',
    role: 'Distribution Centre Team Associate · Operations III',
    city: 'Mississauga, ON',
    dates: ['Jun 2026 – Present'],
    description: 'I use a voice-directed picking system to fill store orders and check quantities. I operate a Crown centre rider to move inventory and prepare shipments safely.',
  },
  {
    company: 'Bargain Car Rental',
    role: 'Rental Car Agent · Part-time',
    city: 'Mississauga, ON',
    dates: ['Sep 2025 – May 2026', 'May 2022 – Aug 2023'],
    description: 'I prepared agreements, took calls, and coordinated rental extensions with insurance advisors. I also used Navotar to track records for a fleet of about 100 vehicles.',
  },
  {
    company: 'Best Buy Canada',
    role: 'Electronics Product Tester · Contract',
    city: 'Brampton, ON',
    dates: ['Jan 2025 – Jul 2025'],
    description: 'I tested, reset, and reimaged about 30 devices a day using Blancco and diagnostic software. I documented issues and routed laptops, desktops, and tablets for further processing.',
  },
  {
    company: 'Jack and Jones',
    role: 'Sales Associate · Part-time',
    city: 'Halton Hills, ON',
    dates: ['Oct 2023 – Dec 2024'],
    description: 'I helped customers, handled transactions, and kept the floor stocked. I used Salesforce to monitor sales and track our progress toward store targets.',
  },
]

export const skills = [
  ['Languages', 'Python, TypeScript, JavaScript, Java, C, SQL, HTML, CSS'],
  ['Web & APIs', 'React, Node.js, Express, FastAPI, Socket.IO'],
  ['Data & ML', 'PostgreSQL, Supabase, Redis, scikit-learn'],
  ['Developer tools', 'Git, GitHub, Docker, VS Code, Eclipse'],
  ['Platforms', 'AWS, Linux, Google Cloud Platform, Microsoft Office'],
]
