import React, { useState } from 'react';
import { Code2, Database, Globe, Smartphone, Brain, Zap, Star, Award, Target, Sparkles } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';


const About = () => {
  const [activeSkill, setActiveSkill] = useState(null);
  const { darkMode: isDark } = useTheme();


  // Theme-based styles
  const themes = {
    dark: {
      background: 'bg-gradient-to-br from-slate-950 via-indigo-900 to-slate-900',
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
      floatingBtn: 'bg-gradient-to-r from-cyan-500 to-purple-500',
      achievementBg: 'bg-white/5',
      skillTag: 'bg-white/10 text-white/70 border-white/10',
      skillTagActive: 'bg-white/20 text-white border-white/30'
    },
    light: {
      background: 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50',
      cardBg: 'bg-white/70 backdrop-blur-xl',
      cardHover: 'hover:bg-white/80',
      border: 'border-gray-200/60',
      borderHover: 'border-gray-300/80',
      text: 'text-gray-900',
      textSecondary: 'text-gray-700',
      textMuted: 'text-gray-600',
      glassBg: 'bg-white/60',
      glassHover: 'hover:bg-white/75',
      particleColor: 'bg-gray-400/30',
      floatingBtn: 'bg-gradient-to-r from-blue-500 to-purple-600',
      achievementBg: 'bg-gray-100/50',
      skillTag: 'bg-gray-200/60 text-gray-700 border-gray-300/40',
      skillTagActive: 'bg-gray-300/80 text-gray-900 border-gray-400/60'
    }
  };


  const currentTheme = themes[isDark ? 'dark' : 'light'];


  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code2,
      color: 'from-blue-400 to-cyan-400',
      skills: ['Java', 'Python', 'JavaScript', 'C', 'SQL'],
      bgGradient: isDark ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20' : 'bg-gradient-to-br from-blue-200/40 to-cyan-200/40'
    },
    {
      title: 'Web Development',
      icon: Globe,
      color: 'from-green-400 to-emerald-400',
      skills: ['React.js', 'Node.js', 'Express.js', 'MERN Stack', 'HTML5', 'CSS3', 'Tailwind CSS'],
      bgGradient: isDark ? 'bg-gradient-to-br from-green-500/20 to-emerald-500/20' : 'bg-gradient-to-br from-green-200/40 to-emerald-200/40'
    },
    {
      title: 'Database & Cloud',
      icon: Database,
      color: 'from-purple-400 to-pink-400',
      skills: ['MongoDB', 'Firebase', 'MySQL', 'Cloud Hosting', 'Stripe API'],
      bgGradient: isDark ? 'bg-gradient-to-br from-purple-500/20 to-pink-500/20' : 'bg-gradient-to-br from-purple-200/40 to-pink-200/40'
    },
    {
      title: 'Tools & Technologies',
      icon: Zap,
      color: 'from-orange-400 to-red-400',
      skills: ['Git & GitHub', 'Docker', 'GitHub Actions', 'Machine Learning', 'AI/ML'],
      bgGradient: isDark ? 'bg-gradient-to-br from-orange-500/20 to-red-500/20' : 'bg-gradient-to-br from-orange-200/40 to-red-200/40'
    }
  ];


  const highlights = [
    {
      icon: Code2,
      title: 'Full-Stack Development',
      description: 'Building end-to-end web applications using React.js, Tailwind CSS, JavaScript, Java, Python, MongoDB, SQL, and Node.js.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Brain,
      title: 'AI/ML Basics',
      description: 'Exploring machine learning concepts (SVM, Neural Networks, PCA, Reinforcement Learning) and integrating them into web applications.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Smartphone,
      title: 'Responsive Web Design',
      description: 'Crafting seamless mobile-first interfaces using modern CSS frameworks and design principles (FreeCodeCamp Certified).',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: Zap,
      title: 'Version Control & CI/CD',
      description: 'Using Git, GitHub, Docker, and GitHub Actions for version control, deployment, and continuous integration.',
      gradient: 'from-orange-500 to-red-500'
    }
  ];


  const achievements = [
    { icon: Award, title: 'NPTEL - Java & Python Programming', color: 'text-blue-400' },
    { icon: Star, title: 'Cisco - Python Programming', color: 'text-green-400' },
    { icon: Target, title: 'FreeCodeCamp - Responsive Web Design', color: 'text-purple-400' },
    { icon: Sparkles, title: 'Hackathon Participation - Brainovision', color: 'text-orange-400' }
  ];


  // Dynamic blob colors based on theme
  const blobColors = isDark 
    ? [
        'from-blue-400/30 to-purple-400/30',
        'from-cyan-400/30 to-pink-400/30',
        'from-green-400/30 to-blue-400/30'
      ]
    : [
        'from-blue-300/40 to-purple-300/40',
        'from-cyan-300/40 to-pink-300/40',
        'from-green-300/40 to-blue-300/40'
      ];


  return (
    <section id="about" className={`min-h-screen ${currentTheme.background} relative overflow-hidden transition-all duration-700`}>


      {/* Animated Background Elements */}
      <div className="absolute inset-0 hidden sm:block">
        <div className={`absolute top-20 left-20 w-72 h-72 bg-gradient-to-r ${blobColors[0]} rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob`}></div>
        <div className={`absolute top-40 right-20 w-72 h-72 bg-gradient-to-r ${blobColors[1]} rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000`}></div>
        <div className={`absolute -bottom-8 left-40 w-72 h-72 bg-gradient-to-r ${blobColors[2]} rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000`}></div>
      </div>


      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden hidden sm:block">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          >
            <div className={`w-2 h-2 ${currentTheme.particleColor} rounded-full`}></div>
          </div>
        ))}
      </div>


      <div className="relative z-10 px-4 py-20">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-20">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${currentTheme.glassBg} backdrop-blur-sm border ${currentTheme.border} mb-6`}>
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className={`${currentTheme.textSecondary} text-sm`}>Full-Stack Developer & AI Enthusiast</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-6">
              <span className={isDark 
                ? "bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent"
                : "bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent"
              }>
                About
              </span>
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent ml-4">
                Me
              </span>
            </h1>
            
            <p className={`${currentTheme.textSecondary} max-w-3xl mx-auto leading-relaxed`}>
              I'm a passionate full-stack developer with expertise in modern web technologies and AI/ML. 
              I love creating scalable applications that solve real-world problems and deliver exceptional user experiences.
            </p>
          </div>


          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            {/* Personal Info Card */}
            <div className={`${currentTheme.cardBg} rounded-3xl border ${currentTheme.border} p-8 shadow-2xl ${isDark ? 'hover:shadow-cyan-500/25' : 'hover:shadow-purple-500/25'} transition-all duration-500 ${currentTheme.cardHover}`}>
              <div className="space-y-6">
                <div>
                  <h2 className={`text-3xl font-bold ${currentTheme.text} mb-4`}>
                    Hello! I'm 
                    <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent ml-2">
                      Abhinay Chary
                    </span>
                  </h2>
                  <p className={`${currentTheme.textSecondary} leading-relaxed mb-4`}>
                    I specialize in building impactful digital experiences using modern full-stack technologies. 
                    With a solid foundation in frontend, backend, and core computer science concepts, I develop 
                    applications that are functional, user-friendly, and scalable.
                  </p>
                  <p className={`${currentTheme.textSecondary} leading-relaxed`}>
                    My journey in tech started with curiosity about how systems work, which grew into a passion 
                    for creating practical solutions and real-world projects.
                  </p>
                </div>


                {/* Stats Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className={`backdrop-blur-sm bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl p-6 border border-cyan-400/30`}>
                    <div className="text-3xl font-bold text-cyan-400 mb-1">3+</div>
                    <div className={`${currentTheme.textMuted}`}>Years Learning & Building</div>
                  </div>
                  <div className={`backdrop-blur-sm bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-400/30`}>
                    <div className="text-3xl font-bold text-purple-400 mb-1">10+</div>
                    <div className={`${currentTheme.textMuted}`}>Projects Completed</div>
                  </div>
                </div>


                {/* Achievements */}
                <div className="space-y-4">
                  <h3 className={`text-xl font-semibold ${currentTheme.text} flex items-center gap-2`}>
                    <Award className="w-5 h-5 text-yellow-400" />
                    Certifications & Achievements
                  </h3>
                  <div className="space-y-3">
                    {achievements.map((achievement, index) => (
                      <div 
                        key={index}
                        className={`flex items-center gap-3 p-3 rounded-xl ${currentTheme.achievementBg} backdrop-blur-sm border ${currentTheme.border} ${currentTheme.glassHover} transition-all duration-300`}
                      >
                        <achievement.icon className={`w-4 h-4 ${achievement.color}`} />
                        <span className={`${currentTheme.textSecondary} text-sm`}>{achievement.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>


            {/* Highlights */}
            <div className="space-y-6">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className={`group ${currentTheme.cardBg} rounded-2xl border ${currentTheme.border} p-6 shadow-xl hover:shadow-2xl transition-all duration-500 ${currentTheme.cardHover} hover:scale-[1.02]`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`flex-shrink-0 w-14 h-14 bg-gradient-to-r ${highlight.gradient} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <highlight.icon size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className={`text-xl font-semibold ${currentTheme.text} mb-2 group-hover:text-cyan-400 transition-colors`}>
                        {highlight.title}
                      </h3>
                      <p className={`${currentTheme.textSecondary} leading-relaxed`}>
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>


          {/* Skills Section */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className={currentTheme.text}>Technical </span>
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Skills
              </span>
            </h2>
            <p className={`${currentTheme.textSecondary} max-w-2xl mx-auto text-lg`}>
              Here are the technologies and tools I work with to bring ideas to life
            </p>
          </div>


          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className={`group ${currentTheme.cardBg} rounded-3xl border ${currentTheme.border} p-6 shadow-2xl ${isDark ? 'hover:shadow-cyan-500/25' : 'hover:shadow-purple-500/25'} transition-all duration-500 ${currentTheme.cardHover} hover:scale-105 cursor-pointer ${category.bgGradient}`}
                onMouseEnter={() => setActiveSkill(index)}
                onMouseLeave={() => setActiveSkill(null)}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                  <category.icon size={28} className="text-white" />
                </div>
                
                <h3 className={`text-xl font-semibold ${currentTheme.text} mb-4 group-hover:text-cyan-400 transition-colors`}>
                  {category.title}
                </h3>
                
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className={`inline-block text-sm px-3 py-1 rounded-full mr-2 mb-2 transition-all duration-300 border ${
                        activeSkill === index 
                          ? currentTheme.skillTagActive
                          : currentTheme.skillTag
                      }`}
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>


          {/* Floating Action Button */}
          <div className="fixed bottom-8 right-8">
            <button className={`group w-16 h-16 backdrop-blur-xl ${currentTheme.floatingBtn} rounded-full shadow-2xl ${isDark ? 'hover:shadow-cyan-500/50' : 'hover:shadow-purple-500/50'} transition-all duration-300 hover:scale-110 flex items-center justify-center`}>
              <Sparkles className="w-6 h-6 text-white group-hover:rotate-180 transition-transform duration-500" />
            </button>
          </div>
        </div>
      </div>


      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};


export default About;
