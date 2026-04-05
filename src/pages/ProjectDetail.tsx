import SEO from "@/components/SEO";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, Calendar, Clock, Ruler, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center pt-20">
          <div className="text-center">
            <h1 className="text-3xl font-serif font-bold text-foreground mb-4">
              Projet introuvable
            </h1>
            <Button asChild>
              <Link to="/">Retour à l'accueil</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const specs = [
    { icon: MapPin, label: "Localisation", value: project.location },
    { icon: Calendar, label: "Année", value: project.year },
    { icon: Clock, label: "Durée", value: project.duration },
    { icon: Ruler, label: "Surface", value: project.surface },
    { icon: User, label: "Client", value: project.client },
  ];

  return (
    <div className="min-h-screen">
      <SEO title={project.title} description={project.description.slice(0, 155)} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px]">
        <img
          src={project.images[0]}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/40 to-secondary/20" />
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 pb-10 z-10">
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 mb-4"
          >
            <Link to="/#projets">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour aux projets
            </Link>
          </Button>
          <Badge className="mb-3 bg-primary/90 text-primary-foreground border-none">
            {project.category}
          </Badge>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground">
            {project.title}
          </h1>
          <p className="text-primary-foreground/70 mt-2 flex items-center gap-2">
            <MapPin className="w-4 h-4" /> {project.location}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
                  À propos du projet
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {project.description}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
                  Détails & caractéristiques
                </h2>
                <ul className="space-y-3">
                  {project.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
                      <span className="text-muted-foreground">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Gallery */}
              <div>
                <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
                  Galerie photos
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {project.images.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`${project.title} - Photo ${i + 1}`}
                      className="rounded-xl w-full aspect-[4/3] object-cover"
                      loading="lazy"
                      width={800}
                      height={600}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-card rounded-2xl border p-6 sticky top-24 space-y-5">
                <h3 className="text-lg font-serif font-bold text-foreground">
                  Fiche technique
                </h3>
                {specs.map((spec) => (
                  <div key={spec.label} className="flex items-start gap-3">
                    <spec.icon className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">
                        {spec.label}
                      </p>
                      <p className="font-medium text-foreground">{spec.value}</p>
                    </div>
                  </div>
                ))}

                <div className="pt-4 border-t">
                  <Button className="w-full" asChild>
                    <Link to="/#contact">Demander un devis similaire</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other projects */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-serif font-bold text-foreground mb-8 text-center">
            Autres projets
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {projects
              .filter((p) => p.slug !== project.slug)
              .map((p) => (
                <Link
                  key={p.slug}
                  to={`/projets/${p.slug}`}
                  className="group relative rounded-2xl overflow-hidden"
                >
                  <img
                    src={p.images[0]}
                    alt={p.title}
                    className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    width={800}
                    height={600}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <Badge className="mb-2 bg-primary/90 text-primary-foreground border-none">
                      {p.category}
                    </Badge>
                    <h3 className="text-xl font-bold text-primary-foreground font-sans">
                      {p.title}
                    </h3>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectDetail;
