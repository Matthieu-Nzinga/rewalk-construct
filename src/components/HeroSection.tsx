import { ArrowRight, HardHat } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-construction.jpg";

const HeroSection = () => {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center">
      <img
        src={heroImg}
        alt="Chantier de construction Rewalk Construct"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, hsla(220,25%,14%,0.88), hsla(35,90%,50%,0.25))" }} />

      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 mb-6">
            <HardHat className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Entreprise de construction en RDC</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-primary-foreground leading-tight mb-6">
            Nous bâtissons
            <br />
            <span className="text-primary">l'avenir du Congo</span>
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-xl mb-8 leading-relaxed">
            Rewalk Construct est votre partenaire de confiance pour la construction
            résidentielle, commerciale et les projets d'infrastructure en République
            Démocratique du Congo.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="gap-2 text-base px-8">
              Découvrir nos projets
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              Demander un devis
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-primary-foreground/20 max-w-lg">
            {[
              { value: "15+", label: "Années d'expérience" },
              { value: "120+", label: "Projets réalisés" },
              { value: "50+", label: "Employés qualifiés" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-primary-foreground/60 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
