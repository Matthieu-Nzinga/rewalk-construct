import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const Projects = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO title="Projets" description="Explorez les projets de construction réalisés par Rewalk Construct en RDC : villas, centres d'affaires et infrastructures routières." />
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Portfolio</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-foreground mt-3 mb-4">
            Nos Projets
          </h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto text-lg">
            Découvrez l'ensemble de nos réalisations à travers la République Démocratique du Congo.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Link
                key={project.slug}
                to={`/projets/${project.slug}`}
                className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  width={800}
                  height={600}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <Badge className="mb-2 bg-primary/90 text-primary-foreground border-none">
                    {project.category}
                  </Badge>
                  <h3 className="text-xl font-bold text-primary-foreground font-sans">{project.title}</h3>
                  <p className="text-sm text-primary-foreground/70 mt-1">{project.location}</p>
                  <p className="text-sm text-primary-foreground/60 mt-2 line-clamp-2">{project.description}</p>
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

export default Projects;
