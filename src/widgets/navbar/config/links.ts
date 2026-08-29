type NavLink = {
  href: string;
  label: string;
};

export const publicLinks: NavLink[] = [
  { href: "/", label: "home" },
  { href: "/about", label: "about" },
  { href: "/products", label: "products" },
];

export const protectedLinks: NavLink[] = [
  { href: "/favorites", label: "favorites" },
  { href: "/reviews", label: "reviews" },
  { href: "/cart", label: "cart" },
  { href: "/orders", label: "orders" },
  { href: "/admin/sales", label: "dashboard" },
];

export const adminLinks: NavLink[] = [
  {
    href: "/admin/sales",
    label: "dashboard",
  },
  {
    href: "/admin/products",
    label: "my products",
  },
  {
    href: "/admin/products/create",
    label: "create product",
  },
];
