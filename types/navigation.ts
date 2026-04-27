export interface NavItem {
  id: string;
  label: string;
  href?: string;
  iconName?: string;
  badge?: string | number;
  badgeVariant?: "default" | "danger" | "warning" | "success";
  children?: NavItem[];
}

export interface NavGroup {
  id: string;
  label?: string;
  items: NavItem[];
}
