import projectResidential from "@/assets/project-residential.jpg";
import projectCommercial from "@/assets/project-commercial.jpg";
import projectInfra from "@/assets/project-infrastructure.jpg";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    image: projectResidential,
    title: "Villa Moderne Gombe",
    category: "Résidentiel",
    location: "Kinshasa",
  },
  {
    image: projectCommercial,
    title: "Centre d'Affaires Lubumbashi",
    category: "Commercial",
    location: "Lubumbashi",
  },
  {
    image: projectInfra,
    title: "Route Nationale RN1",
    category: "Infrastructure",
    location: "Matadi - Kinshasa",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projets" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Nos réalisations</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-3 mb-4">
            Projets qui transforment la RDC
          </h2>
          <p className="text-muted-foreground">
            Découvrez quelques-uns de nos projets phares à travers le pays.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.title} className="group relative rounded-2xl overflow-hidden cursor-pointer">
              <img
                src={project.image}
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
