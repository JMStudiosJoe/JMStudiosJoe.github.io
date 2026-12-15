const navItems = [
  { href: "#experience", label: "Experience" },
  { href: "#freelance", label: "Freelance" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" }
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand">
          Joseph Richardson<span className="tld">.dev</span>
        </a>
        <nav className="main-nav" aria-label="Main">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
