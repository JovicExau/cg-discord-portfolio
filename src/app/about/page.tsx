import Image from "next/image";
import Link from "next/link";
export const metadata = { title: "À propos" };
const milestones = [
 ["Août – novembre 2023","Stage administratif · CDHD","J’ai assisté les responsables dans les tâches administratives et la préparation des documents."],
 ["Décembre 2023 – mai 2024","Rédacteur bénévole · Kosmos Édition","J’ai contribué à la rédaction et aux tâches d’édition ainsi qu’à la tenue de stands lors d’événements."],
 ["2025","Skill Academy · MTN","J’ai rejoint le programme Skill Academy de MTN pour développer mes compétences numériques. Cette expérience a précédé mon stage chez CEIPI."],
 ["Juin – septembre 2025","Stage développeur fullstack · Cabinet CEIPI","J’ai contribué au développement web et mobile, à l’intégration front-end et back-end, à la conception de bases de données et aux tests logiciels."],
 ["2026","Prestataire · CDHD","J’ai travaillé comme prestataire sur un projet de site web pour le CDHD, en contribuant à sa réalisation."],
 ["Depuis juin 2026","Product Management · Akieni Academy","J’ai rejoint Akieni Academy pour approfondir la stratégie produit, la discovery, la delivery, les méthodes agiles et le Product Analytics."]
];
export default function AboutPage() {
 return <div className="page-wrap inner-page"><p className="eyebrow"><span className="dot"/> À propos</p><h1>Mon parcours</h1>
 <div className="about-intro"><div><h2>Du développement à la gestion de produit</h2>
 <p>Je suis Jovic BATA-NGUIMBI, Product Manager junior de formation informatique. En 2025, j’ai rejoint Skill Academy de MTN, puis effectué un stage de développement fullstack chez CEIPI.</p>
 <p>En 2026, j’ai travaillé comme prestataire sur un site web pour le CDHD avant de rejoindre Akieni Academy pour me former au Product Management.</p>
 <p>Mon expérience technique et mes rôles de Scrum Master et de Product Owner m’aident à comprendre les besoins, à prioriser et à collaborer avec les équipes de développement.</p>
 <Link className="button-primary" href="/projets?categorie=Produits">Voir mes produits ↗</Link></div>
 <div className="about-photo"><Image src="/images/about.jpeg" alt="Jovic lors d’une séance de travail" fill sizes="320px"/></div></div>
 <section className="timeline-section"><p className="eyebrow">Expériences et formation</p><h2>Les étapes clés</h2><div className="milestones">{milestones.map(([date,title,description])=><article className="milestone" key={title}><p className="index-label">{date}</p><h3>{title}</h3><p>{description}</p></article>)}</div></section>
 <section className="timeline-section"><p className="eyebrow">Formation</p><h2>Licence professionnelle en informatique</h2><p>CFI-CIRAS, Brazzaville · 2021 – novembre 2024</p></section>
 <section className="timeline-section"><p className="eyebrow">Compétences</p><h2>Produit &amp; collaboration</h2><div className="tags">{["Vision produit","Product Discovery","RICE","Roadmap","OKR","Backlog","Scrum","Figma","Jira","Notion","Miro"].map(x=><span key={x}>{x}</span>)}</div></section>
 </div>;
}
