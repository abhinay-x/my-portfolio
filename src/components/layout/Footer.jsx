import React from 'react'
import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'

// Minimal X (formerly Twitter) icon
const XIcon = ({ size = 20, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M4 4l16 16" />
    <path d="M20 4L4 20" />
  </svg>
);

const socialLinks = [
  { name: 'GitHub', icon: Github, url: 'https://github.com/abhinay-x' },
  { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com/in/abhinay-chary' },
  { name: 'X', icon: XIcon, url: 'https://x.com/Abhinay_1212' },
  { name: 'Email', icon: Mail, url: 'mailto:r.abhinaychary@gmail.com' }
]

export default function Footer() {
  const { darkMode } = useTheme()
  
  return (
    <footer className={`py-12 mt-20 transition-all duration-700 ${darkMode ? 'bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900' : 'bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50'}`}>
      <div className="max-width">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8 md:gap-12" style={{ flexWrap: 'wrap' }}>
          {/* Brand */}
          <div className="space-y-4 md:flex-1 md:min-w-[250px] md:text-left text-center">
            <div className="flex md:justify-start justify-center items-center space-x-4">
              <div className="relative">
                <img 
                  src="/images/abhinay.jpg" 
                  alt="Abhinay Chary" 
                  className="w-16 h-16 rounded-full object-cover border-2 border-cyan-400 shadow-lg"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full border-2 border-white dark:border-gray-900"></div>
              </div>
              <div>
                <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Abhinay Chary</h3>
                <p className={`text-sm ${darkMode ? 'text-cyan-200' : 'text-purple-600'}`}>Full-Stack Developer & AI Enthusiast</p>
              </div>
            </div>
            <p className={`${darkMode ? 'text-cyan-100' : 'text-gray-700'} max-w-md md:text-left text-center`}>
              Building innovative solutions with modern technologies. Passionate about AI/ML and creating exceptional user experiences.
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="space-y-4 md:flex-1 md:min-w-[150px] md:text-left text-center">
            <h4 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} md:text-left text-center`}>Quick Links</h4>
            <ul className="space-y-2 md:text-left text-center">
              <li><Link to="/" className={`${darkMode ? 'text-cyan-200 hover:text-cyan-400' : 'text-purple-700 hover:text-purple-900'} transition-colors duration-300`}>Home</Link></li>
              <li><Link to="/#about" className={`${darkMode ? 'text-cyan-200 hover:text-cyan-400' : 'text-purple-700 hover:text-purple-900'} transition-colors duration-300`}>About</Link></li>
              <li><Link to="/#projects" className={`${darkMode ? 'text-cyan-200 hover:text-cyan-400' : 'text-purple-700 hover:text-purple-900'} transition-colors duration-300`}>Projects</Link></li>
              <li><Link to="/#experience" className={`${darkMode ? 'text-cyan-200 hover:text-cyan-400' : 'text-purple-700 hover:text-purple-900'} transition-colors duration-300`}>Experience</Link></li>
              <li><Link to="/#contact" className={`${darkMode ? 'text-cyan-200 hover:text-cyan-400' : 'text-purple-700 hover:text-purple-900'} transition-colors duration-300`}>Contact</Link></li>
            </ul>
          </div>
          
          {/* Social Links */}
          <div className="space-y-4 md:flex-1 md:min-w-[200px] md:text-left text-center">
            <h4 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} md:text-left text-center`}>Connect</h4>
            <div className="flex md:justify-start justify-center space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 ${darkMode ? 'bg-gradient-to-r from-slate-800 to-slate-700 text-cyan-400 hover:from-cyan-500 hover:to-purple-500 hover:text-white' : 'bg-gradient-to-r from-white to-gray-100 text-purple-600 hover:from-cyan-500 hover:to-purple-500 hover:text-white'}`}
                    aria-label={social.name}
                  >
                    <Icon size={20} />
                  </a>
                )
              })}
            </div>
            <div className="pt-4 md:text-left text-center">
              <a
                href="#"
                className={`inline-flex items-center space-x-2 ${darkMode ? 'text-cyan-400 hover:text-cyan-300' : 'text-purple-600 hover:text-purple-800'} hover:underline transition-colors duration-300`}
              >
                <span>View Resume</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
        
        <div className={`border-t mt-8 pt-8 text-center text-sm ${darkMode ? 'border-cyan-900/50 text-cyan-200' : 'border-purple-200 text-purple-700'}`}>
          <p>© {new Date().getFullYear()} Abhinay Chary. All rights reserved.</p>
          <p className="mt-2">Designed and built with React, Tailwind CSS, and Firebase</p>
        </div>
      </div>
    </footer>
  )
}
