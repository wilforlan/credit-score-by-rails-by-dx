import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/admin", label: "Admin" },
  { href: "/scoring-rules", label: "How We Score" },
];

export function Navigation() {
  return (
    <nav className="border-b border-slate-200 bg-white shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link
          href="/"
          className="text-xl font-semibold text-slate-800 transition-colors hover:text-primary-600"
        >
          CreditScore NG
        </Link>
        <ul className="flex gap-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-slate-600 transition-colors hover:text-primary-600"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
