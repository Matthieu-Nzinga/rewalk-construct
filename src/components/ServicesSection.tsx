import { Building2, Home, Route, Wrench, Ruler, HardHat } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import AnimatedSection from "@/components/AnimatedSection";

const services = [
  {
    icon: Home,
    title: "Construction résidentielle",
    description: "Maisons modernes, villas de luxe et complexes résidentiels adaptés au mode de vie congolais.",
  },
  {
    icon: Building2,
    title: "Construction commerciale",
    description: "Immeubles de bureaux, centres commerciaux et bâtiments industriels clés en main.",
  },
  {
    icon: Route,
    title: "Infrastructures",
    description: "Routes, ponts et ouvrages d'art contribuant au désenclavement du pays.",
  },
  {
    icon: Wrench,
    title: "Rénovation",
    description: "Réhabilitation et modernisation de bâtiments existants avec les normes actuelles.",
  },
  {
    icon: Ruler,
    title: "Études & conseil",
    description: "Études de faisabilité, conception architecturale et suivi de projet.",
  },
  {
    icon: HardHat,
    title: "Gestion de chantier",
    description: "Supervision complète de vos projets avec reporting transparent et régulier.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Nos services</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-3 mb-4">
              Des solutions complètes de construction
            </h2>
            <p className="text-muted-foreground">
              De la conception à la livraison, nous vous accompagnons à chaque étape de votre projet.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <AnimatedSection key={service.title} delay={i * 100}>
              <Card className="group border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 h-full">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 font-sans">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
