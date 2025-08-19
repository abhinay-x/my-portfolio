import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github, Filter, Search } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const ProjectsSection = () => {
  const { darkMode: isDark } = useTheme();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'web', name: 'Web Apps' },
    { id: 'ai-ml', name: 'AI' },
    { id: 'backend', name: 'Backend' },
    { id: 'mobile', name: 'Mobile' },
    { id: 'web-app', name: 'Web Applications' },
    { id: 'personal-portfolio', name: 'Personal' }
  ];

  // Mock projects data for demonstration
  const mockProjects = [
    {
      id: '1',
      title: 'Portfolio (React + Vite)',
      description: 'Clean, minimalist SPA to showcase my frontend skills with dark mode and smooth navigation.',
      longDescription: 'A professional single-page application built to highlight my frontend development skills using React, Vite, and Tailwind CSS. Features include dark/light mode toggle, smooth scrolling, responsive design, certifications showcase, and sectioned navigation tailored for internship and placement outreach.',
      techStack: ['React 18', 'Vite', 'Tailwind CSS', 'React Router DOM'],
      category: 'personal-portfolio',
      featured: true,
      githubUrl: 'https://github.com/abhinay-x/portfolio',
      liveUrl: 'https://abhinay-chary-portfolio.vercel.app/',
      imageUrls: ['/images/portfolio.png'],
      createdAt: new Date('2025-08-18')
    },
    
    {
      id: '2',
      title: 'SAPMS - Smart Academic Performance Management System',
      description: 'Advanced analytics platform for tracking and analyzing student academic performance with interactive dashboards.',
      longDescription: 'Student Academic Performance Management System with comprehensive analytics, reporting tools, and data visualization for educational institutions.',
      techStack: ['JavaScript', 'React', 'MongoDB', 'Chart.js', 'Express.js'],
      category: ['web', 'backend'],
      featured: true,
      githubUrl: 'https://github.com/abhinay-x/SAPMS',
      liveUrl: 'https://sapms-main.vercel.app',
      imageUrls: ['/images/sapms.png'],
      createdAt: new Date('2025-08-17')
    },
    {
      id: '3',
      title: 'SkillNest Connect - Professional Networking',
      description: 'Professional networking platform with skill-based matching and collaboration tools.',
      longDescription: 'A modern professional networking platform built with React and Firebase, featuring skill-based matching, real-time messaging, and project collaboration tools.',
      techStack: ['React', 'Firebase', 'JavaScript', 'Tailwind CSS', 'Node.js'],
      category: ['web', 'backend'],
      featured: true,
      githubUrl: 'https://github.com/abhinay-x/skillnest-connect',
      liveUrl: 'https://skillfind-connect.vercel.app/',
      imageUrls: ['/images/skillnest.png'],
      createdAt: new Date('2025-08-16')
    },
    {
      id: '4',
      title: 'Dynamic Form Builder',
      description: 'Drag-and-drop form builder with dynamic validation and export capabilities.',
      longDescription: 'A comprehensive form builder application with drag-and-drop interface, dynamic field validation, conditional logic, and multiple export formats.',
      techStack: ['React', 'JavaScript', 'Node.js', 'MongoDB', 'Express.js'],
      category: 'web',
      featured: true,
      githubUrl: 'https://github.com/abhinay-x/form-builder',
      liveUrl: 'https://form-builder-main-five.vercel.app/',
      imageUrls: ['/images/formbuilder.png'],
      createdAt: new Date('2025-07-24')
    },
    {
      id: '5',
      title: 'URL Shortener with Analytics',
      description: 'Custom URL shortening service with detailed analytics and QR code generation.',
      longDescription: 'A feature-rich URL shortening service with custom aliases, click tracking, geographic analytics, and QR code generation capabilities.',
      techStack: ['JavaScript', 'Node.js', 'MongoDB', 'Express.js', 'Chart.js'],
      category: 'backend',
      featured: false,
      githubUrl: 'https://github.com/abhinay-x/url_shortener_main',
      liveUrl: 'https://url-shortener-main.vercel.app/',
      imageUrls: ['/images/url_shortener.png'],
      createdAt: new Date('2025-07-27')
    },
    {
      id: '6',
      title: 'AI-Powered SkillMentor',
      description: 'Intelligent learning assistant with personalized skill assessment and learning paths.',
      longDescription: 'An AI-powered learning platform that provides personalized skill assessments, adaptive learning paths, and intelligent recommendations using machine learning algorithms.',
      techStack: ['Python', 'TensorFlow', 'React', 'Flask', 'PostgreSQL'],
      category: 'ai-ml',
      featured: true,
      githubUrl: 'https://github.com/abhinay-x/AI-Powered-SkillMentor',
      // liveUrl: '',
      imageUrls: ['/images/skillmentor.png'],
      createdAt: new Date('2025-07-29')
    },
    {
      id: '7',
      title: 'Fundraising Intern Portal',
      description: 'A web platform to manage fundraising internships with dashboards, leaderboards, referrals, and rewards.',
      longDescription: 'The Fundraising Intern Portal is designed to streamline fundraising activities for interns. It provides a dashboard to track performance, leaderboards for healthy competition, referral systems to expand reach, and rewards to boost motivation. Built for efficiency, scalability, and smooth collaboration.',
      techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
      category: 'web-app',
      featured: true,
      githubUrl: 'https://github.com/abhinay-x/Fundraising_intern_portal',
      liveUrl: 'https://fundraising-intern-app.vercel.app/',
      imageUrls: ['/images/fundraise.png'],
      createdAt: new Date('2025-07-25')
    }
    
  ];

  // Use mock data directly
  const projects = mockProjects;

  const filteredProjects = projects.filter(project => {
    const matchesCategory = selectedCategory === 'all' || (Array.isArray(project.category)
    ? project.category.includes(selectedCategory)
    : project.category === selectedCategory);
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.techStack.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Theme-based styles
  const themes = {
    dark: {
      background: 'bg-gradient-to-br from-slate-950 via-emerald-900 to-slate-900',
      cardBg: 'bg-white/10 backdrop-blur-xl',
      cardHover: 'hover:bg-white/15',
      border: 'border-white/20',
      borderHover: 'border-white/30',
      text: 'text-white',
      textSecondary: 'text-white/70',
      textMuted: 'text-white/60',
      glassBg: 'bg-white/10',
      glassHover: 'hover:bg-white/15',
      particleColor: 'bg-white/20',
      tagBg: 'bg-white/10',
      tagText: 'text-white/80'
    },
    light: {
      background: 'bg-gradient-to-br from-white via-sky-50 to-indigo-50',
      cardBg: 'bg-white',
      cardHover: 'hover:bg-gray-50',
      border: 'border-gray-200',
      borderHover: 'border-gray-300',
      text: 'text-gray-900',
      textSecondary: 'text-gray-700',
      textMuted: 'text-gray-500',
      glassBg: 'bg-white/80',
      glassHover: 'hover:bg-white',
      particleColor: 'bg-gray-300',
      tagBg: 'bg-gray-100',
      tagText: 'text-gray-700'
    }
  };

  const currentTheme = themes[isDark ? 'dark' : 'light'];

  const blobColors = isDark
    ? ['from-emerald-400/20 to-teal-400/20', 'from-cyan-400/20 to-sky-400/20', 'from-green-400/20 to-emerald-400/20']
    : ['from-sky-300/30 to-indigo-300/30', 'from-cyan-300/30 to-pink-300/30', 'from-emerald-300/30 to-sky-300/30'];

  return (
    <section id="projects" className={`min-h-screen ${currentTheme.background} relative overflow-hidden transition-all duration-700`}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 hidden md:block">
        <div className={`absolute top-20 left-6 md:left-20 w-56 h-56 md:w-80 md:h-80 bg-gradient-to-r ${blobColors[0]} rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob`}></div>
        <div className={`absolute top-60 right-6 md:right-20 w-56 h-56 md:w-80 md:h-80 bg-gradient-to-r ${blobColors[1]} rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000`}></div>
        <div className={`absolute -bottom-20 left-16 md:left-40 w-56 h-56 md:w-80 md:h-80 bg-gradient-to-r ${blobColors[2]} rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000`}></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden hidden md:block">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          >
            <div className={`w-1 h-1 ${currentTheme.particleColor} rounded-full`}></div>
          </div>
        ))}
      </div>

      <div className="relative z-10 px-4 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured <span className="text-gradient bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className={`text-lg ${currentTheme.textSecondary} max-w-3xl mx-auto mb-8`}>
              Here are some of my recent projects that showcase my skills in full-stack development, 
              AI/ML integration, and modern web technologies.
            </p>

            {/* Filters and Search */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-center mb-8">
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-md'
                        : `${currentTheme.glassBg} ${currentTheme.textSecondary} border ${currentTheme.border} hover:bg-white/20 dark:hover:bg-white/10`
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent ${currentTheme.glassBg} ${currentTheme.text} ${currentTheme.border} placeholder:${currentTheme.textMuted}`}
                />
              </div>
            </div>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group ${currentTheme.cardBg} rounded-2xl border ${currentTheme.border} overflow-hidden ${currentTheme.cardHover} transition-all duration-500 hover:scale-[1.02] shadow-lg md:shadow-2xl`}
              >
                {/* Project Image */}
                <div className="relative overflow-hidden h-48 bg-gradient-to-r from-cyan-500 to-purple-500">
                  {project.imageUrls && project.imageUrls.length > 0 ? (
                    <img
                      src={project.imageUrls[0]}
                      alt={`${project.title} preview`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-white text-4xl">🚀</div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                  
                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </div>
                  )}

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                      aria-label="View source code"
                    >
                      <Github size={20} className="text-white" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                      aria-label="View live demo"
                    >
                      <ExternalLink size={20} className="text-white" />
                    </a>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className={`text-xl font-bold ${currentTheme.text} mb-2 group-hover:text-cyan-400 transition-colors`}>{project.title}</h3>
                  <p className={`${currentTheme.textSecondary} mb-4 line-clamp-3`}>
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className={`px-2 py-1 text-xs rounded-md ${currentTheme.tagBg} ${currentTheme.tagText} border ${currentTheme.border}`}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className={`px-2 py-1 text-xs rounded-md ${currentTheme.tagBg} ${currentTheme.tagText} border ${currentTheme.border}`}>
                        +{project.techStack.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <button className={`w-full py-2 px-4 rounded-lg font-medium text-sm flex items-center justify-center ${currentTheme.glassBg} ${currentTheme.text} border ${currentTheme.border} hover:bg-white/20 transition-colors`}>
                        <Github size={16} className="mr-2" />
                        Code
                      </button>
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <button className="w-full py-2 px-4 rounded-lg font-medium text-sm flex items-center justify-center bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:from-cyan-600 hover:to-purple-600 transition-colors">
                        <ExternalLink size={16} className="mr-2" />
                        Demo
                      </button>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Show More Button */}
          {filteredProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-center py-12"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className={`text-xl font-semibold ${currentTheme.text} mb-2`}>
                No projects found
              </h3>
              <p className={currentTheme.textSecondary}>
                Try adjusting your search or filter criteria
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-center mt-12"
            >
              <button
                className={`py-3 px-8 rounded-full font-medium inline-flex items-center space-x-2 ${currentTheme.glassBg} ${currentTheme.text} border ${currentTheme.border} hover:bg-white/20 transition-colors`}
                onClick={() =>
                  window.open('https://github.com/abhinay-x?tab=repositories', '_blank', 'noopener,noreferrer')
                }
              >
                <span>View All Projects</span>
                <ExternalLink size={18} className="ml-2" />
              </button>
            </motion.div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .line-clamp-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>
    </section>
  );
};

export default ProjectsSection;
