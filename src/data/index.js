import {
    Home as HomeIcon,
    User,
    Code2,
    Mail,
    PanelsTopLeft,
    ServerCog,
    Database,
    BrainCircuit,
    Smartphone,
    Workflow,
    Globe2,
    GraduationCap,
    BookOpen,
    Award,
    Coffee,
    Target,
    Lightbulb,
    Handshake,
    Rocket,
    Users,
    Trophy,
    Cloud,
    Palette,
  } from 'lucide-react';
  
  export const navItems = [
    { label: 'Home', id: 'home', icon: HomeIcon },
    { label: 'About', id: 'about', icon: User },
    { label: 'Projects', id: 'projects', icon: Code2 },
    { label: 'Contact', id: 'contact', icon: Mail },
  ];
  
  export const skillsData = [
    {
      title: 'Frontend Development',
      icon: PanelsTopLeft,
      items: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'React', 'Angular 21'],
      color: '#c9a45c',
    },
    {
      title: 'Backend Development',
      icon: ServerCog,
      items: ['C#', 'ASP.NET Core Web API', '.NET', 'Entity Framework Core'],
      color: '#082c31',
    },
    {
      title: 'Database',
      icon: Database,
      items: ['SQL Server', 'MongoDB'],
      color: '#c9a45c',
    },
    {
      title: 'AI & Machine Learning',
      icon: BrainCircuit,
      items: ['ONNX', 'YAMNet', 'TensorFlow.js', 'AI API Integration'],
      color: '#082c31',
    },
    {
      title: 'Mobile Development',
      icon: Smartphone,
      items: ['Flutter', 'Dart'],
      color: '#c9a45c',
    },
    {
      title: 'Tools & Technologies',
      icon: Workflow,
      items: ['Git', 'GitHub', 'Swagger', 'JWT', 'REST APIs', 'Firebase'],
      color: '#082c31',
    },
  ];
  
  export const projectsData = [
    {
      index: '01 / 04',
      name: 'Finova',
      type: 'Virtual Banking System',
      description:
        'A modern virtual banking application focused on secure digital banking functionality with real-time transactions.',
      tech: ['ASP.NET Core Web API', 'C#', 'Entity Framework Core', 'SQL Server', 'JWT', 'Angular'],
      visual: 'finova',
      symbol: '₣',
      code: ['finova / secure-finance', 'transactions', 'accounts', 'identity'],
      github: 'https://github.com/',
    },
    {
      index: '02 / 04',
      name: 'Khamoshi Suno',
      type: 'Sound, translated',
      description:
        'An AI-powered accessibility solution designed to help deaf users interact with important sounds and information.',
      tech: ['.NET MAUI', 'ONNX', 'YAMNet', 'AI', 'ASP.NET Core'],
      visual: 'khamoshi',
      symbol: '◌',
      code: ['khamoshi-suno / listen', 'sound-detection', 'accessibility', 'real-time'],
      github: 'https://github.com/',
    },
    {
      index: '03 / 04',
      name: 'Women Security',
      type: 'Safety, considered',
      description:
        'A safety-focused application designed around emergency assistance and security features for women.',
      tech: ['.NET', 'REST APIs', 'Mobile UX', 'Security'],
      visual: 'security',
      symbol: '✧',
      code: ['women-security / protect', 'emergency-assist', 'trusted-contacts', 'location'],
      github: 'https://github.com/',
    },
    {
      index: '04 / 04',
      name: 'CurrenSee',
      type: 'Currency, simplified',
      description:
        'A modern currency conversion application with a clean mobile interface and live exchange rates.',
      tech: ['Flutter', 'Dart', 'API Integration'],
      visual: 'currency',
      symbol: '↗',
      code: ['current-see / convert', 'live-rates', 'simple-interface', 'mobile-first'],
      github: 'https://github.com/',
    },
  ];
  
  export const servicesData = [
    { 
      title: 'Web Development', 
      icon: Globe2, 
      description: 'Full-stack web applications with modern frameworks',
      features: ['React', 'Angular', '.NET Core', 'REST APIs']
    },
    { 
      title: 'Mobile Apps', 
      icon: Smartphone, 
      description: 'Cross-platform mobile applications with Flutter',
      features: ['Flutter', 'Dart', 'Firebase', 'Push Notifications']
    },
    { 
      title: 'AI Solutions', 
      icon: BrainCircuit, 
      description: 'Intelligent applications powered by machine learning',
      features: ['ONNX', 'TensorFlow.js', 'YAMNet', 'AI Integration']
    },
    { 
      title: 'UI/UX Design', 
      icon: Palette, 
      description: 'Beautiful, responsive interfaces with great user experience',
      features: ['Figma', 'Responsive', 'Animations', 'Accessibility']
    },
    { 
      title: 'Database Design', 
      icon: Database, 
      description: 'Efficient data storage and management solutions',
      features: ['SQL Server', 'MongoDB', 'Firebase', 'Optimization']
    },
    { 
      title: 'Cloud Solutions', 
      icon: Cloud, 
      description: 'Scalable cloud-based applications and deployments',
      features: ['Azure', 'AWS', 'DevOps', 'CI/CD']
    },
  ];
  
  export const reasonsData = [
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'I focus on delivering solutions that achieve your business goals. Every line of code is written with purpose.',
    },
    {
      icon: Lightbulb,
      title: 'Creative Thinker',
      description: 'I bring fresh ideas and innovative approaches to every project, finding elegant solutions to complex problems.',
    },
    {
      icon: Handshake,
      title: 'Reliable Partner',
      description: 'I communicate clearly and deliver on time, every time. Your trust is my priority.',
    },
    {
      icon: Rocket,
      title: 'Fast Learner',
      description: 'I quickly adapt to new technologies and industry trends, staying ahead of the curve.',
    },
    {
      icon: Users,
      title: 'User-Centric',
      description: 'I build solutions with the end-user experience in mind, creating products people love to use.',
    },
    {
      icon: Trophy,
      title: 'Quality Driven',
      description: 'I write clean, maintainable code and follow best practices, ensuring long-term success.',
    },
  ];
  
  export const statsData = [
    { value: '5+', label: 'Projects Completed' },
    { value: '100%', label: 'Client Satisfaction' },
    { value: '2+', label: 'Years of Learning' },
    { value: '6', label: 'Tech Stacks Mastered' },
  ];
  
  export const experienceData = [
    { year: 'PRESENT', title: 'Software Engineering Education', desc: 'Higher Diploma in Software Engineering — Aptech', icon: GraduationCap },
    { year: 'COMPLETED', title: 'Intermediate Education', desc: 'Intermediate — Completed', icon: Award },
    { year: 'ONGOING', title: 'Development Journey', desc: 'Learning and building projects using modern technologies.', icon: Coffee },
  ];
  
  export const educationData = [
    {
      title: 'Higher Diploma',
      subtitle: 'Software Engineering',
      institution: 'Aptech',
      icon: GraduationCap,
      items: ['Software Development', 'Web Development', 'Programming', 'Database Development', 'Application Development']
    },
    {
      title: 'Intermediate',
      subtitle: 'Completed',
      institution: 'A foundation for curiosity',
      icon: BookOpen,
      quote: '"The best way to predict the future is to create it."'
    }
  ];
  
  export const aboutStatsData = [
    { label: 'Higher Diploma', desc: 'Software Engineering', sub: 'Aptech · In progress' },
    { label: 'Completed', desc: 'Intermediate', sub: 'A foundation for what comes next' },
    { label: 'Practical Projects', desc: 'Multiple', sub: 'From secure banking to accessible AI' },
  ];
  
  export const heroStatsData = [
    { number: '5+', label: 'Projects' },
    { number: '6', label: 'Tech Stacks' },
    { number: '100%', label: 'Commitment' },
  ];
  
  export const progressData = [
    { label: 'Software Engineering', value: 75 },
    { label: 'Project Experience', value: 60 },
    { label: 'AI & ML', value: 40 },
  ];
  
  export const marqueeItems = [
    'Software Development',
    'Beautiful Interfaces',
    'Practical Solutions',
    'Always Learning',
    'Clean Code',
    'User Experience',
  ];