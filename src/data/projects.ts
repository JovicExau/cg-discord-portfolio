export interface Project {
  id: number;
  title: string;
  category: string;
  status: string;
  technologies: string[];
  description: string;
  image?: string;
  role?: string;
  summary?: string;
  theme?: string;
  color: string;
  link?: string;
  linkType?: 'website' | 'github';
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Refonte de site web",
    category: "Web",
    status: "Terminé",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    description: "Refonte complète du site web du cabinet informatique CEIPI. J'ai modernisé leur interface en migrant de Vue.js vers Next.js, améliorant ainsi les performances et l'expérience utilisateur tout en optimisant le référencement.",
    image: "/Projets/ceipi.png",
    color: "from-blue-600 to-blue-700",
    link: "https://cab-ceipi.com/",
    linkType: "website"
  },
  {
    id: 2,
    title: "Application anti fraude sur chantier",
    category: "Web",
    status: "Terminé",
    technologies: ["Power Apps", "Power Automate", "SharePoint"],
    description: "Application anti-fraude pour chantiers développée pour une entreprise française. Le système permet d'enregistrer et de vérifier en temps réel la conformité des travailleurs sur les sites, réduisant considérablement les risques de fraude.",
    image: "/Projets/controle.png",
    color: "from-gray-700 to-gray-800"
  },
  {
    id: 3,
    title: "Plateforme de e commerce",
    category: "Web",
    status: "Terminé",
    technologies: ["PHP", "MySQL", "JavaScript"],
    description: "Plateforme e-commerce complète avec gestion des produits, panier d'achat, système de paiement et interface d'administration. Solution robuste et scalable pour la vente en ligne.",
    image: "/Projets/fullshop.png",
    color: "from-purple-600 to-purple-700",
    link: "https://github.com/JovicExau/Cg-Collab-Fullshop",
    linkType: "github"
  },
  {
    id: 4,
    title: "Application d'annonce immobilière",
    category: "Web",
    status: "En cours",
    technologies: ["Next.js", "Laravel", "Docker", "PostgreSQL"],
    description: "Application innovante d'annonces immobilières avec recherche avancée, géolocalisation, et système de messagerie intégré. Projet moderne utilisant une architecture microservices.",
    image: "/Projets/immolink.png",
    color: "from-orange-600 to-orange-700"
  },
  {
    id: 5,
    title: "Rpg 2D",
    category: "Jeu",
    status: "Terminé",
    technologies: ["RPG Maker"],
    description: "RPG 2D immersif avec système de combat tactique, quêtes principales et secondaires, et univers riche. Un projet passionnant développé avec RPG Maker.",
    image: "/Projets/schaflos.png",
    color: "from-indigo-600 to-indigo-700"
  },
  {
    id: 6,
    title: "Gestionnaire de tache",
    category: "Desktop",
    status: "Terminé",
    technologies: ["Python", "Tkinter"],
    description: "Gestionnaire de tâches desktop avec interface intuitive, système de priorités, rappels et sauvegarde automatique. Solution efficace pour l'organisation personnelle et professionnelle.",
    image: "/Projets/tache.png",
    color: "from-teal-600 to-teal-700",
    link: "https://github.com/JovicExau/Cg-Own-Gest_Tache",
    linkType: "github"
  },
  {
    id: 7,
    title: "Template landing page",
    category: "Web",
    status: "Terminé",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    description: "Template moderne de landing page pour startups technologiques. Design responsive, animations fluides et optimisé pour les conversions.",
    image: "/Projets/tech.png",
    color: "from-slate-600 to-slate-700",
    link: "https://github.com/JovicExau/template-site",
    linkType: "github"
  }
,
  {
    id: 8, title: "Sessio", category: "Produits", status: "Piloté",
    summary: "Analytique web pour les agences et leurs clients.",
    technologies: ["Product Analytics", "Funnels", "Tests"],
    description: "Outil d’analytique web destiné aux agences qui gèrent les sites de leurs clients. Il propose des heatmaps, des funnels et le suivi des erreurs, avec un espace par client. J’ai pris en charge la phase de test et l’implémentation de la fonctionnalité de funnel pour analyser les parcours visiteurs.",
    role: "Product Manager · Tests et fonctionnalité funnel", theme: "sessio", color: "from-blue-600 to-blue-700", link: "https://sessio.flamme.work/", linkType: "website"
  },
  {
    id: 9, title: "Naya", category: "Produits", status: "Piloté",
    summary: "Suivi du cycle menstruel et contenus éducatifs pour les adolescentes.",
    technologies: ["Product Discovery", "Vision produit", "Prototypage"],
    description: "Application de suivi du cycle menstruel pour les adolescentes, avec contenus éducatifs et données privées. Je suis intervenu du cadrage au prototype, en portant la vision produit, en menant les entretiens de discovery et en concevant le prototype.",
    role: "Product Manager · Discovery et prototype", theme: "naya", color: "from-purple-600 to-purple-700", link: "https://naya.flamme.work/", linkType: "website"
  },
  {
    id: 10, title: "Lumy", category: "Produits", status: "Piloté",
    summary: "Suivi du réseau électrique à partir des signalements locaux.",
    technologies: ["Product Ownership", "Backlog", "Priorisation"],
    description: "Application de suivi en temps réel de l’état du réseau électrique par zone à partir des signalements utilisateurs. En tant que Product Manager et Product Owner, j’ai pris en charge le cadrage, la définition des besoins et la priorisation du backlog jusqu’à la mise en ligne.",
    role: "Product Manager · Product Owner", theme: "lumy", color: "from-teal-600 to-teal-700", link: "https://elect-alert.flamme.work/", linkType: "website"
  }
];
