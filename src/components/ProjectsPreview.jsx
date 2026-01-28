import React from 'react';
import projects from '../data/projects.json';
import './ProjectsPreview.css';

function ProjectCard({p}){
  return (
    <article className="project-card" aria-labelledby={`title-${p.id}`}>
      <div className="thumb">
        <img src={p.afterImages[0]} alt={`${p.model} ${p.year} after`} />
      </div>
      <div className="meta">
        <h3 id={`title-${p.id}`}>{p.title}</h3>
        <div className="tags">{p.model} • {p.year}</div>
      </div>
    </article>
  )
}

export default function ProjectsPreview(){
  return (
    <section id="projects" className="projects-preview">
      <div className="container">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          {projects.slice(0,4).map(p => <ProjectCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  )
}
