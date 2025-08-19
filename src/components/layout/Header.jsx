import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../../contexts/ThemeContext'
import { Menu, X, Sun, Moon, Home, User, Folder, Briefcase, Mail, Github, Linkedin, FileText } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'About', path: '/#about', icon: User },
  { name: 'Projects', path: '/#projects', icon: Folder },
  { name: 'Experience', path: '/#experience', icon: Briefcase },
  { name: 'Contact', path: '/#contact', icon: Mail }
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { darkMode, toggleDarkMode } = useTheme()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [location])

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'py-3 bg-white/80 dark:bg-gradient-to-r dark:from-slate-900/90 dark:via-blue-900/85 dark:to-indigo-900/90 backdrop-blur-md shadow-md dark:shadow-blue-500/20' : 'py-5 bg-transparent'}`}>
      <div className="max-width flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center space-x-2"
        >
          <div className="w-10 h-10 rounded-full overflow-hidden">
            <img 
              src="/images/abhinay.jpg" 
              alt="Abhinay Chary" 
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
            Abhinay Chary
          </span>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <a
                  href={item.path}
                  className="glass-button px-4 py-2 rounded-full flex items-center space-x-2 text-sm font-medium transition-all duration-300 hover:scale-105 text-gray-800 dark:text-white"
                >
                  <Icon size={16} />
                  <span>{item.name}</span>
                </a>
              </motion.div>
            )
          })}
          
          {[
            { icon: Github, label: 'GitHub', url: 'https://github.com/abhinay-x' },
            { icon: Linkedin, label: 'LinkedIn', url: 'https://linkedin.com/in/abhinay-chary' },
            { icon: Mail, label: 'Email', url: 'mailto:abhinaychary2005@gmail.com' }
          ].map((social, index) => (
            <motion.a
              key={social.label}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-button p-2 rounded-full ml-2 text-gray-800 dark:text-white"
              aria-label={social.label}
            >
              <social.icon size={20} />
            </motion.a>
          ))}
          
          <motion.button
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            onClick={toggleDarkMode}
            className="glass-button p-2 rounded-full ml-2 text-gray-800 dark:text-white"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>
          
          <motion.a
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.6 }}
            href="/Abhinay_resume.pdf"
            className="glass-button px-4 py-2 rounded-full flex items-center space-x-2 text-sm font-medium ml-2 text-gray-800 dark:text-white"
            download="Abhinay_Chary_Resume.pdf"
          >
            <FileText size={16} />
            <span>Resume</span>
          </motion.a>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-2">
          <button
            onClick={toggleDarkMode}
            className="glass-button p-2 rounded-full"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="glass-button p-2 rounded-full ml-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/90 dark:bg-gradient-to-br dark:from-slate-900/95 dark:via-blue-900/90 dark:to-indigo-900/95 backdrop-blur-lg border-t border-white/20 dark:border-blue-500/30 mt-2"
          >
            <div className="max-width py-4 flex flex-col space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.name}
                    href={item.path}
                    className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-white/20 dark:hover:bg-gradient-to-r dark:hover:from-blue-800/30 dark:hover:to-purple-800/30 transition-all duration-300 text-gray-800 dark:text-white"
                  >
                    <Icon size={20} />
                    <span>{item.name}</span>
                  </a>
                )
              })}
              <a
                href="/Abhinay_resume.pdf"
                className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-white/20 dark:hover:bg-gradient-to-r dark:hover:from-blue-800/30 dark:hover:to-purple-800/30 transition-all duration-300 text-gray-800 dark:text-white"
                download="Abhinay_Chary_Resume.pdf"
              >
                <FileText size={20} />
                <span>Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
