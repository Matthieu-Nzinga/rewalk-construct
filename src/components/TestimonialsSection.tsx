import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import AnimatedSection from "@/components/AnimatedSection";

const testimonials = [
  {
    name: "Jean-Pierre Kabongo",
    role: "Directeur Général, Groupe Matadi",
    rating: 5,
    text: "Rewalk Construct a livré notre immeuble de bureaux dans les délais et avec une qualité exceptionnelle. Leur professionnalisme et leur rigueur sont remarquables. Je recommande vivement.",
  },
  {
    name: "Marie-Claire Mwamba",
    role: "Propriétaire résidentiel, Kinshasa",
    rating: 5,
    text: "Notre villa a été construite exactement comme nous l'avions imaginée. L'équipe a été à l'écoute de chaque détail et les finitions sont impeccables. Un grand merci à toute l'équipe !",
  },
  {
    name: "Patrick Lukusa",
    role: "Ministre des Infrastructures, Province du Haut-Katanga",
    rating: 5,
    text: "Le projet routier réalisé par Rewalk Construct a transformé la connectivité de notre province. Un travail de grande qualité qui respecte les normes internationales.",
  },
  {
    name: "Sophie Ndaya",
    role: "Directrice, Hôtel Lac Kivu Resort",
    rating: 4,
    text: "La rénovation de notre hôtel a été menée avec brio. Les clients remarquent immédiatement la différence. Rewalk Construct comprend vraiment les besoins du secteur hôtelier.",
  },
  {
    name: "Éric Tshimanga",
    role: "Promoteur immobilier, Lubumbashi",
    rating: 5,
    text: "Trois projets réalisés ensemble et toujours la même excellence. Rewalk Construct est devenu notre partenaire de confiance pour tous nos développements immobiliers.",
  },
  {
    name: "Grâce Mutombo",
    role: "Directrice d'école, Kinshasa",
    rating: 5,
    text: "La construction de notre nouvelle école a été un vrai succès. Les salles sont lumineuses, modernes et parfaitement adaptées aux besoins éducatifs. Merci Rewalk Construct !",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Témoignages</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-3 mb-4">
              Ce que disent nos clients
            </h2>
            <p className="text-muted-foreground">
              La satisfaction de nos clients est notre plus grande fierté. Découvrez leurs retours d'expérience.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 100}>
              <Card className="border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 h-full">
                <CardContent className="p-6">
                  <Quote className="w-8 h-8 text-primary/20 mb-4" />

                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className={`w-4 h-4 ${
                          j < t.rating
                            ? "text-primary fill-primary"
                            : "text-muted-foreground/30"
                        }`}
                      />
                    ))}
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    "{t.text}"
                  </p>

                  <div className="border-t border-border pt-4">
                    <div className="font-semibold text-foreground text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{t.role}</div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
