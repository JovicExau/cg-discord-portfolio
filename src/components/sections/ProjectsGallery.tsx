'use client';
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { projects, type Project } from "@/data/projects";

const categories = ["Tous", "Produits", "Web", "Jeu", "Desktop"];

function ProjectVisual({ project }: { project: Project }) {
 if (project.theme) return <div className={"product-art " + project.theme} aria-hidden="true">
   <div className="art-orbit"/><div className="art-window"><div className="art-top"><i/><i/><i/></div>
     <div className="art-lines"><b/><b/><b/><b/><b/></div><span>{project.title}</span></div>
 </div>;
 return <div className="project-image"><Image src={project.image!} alt="" fill sizes="(max-width: 700px) 90vw, 400px"/></div>;
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
 const ref = useRef<HTMLDialogElement>(null);
 useEffect(()=>{ const dialog=ref.current; dialog?.showModal(); return ()=>{ dialog?.close(); }; },[]);
 return <dialog ref={ref} className="project-dialog" onCancel={onClose} onClick={e=>{if(e.target===e.currentTarget) onClose();}}>
 <div className="dialog-body"><button className="dialog-close" onClick={onClose} aria-label="Fermer la fiche">×</button>
 <ProjectVisual project={project}/><div className="dialog-content">
 <p className="eyebrow">{project.category} · {project.status}</p><h2>{project.title}</h2>
 {project.role && <p className="role-label">{project.role}</p>}
 <p>{project.description}</p><div className="tags">{project.technologies.map(t=><span key={t}>{t}</span>)}</div>
 {project.link && <a className="button-primary" href={project.link} target="_blank" rel="noopener noreferrer">{project.linkType==="github"?"Voir sur GitHub":"Visiter le site"} ↗</a>}
 </div></div></dialog>;
}

export default function ProjectsGallery({ initialCategory }: { initialCategory?: string }) {
 const [category,setCategory]=useState(categories.includes(initialCategory ?? "")?initialCategory!:"Tous");
 const [selected,setSelected]=useState<Project|null>(null);
 const visible=category==="Tous"?projects:projects.filter(p=>p.category===category);
 function changeCategory(value:string) {
   setCategory(value);
   const url=new URL(window.location.href);
   if(value==="Tous") url.searchParams.delete("categorie"); else url.searchParams.set("categorie",value);
   window.history.replaceState(null,"",url);
 }
 return <div className="page-wrap inner-page"><p className="eyebrow"><span className="dot"/> Réalisations</p>
 <h1>Projets &amp; produits</h1><p className="page-lead">Découvrez mes réalisations techniques et les produits sur lesquels j’ai travaillé en gestion de produit.</p>
 <div className="filter-row" aria-label="Filtrer les réalisations">{categories.map(c=><button key={c} aria-pressed={category===c} className={category===c?"filter active":"filter"} onClick={()=>changeCategory(c)}>{c}</button>)}</div>
 <p className="results-count" aria-live="polite">{visible.length} réalisation{visible.length>1?"s":""}</p>
 <div className="projects-grid">{visible.map(p=><button className="project-tile" key={p.id} onClick={()=>setSelected(p)}>
 <ProjectVisual project={p}/><div className="tile-content"><span className="index-label">{p.category}</span><h2>{p.title} <span aria-hidden="true">↗</span></h2><p>{p.role ?? p.description}</p><span className="tile-link">Voir la fiche →</span></div>
 </button>)}</div>
 {selected && <ProjectDialog project={selected} onClose={()=>setSelected(null)}/>}
 </div>;
}