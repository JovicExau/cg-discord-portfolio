import { HeroData } from '@/types';

export const heroData: HeroData = {
  name: "Jovic BATA-NGUIMBI",
  title: "Product Manager Junior · Software Engineer",
  subtitle: "Vision produit, agilité et développement logiciel",
  description: "Product Manager junior issu du développement logiciel, je relie les besoins utilisateurs aux solutions techniques. De la discovery à la delivery, je contribue au cadrage, à la priorisation et à la coordination des équipes pour construire des produits utiles.",
  email: "Jovicbata045@gmail.com",
  profileImage: "/images/new.png",
  backgroundImage: "/images/hero-bg.jpg",
  ctaButtons: {
    primary: {
      text: "Télécharger CV",
      href: "/CV.pdf",
      variant: "primary"
    },
    secondary: {
      text: "Me Contacter",
      href: "/contact",
      variant: "secondary"
    }
  }
};
