import { useState } from "react";
import { X } from "lucide-react";
import Navbar from "@/components/Navbar";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";

import chantier1 from "@/assets/gallery-chantier-1.jpg";
import chantier2 from "@/assets/gallery-chantier-2.jpg";
import chantier3 from "@/assets/gallery-chantier-3.jpg";
import termine1 from "@/assets/gallery-termine-1.jpg";
import termine2 from "@/assets/gallery-termine-2.jpg";
import termine3 from "@/assets/gallery-termine-3.jpg";

import projectResidential from "@/assets/project-residential.jpg";
import projectResidential2 from "@/assets/project-residential-2.jpg";
import projectCommercial from "@/assets/project-commercial.jpg";
import projectCommercial2 from "@/assets/project-commercial-2.jpg";
import projectInfra from "@/assets/project-infrastructure.jpg";
import projectInfra2 from "@/assets/project-infra-2.jpg";

interface GalleryItem {
  src: string;
  title: string;
  category: "en-cours" | "termine";
  location: string;
}

const galleryItems: GalleryItem[] = [
  { src: chantier1, title: "Construction villa résidentielle", category: "en-cours", location: "Kinshasa, Gombe" },
  { src: termine1, title: "Villa moderne livrée", category: "termine", location: "Kinshasa, Gombe" },
  { src: chantier2, title: "Réhabilitation route nationale", category: "en-cours", location: "Matadi – Kinshasa" },
  { src: termine3, title: "Pont et route achevés", category: "termine", location: "Matadi – Kinshasa" },
  { src: chantier3, title: "Coulage fondations bâtiment", category: "en-cours", location: "Lubumbashi" },
  { src: termine2, title: "Centre d'affaires livré", category: "termine", location: "Lubumbashi" },
  { src: projectResidential, title: "Villa Gombe — extérieur", category: "termine", location: "Kinshasa, Gombe" },
  { src: projectResidential2, title: "Villa Gombe — intérieur", category: "termine", location: "Kinshasa, Gombe" },
  { src: projectCommercial, title: "Centre d'affaires — façade", category: "termine", location: "Lubumbashi" },
  { src: projectCommercial2, title: "Centre d'affaires — hall", category: "termine", location: "Lubumbashi" },
  { src: projectInfra, title: "Route RN1 — travaux", category: "en-cours", location: "Matadi – Kinshasa" },
  { src: projectInfra2, title: "Route RN1 — tronçon livré", category: "termine", location: "Matadi – Kinshasa" },
];

const filters = [
  { label: "Tout", value: "all" },
  { label: "En cours", value: "en-cours" },
  { label: "Terminé", value: "termine" },
];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = activeFilter === "all"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <div className="min-h-screen">
      <SEO title="Galerie" description="Galerie photos des chantiers et projets terminés de Rewalk Construct en RDC. Construction, rénovation et infrastructures." />
      <Navbar />

      {/* Header */}
      <section className="pt-28 pb-16 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Nos réalisations</span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground mt-3 mb-4">
              Galerie Photos
            </h1>
            <p className="text-secondary-foreground/70 max-w-xl mx-auto">
              Découvrez nos chantiers en cours et nos projets terminés à travers la RDC.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 bg-background border-b border-border">
        <div className="container mx-auto px-4 flex justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === f.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((item, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <button
                  onClick={() => setLightbox(i)}
                  className="group relative rounded-xl overflow-hidden w-full aspect-[4/3] cursor-pointer"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    width={1024}
                    height={768}
                  />
                  <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/60 transition-colors duration-300 flex items-end">
                    <div className="p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-sm font-semibold text-primary-foreground">{item.title}</p>
                      <p className="text-xs text-primary-foreground/70">{item.location}</p>
                    </div>
                  </div>
                </button>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/80 hover:text-white"
            onClick={() => setLightbox(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={filtered[lightbox].src}
            alt={filtered[lightbox].title}
            className="max-w-full max-h-[85vh] rounded-lg object-contain"
          />
          <div className="absolute bottom-8 text-center text-white">
            <p className="font-semibold">{filtered[lightbox].title}</p>
            <p className="text-sm text-white/60">{filtered[lightbox].location}</p>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Gallery;
