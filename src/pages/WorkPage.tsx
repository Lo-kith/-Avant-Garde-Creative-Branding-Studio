import React, { useState } from 'react';
import { PROJECTS } from '../data/projects';
import type { Project } from '../types';
import { ProjectModal } from '../components/ui/ProjectModal';
import { useCursor } from '../context/CursorContext';
import { ContactCTA } from '../components/sections/ContactCTA';
import { Footer } from '../components/sections/Footer';
import { Sparkles, ArrowUpRight } from 'lucide-react';

interface WorkPageProps {
  onNavigate: (page: string) => void;
}

export const WorkPage: React.FC<WorkPageProps> = ({ onNavigate }) => {
  const [selectedTag, setSelectedTag] = useState<string>('ALL');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { setCursor, resetCursor } = useCursor();

  const allTags = ['ALL', 'Identity', 'Digital Experience', 'Visual System', 'Motion System', 'WebGL'];

  const filteredProjects = selectedTag === 'ALL'
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.some(t => t.toLowerCase().includes(selectedTag.toLowerCase())));

  return (
    <div className="pt-32 bg-[#09090b] min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        
        {/* Page Header */}
        <div className="space-y-4 mb-16">
          <div className="flex items-center space-x-2 text-xs font-mono text-[#ff3b00] uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SELECTED CASES & DIGITAL FLAGSHIPS</span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold tracking-tighter uppercase">
            ARCHIVE OF WORK
          </h1>
          <p className="text-zinc-400 font-sans max-w-xl text-base">
            Every project represents a tailored visual identity system, high-end WebGL interface, or luxury digital experience constructed for market leadership.
          </p>
        </div>

        {/* Filter Tags Bar */}
        <div className="flex flex-wrap gap-3 mb-16 border-b border-zinc-800 pb-8">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-6 py-2.5 rounded-full text-xs font-mono uppercase transition-all duration-300 ${
                selectedTag === tag
                  ? 'bg-[#ff3b00] text-black font-bold scale-105'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              onMouseEnter={() => setCursor('view', 'CASE')}
              onMouseLeave={resetCursor}
              className="group cursor-pointer bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden hover:border-[#ff3b00] transition-all duration-500 flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                <img
                  src={project.heroImage}
                  alt={project.title}
                  className="w-full h-full object-cover filter contrast-110 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-black/80 rounded-full text-[10px] font-mono text-[#ff3b00]">
                  {project.number} // {project.year}
                </div>
                <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#ff3b00] text-black flex items-center justify-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>

              <div className="p-8 space-y-4">
                <div className="text-xs font-mono text-zinc-500 uppercase">{project.category}</div>
                <h3 className="font-display text-3xl font-extrabold tracking-tighter uppercase text-white group-hover:text-[#ff3b00] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm font-sans text-zinc-400 line-clamp-2">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
      <ContactCTA />
      <Footer onNavigate={onNavigate} />
    </div>
  );
};
