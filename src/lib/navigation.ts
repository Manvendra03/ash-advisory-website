import { ROUTES } from "@/constants/routes";
import type { NavItem } from "@/types";

/** A parent item is active on its own route, any nested route, or any child route. */
export function isNavItemActive(item: NavItem, pathname: string): boolean {
  if (pathname === item.href) return true;
  if (item.href !== ROUTES.HOME && pathname.startsWith(`${item.href}/`)) return true;
  return item.children?.some((child) => child.href === pathname) ?? false;
}
