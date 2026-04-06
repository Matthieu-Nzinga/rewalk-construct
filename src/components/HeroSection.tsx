import { useState, useEffect, useCallback } from "react";
import { ArrowRight, HardHat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImg1 from "@/assets/hero-construction.jpg";
import heroImg2 from "@/assets/hero-carousel-2.jpg";
import heroImg3 from "@/assets/hero-carousel-3.jpg";
import heroImg4 from "@/assets/hero-carousel-4.jpg";
import { useRef } from "react";

const images = [heroImg1, heroImg2, heroImg3, heroImg4];

function useCountUp(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

function AnimatedStat({ value, label }: { value: string; label: string }) {
  const num = parseInt(value);
  const suffix = value.replace(/\d+/, "");
  const { count, ref } = useCountUp(num);
  return (
    <div ref={ref}>
      <div className="text-2xl md:text-3xl font-bold text-primary">{count}{suffix}</div>
      <div className="text-sm text-primary-foreground/60 mt-1">{label}</div>
    </div>
  );
}

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % images.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Carousel images */}
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          alt={`Rewalk Construct - image ${i + 1}`}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
          width={1920}
          height={1080}
          {...(i === 0 ? {} : { loading: "lazy" as const })}
        />
      ))}

      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, hsla(220,25%,14%,0.88), hsla(35,90%,50%,0.25))" }} />

      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-3xl">
          <div
            className={`inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 mb-6 transition-all duration-700 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <HardHat className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Entreprise de construction en RDC</span>
          </div>

          <h1
            className={`text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-primary-foreground leading-tight mb-6 transition-all duration-700 delay-200 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Nous bâtissons
            <br />
            <span className="text-primary">l'avenir du Congo</span>
          </h1>

          <p
            className={`text-lg md:text-xl text-primary-foreground/80 max-w-xl mb-8 leading-relaxed transition-all duration-700 delay-[400ms] ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Rewalk Construct est votre partenaire de confiance pour la construction
            résidentielle, commerciale et les projets d'infrastructure en République
            Démocratique du Congo.
          </p>

          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-[600ms] ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Button asChild size="lg" className="gap-2 text-base px-8 hover:scale-105 transition-transform">
              <Link to="/projets">
                Découvrir nos projets
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-base px-8 border-primary-foreground/30 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 hover:scale-105 transition-transform">
              <Link to="/contact">Demander un devis</Link>
            </Button>
          </div>

          {/* Stats */}
          <div
            className={`grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-primary-foreground/20 max-w-lg transition-all duration-700 delay-[800ms] ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {[
              { value: "15+", label: "Années d'expérience" },
              { value: "120+", label: "Projets réalisés" },
              { value: "50+", label: "Employés qualifiés" },
            ].map((stat) => (
              <AnimatedStat key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>

          {/* Carousel dots */}
          <div className="flex gap-2 mt-8">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? "bg-primary w-8" : "bg-primary-foreground/40"
                }`}
                aria-label={`Image ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
