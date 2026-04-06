import AnimatedSection from "@/components/AnimatedSection";

const teamMembers = [
  {
    name: "Walker Baweni",
    role: "Ingénieur Civil",
    image: "https://res.cloudinary.com/dvh6uj9l2/image/upload/v1775471665/rewalk/walker_xmaa6y.jpg",
    description: "Spécialiste en calcul de structures et conception de bâtiments.",
  },
  {
    name: "Rex Matadi",
    role: "Architecte en chef",
    image: "https://res.cloudinary.com/dvh6uj9l2/image/upload/v1772802742/femar-learning/matthieu_ftvrpq.jpg",
    description: "Spécialiste en conception architecturale moderne et durable.",
  },
  {
    name: "Clement Zangalamo",
    role: "Chef de projets",
    image: "https://res.cloudinary.com/dvh6uj9l2/image/upload/v1775471843/rewalk/djuna_gtokgp.jpg",
    description: "Expert en gestion de chantiers et coordination des équipes terrain.",
  },
  {
    name: "Pepe Mbadiko",
    role: "Responsable commerciale",
    image: "https://res.cloudinary.com/dvh6uj9l2/image/upload/v1775471843/rewalk/pepe_qurthg.jpg",
    description: "Passionnée par la relation client et le développement commercial.",
  },
];

const TeamSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Notre Équipe
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Des professionnels passionnés et expérimentés au service de vos projets de construction.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <AnimatedSection key={member.name} delay={index * 150}>
              <div className="group text-center">
                <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary transition-colors duration-300">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-lg font-bold text-foreground">{member.name}</h3>
                <p className="text-primary font-medium text-sm mb-2">{member.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{member.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
