import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import AnimatedSection from "@/components/AnimatedSection";
import { useState } from "react";
import { toast } from "sonner";
import emailjs from "emailjs-com";

const ContactSection = () => {
  const [loading, setLoading] = useState(false);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const templateParams = {
      prénom: (form.elements.namedItem("prénom") as HTMLInputElement).value,
      nom: (form.elements.namedItem("nom") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      téléphone: (form.elements.namedItem("téléphone") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    emailjs
      .send("service_tbn0i2l", "template_br1fryw", templateParams, "y4ocHgMv-GwYUoxFf")
      .then(() => {
        toast.success("Votre message a été envoyé avec succès !");
        form.reset();
      })
      .catch(() => {
        toast.error("Erreur lors de l'envoi du message. Veuillez réessayer.");
      })
      .finally(() => setLoading(false));
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          <AnimatedSection>
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Contact</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-3 mb-6">
              Parlons de votre projet
            </h2>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              Vous avez un projet de construction ? Contactez-nous pour une consultation
              gratuite et un devis personnalisé.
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
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm border">
              <h3 className="text-xl font-semibold text-foreground mb-6 font-sans">Demandez un devis gratuit</h3>
              <form className="space-y-4" onSubmit={sendEmail}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input name="prénom" placeholder="Votre prénom" required />
                  <Input name="nom" placeholder="Votre nom" required />
                </div>
                <Input name="email" placeholder="Adresse email" type="email" required />
                <Input name="téléphone" placeholder="Téléphone" />
                <Textarea name="message" placeholder="Décrivez votre projet..." rows={4} required />
                <Button className="w-full" size="lg" type="submit" disabled={loading}>
                  {loading ? "Envoi en cours..." : "Envoyer la demande"}
                </Button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
