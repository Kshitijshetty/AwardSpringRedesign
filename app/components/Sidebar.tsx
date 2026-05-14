"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/scholarships", label: "Scholarships" },
  { href: "/application", label: "Application" },
];

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    if (href === "/scholarships") return pathname === "/scholarships";
    if (href === "/application") return pathname.startsWith("/application");
    return false;
  };

  const linkClass = (href: string) =>
    isActive(href)
      ? "flex items-center px-3 py-2 text-sm mb-0.5 font-semibold text-primary bg-primary/8 rounded-md border-l-[3px] border-l-primary"
      : "flex items-center px-3 py-2 text-sm mb-0.5 font-normal text-muted-foreground border-l-[3px] border-l-transparent rounded-md hover:bg-black/5 hover:text-foreground transition-colors";

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-[200px] min-h-screen bg-sidebar-bg border-r border-border fixed top-0 left-0 z-10">
        <div className="px-4 py-5 border-b border-border">
          <span className="text-primary font-bold text-lg tracking-tight">
            AwardSpring
          </span>
        </div>
        <nav className="flex-1 px-2 py-4" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={linkClass(link.href)}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="px-4 py-4 border-t border-border">
          <p className="text-xs text-muted-foreground">Student Portal</p>
        </div>
      </aside>

      {/* Mobile top nav */}
      <header className="md:hidden bg-sidebar-bg border-b border-border px-4 py-3 flex items-center justify-between">
        <span className="text-primary font-bold text-base tracking-tight">
          AwardSpring
        </span>
        <nav className="flex gap-4" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors ${
                isActive(link.href)
                  ? "text-primary font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </header>
    </>
  );
}
