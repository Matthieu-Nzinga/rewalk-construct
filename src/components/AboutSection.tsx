import { CheckCircle } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const values = [
  "Qualité et rigueur dans chaque projet",
  "Respect des délais et du budget",
  "Main-d'œuvre locale qualifiée",
  "Matériaux de première qualité",
  "Engagement environnemental",
  "Sécurité sur tous nos chantiers",
];

const AboutSection = () => {
  return (
    <section id="apropos" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">À propos</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-3 mb-6">
              Une entreprise engagée pour le développement de la RDC
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Fondée avec la vision de transformer le paysage urbain congolais, 
              Rewalk Construct s'impose comme un acteur majeur du secteur de la construction 
              en République Démocratique du Congo. Basée à Kinshasa, notre entreprise 
              combine expertise technique et connaissance approfondie du terrain local.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Nous croyons en un Congo moderne, et chaque bâtiment que nous construisons 
              est un pas vers cet avenir.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {values.map((v) => (
                <div key={v} className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-foreground">{v}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="relative">
              <div className="bg-muted rounded-2xl aspect-square flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/20 rounded-2xl" />
                <div className="relative text-center p-8">
                  <div className="text-7xl md:text-8xl font-serif font-bold text-primary">15+</div>
                  <div className="text-xl text-foreground font-medium mt-2">Années d'excellence</div>
                  <div className="text-muted-foreground mt-2">dans la construction en RDC</div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
