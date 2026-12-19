import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: "gym",
    label: "GYM",
    title: "YUSAGYM (Mobile App)",
    description:
      "A full-stack gym app with training programs, a workout logger, progress charts, QR membership, trainer and class booking, a nutrition log and an admin panel.",
    tags: ["Flutter", "Node.js", "TypeScript", "PostgreSQL"],
    gradient: "linear-gradient(135deg, #ff6b00, #1a0e08)",
    image: "/projects/yusagym.png",
    links: [{ label: "GitHub", href: "https://github.com/codewithyusa/gym" }],
  },
  {
    id: "shop-mern",
    label: "MERN",
    title: "E-Commerce Platform (MERN)",
    description:
      "A full-stack clothing store with role-based access (customer, manager, admin), cart, favorites, orders, local payments, an admin dashboard and Redis caching.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    gradient: "linear-gradient(135deg, #c026d3, #4338ca)",
    image: "/projects/mern-shop.png",
    links: [{ label: "GitHub", href: "https://github.com/codewithyusa/ecommerce" }],
  },
  {
    id: "cinema",
    label: "CINEMA",
    title: "YUSA CINEMA (Mobile App)",
    description:
      "A full-stack cinema booking app with seat holds, VIP seats, Chapa payments, QR tickets, a staff scanner and an admin panel.",
    tags: ["React Native", "NestJS", "TypeScript", "SQLite"],
    gradient: "linear-gradient(135deg, #e50914, #3b0a1a)",
    image: "/projects/yusa-cinema.jpg",
    links: [{ label: "GitHub", href: "https://github.com/codewithyusa/cinema" }],
  },
  {
    id: "shop-dotnet",
    label: "SHOP",
    title: "E-Commerce Platform (.NET)",
    description:
      "Product listings, cart, checkout and payment flow, with inventory management and user accounts.",
    tags: ["Angular", "ASP.NET Core", "PostgreSQL"],
    gradient: "linear-gradient(135deg, #3aa876, #1f4e79)",
    image: "/projects/shop-dotnet.jpg",
    links: [
      { label: "Frontend", href: "https://github.com/codewithyusa/shop-client" },
      { label: "Backend", href: "https://github.com/codewithyusa/ShopApi" },
    ],
  },
  {
    id: "odin",
    label: "ODIN",
    title: "The Odin Project Apps",
    description: "Full-stack apps built with the PERN stack while completing The Odin Project curriculum.",
    tags: ["PostgreSQL", "Express", "React", "Node.js"],
    gradient: "linear-gradient(135deg, #a88a22, #4f7a1f)",
    image: "/projects/odin.jpg",
    links: [{ label: "GitHub", href: "https://github.com/codewithyusa/odin_book" }],
  },
  {
    id: "rail",
    label: "RAIL",
    title: "Railway Tracker",
    description: "A real-time app to monitor train locations and schedules.",
    tags: ["Real-time", "Full-stack"],
    gradient: "linear-gradient(135deg, #a85a28, #66701f)",
    image: "/projects/rail.jpg",
    links: [{ label: "GitHub", href: "https://github.com/codewithyusa/RailwayTracker" }],
  },
  {
    id: "tms",
    label: "TMS",
    title: "Training Management System",
    description:
      "Manages training schedules, participants and progress tracking, with JWT login, role-based access and a REST API.",
    tags: ["Angular", "ASP.NET Core", "PostgreSQL"],
    gradient: "linear-gradient(135deg, #1b2a6b, #1a0f3d)",
    image: "/projects/tms.jpg",
    links: [
      { label: "Frontend", href: "https://github.com/codewithyusa/Tms-angular" },
      { label: "Backend", href: "https://github.com/codewithyusa/TmsApi" },
    ],
  },
];