import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { LogOut, User, Briefcase, GraduationCap, Mail, Plus, Edit, Trash2, Eye } from 'lucide-react'
import { useAuth } from '../../portfolio/src/contexts/FirebaseContext'

export default function AdminPanel() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('projects')
  const [loading, setLoading] = useState(false)
  
  // Mock data - in a real app this would come from Firebase
  const [projects, setProjects] = useState([
    { id: 1, title: 'EduManage', category: 'Full Stack', featured: true },
    { id: 2, title: 'SAPMS', category: 'Analytics', featured: true },
    { id: 3, title: 'SkillNest Connect', category: 'Full Stack', featured: false }
  ])
  
  const [experiences, setExperiences] = useState([
    { id: 1, company: 'Tech Innovations Inc.', position: 'Senior Developer', duration: '2022-Present' },
    { id: 2, company: 'Digital Solutions Ltd.', position: 'Full-Stack Developer', duration: '2020-2022' }
  ])
  
  const [skills, setSkills] = useState([
    { id: 1, name: 'React', level: 95, category: 'Frontend' },
    { id: 2, name: 'Node.js', level: 90, category: 'Backend' }
  ])
  
  useEffect(() => {
    // Check if user is authenticated
    if (!user) {
      navigate('/login')
    }
  }, [user, navigate])
  
  const handleLogout = async () => {
    try {
      setLoading(true)
      await logout()
      navigate('/')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setLoading(false)
    }
  }
  
  const handleDelete = (type, id) => {
    if (window.confirm(`Are you sure you want to delete this ${type}?`)) {
      // In a real app, this would delete from Firebase
      switch (type) {
        case 'project':
          setProjects(projects.filter(p => p.id !== id))
          break
        case 'experience':
          setExperiences(experiences.filter(e => e.id !== id))
          break
        case 'skill':
          setSkills(skills.filter(s => s.id !== id))
          break
        default:
          break
      }
    }
  }
  
  const tabs = [
    { id: 'projects', name: 'Projects', icon: Briefcase },
    { id: 'experience', name: 'Experience', icon: GraduationCap },
    { id: 'skills', name: 'Skills', icon: User },
    { id: 'messages', name: 'Messages', icon: Mail }
  ]
  
  const renderContent = () => {
    switch (activeTab) {
      case 'projects':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold">Manage Projects</h3>
              <button className="glass-button px-4 py-2 rounded-full flex items-center space-x-2">
                <Plus size={16} />
                <span>Add Project</span>
              </button>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {projects.map((project) => (
                <div key={project.id} className="glass-card p-4 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold">{project.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{project.category}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="glass-button p-2 rounded-lg">
                      <Eye size={16} />
                    </button>
                    <button className="glass-button p-2 rounded-lg">
                      <Edit size={16} />
                    </button>
                    <button 
                      className="glass-button p-2 rounded-lg text-red-500"
                      onClick={() => handleDelete('project', project.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      
      case 'experience':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold">Manage Experience</h3>
              <button className="glass-button px-4 py-2 rounded-full flex items-center space-x-2">
                <Plus size={16} />
                <span>Add Experience</span>
              </button>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {experiences.map((exp) => (
                <div key={exp.id} className="glass-card p-4 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold">{exp.position}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{exp.company} • {exp.duration}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="glass-button p-2 rounded-lg">
                      <Edit size={16} />
                    </button>
                    <button 
                      className="glass-button p-2 rounded-lg text-red-500"
                      onClick={() => handleDelete('experience', exp.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      
      case 'skills':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold">Manage Skills</h3>
              <button className="glass-button px-4 py-2 rounded-full flex items-center space-x-2">
                <Plus size={16} />
                <span>Add Skill</span>
              </button>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {skills.map((skill) => (
                <div key={skill.id} className="glass-card p-4 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold">{skill.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{skill.category} • {skill.level}%</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="glass-button p-2 rounded-lg">
                      <Edit size={16} />
                    </button>
                    <button 
                      className="glass-button p-2 rounded-lg text-red-500"
                      onClick={() => handleDelete('skill', skill.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      
      case 'messages':
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold">Messages</h3>
            <div className="text-center py-12">
              <Mail size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 dark:text-gray-400 mb-4">No new messages</p>
              <p className="text-sm text-gray-500">Messages from your contact form will appear here</p>
            </div>
          </div>
        )
      
      default:
        return null
    }
  }
  
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen py-20 px-4 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-width">
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage your portfolio content</p>
            </div>
            
            <button 
              onClick={handleLogout}
              disabled={loading}
              className="glass-button px-6 py-3 rounded-full flex items-center space-x-2 disabled:opacity-70"
            >
              <LogOut size={20} />
              <span>{loading ? 'Logging out...' : 'Logout'}</span>
            </button>
          </div>
          
          <div className="glass-card">
            <div className="flex flex-wrap gap-1 mb-6">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-primary-500 text-white' : 'hover:bg-white/10 dark:hover:bg-black/10'}`}
                  >
                    <div className="flex items-center space-x-2">
                      <Icon size={16} />
                      <span>{tab.name}</span>
                    </div>
                  </button>
                )
              })}
            </div>
            
            {renderContent()}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
