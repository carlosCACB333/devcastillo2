export interface Experience {
  role: string;
  company: string;
  period: string;
  summary: string;
  achievements: string[];
  technologies: string[];
}

export interface Highlight {
  value: string;
  label: string;
  note: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  description: string;
}

export interface Profile {
  name: string;
  nickname: string;
  shortName: string;
  avatarUrl: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  website: string;
  linkedin: string;
  github: string;
  summary: string;
  cv: string;
}

export const profile: Profile = {
  name: 'Carlos Castillo',
  shortName: 'Carlos',
  nickname: 'CC',
  avatarUrl: '/profile.webp',
  role: 'Desarrollador Full-Stack | Ingeniero de Sistemas',
  location: 'Ancash, Perú',
  email: 'carloscb8080@gmail.com',
  phone: '+51 922620827',
  website: 'https://devcastillo.com',
  linkedin: 'https://linkedin.com/in/CarlosCastilloBlas',
  github: 'https://github.com/carlosCACB333',
  summary:
    'Desarrollador Full-Stack e Ingeniero de Sistemas e Informática con 4 años de experiencia en aplicaciones web, APIs REST y microservicios escalables con Python (FastAPI), Go, Node.js (Nest.js) y React (Next.js, TypeScript).',
  cv: '/cv',
};

export const whatsappMessage = `Hola Carlos, vi tu portafolio y me gustaría conectar.`;

export const highlights: Highlight[] = [
  {
    value: '4',
    label: 'años de experiencia',
    note: 'Construyendo software para productos de alta demanda.',
  },
  {
    value: 'Microservicios',
    label: 'arquitectura principal',
    note: 'Backend escalable, concurrente y mantenible.',
  },
  {
    value: 'Full-Stack',
    label: 'perfil principal',
    note: 'Producto, frontend, APIs y despliegue en un solo flujo.',
  },
];

export const experiences: Experience[] = [
  {
    role: 'Desarrollador Full-Stack',
    company: 'Gestfy',
    period: 'Noviembre 2025 – Actualidad',
    summary:
      'Desarrollo en equipo un CRM/ERP para proveedores de internet (ISP): clientes, ventas, facturación, contabilidad, tesorería, almacén, tickets, recursos humanos y gestión de red.',
    achievements: [
      'Evolución de la plataforma heredada y migración a una nueva arquitectura con PHP, Symfony, API Platform, React y TypeScript.',
      'APIs REST con Doctrine ORM y MariaDB, colas, procesos asíncronos y tareas programadas, y caché en Redis.',
      'Dashboards, agenda de técnicos con calendario, Gantt y mapas, embudo de ventas, informes y firma de documentos.',
      'Participación en la integración continua y los despliegues (CI/CD) con GitHub Actions y Docker.',
      'Pruebas automatizadas y agentes de IA (Claude Code) en el desarrollo y la revisión de código.',
    ],
    technologies: [
      'PHP',
      'Symfony',
      'API Platform',
      'MariaDB',
      'Redis',
      'React',
      'TypeScript',
      'Docker',
      'PHPUnit',
      'Vitest',
      'Playwright',
      'GitHub Actions',
      'Claude Code',
    ],
  },
  {
    role: 'Desarrollador Full-Stack',
    company: 'TypeSubs',
    period: 'Octubre 2024 – Octubre 2025',
    summary: 'Diseñé y desarrollé la arquitectura del sistema, sus interfaces y sus microservicios.',
    achievements: [
      'Arquitectura con Next.js y React.js, y microservicios escalables con Node.js y Nest.js.',
      'Integración de la pasarela de pagos Mercado Pago y autenticación de usuarios con Auth0.',
      'SSR, SSG, ISR y streaming de datos para mejorar el rendimiento, el SEO y los tiempos de carga.',
    ],
    technologies: [
      'Node.js',
      'Nest.js',
      'React.js',
      'Next.js',
      'TypeScript',
      'Redux',
      'Tailwind CSS',
      'Auth0',
      'Mercado Pago',
    ],
  },
  {
    role: 'Desarrollador Backend',
    company: 'Regob EIRL (Cliente BIM)',
    period: 'Enero 2023 – Diciembre 2024',
    summary: 'Desarrollé microservicios de alta concurrencia y transaccionalidad para la billetera digital BIM.',
    achievements: [
      'Microservicios con Python (FastAPI) y Go, y colaboración en el desarrollo del nuevo core backend.',
      'Servicios de AWS: API Gateway, SQS, SNS, ECS, EC2, S3, RDS y DynamoDB.',
      'Optimización de consultas y endpoints, e interoperabilidad con otras billeteras digitales.',
      'Migración de deuda técnica hacia arquitectura hexagonal y limpia, con pruebas automatizadas.',
    ],
    technologies: ['Python', 'FastAPI', 'Go (Golang)', 'PostgreSQL', 'MySQL', 'DynamoDB', 'AWS', 'Docker'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Lenguajes',
    items: ['Python', 'Go (Golang)', 'TypeScript', 'JavaScript', 'PHP', 'SQL', 'Java', 'Rust', 'HTML', 'CSS'],
  },
  {
    title: 'Backend',
    items: [
      'FastAPI',
      'Django',
      'Node.js',
      'Nest.js',
      'Symfony',
      'API Platform',
      'Fiber',
      'APIs REST',
      'GraphQL',
      'gRPC',
      'WebSockets',
    ],
  },
  {
    title: 'Frontend',
    items: [
      'React',
      'Next.js',
      'React Native',
      'React Router',
      'TanStack Query',
      'Redux',
      'Zustand',
      'Tailwind CSS',
      'Bootstrap',
    ],
  },
  {
    title: 'Bases de datos',
    items: ['PostgreSQL', 'MySQL', 'MariaDB', 'MongoDB', 'Redis'],
  },
  {
    title: 'AWS',
    items: ['Lambda', 'API Gateway', 'EC2', 'ECS', 'S3', 'RDS', 'DynamoDB', 'SQS', 'SNS', 'CloudFront', 'IAM'],
  },
  {
    title: 'DevOps',
    items: ['Docker', 'Kubernetes', 'Terraform', 'AWS CDK', 'GitHub Actions', 'CI/CD', 'Linux', 'Nginx'],
  },
  {
    title: 'Arquitectura',
    items: [
      'Microservicios',
      'Arquitectura hexagonal',
      'Arquitectura limpia',
      'Arquitectura orientada a eventos',
      'CQRS',
      'SOLID',
      'Clean Code',
    ],
  },
  {
    title: 'Pruebas y calidad',
    items: ['Pytest', 'Jest', 'Vitest', 'Playwright', 'PHPUnit', 'PHPStan'],
  },
  {
    title: 'Seguridad',
    items: ['OAuth 2.0', 'JWT', 'Auth0', 'OWASP Top 10'],
  },
  {
    title: 'Herramientas y metodologías',
    items: ['Git', 'GitHub', 'CodeCommit', 'Claude Code', 'agentes de IA', 'Agile', 'Scrum'],
  },
  {
    title: 'Idiomas',
    items: ['Español (nativo)', 'Inglés (lectura de documentación técnica)'],
  },
];

export const education: EducationItem[] = [
  {
    title: 'Ingeniería de Sistemas e Informática',
    institution: 'Universidad Nacional Santiago Antúnez de Mayolo',
    period: 'Abril 2018 – Diciembre 2023',
    description: 'Décimo superior y becado por méritos académicos.',
  },
  {
    title: 'Certificaciones',
    institution: 'Udemy, Platzi y Oracle Next Education',
    period: '2022 – Actualidad',
    description: 'Más de 100 certificados en desarrollo Full-Stack, Cloud y AWS. Nivel Legend en Platzi.',
  },
];
