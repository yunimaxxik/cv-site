export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  image?: string;
}

export interface Experience {
  company: string;
  position: string;
  period: string;
  description: string;
}

export const PROJECTS_DATA: Project[] = [
  {
    id: '1',
    title: 'Todo App (React & TypeScript)',
    description:
      'Менеджер задач с поддержкой фильтрации, локального хранения и современной оптимизацией.',
    techStack: ['React', 'TypeScript', 'Vite', 'SCSS'],
    githubUrl: 'https://github.com/yunimaxxik/todoReact'
  },
  {
    id: '2',
    title: 'Retro Game Project',
    description:
      'Тактическая пошаговая браузерная игра с покрытием юнит-тестами.',
    techStack: ['JavaScript', 'Webpack', 'Jest', 'Babel', 'ESLint'],
    githubUrl: 'https://github.com/yunimaxxik/retroGame'
  }
];

export const RESUME_DATA = {
  education: [
    {
      institution: 'Финансовый университет при Правительстве РФ',
      degree: 'Прикладная информатика в экономике и финансах',
      period: '2024 — 2029'
    },
    {
      institution: 'Колледж информатики и программирования',
      degree: 'Программирование в компьютерных системах',
      period: '2020 — 2024'
    }
  ],
  experience: [
    {
      company: 'Фриланс / Пет-проекты',
      position: 'Junior Frontend Developer',
      period: '2024 — Наст. время',
      description:
        'Разработка SPA приложений на React + TypeScript, верстка по макетам Figma.'
    }
  ] as Experience[],
  skills: [
    'JavaScript',
    'TypeScript',
    'React',
    'HTML5 / CSS3',
    'Git',
    'Vite',
    'Express.js',
    'MongoDB',
    'WebPack',
    'Jest',
    'NodeJS'
  ]
};
