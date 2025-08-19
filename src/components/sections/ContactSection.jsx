import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useForm } from 'react-hook-form';
import { Send, Mail, Phone, MapPin, Github, Linkedin, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useTheme } from '../../contexts/ThemeContext';

const ContactSection = () => {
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
  
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { darkMode: isDark } = useTheme();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  // Theme-based styles
  const themes = {
    dark: {
      background: 'bg-gradient-to-br from-slate-950 via-blue-900 to-slate-900',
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

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'r.abhinaychary@gmail.com',
      href: 'mailto:r.abhinaychary@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91-7013931906',
      href: 'tel:+917013931906'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Hyderabad, India',
      href: null
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/abhinay-x',
      color: 'hover:text-gray-900 dark:hover:text-white'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/abhinay-chary',
      color: 'hover:text-blue-600'
    },
    {
      icon: XIcon,
      label: 'X',
      href: 'https://x.com/Abhinay_1212',
      color: 'hover:text-black dark:hover:text-white'
    },
    {
      icon: Mail,
      label: 'Email',
      href: 'mailto:r.abhinaychary@gmail.com',
      color: 'hover:text-red-500'
    }
  ];

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      // Simulate API call - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsSubmitted(true);
      reset();
      toast.success('Message sent successfully! I\'ll get back to you soon.');
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section id="contact" className={`section-padding ${currentTheme.background}`}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto text-center"
          >
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-green-600 dark:text-green-400" />
            </div>
            <h3 className={`text-2xl font-bold ${currentTheme.text} mb-4`}>
              Message Sent Successfully!
            </h3>
            <p className={`${currentTheme.textSecondary} mb-6`}>
              Thank you for reaching out. I'll get back to you as soon as possible.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className={`px-6 py-3 rounded-lg font-medium ${currentTheme.glassBg} ${currentTheme.border} ${currentTheme.text} ${currentTheme.glassHover} transition-all duration-300`}
            >
              Send Another Message
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className={`section-padding ${currentTheme.background} relative overflow-hidden transition-all duration-700`}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 hidden sm:block">
        <div className={`absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob`}></div>
        <div className={`absolute top-40 right-20 w-72 h-72 bg-gradient-to-r from-cyan-400/30 to-pink-400/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000`}></div>
        <div className={`absolute -bottom-8 left-40 w-72 h-72 bg-gradient-to-r from-green-400/30 to-blue-400/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000`}></div>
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

      <div className="relative z-10 container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className={`text-3xl md:text-4xl font-bold ${currentTheme.text} mb-4`}>
            Get In <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className={`${currentTheme.textSecondary} text-lg max-w-3xl mx-auto`}>
            I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology. 
            Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className={`${currentTheme.cardBg} rounded-3xl border ${currentTheme.border} p-8 shadow-2xl ${isDark ? 'hover:shadow-cyan-500/25' : 'hover:shadow-purple-500/25'} transition-all duration-500 ${currentTheme.cardHover}`}>
              <h3 className={`text-2xl font-bold ${currentTheme.text} mb-6`}>
                Send me a message
              </h3>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label htmlFor="name" className={`${currentTheme.text} block text-sm font-medium mb-2`}>
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    {...register('name', {
                      required: 'Name is required',
                      minLength: { value: 2, message: 'Name must be at least 2 characters' }
                    })}
                    className={`w-full px-4 py-3 rounded-xl ${currentTheme.glassBg} ${currentTheme.border} ${currentTheme.text} placeholder:${currentTheme.textMuted} focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300 ${errors.name ? 'border-red-500' : ''}`}
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className={`${currentTheme.text} block text-sm font-medium mb-2`}>
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    className={`w-full px-4 py-3 rounded-xl ${currentTheme.glassBg} ${currentTheme.border} ${currentTheme.text} placeholder:${currentTheme.textMuted} focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300 ${errors.email ? 'border-red-500' : ''}`}
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className={`${currentTheme.text} block text-sm font-medium mb-2`}>
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    {...register('message', {
                      required: 'Message is required',
                      minLength: { value: 10, message: 'Message must be at least 10 characters' }
                    })}
                    className={`w-full px-4 py-3 rounded-xl ${currentTheme.glassBg} ${currentTheme.border} ${currentTheme.text} placeholder:${currentTheme.textMuted} focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300 ${errors.message ? 'border-red-500' : ''}`}
                    placeholder="Tell me about your project or just say hello..."
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 rounded-xl font-medium flex items-center justify-center space-x-2 ${currentTheme.floatingBtn} text-white hover:opacity-90 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300`}
                >
                  <Send size={18} />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Contact Details */}
            <div className={`${currentTheme.cardBg} rounded-3xl border ${currentTheme.border} p-8 shadow-2xl ${isDark ? 'hover:shadow-cyan-500/25' : 'hover:shadow-purple-500/25'} transition-all duration-500 ${currentTheme.cardHover}`}>
              <h3 className={`text-2xl font-bold ${currentTheme.text} mb-6`}>
                Contact Information
              </h3>

              <div className="space-y-6">
                {contactInfo.map((info) => (
                  <div key={info.label} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <info.icon size={20} className="text-white" />
                    </div>
                    <div>
                      <p className={`${currentTheme.textMuted} text-sm mb-1`}>
                        {info.label}
                      </p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className={`${currentTheme.text} hover:text-cyan-400 transition-colors break-all`}
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className={currentTheme.text}>{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className={`${currentTheme.cardBg} rounded-3xl border ${currentTheme.border} p-8 shadow-2xl ${isDark ? 'hover:shadow-cyan-500/25' : 'hover:shadow-purple-500/25'} transition-all duration-500 ${currentTheme.cardHover}`}>
              <h3 className={`text-xl font-bold ${currentTheme.text} mb-6`}>
                Connect with me
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center space-x-3 p-4 rounded-lg ${isDark ? 'bg-white/5 hover:bg-white/10' : 'bg-gray-50 hover:bg-gray-100'} transition-all duration-200 ${currentTheme.textSecondary} ${social.color}`}
                  >
                    <social.icon size={20} />
                    <span className="font-medium">{social.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className={`${currentTheme.cardBg} rounded-3xl border ${currentTheme.border} p-8 shadow-2xl ${isDark ? 'hover:shadow-cyan-500/25' : 'hover:shadow-purple-500/25'} transition-all duration-500 ${currentTheme.cardHover} bg-gradient-to-br from-cyan-500/10 to-purple-500/10`}>
              <h3 className={`text-xl font-bold ${currentTheme.text} mb-4`}>
                Current Availability
              </h3>
              <p className={`${currentTheme.textSecondary} mb-4`}>
                I'm currently available for Internships and full-time opportunities. 
                Let's discuss how we can work together!
              </p>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-green-600 dark:text-green-400">
                  Available for new projects
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12 md:mt-16"
        >
          <div className={`rounded-2xl md:rounded-3xl p-6 md:p-8 bg-gradient-to-r from-cyan-600 to-purple-600 text-white shadow-2xl`}>
            <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">
              Ready to start your project?
            </h3>
            <p className="text-cyan-100 mb-6 text-sm md:text-base max-w-2xl mx-auto">
              Whether you need a full-stack web application, Frontend development, DataBase designing, AI integration, or just want to discuss 
              your ideas, I'm here to help bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <button
                className="px-6 py-3 md:px-8 md:py-4 rounded-lg md:rounded-xl font-medium bg-white text-cyan-600 hover:bg-gray-100 transition-colors duration-300 text-sm md:text-base"
                onClick={() => document.querySelector('#contact form').scrollIntoView({ behavior: 'smooth' })}
              >
                Start a Conversation
              </button>
              <a
                href="mailto:r.abhinaychary@gmail.com"
                className="px-6 py-3 md:px-8 md:py-4 rounded-lg md:rounded-xl font-medium border-2 border-white text-white hover:bg-white hover:text-cyan-600 transition-colors duration-300 text-sm md:text-base"
              >
                Email Directly
              </a>
            </div>
          </div>
        </motion.div>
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

export default ContactSection;
