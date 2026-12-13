import { useState } from 'react'
import { ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { projects } from '../data/projects.js'
import SectionHeading from './SectionHeading.jsx'

export default function Projects({ className = '' }){
 const [activeProject,setActiveProject]=useState(null)
 return <section className={`section projects-section${className ? ` ${className}` : ''}`} id="projects"><div className="container"><div className="projects-heading-row"><SectionHeading eyebrow="Project showcase" title="Our engineering projects" description="Concept examples that illustrate the types of work UKANDA can support. Approved UKANDA project details are not yet available."/><span className="placeholder-label">Concept examples · Not completed projects</span></div>
 <div className="project-grid">{projects.map(project=><article className="project-card" key={project.number}><button className="project-image-button" type="button" onClick={()=>setActiveProject(project)} aria-label={`View details for ${project.title}`}><img src={project.image} alt="" loading="lazy"/><span className="project-image-number">{project.number}</span><span className="project-open-icon"><ArrowUpRight size={18}/></span></button><div className="project-card-copy"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><button className="text-link" type="button" onClick={()=>setActiveProject(project)}>View details <ArrowRight size={16}/></button></div></article>)}</div></div>
 {activeProject&&<div className="dialog-backdrop" onMouseDown={()=>setActiveProject(null)}><div className="media-dialog project-dialog" role="dialog" aria-modal="true" onMouseDown={e=>e.stopPropagation()}><button className="dialog-close" type="button" onClick={()=>setActiveProject(null)} aria-label="Close project details"><X size={21}/></button><img src={activeProject.image} alt=""/><div className="project-dialog-copy"><span className="eyebrow">{activeProject.category} · Illustrative placeholder</span><h3>{activeProject.title}</h3><p>{activeProject.description}</p><a className="button button-primary" href="#contact" onClick={()=>setActiveProject(null)}>Discuss a similar requirement <ArrowRight size={16}/></a></div></div></div>}
 </section>
}
