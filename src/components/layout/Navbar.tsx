import navigation from "@/data/navigation.json";

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container nav-inner">

        <a href="#home" className="brand">
          pamong<span>.dev</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="nav-contact">
          Say hi <span>↗</span>
        </a>

      </div>
    </header>
  );
}