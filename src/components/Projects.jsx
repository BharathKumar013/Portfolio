import React from 'react';
import { motion } from 'framer-motion';
import { 
  ExternalLink, 
  Code, 
  Settings, 
  FileText,
  ArrowUpRight,
  Github
} from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Modular Gearbox Assembly',
      description: 'Designed a complete modular gearbox system using SolidWorks with interchangeable components for different gear ratios. Features include stress analysis, manufacturing considerations, and detailed assembly documentation.',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=500&h=300&fit=crop',
      category: 'CAD Design',
      icon: <Settings size={24} />,
      tech: ['SolidWorks', 'Mechanical Design', 'Assembly'],
      links: [
        { label: 'View Project', icon: <ExternalLink size={16} />, href: '#', type: 'external' },
        { label: 'Documentation', icon: <FileText size={16} />, href: '#', type: 'docs' }
      ]
    },
    {
      title: 'Interactive Parts Catalog',
      description: 'Built a responsive web application for displaying mechanical parts with interactive 3D views, search functionality, and detailed specifications. Created using HTML, CSS, and JavaScript.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop',
      category: 'Web Development',
      icon: <Code size={24} />,
      tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
      links: [
        { label: 'Live Demo', icon: <ExternalLink size={16} />, href: '#', type: 'external' },
        { label: 'View Code', icon: <Github size={16} />, href: '#', type: 'code' }
      ]
    },
    {
      title: 'Jig Fixture Design',
      description: 'Engineered precision jig fixtures using AutoCAD for manufacturing processes. Includes detailed engineering drawings, tolerance analysis, and assembly instructions for production teams.',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=500&h=300&fit=crop',
      category: 'CAD Design',
      icon: <Settings size={24} />,
      tech: ['AutoCAD', 'Fixture Design', 'Manufacturing'],
      links: [
        { label: 'View Design', icon: <ExternalLink size={16} />, href: '#', type: 'external' },
        { label: 'Drawings', icon: <FileText size={16} />, href: '#', type: 'docs' }
      ]
    }
  ];

  return (
    <section id="projects" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Showcasing my work in both mechanical engineering and web development
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-gray-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 card-hover"
              >
                {/* Project Image */}
                <div className="relative overflow-hidden h-48">
                  <div className="w-full h-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                    {project.icon}
                  </div>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all duration-300" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary-500 text-white text-xs font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-500 transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 text-xs rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Links */}
                  <div className="flex gap-3">
                    {project.links.map((link, linkIndex) => (
                      <motion.a
                        key={linkIndex}
                        href={link.href}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                          link.type === 'external' || link.type === 'code'
                            ? 'bg-primary-500 hover:bg-primary-600 text-white'
                            : 'bg-gray-100 dark:bg-gray-600 hover:bg-gray-200 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        {link.icon}
                        {link.label}
                        <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* View More Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary"
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
