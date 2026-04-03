import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Contact</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-foreground mt-3 mb-4">
            Parlons de votre projet
          </h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto text-lg">
            Contactez-nous pour une consultation gratuite et un devis personnalisé.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-serif font-bold text-foreground mb-6">
                Nos coordonnées
              </h2>
              <p className="text-muted-foreground mb-10 leading-relaxed">
                Vous avez un projet de construction ? Notre équipe est à votre disposition
                pour répondre à toutes vos questions et vous accompagner dans votre projet.
              </p>

              <div className="space-y-6">
                {[
                  { icon: MapPin, label: "Adresse", value: "Avenue du Commerce, Gombe, Kinshasa, RDC" },
                  { icon: Phone, label: "Téléphone", value: "+243 81 234 5678" },
                  { icon: Mail, label: "Email", value: "contact@rewalkconstruct.cd" },
                  { icon: Clock, label: "Horaires", value: "Lun - Sam: 8h00 - 17h00" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">{item.label}</div>
                      <div className="text-sm text-muted-foreground">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="mt-10 bg-muted rounded-2xl aspect-video flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <MapPin className="w-10 h-10 mx-auto mb-2 text-primary/50" />
                  <p className="text-sm">Kinshasa, Gombe — RDC</p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm border h-fit">
              <h3 className="text-xl font-semibold text-foreground mb-6">Demandez un devis gratuit</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input placeholder="Votre nom" />
                  <Input placeholder="Téléphone" />
                </div>
                <Input placeholder="Adresse email" type="email" />
                <Input placeholder="Type de projet" />
                <Textarea placeholder="Décrivez votre projet..." rows={4} />
                <Button className="w-full" size="lg">
                  Envoyer la demande
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
