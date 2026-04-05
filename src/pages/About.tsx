import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle, Users, Award, Shield, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  "Qualité et rigueur dans chaque projet",
  "Respect des délais et du budget",
  "Main-d'œuvre locale qualifiée",
  "Matériaux de première qualité",
  "Engagement environnemental",
  "Sécurité sur tous nos chantiers",
];

const stats = [
  { number: "15+", label: "Années d'expérience" },
  { number: "120+", label: "Projets réalisés" },
  { number: "50+", label: "Employés qualifiés" },
  { number: "8", label: "Provinces couvertes" },
];

const team = [
  {
    icon: Users,
    title: "Équipe expérimentée",
    description: "Des ingénieurs, architectes et ouvriers qualifiés avec plus de 15 ans d'expérience dans le secteur.",
  },
  {
    icon: Award,
    title: "Certifications",
    description: "Entreprise certifiée et conforme aux normes internationales de construction et de sécurité.",
  },
  {
    icon: Shield,
    title: "Garantie qualité",
    description: "Nous garantissons la qualité de nos ouvrages avec un suivi post-livraison rigoureux.",
  },
  {
    icon: Target,
    title: "Notre mission",
    description: "Contribuer au développement durable de la RDC à travers des infrastructures modernes et fiables.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO title="À propos" description="Découvrez Rewalk Construct, entreprise de construction en RDC. Notre histoire, nos valeurs, notre équipe et notre engagement pour des infrastructures de qualité." />
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">À propos</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-foreground mt-3 mb-4">
            Qui sommes-nous ?
          </h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto text-lg">
            Une entreprise engagée pour le développement et la modernisation de la République Démocratique du Congo.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground">{stat.number}</div>
                <div className="text-sm text-primary-foreground/80 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Histoire */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Notre histoire</span>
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
                est un pas vers cet avenir. Notre engagement va au-delà de la simple construction :
                nous formons la main-d'œuvre locale, utilisons des matériaux durables et
                contribuons activement au développement économique des communautés où nous intervenons.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {values.map((v) => (
                  <div key={v} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground">{v}</span>
                  </div>
                ))}
              </div>
            </div>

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
          </div>
        </div>
      </section>

      {/* Équipe & Valeurs */}
      <section className="py-20 md:py-28 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Nos forces</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-3 mb-4">
              Ce qui nous distingue
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((item) => (
              <Card key={item.title} className="border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
