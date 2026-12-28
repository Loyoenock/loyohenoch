export interface NavItem {
  label: string;
  href: string;
}

export const defaultPublicNavItems: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Expertise", href: "/expertise" },
  { label: "Work", href: "/work" },
  { label: "The Lab", href: "/lab" },
  { label: "Insights", href: "/insights" },
];
