export interface Project {
  id: number;
  title: string;
  shortDescription: string;
  mainImage: string;
  secondaryImages: string[];
  technologies: string[];
  category: string;
  stats?: { label: string; value: string }[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Full Stack · SaaS",
    shortDescription: "Plateforme e-commerce complète avec gestion temps réel des stocks et paiements sécurisés. Architecture scalable pensée pour la croissance.",
    mainImage: "linear-gradient(135deg, #FF6B35 0%, #FF9F1C 100%)",
    secondaryImages: [
      "linear-gradient(135deg, #FF9F1C 0%, #FFD93D 100%)",
      "linear-gradient(135deg, #2EC4B6 0%, #6BCF7F 100%)"
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Tailwind CSS"],
    stats: [
      { label: "Performance", value: "98/100" },
      { label: "Utilisateurs", value: "10K+" },
      { label: "Uptime", value: "99.9%" }
    ]
  },
  {
    id: 2,
    title: "AI Content Generator",
    category: "Machine Learning · SaaS",
    shortDescription: "Générateur de contenu intelligent alimenté par IA. Permet aux créateurs de produire du contenu de qualité 10x plus rapidement.",
    mainImage: "linear-gradient(135deg, #2EC4B6 0%, #4FD1C5 100%)",
    secondaryImages: [
      "linear-gradient(135deg, #FF6B35 0%, #FFA07A 100%)",
      "linear-gradient(135deg, #FFD93D 0%, #FFF4CC 100%)"
    ],
    technologies: ["React", "Python", "TensorFlow", "FastAPI", "Redis"],
    stats: [
      { label: "Précision", value: "94%" },
      { label: "Vitesse", value: "2.3s" },
      { label: "Économie", value: "80%" }
    ]
  },
  {
    id: 3,
    title: "Analytics Dashboard",
    category: "Data Viz · Business Intelligence",
    shortDescription: "Plateforme d'analytique temps réel avec visualisation avancée et insights prédictifs pour l'aide à la décision business.",
    mainImage: "linear-gradient(135deg, #FF9F1C 0%, #FFD93D 100%)",
    secondaryImages: [
      "linear-gradient(135deg, #2EC4B6 0%, #9BE7E0 100%)",
      "linear-gradient(135deg, #FF6B35 0%, #FF9F8F 100%)"
    ],
    technologies: ["Vue.js", "D3.js", "Node.js", "MongoDB", "WebSocket"],
    stats: [
      { label: "Data Points", value: "1M+" },
      { label: "Latence", value: "<100ms" },
      { label: "Dashboards", value: "50+" }
    ]
  },
  {
    id: 4,
    title: "Mobile Health Tracker",
    category: "Mobile · HealthTech",
    shortDescription: "Application mobile cross-platform de suivi santé avec recommandations IA et intégration transparente des wearables.",
    mainImage: "linear-gradient(135deg, #FF6B35 0%, #FFA07A 100%)",
    secondaryImages: [
      "linear-gradient(135deg, #FFD93D 0%, #FFF8DC 100%)",
      "linear-gradient(135deg, #2EC4B6 0%, #A0E7E5 100%)"
    ],
    technologies: ["React Native", "TypeScript", "Firebase", "GraphQL", "TensorFlow Lite"],
    stats: [
      { label: "Téléchargements", value: "50K+" },
      { label: "Note", value: "4.8/5" },
      { label: "Utilisateurs actifs", value: "25K" }
    ]
  }
];
