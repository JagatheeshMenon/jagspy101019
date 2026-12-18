import type {Project} from '../../content/data';

// Clickable card in the Selected work grid. The artwork is the project's cover image
// when it has one, otherwise a generic graphic.
export default function ProjectCard({project, onOpen}:{project:Project; onOpen:(project:Project)=>void}){
 return <button className="project" onClick={()=>onOpen(project)}>
  <div className={'project-art '+project.id}>
   {project.cover?<img className="pf-cover" src={project.cover} alt=""/>:<div className="art-inner"><span/><span/><span/><span/></div>}
   <div className="project-type">{project.type}</div>
  </div>
  <div className="project-copy">
   <span className="project-cat">{project.category}</span>
   <h3>{project.title}</h3>
   <p>{project.summary}</p>
   <span className="case-link">Explore case study <b>↗</b></span>
  </div>
 </button>;
}
