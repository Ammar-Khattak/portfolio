import { Injectable, signal, computed } from '@angular/core';
import { Project, SkillCard, TimelineItem, Metric, ProjectCategory, SkillCategory } from '../models/portfolio.model';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  // --- Personal & Profile Info ---
  readonly developerName = signal<string>('Muhammad Ammar Ahmed');
  readonly title = signal<string>('Senior Full Stack .NET & Angular Engineer');
  readonly experienceYears = signal<number>(6);
  readonly email = signal<string>('ammar5508@gmail.com');
  readonly phone = signal<string>('+923139890286');
  readonly location = signal<string>('Islamabad, Pakistan');
  /** LinkedIn profile URL. Empty hides the card on the contact section. */
  /** Resume PDF served from src/assets. */
  readonly resumeUrl = 'assets/Muhammad-Ammar-Ahmed-Resume.pdf';
  readonly linkedInUrl = signal<string>('https://www.linkedin.com/in/muhammad-ammar-ahmed-30921812b/');
  /** Formspree endpoint for the contact form. Empty shows an email fallback instead of a fake success. */
  readonly formEndpoint = signal<string>('https://formspree.io/f/xzegeqyg');

  // --- Metrics ---
  readonly metrics = signal<Metric[]>([
    { value: 6, suffix: '+', label: 'Years of Engineering Experience' },
    { value: 5, suffix: '+', label: 'Major Enterprise & Gov Systems' }
  ]);

  // --- Projects Data ---
  private readonly _projects = signal<Project[]>([
    {
      id: 'amp',
      title: 'AMP — Panama Maritime Authority Certification System',
      client: 'CROEM • Panama Maritime Authority',
      category: 'maritime',
      badgeLabel: 'Maritime & Gov',
      badgeClass: 'maritime',
      role: 'Sr. Software Engineer (.NET Core & Angular)',
      summary: 'A maritime certification platform built with ABP Boilerplate, ASP.NET Core and Angular. Agents apply for certificates for ships transiting the Panama Canal; inspectors verify compliance and issue the certified documents.',
      overview: 'AMP is a regulation-compliant, end-to-end certification platform for the Panama Maritime Authority, used by 500–1,000+ agents, inspectors, technical officers and administrators. I work in a 6-person engineering team, coordinating asynchronously with Panama-based stakeholders across time zones.',
      features: [
        'Agent workflows: sign-up, client onboarding and certificate applications',
        'Inspector workflows: review, compliance verification and certificate issuance',
        'Resolved a critical Oracle database bottleneck to cut API response latency'
      ],
      architecture: [
        'Built the platform on ABP Boilerplate, ASP.NET Core and Angular.',
        'Built agent-facing workflows so agents can sign up, onboard new clients and submit certificate applications for ships transiting the Panama Canal.',
        'Developed inspector verification workflows so inspectors can review submitted applications, verify compliance and issue certified certificates.',
        'Diagnosed and resolved a critical Oracle database bottleneck, reducing response latency across the certification workflow.',
        'Collaborated in a 6-person team with Panama-based stakeholders across time zones to deliver a regulation-compliant, end-to-end platform.'
      ],
      impact: 'Used by 500–1,000+ agents, inspectors, technical officers and administrators; removed a critical database bottleneck that was slowing the certification workflow.',
      techStack: ['ABP Boilerplate', 'ASP.NET Core', 'Angular', 'TypeScript', 'Oracle']
    },
    {
      id: 'digicel-haiti',
      title: 'Digicel Haiti — Mobile Financial Services Admin Panel',
      client: 'AKSA-SDS • Digicel Haiti',
      category: 'fintech',
      badgeLabel: 'Fintech & Wallet',
      badgeClass: 'fintech',
      role: 'Software Engineer (.NET Core & Angular)',
      summary: 'Enhanced the Admin Panel for Digicel Haiti, a mobile financial service and digital wallet provider, used by about 100 active admin users.',
      overview: 'The Admin Panel gives finance-service administrators at Digicel Haiti, a mobile financial service and digital wallet provider, the tools to monitor and report on transactions. It supports about 100 active admin users.',
      features: [
        'Web API improvement for transaction-log processing',
        'Responsive Angular components for finance administrators',
        'Stored procedures for faster data retrieval'
      ],
      architecture: [
        'Engineered a Web API improvement for transaction-log processing, ensuring accurate, real-time reporting within the Admin Panel.',
        'Designed and built responsive Angular frontend components, improving usability for finance-service administrators.',
        'Optimized backend database interactions using stored procedures, improving data retrieval efficiency.'
      ],
      impact: 'Accurate, real-time transaction reporting for about 100 active admin users, with a more usable interface and more efficient data retrieval.',
      techStack: ['ASP.NET Core', 'Angular', 'C#', 'SQL Server', 'Stored Procedures', 'Web APIs']
    },
    {
      id: 'digicel-jamaica',
      title: 'Digicel Jamaica — Admin Panel',
      client: 'AKSA-SDS • Digicel Jamaica',
      category: 'telecom',
      badgeLabel: 'Telecom Operations',
      badgeClass: 'telecom',
      role: 'Software Engineer (.NET Core & Angular)',
      summary: 'Built and maintained the Admin Panel for Digicel Jamaica, a leading telecommunications provider, supporting about 100 admin users.',
      overview: 'The Admin Panel is the internal administrative application used by about 100 admin users at Digicel Jamaica, a leading telecommunications provider. I built it and maintained it.',
      features: [
        'ASP.NET Core Web APIs for reliable, low-latency frontend–backend communication',
        'Optimized stored procedures for query performance',
        'Built and maintained for about 100 admin users'
      ],
      architecture: [
        'Built and maintained the Admin Panel, supporting about 100 admin users.',
        'Developed Web APIs with ASP.NET Core to enable reliable, low-latency communication between the frontend and backend.',
        'Implemented and optimized stored procedures, improving database query performance and data management.'
      ],
      impact: 'A maintained admin application for about 100 users, with faster database queries and reliable frontend–backend communication.',
      techStack: ['ASP.NET Core', 'Angular', 'Web APIs', 'C#', 'SQL Server', 'Stored Procedures']
    },
    {
      id: 'paymax',
      title: 'Zong Paymax — Mobile Financial Services Admin Panel',
      client: 'AKSA-SDS • Zong (China Mobile Pakistan)',
      category: 'fintech',
      badgeLabel: 'Fintech & Payments',
      badgeClass: 'fintech',
      role: 'Jr. Software Engineer (.NET Core & Angular)',
      summary: 'Contributed to Zong Paymax, a mobile financial service enabling secure digital payments across Pakistan, building Admin Panel features used by about 500 admin and normal users.',
      overview: 'Zong Paymax is a mobile financial service enabling secure digital payments across Pakistan. I contributed to its Admin Panel, which supports about 500 admin and normal users.',
      features: [
        'Angular features to monitor transaction logs',
        'Security-key configuration and user account status management',
        'ASP.NET Core Web APIs and stored procedures'
      ],
      architecture: [
        'Designed and developed Admin Panel features in Angular so administrators can monitor transaction logs, configure security keys and manage user account status (active/inactive).',
        'Built backend Web APIs in ASP.NET Core and implemented stored procedures for reliable, efficient database communication.'
      ],
      impact: 'Gave administrators tools for transaction-log monitoring, security-key configuration and account management in an Admin Panel supporting about 500 users.',
      techStack: ['ASP.NET Core', 'Angular', 'C#', 'SQL Server', 'Stored Procedures', 'Web APIs']
    },
    {
      id: 'jazz-lms',
      title: 'Jazz LMS — Learning Management System Admin Panel',
      client: 'AKSA-SDS • Jazz (VEON Group)',
      category: 'telecom',
      badgeLabel: 'Telecom LMS',
      badgeClass: 'telecom',
      role: 'Jr. Software Engineer (.NET Core & Angular)',
      summary: 'Built key sections of the Jazz Learning Management System Admin Panel with Angular 8 and ASP.NET Core 3.1, supporting about 50 admin and normal users.',
      overview: 'Jazz LMS is a learning management system, and I built key sections of its Admin Panel, which supports about 50 admin and normal users.',
      features: [
        'Angular 8 interfaces for system logs and key configuration',
        'User status management (enable/disable, active/inactive)',
        'ASP.NET Core 3.1 Web APIs'
      ],
      architecture: [
        'Developed frontend interfaces in Angular 8 so administrators can monitor system logs, configure keys and manage user status (enable/disable, active/inactive).',
        'Created Web APIs using ASP.NET Core 3.1 to connect the frontend and backend systems.'
      ],
      impact: 'Delivered key sections of the admin tooling used by about 50 admin and normal users.',
      techStack: ['Angular 8', 'ASP.NET Core 3.1', 'C#', 'SQL Server', 'Web APIs']
    }
  ]);

  // Selected project filter signal
  readonly selectedProjectCategory = signal<ProjectCategory>('all');

  // Filtered projects computed signal
  readonly filteredProjects = computed(() => {
    const category = this.selectedProjectCategory();
    if (category === 'all') return this._projects();
    return this._projects().filter(p => p.category === category);
  });

  // Selected project for modal dialog
  readonly activeModalProject = signal<Project | null>(null);

  // --- Skills Data ---
  private readonly _skills = signal<SkillCard[]>([
    {
      title: 'ASP.NET Core & C#',
      category: 'backend',
      level: 'Primary backend stack',
      description: 'Web API design and microservices architecture; ASP.NET Core Web APIs built for reliable, low-latency frontend–backend communication.',
      tags: ['C#', 'ASP.NET Core', 'ASP.NET MVC', 'ASP.NET Framework', 'REST APIs', 'Microservices'],
      icon: 'fa-solid fa-code',
      bgClass: 'dotnet-bg'
    },
    {
      title: 'ABP Boilerplate',
      category: 'backend',
      level: 'Used on AMP',
      description: 'The Panama Maritime Authority platform is built on ABP Boilerplate with ASP.NET Core and Angular.',
      tags: ['ABP Boilerplate', 'ASP.NET Core', 'Angular'],
      icon: 'fa-solid fa-layer-group',
      bgClass: 'abp-bg'
    },
    {
      title: 'Angular',
      category: 'frontend',
      level: 'Angular 8 and later',
      description: 'Single Page Applications and Admin Panel interfaces for fintech, telecom and government clients.',
      tags: ['Angular (8+)', 'Angular Material', 'TypeScript', 'SPA Development'],
      icon: 'fa-brands fa-angular',
      bgClass: 'angular-bg'
    },
    {
      title: 'SQL Server & Oracle',
      category: 'database',
      level: 'Stored procedures & query tuning',
      description: 'Stored procedures and query optimization to improve data retrieval; diagnosed and resolved a critical Oracle bottleneck on AMP.',
      tags: ['Microsoft SQL Server', 'Oracle', 'SQL', 'Stored Procedures', 'Query Optimization'],
      icon: 'fa-solid fa-database',
      bgClass: 'sql-bg'
    },
    {
      title: 'Entity Framework & LINQ',
      category: 'database',
      level: 'Data access',
      description: 'Data access in ASP.NET Core applications with EF Core and LINQ.',
      tags: ['Entity Framework Core', 'LINQ'],
      icon: 'fa-solid fa-network-wired',
      bgClass: 'orm-bg'
    },
    {
      title: 'Azure DevOps & Tooling',
      category: 'devops',
      level: 'Delivery tooling',
      description: 'Source control, CI/CD, and debugging and performance tuning.',
      tags: ['Azure DevOps', 'Git', 'CI/CD', 'Debugging & Performance Tuning'],
      icon: 'fa-brands fa-microsoft',
      bgClass: 'devops-bg'
    },
    {
      title: 'Agile Delivery & Collaboration',
      category: 'devops',
      level: 'Remote, hybrid & onsite',
      description: 'Agile/Scrum delivery with code reviews, working with distributed, cross-timezone teams.',
      tags: ['Agile/Scrum', 'Code Reviews', 'Design Patterns', 'Cross-Functional Collaboration'],
      icon: 'fa-solid fa-list-check',
      bgClass: 'agile-bg'
    },
    {
      title: 'AI-Assisted Development',
      category: 'devops',
      level: 'Tools + personal projects',
      description: 'GitHub Copilot, ChatGPT and Claude Code to accelerate coding, debugging and code reviews. Explored Hugging Face models and RAG (with chunking) in small personal learning projects.',
      tags: ['GitHub Copilot', 'ChatGPT', 'Claude Code', 'Hugging Face', 'RAG'],
      icon: 'fa-solid fa-robot',
      bgClass: 'ui-bg'
    }
  ]);

  readonly selectedSkillCategory = signal<SkillCategory>('all');

  readonly filteredSkills = computed(() => {
    const category = this.selectedSkillCategory();
    if (category === 'all') return this._skills();
    return this._skills().filter(s => s.category === category);
  });

  // --- Experience & Education Timeline ---
  readonly timeline = signal<TimelineItem[]>([
    {
      role: 'Senior Software Engineer (.NET Core & Angular)',
      company: 'CROEM • Islamabad, Pakistan',
      period: 'September 2023 – Present',
      summary: 'Engineering AMP, the maritime certification platform for the Panama Maritime Authority, in a 6-person team.',
      bullets: [
        'Engineered the platform with ABP Boilerplate, ASP.NET Core and Angular, used by 500–1,000+ agents, inspectors, technical officers and administrators.',
        'Built agent workflows (sign-up, client onboarding, certificate applications for ships transiting the Panama Canal) and inspector workflows (review, compliance verification, certificate issuance).',
        'Improved API performance by diagnosing and resolving a critical Oracle database bottleneck, reducing response latency across the certification workflow.',
        'Coordinated asynchronously with Panama-based stakeholders across time zones to deliver a regulation-compliant, end-to-end platform.'
      ],
      tech: ['ABP Boilerplate', 'ASP.NET Core', 'Angular', 'Oracle'],
      icon: 'fa-solid fa-briefcase'
    },
    {
      role: 'Software Engineer (.NET Core & Angular)',
      company: 'AKSA-SDS • Islamabad, Pakistan',
      period: 'December 2022 – September 2023',
      summary: 'Admin Panels for two international telecom and mobile-financial-service clients.',
      bullets: [
        'Digicel Haiti: enhanced the Admin Panel (about 100 active admin users); built a Web API improvement for transaction-log processing, responsive Angular components, and stored procedures that improved data retrieval.',
        'Digicel Jamaica: built and maintained the Admin Panel (about 100 admin users); developed ASP.NET Core Web APIs for low-latency frontend–backend communication and optimized stored procedures.'
      ],
      tech: ['ASP.NET Core', 'Angular', 'C#', 'Stored Procedures', 'Web APIs'],
      icon: 'fa-solid fa-code-branch'
    },
    {
      role: 'Jr. Software Engineer (.NET Core & Angular)',
      company: 'AKSA-SDS • Islamabad, Pakistan',
      period: 'March 2021 – November 2022',
      summary: 'Admin Panel features and Web APIs for a mobile financial service and a learning management system.',
      bullets: [
        'Zong Paymax: designed and developed Angular Admin Panel features (transaction-log monitoring, security-key configuration, user account status) for about 500 admin and normal users; built ASP.NET Core Web APIs and stored procedures.',
        'Jazz LMS: built key sections of the Admin Panel (about 50 admin and normal users) with Angular 8 interfaces and ASP.NET Core 3.1 Web APIs.'
      ],
      tech: ['ASP.NET Core 3.1', 'Angular 8', 'Stored Procedures', 'Web APIs'],
      icon: 'fa-solid fa-terminal'
    },
    {
      role: 'Intern (.NET Core & Angular)',
      company: 'AKSA-SDS • Islamabad, Pakistan',
      period: 'December 2020 – March 2021',
      summary: 'Hands-on experience with ASP.NET MVC and ASP.NET Core fundamentals.',
      bullets: [
        'Built backend APIs using ASP.NET Core.',
        'Developed Single Page Applications with Angular 8 integrated with ASP.NET Core and SQL Server.'
      ],
      tech: ['ASP.NET MVC', 'ASP.NET Core', 'Angular 8', 'SQL Server'],
      icon: 'fa-solid fa-graduation-cap'
    },
    {
      role: 'Bachelor of Science in Software Engineering',
      company: 'International Islamic University • Islamabad, Pakistan',
      period: '2016 – 2020',
      summary: 'Four-year BS in Software Engineering.',
      tech: ['Software Engineering', 'Algorithm Design'],
      isEducation: true,
      icon: 'fa-solid fa-award'
    }
  ]);

  // Actions
  setProjectCategory(category: ProjectCategory): void {
    this.selectedProjectCategory.set(category);
  }

  setSkillCategory(category: SkillCategory): void {
    this.selectedSkillCategory.set(category);
  }

  openProjectModal(projectId: string): void {
    const found = this._projects().find(p => p.id === projectId) || null;
    this.activeModalProject.set(found);
  }

  closeProjectModal(): void {
    this.activeModalProject.set(null);
  }
}
