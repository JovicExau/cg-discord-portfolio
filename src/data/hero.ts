import { HeroData } from '@/types';

export const heroData: HeroData = {
  name: "Jovic BATA-NGUIMBI",
  title: "Product Manager Junior · Software Engineer",
  subtitle: "Vision produit, agilité et développement logiciel",
  description: "Passionné par le développement logiciel, je suis ingénieur logiciel et Product Manager junior. Ma formation en informatique et mes premières expériences me permettent de concevoir des applications utiles et performantes, tout en reliant les besoins utilisateurs aux solutions techniques. Curieux et rigoureux, je continue à développer mes compétences en agilité, en développement et en gestion de produit pour contribuer à des projets innovants.",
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
