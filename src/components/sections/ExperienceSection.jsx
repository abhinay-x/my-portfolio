import React, { useState } from 'react';
import { Calendar, MapPin, ExternalLink, Award, Briefcase, GraduationCap, Star, Target, Code2 } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';


const ExperienceSection = () => {
  const { darkMode: isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('experience');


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
      timelineBg: 'bg-gradient-to-b from-emerald-500 to-cyan-500',
      timelineDot: 'bg-slate-900 border-cyan-400',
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
      timelineBg: 'bg-gradient-to-b from-blue-500 to-purple-600',
      timelineDot: 'bg-white border-blue-500',
      tagBg: 'bg-gray-100',
      tagText: 'text-gray-700'
    }
  };


  const currentTheme = themes[isDark ? 'dark' : 'light'];


  const experiences = [
    {
      id: '1',
      company: '',
      position: 'Free-lance Full-Stack Developer',
      duration: 'Jan 2025 - Present',
      description:
        'Led development of multiple web applications using React, Node.js, and MongoDB. Implemented AI/ML features for user personalization and automated workflows. Collaborated with cross-functional teams to deliver high-quality solutions.',
      technologies: ['React', 'Node.js', 'MongoDB', 'TailwindCSS', 'Git', 'GitHub', 'Firebase', 'Express.js', 'Python', 'TensorFlow', 'Flask', 'PostgreSQL'],
      location: 'Remote',
      type: 'Full-time',
      achievements: [
        'Built 5+ production applications',
        'Implemented AI-powered features',
        'Optimized app performance by 40%'
      ]
    },
    {
      id: '2',
      company: '',
      position: 'Free-lance Frontend Developer',
      duration: 'Jan 2025 - August 2025',
      description:
        'Developed responsive School website using React and modern CSS frameworks. Optimized application performance and implemented accessible design patterns. Worked closely with UX/UI designers to create pixel-perfect interfaces. Still maintaining it and designing backend for authentication and secure maintenance.',
      link: 'https://zppss.com',
      technologies: ['React', 'JavaScript', 'CSS3', 'Tailwind CSS', 'Git', 'GitHub'],
      location: 'Remote',
      type: 'Contract',
      achievements: [
        'Delivered responsive design solutions',
        'Improved accessibility compliance',
        'Collaborated with design teams'
      ]
    }
  ];


  const education = [
    {
      id: 'edu1',
      institution: 'Vignan Institute of Technology And Science',
      degree: 'Bachelor of Technology in Computer Science',
      duration: '2022 - 2026',
      description:
        'Specialized in Software Engineering and Artificial Intelligence, DBMS, Computer Networks, Object Oriented Programming, Data Structures and Algorithms and Software Engineering. Completed projects in Web Development and Machine Learning.',
      grade: '8.79 CGPA',
      courses: ['Data Structures', 'Algorithms', 'Database Systems', 'AI/ML', 'Software Engineering']
    }
  ];


  const certifications = [
    { id: 'cert1', name: 'NPTEL - Java & Python Programming', issuer: 'NPTEL', date: '2024', icon: Code2, color: 'text-blue-400' },
    { id: 'cert2', name: 'Cisco - Python Programming', issuer: 'Cisco', date: '2024', icon: Award, color: 'text-green-400' },
    { id: 'cert3', name: 'FreeCodeCamp - Responsive Web Design', issuer: 'FreeCodeCamp', date: '2023', icon: Star, color: 'text-purple-400' },
    { id: 'cert4', name: 'Hackathon Participation - Brainovision', issuer: 'Tech Event', date: '2024', icon: Target, color: 'text-orange-400' }
  ];


  const keyStrengths = [
    { name: 'Full-Stack Development', level: 85, color: 'from-blue-400 to-cyan-400' },
    { name: 'AI/ML Integration', level: 60, color: 'from-purple-400 to-pink-400' },
    { name: 'Cloud Technologies', level: 70, color: 'from-green-400 to-emerald-400' },
    { name: 'Problem Solving', level: 70, color: 'from-orange-400 to-red-400' }
  ];


  const blobColors = isDark
    ? ['from-emerald-400/20 to-teal-400/20', 'from-cyan-400/20 to-sky-400/20', 'from-green-400/20 to-emerald-400/20']
    : ['from-sky-300/30 to-indigo-300/30', 'from-cyan-300/30 to-pink-300/30', 'from-emerald-300/30 to-sky-300/30'];


  const tabs = [
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'certifications', label: 'Certifications', icon: Award }
  ];


  return (
    <section id="experience" className={`min-h-screen ${currentTheme.background} relative overflow-hidden transition-all duration-700`}>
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
          {/* Header */}
          <div className="text-center mb-16">
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full ${currentTheme.glassBg} backdrop-blur-sm border ${currentTheme.border} mb-4 sm:mb-6`}>
              <Briefcase className="w-4 h-4 text-cyan-400" />
              <span className={`${currentTheme.textSecondary} text-sm`}>Professional Journey</span>
            </div>


            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className={isDark ? 'bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent' : 'bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent'}>
                Experience &
              </span>
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent ml-4">Education</span>
            </h1>


            <p className={`text-xl ${currentTheme.textSecondary} max-w-3xl mx-auto leading-relaxed`}>
              My professional journey and educational background that shaped my expertise in full-stack development and Software Development.
            </p>
          </div>


          {/* Navigation Tabs */}
          <div className={`flex justify-center mb-8 sm:mb-12`}>
            <div className={`${currentTheme.cardBg} rounded-2xl p-1.5 sm:p-2 border ${currentTheme.border} flex flex-wrap gap-1.5`}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === tab.id ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg' : `${currentTheme.textSecondary} hover:bg-white/10`
                  }`}
                >
                  <tab.icon size={16} />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>


          {/* Content */}
          {activeTab === 'experience' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
              {/* Experience Timeline */}
              <div className="lg:col-span-2 space-y-8">
                <div className="relative">
                  {/* Timeline Line */}
                  <div className={`absolute left-6 top-0 bottom-0 w-0.5 ${currentTheme.timelineBg} hidden md:block`}></div>


                  {experiences.map((experience) => (
                    <div key={experience.id} className="relative md:pl-16 pb-8 sm:pb-12 last:pb-0">
                      {/* Timeline Dot */}
                      <div className={`absolute left-4 w-4 h-4 ${currentTheme.timelineDot} border-4 rounded-full hidden md:block`}></div>


                      {/* Experience Card */}
                      <div className={`group ${currentTheme.cardBg} rounded-2xl md:rounded-3xl border ${currentTheme.border} p-6 md:p-8 ${currentTheme.cardHover} transition-all duration-500 hover:scale-[1.01] md:hover:scale-[1.02] ${isDark ? 'hover:shadow-cyan-500/25' : 'hover:shadow-purple-500/25'} shadow-lg md:shadow-2xl`}>
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                          <div>
                            <h3 className={`text-2xl font-bold ${currentTheme.text} mb-2 group-hover:text-cyan-400 transition-colors`}>{experience.position}</h3>
                            <p className="text-cyan-400 font-semibold text-lg mb-1">{experience.company || 'Freelance'}</p>
                            <div className={`inline-block px-3 py-1 rounded-full text-xs sm:text-sm ${currentTheme.tagBg} ${currentTheme.tagText} border ${currentTheme.border}`}>{experience.type}</div>
                          </div>
                          <div className="flex flex-col md:items-end text-sm mt-4 md:mt-0">
                            <div className={`flex items-center gap-2 ${currentTheme.textMuted} mb-2`}>
                              <Calendar size={14} />
                              <span>{experience.duration}</span>
                            </div>
                            <div className={`flex items-center gap-2 ${currentTheme.textMuted}`}>
                              <MapPin size={14} />
                              <span>{experience.location || 'Remote'}</span>
                            </div>
                          </div>
                        </div>


                        <p className={`${currentTheme.textSecondary} mb-4 leading-relaxed`}>{experience.description}</p>
                        {experience.link && (
                          <a
                            href={experience.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium mb-4"
                            aria-label={`Visit ${experience.company || 'project'} website`}
                          >
                            Visit site
                            <ExternalLink size={16} />
                          </a>
                        )}


                        {/* Achievements */}
                        {experience.achievements && experience.achievements.length > 0 && (
                          <ul className="list-disc pl-5 mb-4 space-y-1">
                            {experience.achievements.map((a, i) => (
                              <li key={i} className={`${currentTheme.textMuted}`}>{a}</li>
                            ))}
                          </ul>
                        )}


                        {/* Technologies */}
                        <div className="flex flex-wrap gap-2">
                          {experience.technologies.map((tech) => (
                            <span key={tech} className={`px-3 py-1 rounded-full text-xs sm:text-sm border ${currentTheme.border} ${currentTheme.tagBg} ${currentTheme.tagText}`}>
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>


              {/* Sidebar: Strengths */}
              <div className="space-y-6">
                <div className={`${currentTheme.cardBg} rounded-2xl md:rounded-3xl border ${currentTheme.border} p-6`}>
                  <h3 className={`text-lg sm:text-xl font-bold mb-4 ${currentTheme.text}`}>Key Strengths</h3>
                  <div className="space-y-4">
                    {keyStrengths.map((s) => (
                      <div key={s.name}>
                        <div className="flex items-center justify-between mb-2">
                          <span className={`${currentTheme.textSecondary} text-sm sm:text-base`}>{s.name}</span>
                          <span className="text-cyan-400 font-semibold text-sm sm:text-base">{s.level}%</span>
                        </div>
                        <div className={`h-2 rounded-full bg-white/10 overflow-hidden ${isDark ? '' : 'bg-gray-200/60'}`}>
                          <div className={`h-full bg-gradient-to-r ${s.color}`} style={{ width: `${s.level}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}


          {activeTab === 'education' && (
            <div className="grid md:grid-cols-2 gap-8">
              {education.map((edu) => (
                <div key={edu.id} className={`${currentTheme.cardBg} rounded-3xl border ${currentTheme.border} p-8 ${currentTheme.cardHover} transition-all`}>
                  <div className="flex items-center gap-3 mb-4">
                    <GraduationCap className="w-5 h-5 text-cyan-400" />
                    <h3 className={`text-2xl font-bold ${currentTheme.text}`}>{edu.degree}</h3>
                  </div>
                  <p className="text-cyan-400 font-semibold mb-2">{edu.institution}</p>
                  <div className={`flex items-center gap-2 ${currentTheme.textMuted} mb-4`}>
                    <Calendar size={14} />
                    <span>{edu.duration}</span>
                  </div>
                  <p className={`${currentTheme.textSecondary} mb-4`}>{edu.description}</p>
                  {edu.courses && (
                    <div className="mb-4">
                      <h4 className={`font-semibold mb-2 ${currentTheme.text}`}>Key Courses</h4>
                      <div className="flex flex-wrap gap-2">
                        {edu.courses.map((c) => (
                          <span key={c} className={`px-3 py-1 rounded-full text-sm border ${currentTheme.border} ${currentTheme.tagBg} ${currentTheme.tagText}`}>
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {edu.grade && (
                    <div className={`inline-block px-3 py-1 rounded-full text-sm border ${currentTheme.border} ${currentTheme.tagBg} ${currentTheme.tagText}`}>
                      {edu.grade}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}


          {activeTab === 'certifications' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert) => (
                <div key={cert.id} className={`${currentTheme.cardBg} rounded-2xl border ${currentTheme.border} p-6 flex items-start gap-4 ${currentTheme.cardHover} transition-all`}>
                  <div className={`p-3 rounded-xl ${isDark ? 'bg-white/10' : 'bg-gray-100'}`}>
                    <cert.icon className={`${cert.color}`} size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-semibold mb-1 ${currentTheme.text}`}>{cert.name}</h4>
                    <p className={`${currentTheme.textSecondary} text-sm mb-1`}>{cert.issuer}</p>
                    <p className={`${currentTheme.textMuted} text-xs`}>{cert.date}</p>
                  </div>
                  <ExternalLink size={16} className={`${currentTheme.textMuted} hover:text-cyan-400 cursor-pointer transition-colors`} />
                </div>
              ))}
            </div>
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
      `}</style>
    </section>
  );
};


export default ExperienceSection;
