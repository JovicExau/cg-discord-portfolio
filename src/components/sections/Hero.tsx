import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
export default function Hero() {
 return <div className="page-wrap home-page"><section className="home-hero">
 <div className="hero-copy"><p className="eyebrow"><span className="dot"/> Portfolio personnel</p>
 <h1>Jovic <span>BATA-NGUIMBI</span></h1>
 <p className="hero-role">Product Manager junior · Développeur logiciel</p>
 <p className="hero-description">Je relie les besoins des utilisateurs, la vision produit et la technique pour concevoir des solutions numériques utiles.</p>
 <div className="actions"><Link className="button-primary" href="/projets?categorie=Produits">Découvrir mes produits <span aria-hidden="true">↗</span></Link><Link className="button-secondary" href="/about">Mon parcours</Link></div></div>
 <div className="portrait-panel"><div className="portrait-grid" aria-hidden="true"/><div className="portrait-image"><Image src="/images/profile.jpg" alt="Portrait de Jovic BATA-NGUIMBI" fill priority sizes="(max-width: 800px) 75vw, 360px"/></div><div className="portrait-caption"><span>Jovic B.</span><span>Product &amp; Tech</span></div></div>
 </section><section className="home-focus"><p className="eyebrow">Domaines</p><h2>Mon approche</h2><div className="focus-grid">
 {[["01","Gestion de produit","Vision produit, discovery, priorisation et suivi du backlog."],["02","Coordination agile","Collaboration avec les équipes et suivi des livrables."],["03","Développement logiciel","Une base technique pour échanger avec les développeurs."]].map(([n,t,d])=><article className="focus-card" key={n}><span className="index-label">{n}</span><h3>{t}</h3><p>{d}</p></article>)}
 </div></section>
 <section className="home-products" aria-labelledby="featured-title">
 <div className="section-heading"><div><p className="eyebrow">Sélection</p><h2 id="featured-title">Produits pilotés</h2></div><Link className="text-link" href="/projets?categorie=Produits">Voir les produits <span aria-hidden="true">→</span></Link></div>
 <div className="focus-grid">{projects.filter(p=>p.category==="Produits").map(p=><Link href={`/projets?categorie=Produits&produit=${p.id}`} className={"featured-product "+p.theme} key={p.id}><span className="index-label">{p.role}</span><h3>{p.title} <span aria-hidden="true">↗</span></h3><p>{p.summary}</p></Link>)}</div>
 </section></div>;
}
