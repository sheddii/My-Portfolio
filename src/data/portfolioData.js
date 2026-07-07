import { FaReact, FaNodeJs, FaPalette, FaMobileAlt, FaCode, FaChartBar, FaSearchLocation, FaBullhorn } from 'react-icons/fa';
import { SiMongodb, SiExpress, SiTailwindcss, SiFramer, SiFirebase, SiPostgresql, SiRedux } from 'react-icons/si';

export const services = [
  {
    id: 1,
    title: 'Web Development',
    description: 'Developing high-performance, responsive web applications using modern stacks like React, Node.js, and Tailwind CSS. Tailored to grow with your business.',
    icon: FaCode,
  },
  {
    id: 2,
    title: 'Mobile Applications',
    description: 'Creating seamless, native-feeling cross-platform mobile apps for iOS and Android that engage users and deliver value on the go.',
    icon: FaMobileAlt,
  },
  {
    id: 3,
    title: 'UI/UX Design',
    description: 'Crafting intuitive, aesthetically pleasing, and user-centric interfaces. We design with empathy to make your product simple yet powerful.',
    icon: FaPalette,
  },
  {
    id: 4,
    title: 'Branding & Identity',
    description: 'Building cohesive visual identities, including logo design, color typography schemes, and brand manuals that resonate with your target audience.',
    icon: FaBullhorn,
  },
  {
    id: 5,
    title: 'Digital Solutions',
    description: 'Providing business automation, workflow optimizations, cloud migrations, and digital consulting to streamline operations and boost efficiency.',
    icon: FaChartBar,
  }
];

export const statistics = [
  {
    id: 1,
    value: 50,
    suffix: '+',
    label: 'Projects Completed',
  },
  {
    id: 2,
    value: 100,
    suffix: '+',
    label: 'Happy Clients',
  },
  {
    id: 3,
    value: 5,
    suffix: '+',
    label: 'Years Experience',
  },
  {
    id: 4,
    value: 20,
    suffix: '+',
    label: 'Technologies Mastered',
  }
];

export const projects = [
  {
    id: 1,
    name: 'Apex Analytics Dashboard',
    description: 'A premium SaaS analytics dashboard that features real-time financial tracking, user activity visualization, data exportation, and dynamic charting.',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'Chart.js', 'React Icons'],
    image: '/assets/images/project_apex_analytics.png',
    liveUrl: 'https://apex-analytics-demo.netlify.app',
    githubUrl: 'https://github.com/shedi-concept/apex-analytics',
  },
  {
    id: 2,
    name: 'Nova Commerce Platform',
    description: 'A modern e-commerce storefront with complex state management, instant search filter integration, animated cart drawer, and dynamic checkout flow.',
    technologies: ['React', 'Redux Toolkit', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    image: '/assets/images/project_nova_commerce.png',
    liveUrl: 'https://nova-commerce-demo.netlify.app',
    githubUrl: 'https://github.com/shedi-concept/nova-commerce',
  },
  {
    id: 3,
    name: 'Scribe AI Assistant',
    description: 'An AI-powered document generation and editing assistant leveraging LLMs to draft marketing copy, summarize long texts, and refine writing styles.',
    technologies: ['React', 'Framer Motion', 'Tailwind CSS', 'OpenAI API', 'Vite'],
    image: '/assets/images/project_scribe_ai.png',
    liveUrl: 'https://scribe-ai-demo.netlify.app',
    githubUrl: 'https://github.com/shedi-concept/scribe-ai',
  },
  {
    id: 4,
    name: 'Zenith Wallet App',
    description: 'A mobile-optimized fintech wallet design featuring safe transaction histories, contact sharing, credit score charts, and quick money transfer modals.',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'React Router', 'Chart.js'],
    image: '/assets/images/project_zenith_wallet.png',
    liveUrl: 'https://zenith-wallet-demo.netlify.app',
    githubUrl: 'https://github.com/shedi-concept/zenith-wallet',
  },
  {
    id: 5,
    name: 'Pulse Health Portal',
    description: 'A patient management system that allows doctor scheduling, prescription tracking, interactive medical charts, and secure messaging.',
    technologies: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS', 'React Scroll'],
    image: '/assets/images/project_pulse_health.png',
    liveUrl: 'https://pulse-health-demo.netlify.app',
    githubUrl: 'https://github.com/shedi-concept/pulse-health',
  },
  {
    id: 6,
    name: 'Vortex Cloud CRM',
    description: 'A relationship management application containing interactive Kanban boards, sales pipelines, client logs, and task tracking.',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'Firebase', 'React Drag & Drop'],
    image: '/assets/images/project_vortex_crm.png',
    liveUrl: 'https://vortex-crm-demo.netlify.app',
    githubUrl: 'https://github.com/shedi-concept/vortex-crm',
  }
];
