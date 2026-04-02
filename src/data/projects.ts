import projectResidential from "@/assets/project-residential.jpg";
import projectResidential2 from "@/assets/project-residential-2.jpg";
import projectCommercial from "@/assets/project-commercial.jpg";
import projectCommercial2 from "@/assets/project-commercial-2.jpg";
import projectInfra from "@/assets/project-infrastructure.jpg";
import projectInfra2 from "@/assets/project-infra-2.jpg";

export interface Project {
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  client: string;
  duration: string;
  surface: string;
  description: string;
  details: string[];
  images: string[];
}

export const projects: Project[] = [
  {
    slug: "villa-moderne-gombe",
    title: "Villa Moderne Gombe",
    category: "Résidentiel",
    location: "Kinshasa, Gombe",
    year: "2024",
    client: "Privé",
    duration: "14 mois",
    surface: "850 m²",
    description:
      "Construction d'une villa contemporaine haut de gamme dans le quartier résidentiel de la Gombe à Kinshasa. Ce projet allie design moderne et matériaux locaux pour créer un espace de vie luxueux et durable.",
    details: [
      "Architecture bioclimatique adaptée au climat tropical",
      "Système de récupération d'eau de pluie et panneaux solaires",
      "Piscine à débordement avec vue sur le fleuve Congo",
      "Aménagement paysager avec espèces végétales locales",
      "Finitions haut de gamme en bois d'ébène et marbre",
      "Système domotique intégré pour le contrôle énergétique",
    ],
    images: [projectResidential, projectResidential2],
  },
  {
    slug: "centre-affaires-lubumbashi",
    title: "Centre d'Affaires Lubumbashi",
    category: "Commercial",
    location: "Lubumbashi, Centre-ville",
    year: "2023",
    client: "Groupe Invest Congo",
    duration: "22 mois",
    surface: "4 200 m²",
    description:
      "Réalisation d'un centre d'affaires moderne de 6 étages au cœur de Lubumbashi. Ce bâtiment emblématique offre des espaces de travail flexibles, des salles de conférence et des commerces au rez-de-chaussée.",
    details: [
      "Structure en béton armé antisismique",
      "Façade en verre à haute performance thermique",
      "6 étages de bureaux open-space modulables",
      "Parking souterrain de 80 places",
      "Système de climatisation centralisé écoénergétique",
      "Certification aux normes internationales de construction",
    ],
    images: [projectCommercial, projectCommercial2],
  },
  {
    slug: "route-nationale-rn1",
    title: "Route Nationale RN1",
    category: "Infrastructure",
    location: "Matadi – Kinshasa",
    year: "2022 – 2024",
    client: "Gouvernement de la RDC",
    duration: "30 mois",
    surface: "120 km",
    description:
      "Réhabilitation et modernisation d'un tronçon de 120 km de la Route Nationale 1 reliant Matadi à Kinshasa. Ce projet stratégique améliore considérablement la connectivité et le transport de marchandises entre le port de Matadi et la capitale.",
    details: [
      "Réhabilitation complète de la chaussée sur 120 km",
      "Construction de 8 ponts et ouvrages d'art",
      "Installation de systèmes de drainage modernes",
      "Mise en place de l'éclairage solaire sur les tronçons clés",
      "Création de zones de repos et de services",
      "Signalisation routière aux normes internationales",
    ],
    images: [projectInfra, projectInfra2],
  },
];
