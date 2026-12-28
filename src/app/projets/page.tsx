import ProjectsGallery from "@/components/sections/ProjectsGallery";
export const metadata = { title: "Projets et produits" };
export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ categorie?: string; produit?: string }> }) {
 const { categorie, produit } = await searchParams;
 return <ProjectsGallery initialCategory={categorie} initialProduct={produit}/>;
}
