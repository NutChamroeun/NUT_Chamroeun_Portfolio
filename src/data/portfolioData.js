import lurnBeautyImg from '../assets/projects/lurnlurn-beauty.jpg';
import lurnSkincareImg from '../assets/projects/lurnlurn-skincare.jpg';
import lurnGarageImg from '../assets/projects/lurnlurn-garage.jpg';
import lurnPhoneImg from '../assets/projects/lurnlurn-phone.jpg';
import lineRobotImg from '../assets/projects/line-follower-robot.jpg';
import unoScratchImg from '../assets/projects/uno-scratch-poster.png';

export const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'business', label: 'Business' },
];

export const MARQUEE_ITEMS = [
  'BACKEND DEVELOPER',
  'SPRING BOOT & LARAVEL',
  'FLUTTER MOBILE APP',
  'ITE · RUPP YEAR 2',
  'PHNOM PENH',
  'SCALABLE APIS',
];

export const MARQUEE_STACK_PILLS = [
  'Java',
  'Spring Boot',
  'PHP',
  'Laravel',
  'Flutter',
  'Dart',
  'PostgreSQL',
  'MySQL',
  'REST APIs',
  'Docker & Git',
];

export const SPARK_POINTS = [
  { x: 4, y: 48, label: 'MON · 99.7% · 18ms' },
  { x: 42, y: 38, label: 'TUE · 99.8% · 15ms' },
  { x: 80, y: 42, label: 'WED · 99.8% · 16ms' },
  { x: 118, y: 24, label: 'THU · 99.9% · 13ms' },
  { x: 156, y: 28, label: 'FRI · 99.9% · 14ms' },
  { x: 196, y: 14, label: 'SAT · 99.9% · 11ms' },
  { x: 236, y: 18, label: 'SUN · 99.9% · 12ms' },
];

export const ABOUT_CARDS = [
  {
    label: 'CURRENT ROLE',
    val: 'Backend @ LurnLurn.com',
    sub: 'Building scalable backend services and APIs in production.',
  },
  {
    label: 'EDUCATION',
    val: 'RUPP · ITE Year 2',
    sub: 'Information Technology Engineering at Royal University of Phnom Penh.',
  },
  {
    label: 'BACKEND STACK',
    val: 'Spring Boot & Laravel',
    sub: 'RESTful APIs, JWT authentication, clean architecture, and SQL.',
  },
  {
    label: 'MOBILE APPS',
    val: 'Flutter & Dart',
    sub: 'Cross-platform Android & iOS apps with smooth, responsive UI.',
  },
];

export const SKILL_CATEGORIES = [
  {
    code: '01 · BACKEND',
    title: 'Spring Boot & Laravel',
    desc: 'Secure REST APIs, authentication, payment integrations, and clean domain services.',
    tags: ['Java', 'Spring Boot', 'PHP', 'Laravel', 'REST APIs', 'JWT Auth'],
  },
  {
    code: '02 · MOBILE',
    title: 'Flutter Mobile App',
    desc: 'Cross-platform mobile apps with clean architecture, state management, and fluid UI.',
    tags: ['Flutter', 'Dart', 'State Management', 'API Integration', 'Responsive UI'],
  },
  {
    code: '03 · INFRASTRUCTURE',
    title: 'Databases & Tools',
    desc: 'Relational schema design, query optimization, version control, and deployment workflows.',
    tags: ['PostgreSQL', 'MySQL', 'Git & GitHub', 'Docker', 'Postman'],
  },
];

export const FILTER_CATEGORIES = ['All', 'E-Commerce', 'Automotive', 'Tech Retail', 'Robotics', 'Games'];

export const PROJECTS = [
  {
    id: 'lurnlurn-beauty',
    category: 'E-Commerce',
    meta: 'E-COMMERCE · ADMIN DASHBOARD',
    title: 'LurnLurn Beauty',
    short: 'K-beauty & skincare storefront with bilingual KH/EN catalog, cart, wishlist, and full Admin Dashboard.',
    overview: 'Built with the LurnLurn team as a production-ready K-beauty storefront and admin suite. I architected and built the backend APIs powering products, skin-concern filters, bilingual content, customer orders, and the admin management dashboard.',
    role: 'Backend Developer · Team',
    highlight: 'Storefront + Admin Dashboard',
    image: lurnBeautyImg,
    contributions: [
      'Designed RESTful APIs for products, categories, skin-concern filters, cart, and wishlist.',
      'Built Admin Dashboard endpoints for inventory CRUD, pricing, order tracking, and role-based access.',
      'Structured bilingual Khmer/English product schema with USD/KHR currency support.',
    ],
    tags: ['Spring Boot', 'Laravel', 'Admin Dashboard', 'REST API', 'SQL'],
  },
  {
    id: 'lurnlurn-skincare',
    category: 'E-Commerce',
    meta: 'SKINCARE · ADMIN DASHBOARD',
    title: 'LurnLurn Skincare',
    short: 'Editorial skincare commerce platform with promotions engine, concern filtering, and Admin Dashboard.',
    overview: 'A modern editorial skincare platform created with the LurnLurn team. I developed the backend services handling product collections, promotional campaigns, customer authentication, order processing, and full Admin Dashboard controls.',
    role: 'Backend Developer · Team',
    highlight: 'Promotions & Admin CMS',
    image: lurnSkincareImg,
    contributions: [
      'Engineered catalog, promotions, and discount rule APIs for dynamic storefront collections.',
      'Implemented secure Admin Dashboard APIs for managing stock, orders, and banners.',
      'Optimized relational queries for fast category and skin-concern filtering.',
    ],
    tags: ['Spring Boot', 'Laravel', 'Admin Dashboard', 'JWT Auth', 'MySQL'],
  },
  {
    id: 'lurnlurn-garage',
    category: 'Automotive',
    meta: 'AUTOMOTIVE · ADMIN DASHBOARD',
    title: 'LurnLurn Garage',
    short: 'Phnom Penh car showroom & garage platform with inspection booking, filters, and Admin Dashboard.',
    overview: 'Full automotive showroom & garage web platform built with the LurnLurn team. I engineered the backend APIs for vehicle inventory (Tax Paper & Plate Number), multi-criteria car search, inspection booking, installment inquiries, and the dealer Admin Dashboard.',
    role: 'Backend Developer · Team',
    highlight: '150-Pt Showroom + Admin',
    image: lurnGarageImg,
    contributions: [
      'Built multi-filter search APIs by brand, model, year, budget, Tax Paper, and Plate Number.',
      'Created inspection booking & installment inquiry endpoints connected to admin notifications.',
      'Developed Admin Dashboard APIs for vehicle listings, verification status, and lead management.',
    ],
    tags: ['Spring Boot', 'Laravel', 'Admin Dashboard', 'Search API', 'PostgreSQL'],
  },
  {
    id: 'lurnlurn-phone-shop',
    category: 'Tech Retail',
    meta: 'TECH RETAIL · ADMIN DASHBOARD',
    title: 'LurnLurn Phone Shop',
    short: 'Flagship smartphone store with variant pricing, device comparison, Phone Finder, and Admin Dashboard.',
    overview: 'High-conversion smartphone retail platform built with the LurnLurn team. I built the backend architecture for flagship device variants (color/storage), spec comparison, Phone Finder queries, checkout workflows, and the store Admin Dashboard.',
    role: 'Backend Developer · Team',
    highlight: 'Variant Catalog + Admin',
    image: lurnPhoneImg,
    contributions: [
      'Architected relational schema for smartphone models, color/storage variants, and live stock.',
      'Built comparison & Phone Finder filter APIs for fast spec-based product discovery.',
      'Engineered Admin Dashboard CRUD for deals, pricing, orders, and Telegram order alerts.',
    ],
    tags: ['Spring Boot', 'Laravel', 'Admin Dashboard', 'REST API', 'SQL'],
  },
  {
    id: 'line-following-robot',
    category: 'Robotics',
    meta: 'ARDUINO · EMBEDDED C++',
    title: 'Line-Following Robot Car',
    short: 'Autonomous 4WD Arduino robot car using IR sensors and an L298N motor driver to track black-line courses.',
    overview: 'Built a 4-wheel-drive autonomous line-following robot car for Information Technology Engineering at RUPP. Powered by an Arduino Uno, L298N dual H-bridge motor driver, and IR line-tracking sensors to detect and smoothly follow black-tape tracks and sharp turns.',
    role: 'Embedded & Hardware Developer',
    highlight: 'Autonomous 4WD IR Tracking',
    image: lineRobotImg,
    thumbPosition: 'center center',
    contribLabel: 'KEY HARDWARE & FIRMWARE DETAILS',
    contributions: [
      'Wired and integrated Arduino Uno, L298N dual H-bridge motor driver, breadboard, power switch, and 4 DC gear motors.',
      'Programmed real-time IR sensor polling and PWM motor-speed steering logic in Embedded C++ for smooth cornering.',
      'Calibrated sensor thresholds and differential wheel speeds to handle curves and intersections accurately.',
    ],
    tags: ['Arduino Uno', 'C++', 'L298N Driver', 'IR Sensors', '4WD Robotics'],
  },
  {
    id: 'khmer-uno-scratch',
    category: 'Games',
    meta: 'SCRATCH · GAME LOGIC',
    title: 'Khmer UNO (Scratch)',
    short: 'Interactive Khmer-language UNO card game built in Scratch with single-player AI, multiplayer, settings, and rules.',
    overview: 'Designed and programmed a complete Khmer-language UNO card game (លេង UNO) in Scratch. Features single-player mode against bot logic (លេងម្នាក់ឯង), multiplayer mode (លេងជាមួយគ្នា), configurable settings (ការកំណត់), and an interactive how-to-play guide (របៀបលេង).',
    role: 'Game Logic & Scratch Developer',
    highlight: 'Khmer UI · 1P AI & Multiplayer',
    image: unoScratchImg,
    thumbPosition: 'center center',
    contribLabel: 'KEY GAMEPLAY & LOGIC FEATURES',
    contributions: [
      'Built full UNO card deck shuffling, turn management, color/number matching, and action card rules (+2, +4, Reverse, Skip).',
      'Implemented both Single-Player bot decision logic and Multiplayer turn flow with clear Khmer-language UI menus.',
      'Added interactive Settings and How-to-Play screens for an accessible, polished player experience.',
    ],
    tags: ['Scratch', 'Game Logic', 'Event-Driven', 'Khmer UI', 'Algorithms'],
  },
];

export const VENTURES = [
  {
    badge: 'LIVE · DIGITAL SOLUTIONS PLATFORM',
    role: 'CO-FOUNDER & BACKEND DEV',
    name: 'LURNLURN',
    khmerName: 'លឿនៗ',
    url: 'https://www.lurnlurn.com/',
    desc: 'LurnLurn (លឿនៗ — meaning "Fast") is a Phnom Penh-based digital solutions and ready-to-use website template platform built to help Cambodian SMEs, online shops, restaurants, portfolios, and schools launch professional websites quickly and affordably.',
    highlights: [
      {
        title: 'Ready-to-Launch Templates',
        detail: 'Curated storefronts and websites for clothing, skincare, phone shops, restaurants, portfolios, and schools.',
      },
      {
        title: 'Khmer-First & Mobile-Ready',
        detail: 'Designed natively for both Khmer and English audiences with fast, responsive layouts across phone and desktop.',
      },
      {
        title: 'Streamlined Orders & Local Payments',
        detail: 'Online template request workflow paired with Bakong KHQR, local bank transfers, and direct Telegram support.',
      },
    ],
  },
];
