export interface NavigationLink {
  label: string;
  href: string;
}

export const mainNavigation: NavigationLink[] = [
  { label: "INICIO", href: "/" },
  { label: "SOBRE MÍ", href: "/about" },
  { label: "PROYECTOS", href: "/projects" },
  { label: "FORMACIÓN", href: "/events" },
  { label: "CONTACTO", href: "/contact" },
];

export const footerNavigation: NavigationLink[] = [
  { label: "Inicio", href: "/" },
  { label: "Sobre mí", href: "/about" },
  { label: "Proyectos", href: "/projects" },
  { label: "Formación", href: "/events" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/contact" },
];
