import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink, Github, Calendar, Eye, Star } from 'lucide-react'

// Mock project data - in a real app this would come from Firebase
const mockProject = {
  id: 1,
  title: 'EduManage - Education Management System',
  description: 'Comprehensive student management system with course tracking and administrative tools',
  longDescription: `EduManage is a full-featured education management platform built with JavaScript and Node.js. The system provides a comprehensive solution for educational institutions to manage students, courses, and administrative tasks efficiently.

Key features include student enrollment management, course scheduling, grade tracking, attendance monitoring, and administrative dashboards. The platform is designed with scalability in mind, supporting thousands of users and concurrent operations.

The system implements role-based access control, ensuring that students, teachers, and administrators have appropriate access to features and data. Advanced reporting capabilities provide insights into student performance and institutional metrics.

Built with a modern tech stack including React for the frontend and Node.js/Express for the backend, EduManage delivers a responsive and intuitive user experience across all devices.`,
  techStack: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'React', 'Tailwind CSS'],
  image: 'https://placehold.co/800x400/667eea/ffffff?text=EduManage',
  githubUrl: '#',
  liveUrl: '#',
  category: 'fullstack',
  featured: true,
  date: '2023-06-15',
  metrics: {
    users: '5,000+',
    performance: '99.9%',
    feedback: '4.8/5'
  },
  challenges: [
    'Implementing real-time data synchronization across multiple user roles',
    'Optimizing database queries for large datasets',
    'Ensuring data security and compliance with educational regulations'
  ],
  solutions: [
    'Used WebSocket connections for real-time updates',
    'Implemented database indexing and caching strategies',
    'Applied encryption and role-based access controls'
  ]
}

export default function ProjectDetail() {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    // Simulate API call to fetch project data
    const fetchProject = async () => {
      setLoading(true)
      // In a real app, this would be an API call to Firebase
      await new Promise(resolve => setTimeout(resolve, 800))
      setProject(mockProject)
      setLoading(false)
    }
    
    fetchProject()
  }, [id])
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }
  
  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
          <Link to="/" className="glass-button px-6 py-3 rounded-full">
            Back to Home
          </Link>
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-width">
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link 
            to="/" 
            className="glass-button inline-flex items-center space-x-2 px-4 py-2 rounded-full mb-6"
          >
            <ArrowLeft size={16} />
            <span>Back to Projects</span>
          </Link>
          
          <div className="flex flex-wrap justify-between items-start gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{project.title}</h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">{project.description}</p>
            </div>
            
            <div className="flex space-x-3">
              <a 
                href={project.githubUrl}
                className="glass-button p-3 rounded-full"
                aria-label="View on GitHub"
              >
                <Github size={20} />
              </a>
              <a 
                href={project.liveUrl}
                className="glass-button p-3 rounded-full flex items-center space-x-2 bg-primary-500 text-white hover:bg-primary-600"
              >
                <ExternalLink size={20} />
                <span>Live Demo</span>
              </a>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="glass-card mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-64 md:h-96 object-cover rounded-xl mb-6"
          />
          
          <div className="flex flex-wrap gap-3 mb-6">
            {project.techStack.map((tech) => (
              <span 
                key={tech}
                className="glass-button px-4 py-2 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="glass-card text-center p-4">
              <Eye className="mx-auto mb-2 text-primary-500" size={24} />
              <div className="text-2xl font-bold">{project.metrics.users}</div>
              <div className="text-gray-600 dark:text-gray-400">Active Users</div>
            </div>
            <div className="glass-card text-center p-4">
              <Star className="mx-auto mb-2 text-primary-500" size={24} />
              <div className="text-2xl font-bold">{project.metrics.feedback}</div>
              <div className="text-gray-600 dark:text-gray-400">User Rating</div>
            </div>
            <div className="glass-card text-center p-4">
              <Calendar className="mx-auto mb-2 text-primary-500" size={24} />
              <div className="text-2xl font-bold">{project.metrics.performance}</div>
              <div className="text-gray-600 dark:text-gray-400">Uptime</div>
            </div>
          </div>
          
          <div className="prose max-w-none dark:prose-invert">
            {project.longDescription.split('\n\n').map((paragraph, index) => (
              <p key={index} className="mb-4 text-gray-700 dark:text-gray-300">
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <motion.div 
            className="glass-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="text-xl font-bold mb-4">Technical Challenges</h3>
            <ul className="space-y-3">
              {project.challenges.map((challenge, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-primary-500 mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700 dark:text-gray-300">{challenge}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            className="glass-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="text-xl font-bold mb-4">Solutions Implemented</h3>
            <ul className="space-y-3">
              {project.solutions.map((solution, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-primary-500 mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700 dark:text-gray-300">{solution}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
        
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-6">Interested in this project?</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href={project.githubUrl}
              className="glass-button px-8 py-4 rounded-full font-medium flex items-center space-x-2"
            >
              <Github size={20} />
              <span>View Source Code</span>
            </a>
            <a 
              href={project.liveUrl}
              className="glass-button px-8 py-4 rounded-full font-medium flex items-center space-x-2 bg-primary-500 text-white hover:bg-primary-600"
            >
              <ExternalLink size={20} />
              <span>Try Live Demo</span>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
