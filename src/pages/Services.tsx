import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Building2, Home, Route, Wrench, Ruler, HardHat, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Home,
    title: "Construction résidentielle",
    description: "Maisons modernes, villas de luxe et complexes résidentiels adaptés au mode de vie congolais.",
    details: [
      "Conception architecturale personnalisée",
      "Construction clé en main",
      "Finitions haut de gamme",
      "Aménagement paysager",
    ],
  },
  {
    icon: Building2,
    title: "Construction commerciale",
    description: "Immeubles de bureaux, centres commerciaux et bâtiments industriels clés en main.",
    details: [
      "Études de faisabilité",
      "Plans et permis de construire",
      "Gestion complète du chantier",
      "Livraison dans les délais",
    ],
  },
  {
    icon: Route,
    title: "Infrastructures",
    description: "Routes, ponts et ouvrages d'art contribuant au désenclavement du pays.",
    details: [
      "Routes nationales et provinciales",
      "Ponts et ouvrages d'art",
      "Réseaux d'assainissement",
      "Aménagements urbains",
    ],
  },
  {
    icon: Wrench,
    title: "Rénovation",
    description: "Réhabilitation et modernisation de bâtiments existants avec les normes actuelles.",
    details: [
      "Diagnostic structural",
      "Mise aux normes",
      "Réhabilitation complète",
      "Extension de bâtiments",
    ],
  },
  {
    icon: Ruler,
    title: "Études & conseil",
    description: "Études de faisabilité, conception architecturale et suivi de projet.",
    details: [
      "Études de sol et topographiques",
      "Conception architecturale",
      "Études d'impact environnemental",
      "Conseil technique",
    ],
  },
  {
    icon: HardHat,
    title: "Gestion de chantier",
    description: "Supervision complète de vos projets avec reporting transparent et régulier.",
    details: [
      "Planification et coordination",
      "Suivi qualité",
      "Reporting régulier",
      "Respect des normes HSE",
    ],
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO title="Services" description="Construction résidentielle, commerciale, infrastructures routières et rénovation en RDC. Découvrez les services de Rewalk Construct." />
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Nos services</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-foreground mt-3 mb-4">
            Des solutions complètes de construction
          </h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto text-lg">
            De la conception à la livraison, nous vous accompagnons à chaque étape de votre projet.
          </p>
        </div>
      </section>

      {/* Services détaillés */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => (
              <Card key={service.title} className="group border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-5">{service.description}</p>
                  <ul className="space-y-2">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2 text-sm text-foreground">
                        <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-4">
            Vous avez un projet en tête ?
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
            Contactez-nous dès aujourd'hui pour une consultation gratuite et un devis personnalisé.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/contact">Demander un devis</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
