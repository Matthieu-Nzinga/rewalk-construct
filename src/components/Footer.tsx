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
              {["Accueil", "À propos", "Services", "Projets", "Contact"].map((l) => (
                <a key={l} href={`#${l.toLowerCase().replace("à propos", "apropos")}`} className="block text-sm text-secondary-foreground/60 hover:text-primary transition-colors">
                  {l}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-secondary-foreground/80">Services</h4>
            <div className="space-y-2">
              {["Construction résidentielle", "Construction commerciale", "Infrastructures", "Rénovation"].map((s) => (
                <span key={s} className="block text-sm text-secondary-foreground/60">{s}</span>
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
