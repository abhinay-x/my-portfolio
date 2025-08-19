import React, { useState, useEffect, useRef } from 'react'
import { ArrowDown, Github, Linkedin, Mail, Download, Sparkles, Code, Zap } from 'lucide-react'

export default function HeroSection() {
  const [darkMode, setDarkMode] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [currentText, setCurrentText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const canvasRef = useRef(null)
  
  const texts = ['Full-Stack Developer', 'AI/ML Enthusiast', 'Problem Solver', 'Tech Innovator']
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ 
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1
      })
    }
    
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll)
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])
  
  // Animated background particles
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    
    const particles = []
    const particleCount = 50
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2
      })
    }
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      particles.forEach(particle => {
        particle.x += particle.vx
        particle.y += particle.vy
        
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1
        
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = darkMode 
          ? `rgba(99, 102, 241, ${particle.opacity})`
          : `rgba(99, 102, 241, ${particle.opacity * 0.7})`
        ctx.fill()
      })
      
      requestAnimationFrame(animate)
    }
    
    animate()
  }, [darkMode])
  
  // Typewriter effect
  useEffect(() => {
    const currentString = texts[currentIndex]
    let timeout
    
    if (!isDeleting && currentText === currentString) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false)
      setCurrentIndex((prev) => (prev + 1) % texts.length)
    } else {
      const nextText = isDeleting 
        ? currentString.substring(0, currentText.length - 1)
        : currentString.substring(0, currentText.length + 1)
      
      setCurrentText(nextText)
      timeout = setTimeout(() => {}, isDeleting ? 50 : 100)
    }
    
    return () => clearTimeout(timeout)
  }, [currentText, currentIndex, isDeleting, texts])
  
  const toggleTheme = () => setDarkMode(!darkMode)
  
  return (
    <div className={`${darkMode ? 'dark' : ''}`}>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden mt-16">
        {/* Animated Canvas Background */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 opacity-30"
          style={{ zIndex: 0 }}
        />
        
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900"></div>
        
        {/* Animated Mesh Gradient */}
        <div 
          className="absolute inset-0 opacity-40 dark:opacity-20"
          style={{
            background: `radial-gradient(circle at ${50 + mousePosition.x * 20}% ${50 + mousePosition.y * 20}%, rgba(99, 102, 241, 0.3) 0%, transparent 50%),
                        radial-gradient(circle at ${30 + mousePosition.x * -15}% ${70 + mousePosition.y * -15}%, rgba(147, 51, 234, 0.2) 0%, transparent 50%),
                        radial-gradient(circle at ${80 + mousePosition.x * 10}% ${20 + mousePosition.y * 10}%, rgba(59, 130, 246, 0.25) 0%, transparent 50%)`
          }}
        />
        
        {/* Floating Orbs */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-20 dark:opacity-10 animate-pulse"
            style={{
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              background: `linear-gradient(45deg, rgb(99, 102, 241), rgb(147, 51, 234))`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
              transform: `translate(${mousePosition.x * (5 + i)}px, ${mousePosition.y * (5 + i)}px)`
            }}
          />
        ))}
        
        
        {/* Main Content */}
        <div className="max-w-6xl mx-auto relative z-10 text-center px-6">
          {/* Profile Section */}
          <div 
            className="mb-12 transform transition-transform duration-500"
            style={{ transform: `translateY(${scrollY * 0.1}px)` }}
          >
            {/* Animated Profile Container */}
            <div className="relative inline-block mb-8 group">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-75 blur-lg group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
              <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-white/50 dark:border-black/30 shadow-2xl backdrop-blur-sm">
                <img 
                  src="/images/abhinay.jpg" 
                  alt="Abhinay Chary" 
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
              
              {/* Floating Icons */}
              <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-lg animate-bounce">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -bottom-2 -left-2 w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg animate-pulse">
                <Code className="w-5 h-5 text-white" />
              </div>
              <div className="absolute top-4 -left-6 w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center shadow-lg animate-spin">
                <Zap className="w-4 h-4 text-white" />
              </div>
            </div>
            
            {/* Name with Gradient Text */}
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent leading-tight">
              Abhinay Chary
            </h1>
            
            {/* Animated Role Text */}
            <div className="text-2xl md:text-3xl mb-8 h-12 flex items-center justify-center">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent font-semibold">
                {currentText}
                <span className="animate-pulse text-purple-500 dark:text-purple-400">|</span>
              </span>
            </div>
            
            {/* Enhanced Description */}
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed backdrop-blur-sm bg-white/10 dark:bg-black/10 p-6 rounded-2xl border border-white/20 dark:border-white/10">
              I craft <span className="font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">innovative web applications</span> and 
              <span className="font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"> AI-powered solutions</span> with cutting-edge technologies. 
              Passionate about creating exceptional user experiences and solving complex challenges.
            </p>
          </div>
          
          {/* Enhanced CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-6 mb-16">
            <a 
              href="#projects" 
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-3 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <span className="relative">View Projects</span>
              <ArrowDown className="relative w-5 h-5 group-hover:animate-bounce" />
            </a>
            
            <a 
              href="/Abhinay_resume.pdf" 
              className="group relative px-8 py-4 backdrop-blur-md bg-white/20 dark:bg-black/20 border-2 border-white/30 dark:border-white/10 text-gray-800 dark:text-white rounded-full font-semibold shadow-lg hover:shadow-2xl hover:bg-white/30 dark:hover:bg-black/30 transform hover:scale-105 transition-all duration-300 flex items-center space-x-3"
              download="Abhinay_Chary_Resume.pdf"
            >
              <Download className="w-5 h-5 group-hover:animate-pulse" />
              <span>Download Resume</span>
            </a>
          </div>
          
          {/* Enhanced Social Links */}
          <div className="flex justify-center space-x-8">
            {[
              { icon: Github, label: 'GitHub', url: 'https://github.com/abhinay-x', color: 'from-gray-600 to-gray-800' },
              { icon: Linkedin, label: 'LinkedIn', url: 'https://linkedin.com/in/abhinay-chary', color: 'from-blue-600 to-blue-800' },
              { icon: Mail, label: 'Email', url: 'mailto:r.abhinaychary@gmail.com', color: 'from-red-500 to-pink-600' }
            ].map((social, index) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.url}
                  className={`group relative p-4 backdrop-blur-md bg-white/20 dark:bg-black/20 border border-white/30 dark:border-white/10 rounded-full hover:shadow-2xl transform hover:scale-110 transition-all duration-300 overflow-hidden`}
                  aria-label={social.label}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${social.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                  <Icon className="relative w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors duration-300" />
                </a>
              )
            })}
          </div>
        </div>
        
        {/* Enhanced Scroll Indicator */}
        <div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        >
          <a 
            href="#about" 
            className="group flex flex-col items-center space-y-2 backdrop-blur-md bg-white/20 dark:bg-black/20 border border-white/30 dark:border-white/10 p-4 rounded-full hover:bg-white/30 dark:hover:bg-black/30 transition-all duration-300"
            aria-label="Scroll to about section"
          >
            <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors">Scroll</span>
            <ArrowDown className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors" />
          </a>
        </div>
        
        {/* Geometric Shapes */}
        <div className="absolute top-20 left-20 w-20 h-20 border-2 border-blue-300/30 dark:border-blue-400/20 rotate-45 animate-spin-slow"></div>
        <div className="absolute bottom-20 right-20 w-16 h-16 border-2 border-purple-300/30 dark:border-purple-400/20 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-10 w-12 h-12 bg-gradient-to-r from-pink-400/20 to-purple-400/20 rounded-lg rotate-12 animate-bounce"></div>
        <div className="absolute bottom-1/3 left-10 w-14 h-14 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 clip-path-triangle animate-pulse"></div>
      </section>
      
      <style jsx>{`
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        .clip-path-triangle {
          clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
        }
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  )
}