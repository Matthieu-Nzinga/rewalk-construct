import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";
import AnimatedSection from "@/components/AnimatedSection";

const ProjectsSection = () => {
  return (
    <section id="projets" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Nos réalisations</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-3 mb-4">
              Projets qui transforment la RDC
            </h2>
            <p className="text-muted-foreground">
              Découvrez quelques-uns de nos projets phares à travers le pays.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <AnimatedSection key={project.slug} delay={i * 150}>
              <Link
                to={`/projets/${project.slug}`}
                className="group relative rounded-2xl overflow-hidden cursor-pointer block"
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
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
