import ContactForm from "@/components/forms/ContactForm";
export const metadata = { title: "Contact" };
export default function ContactPage() {
 return <div className="page-wrap inner-page"><p className="eyebrow"><span className="dot"/> Contact</p><h1>Parlons de votre projet</h1>
 <p className="page-lead">Une idée de produit, une collaboration ou une question ? Écrivez-moi.</p>
 <div className="contact-grid"><section className="contact-info"><h2>Coordonnées</h2>
 <p><strong>Email</strong><a href="mailto:jovicbata045@gmail.com">jovicbata045@gmail.com</a></p>
 <p><strong>Téléphone</strong><a href="tel:+242064084008">+242 06 408 40 08</a></p>
 <p><strong>Localisation</strong>Brazzaville, République du Congo</p>
 <p><strong>LinkedIn</strong><a href="https://www.linkedin.com/in/jovic-bata-nguimbi-153511261" target="_blank" rel="noopener noreferrer">Profil LinkedIn ↗</a></p>
 </section><div className="contact-form"><ContactForm/></div></div></div>;
}