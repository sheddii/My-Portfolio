import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { projects } from '../data/portfolioData';

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Web', 'Mobile', 'AI', 'Fintech', 'Healthcare'];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(project => {
        if (filter === 'Web') return project.name.includes('Dashboard') || project.name.includes('Commerce') || project.name.includes('CRM');
        if (filter === 'Mobile') return project.name.includes('Wallet') || project.name.includes('Portal');
        if (filter === 'AI') return project.name.includes('AI');
        if (filter === 'Fintech') return project.name.includes('Wallet');
        if (filter === 'Healthcare') return project.name.includes('Health');
        return true;
      });

  return (
    <section id="portfolio" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-secondary text-xs uppercase tracking-widest font-bold bg-secondary/10 px-3 py-1.5 rounded-full">
              Our Showcase
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-poppins text-primary mt-4 mb-6">
              Our Portfolio
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-secondary to-accent mx-auto mb-6 rounded-full" />
            <p className="text-lg text-text-custom/80 leading-relaxed">
              Explore our latest digital projects, SaaS applications, and custom solutions designed to empower modern businesses.
            </p>
          </motion.div>
        </div>

        {/* Categories / Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                filter === cat
                  ? 'bg-secondary text-white shadow-md'
                  : 'bg-white text-text-custom/70 hover:bg-slate-100 hover:text-primary border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200/80 card-hover flex flex-col h-full"
              >
                {/* Project Image Panel */}
                <div className="relative group overflow-hidden aspect-video bg-slate-900">
                  {/* Overlay background */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-end p-4" />
                  
                  {/* Fallback code art if image loading fails */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 to-slate-950 flex flex-col justify-center items-center text-white/10 font-mono text-[9px] select-none p-4 overflow-hidden">
                    <div className="text-secondary/50 font-bold text-sm mb-2">{project.name}</div>
                    <code className="text-left leading-tight w-full">
                      {`const module = {\n  id: ${project.id},\n  name: "${project.name}",\n  tech: [${project.technologies.map(t => `"${t}"`).join(', ')}]\n};`}
                    </code>
                  </div>

                  {/* Real Image */}
                  <img
                    src={project.image}
                    alt={project.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 relative z-0 opacity-90 group-hover:opacity-100"
                    onError={(e) => {
                      // Hide image element to show CSS fallback underneath
                      e.target.style.display = 'none';
                    }}
                  />
                </div>

                {/* Project Details */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-primary font-poppins mb-2">
                    {project.name}
                  </h3>
                  <p className="text-sm text-text-custom/75 leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="bg-slate-100 text-slate-800 text-[11px] font-semibold px-2.5 py-1 rounded-md border border-slate-200/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-secondary to-accent hover:from-secondary/95 hover:to-accent/95 text-white py-2.5 px-4 rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all hover:-translate-y-[1px]"
                      aria-label={`View Live Demo for ${project.name}`}
                    >
                      <FaExternalLinkAlt size={12} /> Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-white border border-slate-300 hover:bg-slate-50 text-primary py-2.5 px-4 rounded-xl text-sm font-semibold transition-all hover:-translate-y-[1px]"
                      aria-label={`View GitHub Repository for ${project.name}`}
                    >
                      <FaGithub size={14} /> Code
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
