export type Project = {
  number: string;
  title: string;
  category: string;
  description: { fr: string; en: string };
  stack: string[];
  href: string;
  label: { fr: string; en: string };
  visual: "bank" | "shop" | "server";
  image?: string;
  featured?: boolean;
};

// Remplace les URL provisoires par tes vrais liens GitHub / démos.
export const projects: Project[] = [
  {
    number: "01",
    title: "Bank Management System",
    category: "BACKEND APPLICATION",
    description: {
      fr: "Application bancaire avec gestion des clients, des comptes et des transactions. Architecture backend structurée et sécurisation des accès.",
      en: "Banking application for managing customers, accounts and transactions. Structured backend architecture and secured access.",
    },
    stack: ["Java", "Spring Boot", "Spring Security", "MySQL"],
    href: "https://bank.hakan82.online",
    label: { fr: "Voir l’application", en: "View application" },
    visual: "bank",
    image: "/images/projects/bank.png",
    featured: true,
  },
  {
    number: "02",
    title: "Huitantedeux E-commerce",
    category: "FULLSTACK APPLICATION",
    description: {
      fr: "Plateforme e-commerce pensée pour le marché suisse : catalogue, comptes clients, panier, commandes et gestion des stocks.",
      en: "E-commerce platform designed for the Swiss market: product catalogue, customer accounts, cart, orders and stock management.",
    },
    stack: ["React", "TypeScript", "PostgreSQL", "Docker"],
    href: "https://github.com/hugur82/ecommerce",
    label: { fr: "Voir le dépôt", en: "View repository" },
    visual: "shop",
  },
  // {
  //   number: '03',
  //   title: 'Infrastructure & Déploiement',
  //   category: 'LINUX / DEVOPS',
  //   description: {
  //     fr: 'Mise en place d’un environnement de production sur VPS : serveur Ubuntu, conteneurs, reverse proxy Nginx et HTTPS.',
  //     en: 'Production environment on a VPS: Ubuntu server, containers, Nginx reverse proxy and HTTPS.',
  //   },
  //   stack: ['Ubuntu', 'Docker', 'Nginx', 'HTTPS'],
  //   href: 'https://github.com/TON-PSEUDO/server-deployment',
  //   label: { fr: 'Voir le dépôt', en: 'View repository' },
  //   visual: 'server',
  // },
];
