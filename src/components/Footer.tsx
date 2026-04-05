import { Link } from "react-router-dom";

const footerLinks = [
  { label: "Accueil", to: "/" },
  { label: "À propos", to: "/a-propos" },
  { label: "Services", to: "/services" },
  { label: "Projets", to: "/projets" },
  { label: "Galerie", to: "/galerie" },
  { label: "Contact", to: "/contact" },
];

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-serif font-bold mb-3">
              Rewalk<span className="text-primary">Construct</span>
            </h3>
            <p className="text-sm text-secondary-foreground/60 leading-relaxed">
              Votre partenaire de confiance pour la construction en République Démocratique du Congo.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-secondary-foreground/80">Liens rapides</h4>
            <div className="space-y-2">
              {footerLinks.map((link) => (
                <Link key={link.to} to={link.to} className="block text-sm text-secondary-foreground/60 hover:text-primary transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-secondary-foreground/80">Services</h4>
            <div className="space-y-2">
              {["Construction résidentielle", "Construction commerciale", "Infrastructures", "Rénovation"].map((s) => (
                <Link key={s} to="/services" className="block text-sm text-secondary-foreground/60 hover:text-primary transition-colors">{s}</Link>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-secondary-foreground/10 pt-6 text-center text-sm text-secondary-foreground/40">
          © {new Date().getFullYear()} Rewalk Construct. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
