import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter } from "lucide-react";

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
        <div className="grid md:grid-cols-4 gap-8 mb-8">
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
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-secondary-foreground/80">Suivez-nous</h4>
            <div className="flex gap-3">
              <span className="w-9 h-9 rounded-full bg-secondary-foreground/10 flex items-center justify-center text-secondary-foreground/60 hover:text-primary hover:bg-primary/10 transition-colors cursor-pointer">
                <Facebook className="w-4 h-4" />
              </span>
              <span className="w-9 h-9 rounded-full bg-secondary-foreground/10 flex items-center justify-center text-secondary-foreground/60 hover:text-primary hover:bg-primary/10 transition-colors cursor-pointer">
                <Instagram className="w-4 h-4" />
              </span>
              <span className="w-9 h-9 rounded-full bg-secondary-foreground/10 flex items-center justify-center text-secondary-foreground/60 hover:text-primary hover:bg-primary/10 transition-colors cursor-pointer">
                <Twitter className="w-4 h-4" />
              </span>
              <span className="w-9 h-9 rounded-full bg-secondary-foreground/10 flex items-center justify-center text-secondary-foreground/60 hover:text-primary hover:bg-primary/10 transition-colors cursor-pointer">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.77 1.52V7a4.84 4.84 0 0 1-1.01-.31z"/></svg>
              </span>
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
